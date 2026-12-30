import { expect, test } from "@playwright/test";

const viewports = [
  [320, 568], [360, 800], [375, 812], [390, 844], [414, 896], [430, 932],
  [767, 900], [768, 1024], [820, 1180], [1024, 768], [1099, 800], [1100, 800],
  [1280, 720], [1366, 650], [1366, 768], [1440, 900], [1536, 864], [1920, 1080],
] as const;

test("page stays readable across required viewports and breakpoints", async ({ page }) => {
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Websites worth visiting. Software worth using." })).toBeVisible();
    const result = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      h1: document.querySelectorAll("h1").length,
      main: document.querySelectorAll("main").length,
      heroImageLoaded: (document.querySelector(".hero-art-image") as HTMLImageElement).naturalWidth > 0,
      headingsClipped: [...document.querySelectorAll("h1,h2")].some((heading) => {
        const rect = heading.getBoundingClientRect();
        return rect.left < -1 || rect.right > innerWidth + 1;
      }),
    }));
    expect(result, `${width}×${height}`).toMatchObject({ overflow: 0, h1: 1, main: 1, heroImageLoaded: true, headingsClipped: false });
  }
});

test("navigation and portfolio classification remain accurate", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => sessionStorage.setItem("briskfold-preloader-played", "1"));
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("navigation", { name: "Full screen navigation" }).getByRole("link", { name: /Selected Work/ }).click();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
  expect(new URL(page.url()).hash).toBe("#work");
  const work = page.locator("#work");
  await expect(work.locator("article").first().getByRole("heading", { name: "Tasty Broasted" })).toBeVisible();
  await expect(work.getByText("Commissioned client project")).toHaveCount(1);
  await expect(work.getByText("Independent concept", { exact: true })).toHaveCount(2);
  await expect(work.getByRole("link", { name: /Visit website/ })).toHaveAttribute("href", "https://tastybroasted.vercel.app");
  await expect(work.getByRole("link", { name: /Discuss a similar project/ })).toHaveAttribute("href", "#contact");
});

test("Enquiry Tracker filters, updates, resets and closes without submissions", async ({ page }) => {
  const posts: string[] = [];
  page.on("request", (request) => { if (request.method() === "POST") posts.push(request.url()); });
  await page.goto("/");
  await page.getByRole("button", { name: "Try the demo" }).click();
  const demo = page.getByRole("region", { name: "Enquiry Tracker interactive demo" });
  await expect(demo).toBeVisible();
  await demo.getByRole("button", { name: "Follow-up 2" }).click();
  await expect(demo.locator("select")).toHaveCount(2);
  await demo.getByRole("button", { name: "All 5" }).click();
  for (let index = 0; index < 5; index++) await demo.locator("select").nth(index).selectOption("Completed");
  await expect(demo.getByRole("button", { name: "New 0" })).toBeVisible();
  await demo.getByRole("button", { name: "New 0" }).click();
  await expect(demo.getByText("No new enquiries.")).toBeVisible();
  await demo.getByRole("button", { name: "Reset demo" }).click();
  await expect(demo.getByRole("button", { name: "All 5" })).toHaveAttribute("aria-pressed", "true");
  await expect(demo.getByRole("button", { name: "New 2" })).toBeVisible();
  await demo.focus();
  await page.keyboard.press("Escape");
  await expect(demo).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Try the demo" })).toBeFocused();
  expect(posts).toEqual([]);
});

test("Services and FAQ work by keyboard and remain readable without JavaScript", async ({ page, browser }) => {
  await page.goto("/");
  const services = page.locator("#services h3 button");
  await expect(services.nth(1)).toHaveAttribute("aria-expanded", "false");
  await services.nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(services.nth(1)).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowDown");
  await expect(services.nth(2)).toBeFocused();
  await expect(services.nth(2)).toHaveAttribute("aria-expanded", "true");
  const questions = page.locator("#faq button[aria-expanded]");
  await expect(questions).toHaveCount(7);
  await questions.first().focus();
  await page.keyboard.press("Enter");
  await expect(questions.first()).toHaveAttribute("aria-expanded", "true");
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await noJs.newPage();
  await staticPage.goto("http://localhost:3000/");
  for (const index of [0, 1, 2]) await expect(staticPage.locator(`#service-content-${index}`)).toBeVisible();
  await expect(staticPage.locator("#faq-answer-cost")).toBeVisible();
  await noJs.close();
});

test("contact form validates, preserves failed text and only reports confirmed success", async ({ page }) => {
  let calls = 0;
  let lastPayload: Record<string, unknown> = {};
  await page.route("https://api.web3forms.com/submit", async (route) => {
    calls++;
    lastPayload = JSON.parse(route.request().postData() ?? "{}");
    await new Promise((resolve) => setTimeout(resolve, 150));
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: calls > 1 }) });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await page.locator("#contact-name").fill("Sample Visitor");
  await page.locator("#contact-email").fill("wrong-email");
  await page.locator("#contact-message").fill("سطر أول\nSecond & #");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await page.locator("#contact-email").fill("sample@example.com");
  await page.locator("#contact-phone").fill("+966 500000000");
  await page.locator("#contact-business").fill("مقهى & Co #1");
  await page.locator("#contact-service").selectOption("Business tool");
  await expect(page.locator("#contact-message")).toHaveAttribute("maxlength", "800");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("button", { name: "Sending…" })).toBeVisible();
  await expect(page.getByText("We couldn't email your enquiry.")).toBeVisible();
  await expect(page.locator("#contact-message")).toHaveValue("سطر أول\nSecond & #");
  await expect(page.getByRole("link", { name: "Email us instead" })).toHaveAttribute("href", "mailto:briskfold@gmail.com");
  const whatsappHref = await page.getByRole("link", { name: "Send on WhatsApp" }).getAttribute("href");
  const whatsappText = new URL(whatsappHref!).searchParams.get("text")!;
  for (const part of ["Sample Visitor", "sample@example.com", "+966 500000000", "مقهى & Co #1", "Business tool", "سطر أول\nSecond & #"]) expect(whatsappText).toContain(part);
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Your enquiry has been emailed.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Email sent" })).toBeDisabled();
  expect(calls).toBe(2);
  expect(lastPayload).toMatchObject({ name: "Sample Visitor", email: "sample@example.com", phone: "+966 500000000", "Business name": "مقهى & Co #1", service: "Business tool", message: "سطر أول\nSecond & #", replyto: "sample@example.com" });
  expect(typeof lastPayload.access_key).toBe("string");
});

test("reduced motion keeps content visible and disables scroll animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Websites worth visiting. Software worth using." })).toBeVisible();
  const styles = await page.evaluate(() => ({
    heroFilter: getComputedStyle(document.querySelector(".hero-art-image")!).filter,
    processAnimation: getComputedStyle(document.querySelector("#process li")!, "::after").animationName,
    serviceAnimation: getComputedStyle(document.querySelector("#services svg")!).animationName,
  }));
  expect(styles).toEqual({ heroFilter: "none", processAnimation: "none", serviceAnimation: "none" });
});

test("mobile contact actions and fixed menu keep their destinations and hit areas", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open menu" });
  for (const section of ["#top", "#services", "#contact"]) {
    await page.locator(section).scrollIntoViewIfNeeded();
    const box = await menu.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeCloseTo(330, 0);
    expect(box!.y).toBeCloseTo(16, 0);
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  const links = page.locator("#contact");
  const whatsapp = links.getByRole("link", { name: "WhatsApp", exact: true });
  const email = links.getByRole("link", { name: "Email us", exact: true });
  await expect(whatsapp).toHaveAttribute("href", "https://wa.me/966581420556?text=Hello%20Briskfold%2C%20I%20would%20like%20to%20discuss%20a%20project.");
  await expect(email).toHaveAttribute("href", "mailto:briskfold@gmail.com");
  await expect(whatsapp.locator("svg")).toBeVisible();
  await expect(email.locator("svg")).toBeVisible();
  await expect(page.locator("#contact")).not.toContainText("+966 58 142 0556");
  await expect(page.locator("#contact")).not.toContainText("briskfold@gmail.com");
  await expect(whatsapp).toHaveCSS("min-height", "52px");
  await expect(email).toHaveCSS("min-height", "52px");
});
