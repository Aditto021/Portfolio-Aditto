import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const base = process.argv[2] || "http://127.0.0.1:3100";
const output = resolve(process.argv[3] || "test-results/review");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--mute-audio"] });
const reports = [];

try {
  for (const [name, width, height] of [["desktop",1440,960],["tablet",850,1100],["mobile",390,844]]) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: name !== "desktop", hasTouch: name !== "desktop", reducedMotion: "no-preference" });
    try {
      await context.addInitScript(() => {
        const metrics = { lcp: 0, cls: 0 };
        window.portfolioMetrics = metrics;
        if (PerformanceObserver.supportedEntryTypes.includes("largest-contentful-paint")) {
          new PerformanceObserver((list) => {
            const candidate = list.getEntries().at(-1);
            if (candidate) metrics.lcp = candidate.startTime;
          }).observe({ type: "largest-contentful-paint", buffered: true });
        }
        if (PerformanceObserver.supportedEntryTypes.includes("layout-shift")) {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) if (!entry.hadRecentInput) metrics.cls += entry.value;
          }).observe({ type: "layout-shift", buffered: true });
        }
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(base, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(650);
      await page.screenshot({ path: join(output, name + ".png") });
      const load = await page.evaluate(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        return {
          layoutShift: Number(window.portfolioMetrics.cls.toFixed(4)),
          lcpMs: Math.round(window.portfolioMetrics.lcp),
          firstContentfulPaintMs: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0),
          navigationResponseMs: Math.round(navigation.responseStart),
          resources: resources.length,
          transferredKB: Math.round((navigation.transferSize + resources.reduce((total, resource) => total + resource.transferSize, 0)) / 1024),
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
        };
      });
      const home = { name, viewport: {width,height}, ...load, errors };
      reports.push(home);
      if (name !== "tablet") {
        for (const section of ["work", "about", "services", "skills", "process", "contact"]) {
          if (name === "mobile" && !["work","contact"].includes(section)) continue;
          await page.locator("#" + section).evaluate((element) => element.scrollIntoView({ behavior: "instant" }));
          await page.evaluate(async () => {
            const visible = Array.from(document.images).filter((image) => {
              const bounds = image.getBoundingClientRect();
              return bounds.top < innerHeight && bounds.bottom > 0;
            });
            await Promise.all(visible.map((image) => image.decode().catch(() => undefined)));
          });
          await page.waitForTimeout(300);
          await page.screenshot({ path: join(output, name + "-" + section + ".png") });
        }
      }
      if (name === "desktop") {
        await page.goto(base, { waitUntil: "networkidle" });
        await page.getByRole("button", { name: "Explore in 3D" }).click();
        await page.mouse.move(1130, 320);
        if (await page.locator('.hero-art [data-webgl="ready"]').waitFor({ timeout: 30000 }).then(() => true, () => false)) {
          await page.waitForTimeout(800);
          await page.screenshot({ path: join(output, "desktop-webgl.png") });
          home.webgl = await page.evaluate(async () => {
            const samples = [];
            const surface = document.querySelector(".hero-art");
            const bounds = surface.getBoundingClientRect();
            let previous = performance.now();
            for (let i = 0; i < 36; i++) {
              surface.dispatchEvent(new PointerEvent("pointermove", {
                pointerType: "mouse",
                clientX: bounds.left + bounds.width * (i % 2 === 0 ? 0.32 : 0.66),
                clientY: bounds.top + bounds.height * 0.45,
              }));
              const now = await new Promise(requestAnimationFrame);
              samples.push(now - previous);
              previous = now;
            }
            samples.sort((a,b) => a-b);
            return { medianFrameMs: Number(samples[18].toFixed(1)), p90FrameMs: Number(samples[32].toFixed(1)), samples: samples.length };
          });
        }
        await page.goto(base + "/work/feriwala", { waitUntil: "networkidle" });
        await page.locator(".gallery-image").first().scrollIntoViewIfNeeded();
        await page.locator(".gallery-image img").first().evaluate((image) => image.decode());
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.screenshot({ path: join(output, "case-study.png"), fullPage: true });
        await page.goto(base + "/work", { waitUntil: "networkidle" });
        await page.screenshot({ path: join(output, "archive.png") });
      }
    } finally {
      await context.close();
    }
  }
  await writeFile(join(output, "metrics.json"), JSON.stringify(reports, null, 2) + "\n", "utf8");
  console.log(JSON.stringify(reports));
} finally {
  await browser.close();
}
