import { expect, test } from "@playwright/test";

test("kinetic headline plays once, keeps one semantic H1, and removes decorative rows", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const title = page.getByRole("heading", { level: 1, name: "Websites worth visiting. Software worth using." });
  await expect(title).toBeVisible();
  await expect(page.locator("h1")).toHaveCount(1);
  const field = page.locator(".kinetic-field");
  await expect(field).toHaveCount(1);
  await expect(field).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("link", { name: "Start a project" })).toBeVisible();
  await expect(field).toHaveCount(0, { timeout: 8000 });
  await expect(title).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await page.reload();
  await expect(page.locator(".kinetic-field")).toHaveCount(0);
  await expect(title).toBeVisible();
});

test("reduced motion and no JavaScript keep the final headline readable", async ({ page, browser }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".kinetic-field")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await context.newPage();
  await staticPage.goto("http://localhost:3000/");
  await expect(staticPage.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(staticPage.locator(".kinetic-field")).toHaveCount(0);
  await context.close();
});

test("the primary CTA works during the kinetic entrance", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".kinetic-field")).toHaveCount(1);
  await page.getByRole("link", { name: "Start a project" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator(".kinetic-field")).toHaveCount(0);
});
