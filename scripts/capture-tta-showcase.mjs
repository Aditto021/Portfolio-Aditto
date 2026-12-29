import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { projects } from "../src/content.ts";

const output = resolve(process.argv[2] || "public/previews");
const productLibrary = process.env.TTA_PRODUCT_IMAGES && resolve(process.env.TTA_PRODUCT_IMAGES);
const viewport = { width: 1280, height: 800 };
const density = 1.5;
const shop = projects.find(({ slug }) => slug === "tta-shop");
const location = new URL(shop.links.find(({ kind }) => kind === "live").url);
const browser = await chromium.launch({ channel: "msedge", args: ["--mute-audio"] });
const originalImages = new Map();

async function originalProduct(filename) {
  if (!originalImages.has(filename)) {
    const original = readFile(join(productLibrary, filename)).then(async (bytes) => {
      await sharp(bytes, { failOn: "warning" }).stats();
      return bytes;
    }).catch(() => null);
    originalImages.set(filename, original);
  }
  return originalImages.get(filename);
}

try {
  const context = await browser.newContext({ viewport, deviceScaleFactor: density, reducedMotion: "reduce", serviceWorkers: "block" });
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.resourceType() === "media" || /\.(mp3|aac|m4a|flac|ogg|wav|mp4|webm)$/i.test(url.pathname)) {
      return route.abort();
    }
    const match = /^\/uploads\/products\/([A-Za-z0-9_-]+\.webp)$/.exec(url.pathname);
    if (productLibrary && match && url.origin === location.origin) {
      const bytes = await originalProduct(match[1]);
      if (bytes) return route.fulfill({ body: bytes, contentType: "image/webp" });
    }
    return route.continue();
  });
  const page = await context.newPage();
  const response = await page.goto(location.href, { waitUntil: "domcontentloaded", timeout: 30000 });
  if (!response?.ok()) throw Error("The storefront returned HTTP " + response?.status());
  await page.addStyleTag({ content: `
    [aria-label="Get help on WhatsApp"] { visibility: hidden !important; }
    [aria-label="Featured categories"] * { animation-delay: 0s !important; animation-duration: .001s !important; }
  ` });
  const featured = page.getByRole("region", { name: "Featured categories" });
  const category = page.getByRole("heading", { name: "Shop by category" });
  await category.waitFor({ timeout: 23000 });
  await page.evaluate(() => document.fonts.ready);

  async function loadVisibleProducts(limit) {
    const products = page.locator('img[src^="/uploads/products/"]:visible');
    await products.first().waitFor({ timeout: 22000 });
    const result = await products.evaluateAll(async (images, bottom) => {
      const selected = images.filter((image) => image.getBoundingClientRect().top + window.scrollY < bottom);
      selected.forEach((image) => { image.loading = "eager"; });
      return Promise.race([
        Promise.all(selected.map(async (image) => {
          try { await image.decode(); return null; }
          catch { return image.currentSrc || image.src; }
        })),
        new Promise((_, reject) => setTimeout(() => reject(Error("Product images did not finish decoding")), 11000)),
      ]);
    }, limit);
    const failed = result.filter(Boolean);
    if (failed.length) throw Error("Product images did not decode: " + failed.join(", "));
  }

  const session = await context.newCDPSession(page);
  async function screenshot(y, height, name) {
    const { data } = await session.send("Page.captureScreenshot", {
      format: "png", captureBeyondViewport: true,
      clip: { x: 0, y, width: viewport.width, height, scale: density },
    });
    const png = Buffer.from(data, "base64");
    const variants = [[1920, name], [960, name + "-small"]];
    await Promise.all(variants.map(async ([width, filename]) => {
      const image = await sharp(png).resize(width).webp({ quality: width === 1920 ? 89 : 85, smartSubsample: true }).toBuffer();
      await writeFile(join(output, filename + ".webp"), image);
    }));
  }

  await mkdir(output, { recursive: true });
  const activeProducts = featured.locator('[aria-hidden="false"] img[src^="/uploads/products/"]:visible');
  await activeProducts.nth(2).waitFor({ timeout: 22000 });
  const bottom = await category.evaluate((heading) => {
    const section = heading.closest("section");
    const cards = Array.from(section?.querySelectorAll('a[aria-label^="Shop "]') ?? []).slice(0, 4);
    if (cards.length !== 4) throw Error("The category cards are unavailable");
    return Math.ceil(Math.max(...cards.map((card) => card.parentElement.getBoundingClientRect().bottom)) + window.scrollY + 10);
  });
  await category.evaluate((heading) => heading.scrollIntoView({ block: "center", behavior: "instant" }));
  await loadVisibleProducts(bottom);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForFunction(() => window.scrollY === 0);
  const toolbar = Math.round(await page.locator("header").first().evaluate((header) => header.getBoundingClientRect().bottom));
  await screenshot(0, toolbar, "tta-walkthrough-header");
  await screenshot(toolbar, bottom - toolbar, "tta-walkthrough");
  const sensors = featured.getByRole("tab", { name: /^Slide 3:/ });
  await sensors.click();
  await page.waitForFunction(() => document.querySelector('button[aria-label^="Slide 3:"]')?.getAttribute("aria-selected") === "true");
  await activeProducts.nth(2).waitFor({ timeout: 22000 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await loadVisibleProducts(viewport.height);
  await screenshot(toolbar, viewport.height - toolbar, "tta-walkthrough-slide");
  console.log(JSON.stringify({ viewport, toolbar, capturedTo: bottom, localProductImages: originalImages.size }));
} finally {
  await browser.close();
}
