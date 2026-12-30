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

test("primary CTA remains a working link with pointer motion enabled", async ({ page }) => {
  await page.goto("/");
  const cta = page.getByRole("link", { name: "Start a project" });
  await expect(cta).toHaveAttribute("href", "#contact");
  await expect(cta.locator("..")).toHaveCSS("transform", "none");
  const before = await cta.boundingBox();
  if (!before) throw new Error("The primary CTA is not visible");
  await page.mouse.move(before.x + before.width + 8, before.y + before.height / 2);
  await page.waitForTimeout(260);
  await expect(cta.locator("canvas")).toBeVisible();
  const canvasSize = await cta.locator("canvas").evaluate((element) => ({ width: (element as HTMLCanvasElement).width, height: (element as HTMLCanvasElement).height }));
  expect(canvasSize.width).toBeGreaterThan(before.width);
  expect(canvasSize.height).toBeGreaterThan(before.height);
  const after = await cta.boundingBox();
  expect(after).toEqual(before);
  await cta.click();
  await expect(page).toHaveURL(/#contact$/);
});
