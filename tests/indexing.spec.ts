import { test, expect } from "@playwright/test";

const site = "https://www.briskfold.workers.dev/";
const routes = ["/", "/work/tasty-broasted", "/work/enquiry-tracker", "/work/lylia", "/work/matam-lahori", "/work/briskfold"];

test("robots and XML sitemap advertise only real public pages and their images", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const policy = await robots.text();
  expect(policy).toMatch(/User-Agent: \*\s+Allow: \/\s/i);
  expect(policy).toContain("Sitemap: " + site + "sitemap.xml");
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("xml");
  const xml = await response.text();
  const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  expect(pages.sort()).toEqual(routes.map(path => new URL(path, site).href).sort());
  const images = [...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(match => match[1]);
  expect(new Set(images).size).toBe(8);
  for (const image of new Set(images)) {
    expect(image.startsWith(site)).toBe(true);
    const result = await request.head(new URL(image).pathname);
    expect(result.status()).toBe(200);
    expect(result.headers()["content-type"]).toContain("image/");
  }
});

test("search engines can read every page and follow links without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"] ?? "").not.toContain("noindex");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).href).toBe(new URL(path, site).href);
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)["@graph"];
    expect(graph.map((item: { "@type": string }) => item["@type"])).toContain(path === "/" ? "Organization" : "CreativeWork");
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(title).toContain("Briskfold");
    expect(description).toBeTruthy();
    titles.add(title);
    descriptions.add(description!);
    if (path === "/") {
      for (const url of routes.slice(1)) await expect(page.locator(`#work a[href="${url}"]`)).toBeVisible();
      await expect(page.locator("#contact-name")).toBeDisabled();
    }
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
  for (const path of ["/missing", "/work/missing"]) {
    const result = await page.goto(path);
    expect(result?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  }
  await page.close();
});

test("all demo filters stay in view on narrow phones", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Try the demo" }).click();
  const filters = page.getByRole("group", { name: "Filter enquiries by status" });
  for (const width of [320, 360, 381, 390, 414, 430, 520, 521, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(filters.getByRole("button")).toHaveCount(4);
    const fits = await filters.evaluate(group => {
      const bounds = group.getBoundingClientRect();
      return group.scrollWidth <= group.clientWidth && [...group.querySelectorAll("button")].every(button => {
        const rect = button.getBoundingClientRect();
        return rect.width > 0 && rect.left >= bounds.left && rect.right <= bounds.right && rect.height >= 44 && button.scrollWidth <= button.clientWidth;
      });
    });
    expect(fits, String(width)).toBe(true);
  }
  await filters.getByRole("button", { name: "Completed 1" }).click();
  await expect(page.locator("#enquiry-demo select")).toHaveCount(1);
});

test("each viewport requests a single, correctly sized hero source", async ({ browser, baseURL }) => {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 900 } });
    const sources: string[] = [];
    page.on("request", req => {
      const image = new URL(req.url()).searchParams.get("url");
      if (image?.startsWith("/hero-")) sources.push(image);
    });
    await page.goto("/");
    await page.locator(".hero-art-image").evaluate(img => (img as HTMLImageElement).decode());
    expect(sources).toEqual([width < 1100 ? "/hero-mobile.png" : "/hero-background.png"]);
    await page.close();
  }
});

test("project pages fit phones and send visitors back to the enquiry section", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of routes.slice(1)) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, path + " at " + width).toBe(0);
      await expect(page.getByRole("link", { name: "Discuss a similar project" })).toHaveAttribute("href", "/#contact");
    }
  }
  await page.getByRole("link", { name: "Discuss a similar project" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
});
