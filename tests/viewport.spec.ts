import { expect, test } from "@playwright/test";

for (const width of [360, 768, 1440]) {
  test(`${width}px hero stays within viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Websites worth visiting. Software worth using." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Start a project" })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    if (width < 1100) {
      const imageBelowCopy = await page.evaluate(() =>
        document.querySelector(".hero-art")!.getBoundingClientRect().top >=
        document.querySelector(".hero-content")!.getBoundingClientRect().bottom
      );
      expect(imageBelowCopy).toBe(true);
    }
    if (width === 360) {
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.click();
      await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    }
    await page.waitForTimeout(2200);
    await page.screenshot({ path: `test-results/hero-${width}.png`, fullPage: true });
  });
}

test("reduced motion keeps copy visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Websites worth visiting. Software worth using." })).toBeVisible();
});

test("copy remains visible when JavaScript is disabled", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 900 } });
  const page = await context.newPage();
  await page.goto("http://localhost:3000/");
  await expect(page.getByRole("heading", { name: "Websites worth visiting. Software worth using." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Start a project" })).toBeVisible();
  await context.close();
});

test("supplied hero image has no overlay or filter", async ({ page }) => {
  await page.goto("/");
  const image = page.locator(".hero-art-image");
  await expect(image).toBeVisible();
  const result = await image.evaluate((element) => ({
    src: (element as HTMLImageElement).currentSrc,
    filter: getComputedStyle(element).filter,
    background: getComputedStyle(document.querySelector(".hero-shell")!).backgroundImage,
  }));
  expect(result.src).toContain("hero-background.png");
  expect(result.filter).toBe("none");
  expect(result.background).toBe("none");
});

for (const [width, height] of [[1920, 940], [1440, 900], [1366, 650]]) {
  test(`${width}×${height} headline and buttons fit`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const layout = await page.evaluate(() => {
      const heading = document.querySelector(".headline-line")!;
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const lineTops = new Set<number>();
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          if (rect.width) lineTops.add(Math.round(rect.top));
        }
      }
      return {
        lines: lineTops.size,
        heroBottom: document.querySelector(".hero-shell")!.getBoundingClientRect().bottom,
        headerHeight: document.querySelector(".site-header")!.getBoundingClientRect().height,
        heroHeight: document.querySelector(".hero-content")!.getBoundingClientRect().height,
        copyWidth: document.querySelector(".hero-copy")!.getBoundingClientRect().width,
        imageLeft: document.querySelector(".hero-art-image")!.getBoundingClientRect().left,
        imageWidth: document.querySelector(".hero-art-image")!.getBoundingClientRect().width,
        textRight: Math.max(...[...heading.childNodes].flatMap((node) => {
          const range = document.createRange();
          range.selectNodeContents(node);
          return [...range.getClientRects()].map((rect) => rect.right);
        })),
        buttonBottoms: [...document.querySelectorAll(".venom-slot, .hero-reveal .secondary-link")].map((link) => link.getBoundingClientRect().bottom),
      };
    });
    expect(layout.lines).toBeLessThanOrEqual(4);
    expect(layout.heroBottom).toBeLessThanOrEqual(height);
    expect(layout.headerHeight).toBe(62);
    expect(layout.heroHeight).toBe(height - 80);
    expect(layout.copyWidth).toBeCloseTo(Math.min(width * .43, 540), 0);
    expect(layout.textRight).toBeLessThan(layout.imageLeft + layout.imageWidth * 0.44);
    expect(layout.buttonBottoms).toHaveLength(2);
    for (const bottom of layout.buttonBottoms) expect(bottom).toBeLessThanOrEqual(height);
  });
}

for (const [width, height] of [[360, 800], [390, 844], [430, 932], [768, 1024], [820, 1180], [1024, 768], [1099, 800], [1100, 900], [1366, 650], [1920, 940], [1920, 1080]]) {
  test(String(width) + "×" + String(height) + " final hero layout", async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.waitForFunction(() => sessionStorage.getItem("briskfold-kinetic-played") === "1" && !document.documentElement.hasAttribute("data-hero-entrance"), undefined, { timeout: 8000 });
    const result = await page.evaluate(() => {
      const header = document.querySelector(".site-header")!.getBoundingClientRect();
      const hero = document.querySelector(".hero-content")!.getBoundingClientRect();
      const art = document.querySelector(".hero-art")!.getBoundingClientRect();
      const image = document.querySelector(".hero-art-image")!.getBoundingClientRect();
      const heading = document.querySelector(".hero-title")!;
      const imageElement = document.querySelector(".hero-art-image") as HTMLImageElement;
      const supporting = document.querySelector(".hero-copy > p")!;
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      let textRight = 0;
      while ((node = walker.nextNode())) {
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) textRight = Math.max(textRight, rect.right);
      }
      const square = innerWidth < 1100;
      const sourceWidth = square ? 941 : 1672;
      const scale = Math.max(image.width / sourceWidth, image.height / 941);
      const cropX = Math.max(0, sourceWidth * scale - image.width) * (innerWidth < 1100 ? 0.5 : 0.55);
      const cropY = Math.max(0, 941 * scale - image.height) * (square ? 0.49 : 0.5);
      const point = (x: number, y: number) => ({
        x: image.left + (square ? x - 650 : x) * scale - cropX,
        y: image.top + y * scale - cropY,
      });
      return {
        overflowX: document.documentElement.scrollWidth - innerWidth,
        heroBottom: document.querySelector(".hero-shell")!.getBoundingClientRect().bottom,
        header: header.toJSON(),
        hero: hero.toJSON(),
        art: art.toJSON(),
        imageSource: imageElement.currentSrc,
        imageFit: getComputedStyle(imageElement).objectFit,
        imagePosition: getComputedStyle(imageElement).objectPosition,
        headingSize: parseFloat(getComputedStyle(heading).fontSize),
        headingWrap: getComputedStyle(heading).textWrap,
        supportingSize: parseFloat(getComputedStyle(supporting).fontSize),
        copyLeft: document.querySelector(".hero-copy")!.getBoundingClientRect().left,
        headlineTop: heading.getBoundingClientRect().top,
        textRight,
        lineHeights: [...document.querySelectorAll("h1 .headline-line")].map((line) => line.getBoundingClientRect().height),
        lineHeight: parseFloat(getComputedStyle(heading).lineHeight),
        buttons: [...document.querySelectorAll(".venom-slot, .hero-reveal .secondary-link")].map((link) => link.getBoundingClientRect().toJSON()),
        firstMark: point(750, 350),
        boat: point(1300, 460),
        lastMark: point(1490, 550),
      };
    });
    expect(result.overflowX).toBeLessThanOrEqual(0);
    expect(result.buttons).toHaveLength(2);
    if (width < 768) {
      expect(result.header.height).toBe(56);
      expect(result.hero.top).toBe(68);
      expect(result.hero.height).toBeGreaterThan(0);
      expect(result.headlineTop - result.header.bottom).toBe(40);
      expect(result.copyLeft).toBe(28);
      expect(result.headingSize).toBeCloseTo(Math.min(56, Math.max(33.6, width * .0985)), 1);
      expect(result.lineHeight).toBeCloseTo(result.headingSize * 1.04, 1);
      expect(result.headingWrap).toBe("balance");
      expect(result.supportingSize).toBe(18);
      expect(result.buttons[0].width).toBe(width - 56);
      expect(result.buttons[0].height).toBeCloseTo(50, 1);
      expect(result.buttons[1].height).toBe(46);
      expect((result.buttons[1].left + result.buttons[1].right) / 2).toBeCloseTo(width / 2, 0);
      expect(result.art.top - result.buttons[1].bottom).toBeCloseTo(44, 1);
      expect(result.art.width).toBe(width);
      expect(result.art.height).toBe(Math.min(width, 440));
      expect(result.imageSource).toContain("hero-mobile.png");
      expect(result.imageFit).toBe("cover");
      expect(result.imagePosition).toBe("68% 50%");
      const scale = width / 941;
      const leftCorner = result.art.left + 100 * scale;
      const rightCorner = result.art.left + 840 * scale;
      const boat = result.art.left + 650 * scale;
      expect(leftCorner).toBeGreaterThan(result.art.left);
      expect(rightCorner).toBeLessThan(result.art.right);
      expect(boat).toBeGreaterThan(leftCorner);
      expect(boat).toBeLessThan(rightCorner);
      expect(Math.abs((leftCorner + rightCorner) / 2 - width / 2)).toBeLessThan(2);
    } else {
      expect(result.header.height).toBe(width >= 1100 ? 62 : 58);
      expect(result.hero.top).toBe(80);
      if (width >= 1100) {
        expect(result.hero.height).toBe(height - 80);
      } else {
        expect(result.imageSource).toContain("hero-mobile.png");
        expect(result.art.top).toBeLessThan(height * 0.65);
        expect(result.boat.y).toBeLessThan(height);
        expect(result.hero.bottom - result.buttons[0].bottom).toBeLessThanOrEqual(66);
      }
      for (const button of result.buttons) {
        expect(button.height).toBeGreaterThanOrEqual(48);
        expect(button.bottom).toBeLessThanOrEqual(height);
      }
      for (const mark of [result.firstMark, result.boat, result.lastMark]) {
        expect(mark.x).toBeGreaterThanOrEqual(0);
        expect(mark.x).toBeLessThanOrEqual(width);
        expect(mark.y).toBeGreaterThanOrEqual(result.art.top);
        expect(mark.y).toBeLessThanOrEqual(result.art.bottom);
      }
    }
    if (width >= 1100) {
      expect(result.heroBottom).toBeLessThanOrEqual(height);
      expect(result.art.top).toBe(80);
      expect(result.art.bottom).toBe(height);
      expect(result.lineHeights).toHaveLength(4);
      for (const lineHeight of result.lineHeights) expect(lineHeight).toBeLessThan(result.lineHeight * 1.1);
      expect(result.textRight).toBeLessThan(result.firstMark.x);
    } else {
      expect(result.art.top).toBeGreaterThanOrEqual(result.hero.bottom);
      await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
      await expect(menu).toBeFocused();
    }
    if (width < 768) await page.screenshot({ path: `test-results/hero-${width}x${height}.png`, fullPage: true });
  });
}

test("hero image is preloaded and optimized as WebP", async ({ page }) => {
  await page.goto("/");
  const image = page.locator(".hero-art-image");
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute("fetchpriority", "high");
  await expect(page.locator('link[rel="preload"][as="image"]')).toHaveCount(1);
  const src = await image.getAttribute("src");
  expect(src).toBeTruthy();
  const response = await page.request.get(new URL(src!, "http://localhost:3000").toString(), {
    headers: { Accept: "image/avif,image/webp,image/*,*/*;q=0.8" },
  });
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("image/webp");
});

test("hero grows around its glass panel on short and changing viewports", async ({ page }) => {
  for (const [width, height] of [[1100, 500], [1280, 500], [1440, 550], [1920, 600], [844, 390], [667, 375], [390, 800], [390, 640]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const bounds = await page.evaluate(() => {
      const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const shell = rect(".hero-shell");
      const copy = rect(".hero-copy");
      const panel = getComputedStyle(document.querySelector(".hero-copy")!, "::before");
      return {
        shellBottom: shell.bottom,
        panelTop: copy.top + parseFloat(panel.top),
        panelBottom: copy.bottom - parseFloat(panel.bottom),
        artBottom: rect(".hero-art").bottom,
        horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
      };
    });
    expect(bounds.horizontalOverflow, `${width}×${height}`).toBeLessThanOrEqual(0);
    expect(bounds.panelTop, `${width}×${height}`).toBeGreaterThanOrEqual(-1);
    expect(bounds.panelBottom, `${width}×${height}`).toBeLessThanOrEqual(bounds.shellBottom + 1);
    expect(bounds.artBottom, `${width}×${height}`).toBeLessThanOrEqual(bounds.shellBottom + 1);
  }
});
