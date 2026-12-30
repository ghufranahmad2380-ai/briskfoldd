import { expect, test } from "@playwright/test";

test("About comparison supports mode switching, dragging, and keyboard control", async ({ page }) => {
  await page.goto("/");
  const comparison = page.getByRole("figure", { name: "LYLIA Café design comparison" });
  await comparison.scrollIntoViewIfNeeded();
  const slider = comparison.getByRole("slider", { name: /Compare the layout study with the finished design/ });

  await comparison.getByRole("button", { name: "Layout study" }).click();
  await expect(slider).toHaveValue("100");
  await comparison.getByRole("button", { name: "Final design" }).click();
  await expect(slider).toHaveValue("0");
  await comparison.getByRole("button", { name: "Show phone design" }).click();
  await expect(comparison.locator("img")).toHaveAttribute("src", /lylia-mobile/);

  await slider.focus();
  await page.keyboard.press("Home");
  await expect(slider).toHaveValue("0");
  await page.keyboard.press("End");
  await expect(slider).toHaveValue("100");
  await comparison.getByRole("button", { name: "Compare" }).click();
  await expect(slider).toHaveValue("48");
});

test("header has no bar and the Venom CTA is a working link", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".desktop-nav")).toHaveCount(0);
  await expect(page.locator(".site-header")).toHaveCSS("backdrop-filter", "none");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  const cta = page.getByRole("link", { name: "Start a project" });
  await expect(cta).toHaveAttribute("href", "#contact");
  await expect(cta).toBeVisible();
  await cta.click();
  await expect(page).toHaveURL(/#contact$/);
});
