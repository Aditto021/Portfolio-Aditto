import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { projects } from "../src/content.ts";

const output = resolve(process.argv[2] || "public/previews");
const recordingDir = resolve(process.argv[3] || ".next/recordings");
const requested = new Set(process.argv.slice(4));
const viewport = { width: 1920, height: 1200 };
const compactWidth = 960;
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

async function writeStrip(slug, image) {
  const desktop = await image.webp({ quality: 87 }).toBuffer();
  await Promise.all([
    writeFile(resolve(output, slug + ".webp"), desktop),
    sharp(desktop).resize(compactWidth).webp({ quality: 79 }).toFile(resolve(output, slug + "-small.webp")),
  ]);
}

async function prepareShop(page) {
  await page.locator('[aria-label="Featured categories"] img:visible').first().waitFor({ timeout: 17000 });
  await page.evaluate(async () => {
    const images = Array.from(document.images).filter((image) => image.getBoundingClientRect().top < 3900);
    images.forEach((image) => { image.loading = "eager"; });
    await Promise.race([
      Promise.allSettled(images.map((image) => image.decode())),
      new Promise((resolve) => setTimeout(resolve, 6500)),
    ]);
  });
}

async function captureStrip(project, url) {
  // Keep these shorter and interactive pages at their original layout width.
  const highDensity = ["myokotha", "ajker-patshala", "eldercam-motion"].includes(project.slug);
  const layout = highDensity ? { width: 960, height: 600 } : viewport;
  const density = highDensity ? 2 : 1;
  // The product viewer needs a WebGL renderer in headless Chromium.
  const productBrowser = project.slug === "myokotha" ? await chromium.launch({
    channel: "msedge", args: ["--mute-audio", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  }) : null;
  const context = await (productBrowser ?? browser).newContext({
    viewport: layout, deviceScaleFactor: density, reducedMotion: "reduce", serviceWorkers: "block",
  });
  try {
    await configure(context);
    const page = await context.newPage();
    await open(page, project, url);
    if (project.slug === "tta-shop") await prepareShop(page);
    let firstViewport;
    if (project.slug === "myokotha") {
      await page.locator(".model-view.is-live canvas").waitFor({ timeout: 35000 });
      await settle(page, 1200);
      firstViewport = await page.screenshot();
    }
    const limit = project.slug === "wedding-reception" ? 1550 : Math.floor(3850 / density);
    const height = await page.evaluate((max) => Math.min(max, document.documentElement.scrollHeight), limit);
    if (project.slug === "feriwala" && height <= viewport.height) {
      const frames = await Promise.all(["feriwala-detail", "feriwala"].map((name) =>
        sharp(resolve("public/media", name + ".webp"))
          .resize(viewport.width, viewport.height, { fit: "contain", background: "#141126" }).toBuffer(),
      ));
      const strip = sharp({ create: { width: viewport.width, height: 2 * viewport.height, channels: 3, background: "#141126" } })
        .composite([{ input: frames[0], left: 0, top: 0 }, { input: frames[1], left: 0, top: viewport.height }]);
      await writeStrip(project.slug, strip);
      console.log(project.slug, "project-report screenshots");
      return;
    }
    for (let top = layout.height / 2; top < height; top += layout.height / 2) {
      await page.evaluate((position) => window.scrollTo({ top: position, behavior: "instant" }), top);
      await settle(page, 230);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await settle(page, 500);
    const cdp = await context.newCDPSession(page);
    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "png", captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: layout.width, height, scale: density },
    });
    const capture = Buffer.from(data, "base64");
    const width = layout.width * density;
    const dimensions = await sharp(capture).metadata();
    const raster = dimensions.width === width ? capture : await sharp(capture).resize(width).png().toBuffer();
    const strip = sharp(raster);
    if (firstViewport) strip.composite([{ input: firstViewport, left: 0, top: 0 }]);
    await writeStrip(project.slug, strip);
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
    await prepareShop(page);
    await page.evaluate(() => document.fonts.ready);
    const skipSeconds = (Date.now() - start) / 1000;
    await settle(page, 1400);
    const showSlide = (index) => page.locator('button[aria-label^="Slide ' + index + ':"]').first()
      .evaluate((button) => button.click());
    await showSlide(2);
    await settle(page, 1250);
    const scrollTo = async (top, duration) => page.evaluate(async ({ top, duration }) => {
      const start = performance.now();
      const from = window.scrollY;
      const to = Math.min(top, document.documentElement.scrollHeight - innerHeight);
      await new Promise((resolve) => {
        function step(now) {
          const time = Math.min(1, (now - start) / duration);
          const easing = 0.5 - Math.cos(Math.PI * time) / 2;
          window.scrollTo({ top: from + (to - from) * easing, behavior: "instant" });
          if (time < 1) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      });
    }, { top, duration });
    await scrollTo(1640, 5600);
    await settle(page, 700);
    await scrollTo(0, 2050);
    await showSlide(1);
    await settle(page, 1150);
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
      if (project.slug !== "tta-shop" || !process.env.TTA_RECORDING_ONLY) await captureStrip(project, url);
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
