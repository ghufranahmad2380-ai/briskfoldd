import { expect, test } from "@playwright/test";

test("the first headline line enters its mask during the opening 0.8 seconds", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => sessionStorage.setItem("briskfold-preloader-played", "1"));
  await page.clock.install();
  await page.clock.pauseAt(Date.now() + 10_000);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (await page.evaluate(() => document.documentElement.dataset.heroEntrance === "running")) break;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  const position = () => page.locator("h1 .headline-line").first().evaluate((line) => ({
    top: line.getBoundingClientRect().top,
    maskTop: line.parentElement!.getBoundingClientRect().top,
  }));
  const start = await position();
  expect(start.top).toBeGreaterThan(start.maskTop + 30);
  await page.clock.runFor(300);
  const middle = await position();
  expect(middle.top).toBeLessThan(start.top - 20);
  await page.clock.runFor(500);
  const settled = await position();
  expect(Math.abs(settled.top - settled.maskTop)).toBeLessThan(1);
});

test("kinetic headline plays once with one H1 and matching masked copies", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const title = page.getByRole("heading", { level: 1, name: "Websites worth visiting. Software worth using." });
  await expect(title).toBeVisible();
  await expect(page.locator("h1")).toHaveCount(1);
  const viewport = page.locator(".kinetic-viewport");
  await expect(viewport).toHaveAttribute("aria-hidden", "true");
  await expect(viewport.locator(".kinetic-copy")).toHaveCount(4);
  const metrics = await page.evaluate(() => {
    const title = document.querySelector<HTMLElement>("h1.hero-title")!;
    const copy = document.querySelector<HTMLElement>(".kinetic-copy")!;
    const stage = document.querySelector<HTMLElement>(".headline-stage")!;
    const paragraph = document.querySelector<HTMLElement>(".hero-copy > p")!;
    return {
      sameFont: getComputedStyle(title).font === getComputedStyle(copy).font,
      sameSpacing: getComputedStyle(title).letterSpacing === getComputedStyle(copy).letterSpacing,
      stageBottom: stage.getBoundingClientRect().bottom,
      paragraphTop: paragraph.getBoundingClientRect().top,
    };
  });
  expect(metrics.sameFont).toBe(true);
  expect(metrics.sameSpacing).toBe(true);
  expect(metrics.stageBottom).toBeLessThan(metrics.paragraphTop);
  await expect(page.getByRole("link", { name: "Start a project" })).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-hero-entrance", "pending", { timeout: 8000 });
  await expect(viewport).toBeHidden();
  await expect(title).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-hero-entrance", "pending");
  await expect(viewport).toBeHidden();
  await expect(title).toBeVisible();
});

test("reduced motion and no JavaScript keep the final headline readable", async ({ page, browser }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".kinetic-viewport")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await context.newPage();
  await staticPage.goto("http://localhost:3000/");
  await expect(staticPage.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(staticPage.locator(".kinetic-viewport")).toBeHidden();
  await context.close();
});

test("the primary CTA works during the kinetic entrance", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".kinetic-copy")).toHaveCount(4);
  await page.getByRole("link", { name: "Start a project" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator(".kinetic-viewport")).toBeHidden();
});
