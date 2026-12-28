import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { projects } from "../src/content.ts";

const output = resolve(process.argv[2] || "public/previews");
const recordingDir = resolve(process.argv[3] || ".next/recordings");
const requested = new Set(process.argv.slice(4));
const viewport = { width: 960, height: 600 };
const settle = (page, ms = 900) => page.waitForTimeout(ms);

await mkdir(output, { recursive: true });
await mkdir(recordingDir, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", args: ["--mute-audio"] });

async function configure(context) {
  await context.route("**/*", (route) => {
    const request = route.request();
    const isMedia = request.resourceType() === "media" || /\.(mp3|aac|m4a|flac|ogg|wav|mp4|webm)(?:[?#]|$)/i.test(request.url());
    return isMedia ? route.abort() : route.continue();
  });
}

async function open(page, project, url) {
  const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
  if (!url.startsWith("file:") && !response?.ok()) throw Error("HTTP " + response?.status());
  if (project.slug === "jump-and-play") {
    const skip = page.getByRole("button", { name: "Skip intro" });
    await skip.waitFor({ timeout: 5000 }).catch(() => {});
    if (await skip.isVisible()) await skip.click();
  }
  await settle(page, 1300);
  if (/just a moment|security checkpoint|access denied/i.test(await page.title())) throw Error("Browser access challenge");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

async function captureStrip(project, url) {
  // The product viewer needs a WebGL renderer in headless Chromium.
  const productBrowser = project.slug === "myokotha" ? await chromium.launch({
    channel: "msedge", args: ["--mute-audio", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  }) : null;
  const context = await (productBrowser ?? browser).newContext({ viewport, reducedMotion: "reduce", serviceWorkers: "block" });
  try {
    await configure(context);
    const page = await context.newPage();
    await open(page, project, url);
    let firstViewport;
    if (project.slug === "myokotha") {
      await page.locator(".model-view.is-live canvas").waitFor({ timeout: 18000 });
      await settle(page, 1200);
      firstViewport = await page.screenshot();
    }
    const limit = project.slug === "wedding-reception" ? 950 : 2200;
    const height = await page.evaluate((max) => Math.min(max, document.documentElement.scrollHeight), limit);
    if (project.slug === "feriwala" && height <= viewport.height) {
      const frames = await Promise.all(["feriwala-detail", "feriwala"].map((name) =>
        sharp(resolve("public/media", name + ".webp")).resize(960, 600, { fit: "contain", background: "#141126" }).toBuffer(),
      ));
      await sharp({ create: { width: 960, height: 1200, channels: 3, background: "#141126" } })
        .composite([{ input: frames[0], left: 0, top: 0 }, { input: frames[1], left: 0, top: 600 }])
        .webp({ quality: 83 }).toFile(resolve(output, "feriwala.webp"));
      console.log(project.slug, "project-report screenshots");
      return;
    }
    for (let top = viewport.height / 2; top < height; top += viewport.height / 2) {
      await page.evaluate((position) => window.scrollTo({ top: position, behavior: "instant" }), top);
      await settle(page, 230);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await settle(page, 500);
    const cdp = await context.newCDPSession(page);
    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "png", captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: viewport.width, height, scale: 1 },
    });
    const strip = sharp(Buffer.from(data, "base64"));
    if (firstViewport) strip.composite([{ input: firstViewport, left: 0, top: 0 }]);
    await strip.webp({ quality: 77 }).toFile(resolve(output, project.slug + ".webp"));
    console.log(project.slug, height, await page.title());
  } finally {
    await context.close();
    await productBrowser?.close();
  }
}

async function recordShop(project, url) {
  const context = await browser.newContext({
    viewport, reducedMotion: "reduce", serviceWorkers: "block",
    recordVideo: { dir: recordingDir, size: viewport },
  });
  try {
    await configure(context);
    const page = await context.newPage();
    const start = Date.now();
    await open(page, project, url);
    const skipSeconds = (Date.now() - start) / 1000;
    await settle(page, 750);
    await page.evaluate(async () => {
      const start = performance.now();
      const distance = Math.min(2050, document.documentElement.scrollHeight - innerHeight);
      await new Promise((resolve) => {
        function step(now) {
          const time = Math.min(1, (now - start) / 6200);
          const easing = 0.5 - Math.cos(Math.PI * time) / 2;
          window.scrollTo({ top: easing * distance, behavior: "instant" });
          if (time < 1) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      });
    });
    await settle(page, 950);
    const video = page.video();
    await page.close();
    if (!video) throw Error("Browser recording was not created");
    await video.saveAs(resolve(recordingDir, "tta-shop-raw.webm"));
    await writeFile(resolve(recordingDir, "tta-shop-cut.json"), JSON.stringify({ skipSeconds }));
    console.log(project.slug, "recorded", skipSeconds.toFixed(2));
  } finally {
    await context.close();
  }
}

try {
  const captures = projects.flatMap((project) => {
    if (requested.size && !requested.has(project.slug)) return [];
    const localElderCam = process.env.ELDERCAM_PREVIEW_HTML;
    const url = project.slug === "eldercam" && localElderCam
      ? pathToFileURL(resolve(localElderCam)).href
      : project.links?.find((link) => link.kind === "live")?.url;
    return url ? [{ project, url }] : [];
  });
  for (let index = 0; index < captures.length; index += 3) {
    await Promise.allSettled(captures.slice(index, index + 3).map(async ({ project, url }) => {
      await captureStrip(project, url);
      if (project.slug === "tta-shop") await recordShop(project, url);
    })).then((results) => results.forEach((result, offset) => {
      if (result.status === "fulfilled") return;
      console.error(captures[index + offset].project.slug, result.reason.message);
      process.exitCode = 1;
    }));
  }
} finally {
  await browser.close();
}
