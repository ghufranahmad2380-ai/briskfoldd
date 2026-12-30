import { expect, test } from "@playwright/test";

test("full-screen menu traps focus, locks background, and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  await expect(dialog).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(dialog.getByRole("button", { name: "Close menu" })).toBeFocused();
  expect(await page.locator("main").evaluate((element) => (element as HTMLElement).inert)).toBe(true);
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await page.waitForTimeout(1100);
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: /WhatsApp/ })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  expect(await page.locator("main").evaluate((element) => (element as HTMLElement).inert)).toBe(false);
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("menu navigation preserves hashes, focus, and browser history", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Full screen navigation" }).getByRole("link", { name: /Selected Work/ }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator("#work")).toBeFocused();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
  await page.goBack();
  await expect(page).toHaveURL("http://localhost:3000/");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(100);
});

test("case-study navigation reaches home on a short phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/work/tasty-broasted");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: /Contact/ }).click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator("#contact")).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
});

test("reduced motion keeps navigation and CTA functional", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const cta = page.getByRole("link", { name: "Start a project" });
  await expect(cta).not.toHaveAttribute("data-webgl", "ready");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
  await page.getByRole("dialog", { name: "Site navigation" }).getByRole("button", { name: "Close menu" }).click();
  await cta.click();
  await expect(page).toHaveURL(/#contact$/);
});
