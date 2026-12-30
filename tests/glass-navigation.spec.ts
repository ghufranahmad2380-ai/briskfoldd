import { expect, test } from "@playwright/test";

test("full-screen menu traps focus, locks background, and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.locator("[data-floating-menu]");
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  await expect(dialog).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(trigger).toHaveAccessibleName("Close menu");
  await expect(dialog.getByRole("link", { name: /Home/ })).toBeFocused();
  expect(await page.locator("main").evaluate((element) => (element as HTMLElement).inert)).toBe(true);
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await page.waitForTimeout(1100);
  await page.keyboard.press("Shift+Tab");
  await expect(trigger).toBeFocused();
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
  await page.getByRole("button", { name: "Close menu" }).click();
  await cta.click();
  await expect(page).toHaveURL(/#contact$/);
});

test("one fixed menu stays available and adapts across sections and project pages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator("[data-floating-menu]");
  await expect(menu).toHaveCount(1);
  await expect(menu).toHaveCSS("position", "fixed");
  const top = (await menu.boundingBox())!.y;
  for (const [section, tone] of [["#work", "light"], ["#services", "dark"], ["#about", "light"], ["#faq", "dark"], ["#contact", "light"]] as const) {
    await page.locator(section).evaluate((element) => element.scrollIntoView({ block: "start", behavior: "instant" }));
    await expect(menu).toHaveAttribute("data-tone", tone);
    expect((await menu.boundingBox())!.y).toBeCloseTo(top, 0);
  }
  await page.goto("/work/tasty-broasted");
  await expect(menu).toHaveCount(1);
  await page.locator("footer").evaluate((element) => element.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
});

test("curtains fully cover same-page navigation before revealing the destination", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Full screen navigation" });
  const target = menu.getByRole("link", { name: /FAQ/ });
  await page.evaluate(() => {
    const sample = () => {
      const element = document.querySelector("[data-navigation-curtain]");
      if (element) {
        const left = element.querySelector('[data-curtain-panel="left"]')!.getBoundingClientRect();
        const right = element.querySelector('[data-curtain-panel="right"]')!.getBoundingClientRect();
        if (left.right >= innerWidth / 2 && right.left <= innerWidth / 2) document.documentElement.dataset.curtainCovered = "true";
      }
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await target.click();
  const curtain = page.locator("[data-navigation-curtain]");
  await expect(curtain).toBeVisible();
  await expect(page).toHaveURL(/#faq$/);
  await expect(curtain).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute("data-curtain-covered", "true");
  await expect(page.locator("#faq")).toBeFocused();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("curtain navigates from a project page and contact labels hide addresses", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/tasty-broasted");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  await expect(dialog.getByRole("link", { name: "Email us" })).toHaveAttribute("href", "mailto:briskfold@gmail.com");
  await expect(dialog.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/966581420556/);
  await expect(dialog).not.toContainText("briskfold@gmail.com");
  await expect(dialog).not.toContainText("+966 58 142 0556");
  await dialog.getByRole("link", { name: /Contact/ }).click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator("[data-navigation-curtain]")).toHaveCount(0);
  await expect(page.locator("#contact")).toBeFocused();
  const footer = page.locator("footer");
  await expect(page.locator("#contact").getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/966581420556/);
  await expect(page.locator("#contact").getByRole("link", { name: "Email us" })).toHaveAttribute("href", "mailto:briskfold@gmail.com");
  await expect(footer.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
  await expect(footer.getByRole("link", { name: "WhatsApp" })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Email us" })).toHaveCount(0);
  await expect(footer).not.toContainText("briskfold@gmail.com");
  await expect(footer).not.toContainText("+966 58 142 0556");
  await page.goBack();
  await expect(page).toHaveURL(/\/work\/tasty-broasted$/);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

test("reduced motion moves immediately without mounting curtains", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Full screen navigation" }).getByRole("link", { name: /Process/ }).click();
  await expect(page).toHaveURL(/#process$/);
  await expect(page.locator("#process")).toBeFocused();
  await expect(page.locator("[data-navigation-curtain]")).toHaveCount(0);
});
