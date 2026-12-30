import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { featured, profile, projects } from "../src/content";

test("featured projects, direct links and section controls", async ({ page, browserName }, info) => {
  test.setTimeout(100000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /Ideas into.*real systems/i })).toBeVisible();
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/#work$/);
  const tabs = page.getByRole("tablist", { name: "Featured projects" }).getByRole("tab");
  await expect(tabs).toHaveCount(8);
  for (const [index, project] of featured.entries()) {
    await tabs.nth(index).click();
    const thumbnail = tabs.nth(index).locator("img");
    await expect(thumbnail).toHaveAttribute("src", project.cover!.src.replace(/\.webp$/, "-small.webp"));
    await thumbnail.evaluate((item: HTMLImageElement) => item.decode());
    const panel = page.getByRole("tabpanel");
    await expect(panel.getByRole("heading")).toHaveText(project.name);
    await expect(panel.locator(".exhibit-summary")).toHaveText(project.summary);
    await expect(panel.locator(".exhibit-detail")).toHaveText(project.detail!);
    const image = panel.getByRole("img");
    await image.evaluate((item) => item.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect.poll(() => image.evaluate((item: HTMLImageElement) => item.complete && item.naturalWidth > 0), { timeout: 15000, message: project.name + " cover" }).toBe(true);
    const live = project.links?.find((link) => link.kind === "live");
    if (live) {
      await expect(panel.getByRole("link", { name: "Visit live website" })).toHaveAttribute("href", live.url);
      await expect(panel.getByRole("link", { name: "Visit live website" })).toHaveAttribute("target", "_blank");
    }
  }
  await tabs.last().press("ArrowRight");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Next featured project" }).click();
  await expect(page.getByRole("tabpanel").getByRole("heading")).toHaveText("FeriWala");
  await expect(page.getByRole("tabpanel").getByRole("link", { name: "Case study" })).toHaveAttribute("href", "/work/feriwala");
  await tabs.nth(1).focus();
  await page.keyboard.press("End");
  await expect(tabs.last()).toBeFocused();
  await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  expect(await tabs.last().evaluate((tab) => {
    const bounds = tab.getBoundingClientRect();
    const rail = tab.parentElement!.getBoundingClientRect();
    return bounds.left >= rail.left && bounds.right <= rail.right + 1;
  })).toBe(true);

  await page.locator("#about").evaluate((item) => item.scrollIntoView({ behavior: "instant" }));
  await expect(page.getByText("2 years of experience")).toBeVisible();
  await expect(page.getByText("Academic Executive, Web App and Software Developer, and AI Officer")).toBeVisible();
  await page.locator("#services").evaluate((item) => item.scrollIntoView({ behavior: "instant" }));
  await page.locator(".service-rows summary").filter({ hasText: "Mobile app development" }).click();
  await expect(page.locator(".service-rows details[open]")).toContainText("Flutter experiences");
  await page.getByRole("button", { name: "Applied AI" }).click();
  await expect(page.locator(".skill-content")).toContainText("OpenCV");
  await expect(page.locator(".skill-evidence").getByRole("link", { name: "ElderCam" })).toHaveAttribute("href", "/work/eldercam");
  await page.getByRole("button", { name: "06 Refine" }).click();
  await expect(page.locator(".process-content")).toContainText("Test real workflows");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);

  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible() && (browserName !== "firefox" || info.project.name.includes("mobile"))) {
    await menu.click();
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/#about$/);
    await expect(menu).toBeVisible();
  }
});

test("archive, case study and keyboard gallery", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".archive-entry")).toHaveCount(projects.length);
  await page.getByRole("button", { name: "Robotics", exact: true }).click();
  await expect(page.locator(".archive-entry")).toHaveCount(2);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox").fill("eSpeak NG");
  await expect(page.locator(".archive-entry")).toHaveCount(1);
  await expect(page.locator(".archive-entry")).toContainText("OpenLearn Lab");
  await page.getByRole("searchbox").fill("FeriWala");
  await expect(page.locator(".archive-entry")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Live site for FeriWala" })).toHaveAttribute("href", "https://feriwala.web.app/");
  await page.locator(".archive-entry").click();
  await expect(page.getByRole("heading", { name: "FeriWala." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Visit live website" })).toHaveAttribute("href", "https://feriwala.web.app/");
  const photo = page.getByRole("button", { name: /^Enlarge/ }).first();
  await photo.click();
  const gallery = page.getByRole("dialog", { name: "Expanded project gallery" });
  await expect(gallery).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(gallery.getByRole("img")).toHaveAttribute("src", /feriwala-detail/);
  await page.keyboard.press("Escape");
  await expect(gallery).toBeHidden();
  await expect(photo).toBeFocused();
  await page.getByRole("link", { name: "Next project ResQBot" }).click();
  await expect(page.getByRole("heading", { name: "ResQBot." })).toBeVisible();
  await page.goto("/work/does-not-exist");
  await expect(page.getByRole("heading", { name: "Page not found." })).toBeVisible();
});

test("one contact button sends directly and retains the message on retry", async ({ page }) => {
  const submissions: { key: string | undefined; message: string }[] = [];
  await page.route("**/api/contact", async (route) => {
    const request = route.request();
    submissions.push({ key: request.headers()["idempotency-key"], message: request.postDataJSON().message });
    if (submissions.length === 1) {
      await route.fulfill({ status: 503, json: { error: "Email delivery is currently unavailable. Please try again later." } });
    } else {
      await route.fulfill({ status: 200, json: { accepted: true } });
    }
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact", { waitUntil: "domcontentloaded" });
  const facebook = page.locator("#contact").getByRole("link", { name: "Facebook" });
  await expect(facebook).toHaveAttribute("href", profile.facebook);
  await expect(facebook.locator("img")).toHaveAttribute("src", "/brand/facebook.png");
  const form = page.locator(".contact-form");
  const send = form.getByRole("button", { name: "Send email" });
  await expect(form.getByRole("button")).toHaveCount(1);
  await send.click();
  expect(submissions).toHaveLength(0);
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Your email").fill("test@example.com");
  await page.getByLabel("Project type").selectOption("Web application");
  await page.getByLabel("Budget range").selectOption("Still deciding");
  const message = "I would like to build an internal dashboard for a small team.";
  const field = page.getByLabel("Tell me about your project");
  await field.fill(message);
  await send.click();
  await expect(form.getByText(/Email delivery is currently unavailable/)).toBeVisible();
  await expect(field).toHaveValue(message);
  await expect(form.getByRole("button")).toHaveCount(1);
  await expect(form.getByRole("link")).toHaveCount(0);
  await send.click();
  await expect(form.getByText("Thanks, your email was sent.")).toBeVisible();
  await expect(field).toHaveValue("");
  expect(submissions).toEqual([{ key: expect.stringMatching(/^[a-f\d-]{36}$/i), message }, submissions[0]]);
  await expect(page).toHaveURL(/#contact$/);
});

test("skip navigation and reduced-motion rendering", async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const skip = page.getByText("Skip to content", { exact: true });
  if (browserName === "webkit") await skip.focus();
  else await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator(".hero-still")).toBeVisible();
  await expect(page.getByRole("button", { name: "Explore in 3D" })).toHaveCount(0);
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("navigation lightens over the landing sculpture and keeps its shared glass elsewhere", async ({ page }, info) => {
  test.skip(info.project.name !== "Edge desktop" && info.project.name !== "Chrome mobile");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const header = page.locator(".site-header");
  const glass = () => header.evaluate((el) => {
    const style = getComputedStyle(el);
    return { background: style.backgroundImage, filter: style.backdropFilter };
  });
  const initial = await glass();
  expect(initial.background).toContain("gradient");
  expect(initial.filter).toContain("blur");
  await expect(header).toHaveAttribute("data-hero-glass", "true");
  await page.locator("#contact").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(header).not.toHaveAttribute("data-hero-glass", "true");
  await expect.poll(async () => (await glass()).filter).not.toBe(initial.filter);
  const shared = await glass();
  expect(shared.background).toContain("gradient");
  expect(shared).not.toEqual(initial);
  await page.goto("/work/tta-shop");
  await expect.poll(glass).toEqual(shared);
  if (info.project.name === "Chrome mobile") {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("navigation", { name: "Main navigation" });
    await expect(menu).toBeVisible();
    expect(await menu.evaluate((el) => getComputedStyle(el).backdropFilter)).toBe(shared.filter);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  }

  const home = header.getByRole("link", { name: "Aditto, home" });
  const word = home.locator(".brand-word");
  await expect(word).toHaveCSS("mask-composite", /^subtract(?:, subtract)?$/);
  await word.click();
  await expect(page).toHaveURL(/\/#top$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.locator("#about").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  await home.locator(".brand-mark").click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(header).toHaveAttribute("data-hero-glass", "true");
  await expect.poll(glass).toEqual(initial);
});

test("desktop WebGL scene renders, responds and switches project textures", async ({ page }, info) => {
  test.skip(info.project.name !== "Edge WebGL");
  test.setTimeout(125000);
  const shaderErrors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error" && /shader|webgl|GL_INVALID/i.test(message.text())) shaderErrors.push(message.text()); });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hero = page.locator(".hero-art");
  await expect(hero.locator(".hero-still")).toBeVisible();
  await expect(hero.locator("canvas")).toHaveCount(0);
  const toggle = page.getByRole("button", { name: "Explore in 3D" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(hero.locator('[data-webgl="ready"]')).toBeAttached({ timeout: 30000 });
  await expect(toggle).toHaveCount(0);
  const clip = { x: 646, y: 174, width: 330, height: 300 };
  await page.waitForTimeout(950);
  const before = await page.screenshot({ clip });
  await page.mouse.move(954, 290);
  await page.waitForTimeout(950);
  expect(before.equals(await page.screenshot({ clip }))).toBe(false);
  await page.getByRole("button", { name: "Still image" }).click();
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await page.locator("#work").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  const screen = page.getByRole("tabpanel").locator('[data-stage="project"]');
  await expect(screen).toHaveAttribute("data-webgl", "ready", { timeout: 30000 });
  await expect(screen).toHaveAttribute("data-preview", "scroll", { timeout: 20000 });
  const toolbar = screen.locator(".stage-toolbar");
  await expect(toolbar.getByRole("button", { name: "Pause preview" })).toBeVisible();
  expect(await screen.evaluate((stage) => {
    const viewport = stage.querySelector(".stage-viewport")!.getBoundingClientRect();
    const controls = stage.querySelector(".stage-toolbar")!.getBoundingClientRect();
    return controls.top >= viewport.bottom;
  })).toBe(true);
  const recording = screen.locator("video");
  await expect(recording).toHaveCount(0);
  const storefront = screen.locator(".monitor-storefront");
  const shopStrip = storefront.locator(".monitor-scroll");
  const shopIntro = storefront.locator(".monitor-storefront-intro");
  await screen.getByRole("button", { name: "Pause preview" }).click();
  await expect(shopStrip).toHaveCSS("animation-play-state", "paused");
  await expect(shopIntro).toHaveCSS("animation-play-state", "paused");
  const tour = await storefront.evaluate((el) => {
    const strip = el.querySelector(".monitor-scroll")!;
    const intro = el.querySelector(".monitor-storefront-intro")!;
    const header = el.querySelector<HTMLImageElement>(".monitor-storefront-header")!;
    const animation = strip.getAnimations()[0];
    const at = (time: number) => {
      animation.currentTime = time;
      return new DOMMatrixReadOnly(getComputedStyle(strip).transform).m42;
    };
    const opening = at(0);
    const headerTop = header.getBoundingClientRect().top;
    const samples = Array.from({ length: 121 }, (_, index) => at(5000 + index * 1000 / 120));
    const loop = at(18000);
    intro.getAnimations()[0].currentTime = 2400;
    const introOpacity = Number(getComputedStyle(intro).opacity);
    intro.getAnimations()[0].currentTime = 0;
    animation.currentTime = 0;
    return {
      pinned: header.getBoundingClientRect().top === headerTop,
      headerReady: header.naturalWidth > 0,
      playsIntro: introOpacity === 1,
      seamless: opening === loop,
      smooth: samples.every((value, index) => index === 0 || value < samples[index - 1]),
    };
  });
  expect(tour).toEqual({ pinned: true, headerReady: true, playsIntro: true, seamless: true, smooth: true });
  await screen.getByRole("button", { name: "Play preview" }).click();
  await expect(shopStrip).toHaveCSS("animation-play-state", "running");
  await expect(shopIntro).toHaveCSS("animation-play-state", "running");
  let releaseCapture!: () => void;
  const delayedCapture = new Promise<void>((resolve) => { releaseCapture = resolve; });
  await page.route("**/previews/jump-and-play.webp", async (route) => {
    await delayedCapture;
    await route.continue();
  });
  try {
    await page.getByRole("tab", { name: "Jump & Play" }).click();
    await expect(page.getByRole("tabpanel").getByRole("heading")).toHaveText("Jump & Play");
    await expect(screen).toHaveAttribute("data-webgl", "ready", { timeout: 30000 });
    await expect(screen).toHaveAttribute("data-preview", "poster");
    await expect(screen.getByRole("button", { name: "Pause preview" })).toHaveCount(0);
    await expect(recording).toHaveCount(0);
  } finally {
    releaseCapture();
  }
  await expect(screen).toHaveAttribute("data-preview", "scroll");
  await screen.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const strip = screen.locator(".monitor-scroll");
  await expect(strip).toHaveCSS("animation-play-state", "running");
  await expect.poll(() => strip.evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m42), { timeout: 12000 }).toBeLessThan(-1);
  await screen.getByRole("button", { name: "Pause preview" }).click();
  await expect(strip).toHaveCSS("animation-play-state", "paused");
  await screen.getByRole("button", { name: "Play preview" }).click();
  await expect(strip).toHaveCSS("animation-play-state", "running");
  await screen.getByRole("button", { name: "Use still project frame" }).click();
  await expect(screen.locator("canvas")).toHaveCount(0);
  expect(shaderErrors).toEqual([]);
});

test("desktop WebGL scene uses the original TTA Shop recording if the new capture fails", async ({ page }, info) => {
  test.skip(info.project.name !== "Edge WebGL");
  await page.route("**/previews/tta-walkthrough.webp", (route) => route.abort());
  await page.goto("/work/tta-shop", { waitUntil: "domcontentloaded" });
  const stage = page.locator(".case-cover [data-stage]");
  await stage.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(stage).toHaveAttribute("data-preview", "video", { timeout: 30000 });
  await expect.poll(() => stage.locator("video").evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
});

test("unsupported WebGL keeps content and navigation available", async ({ page }, info) => {
  test.skip(info.project.name !== "Edge desktop");
  await page.addInitScript(() => Object.defineProperty(window, "WebGL2RenderingContext", { value: undefined }));
  await page.goto("/");
  await expect(page.locator(".hero-still")).toBeVisible();
  await expect(page.getByRole("button", { name: "Explore in 3D" })).toHaveCount(0);
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/#work$/);
});

test("WCAG automated checks on homepage, archive and case study", async ({ page }, info) => {
  test.skip(info.project.name !== "Edge desktop" && info.project.name !== "WebKit mobile");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/work", "/work/tta-shop"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const report = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(report.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })), path).toEqual([]);
  }
});

test("every case route and the inquiry endpoint respond", async ({ request }, info) => {
  test.skip(info.project.name !== "Edge desktop");
  await Promise.all(projects.map(async (project) => {
    const response = await request.get("/work/" + project.slug);
    expect(response.ok(), project.slug).toBe(true);
  }));
  expect((await request.post("/api/contact", { data: { email: "bad" } })).status()).toBe(400);
  expect((await request.post("/api/contact", { data: { message: "a".repeat(12000) } })).status()).toBe(413);
  const good = await request.post("/api/contact", { data: {
    name: "Test Visitor", email: "test@example.com", type: "Web application", budget: "Still deciding",
    message: "I am testing this inquiry as part of the portfolio build.", company: "",
  } });
  expect(good.status()).toBe(503);
  expect((await request.get("/sitemap.xml")).ok()).toBe(true);
});
