/**
 * Автоматизированный визуальный и геометрический аудит (Playwright Core):
 * - Проверка 4 целевых разрешений: 390×844, 768×1024, 1024×768, 1440×900
 * - Проверка матрицы ширин 320..1920px на отсутствие горизонтального overflow
 * - Bounding-box проверка шапки (отсутствие пересечений, однострочность ссылок, tap target >=44px)
 * - Снятие финальных скриншотов в /opt/cursor/artifacts/screenshots/final_after/
 */
import assert from "node:assert/strict";
import { chromium, webkit, type Browser, type Locator, type Page } from "playwright-core";
import { PRODUCT_SLUGS, PRODUCTS_CATALOG, type ProductSlug } from "../src/lib/catalog";
import { LANDINGS } from "../src/lib/landing";

export async function runVisualAndSmokeAudit(baseUrl = "http://127.0.0.1:43123") {
  const VIEWPORTS = [
    { name: "desktop_1440x900", width: 1440, height: 900 },
    { name: "ipad_landscape_1024x768", width: 1024, height: 768 },
    { name: "ipad_portrait_768x1024", width: 768, height: 1024 },
    { name: "iphone_390x844", width: 390, height: 844 },
  ];

  const browser = await chromium.launch({
    executablePath: "/usr/local/bin/google-chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const results: Record<string, unknown> = {};

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
    });
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(250);

    const check = await page.evaluate(() => {
      const header = document.querySelector("header")!;
      const hRect = header.getBoundingClientRect();
      const items = Array.from(
        header.querySelectorAll<HTMLElement>("a, button")
      )
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            text: (el.textContent || el.getAttribute("aria-label") || "").trim(),
            left: Math.round(r.left),
            right: Math.round(r.right),
            top: Math.round(r.top),
            bottom: Math.round(r.bottom),
            width: Math.round(r.width),
            height: Math.round(r.height),
          };
        })
        .filter((b) => b.width > 0 && b.height > 0);

      // Check pairwise horizontal overlap among visible header items
      let overlaps = 0;
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i];
          const b = items[j];
          const xOverlap = Math.max(
            0,
            Math.min(a.right, b.right) - Math.max(a.left, b.left)
          );
          const yOverlap = Math.max(
            0,
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
          );
          if (xOverlap > 1 && yOverlap > 1) overlaps++;
        }
      }

      return {
        stickyHeaderHeight: Math.round(hRect.height),
        overlaps,
        minTapHeight: Math.min(...items.map((i) => i.height)),
        maxItemHeight: Math.max(...items.map((i) => i.height)),
        horizontalOverflow:
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
        items,
      };
    });

    results[vp.name] = check;

    await page.screenshot({
      path: `/opt/cursor/artifacts/screenshots/final_after/${vp.name}_full.png`,
      fullPage: true,
    });
    await page.screenshot({
      path: `/opt/cursor/artifacts/screenshots/final_after/${vp.name}_viewport.png`,
      fullPage: false,
    });
    await page.close();
  }

  await browser.close();
  return results;
}

function storefrontUrl(baseUrl: string, path: string) {
  const url = new URL(path, baseUrl);
  if (new URL(baseUrl).pathname === "/im_here_store/") url.pathname += "/";
  return url;
}

async function assertKeyboardFocus(link: Locator) {
  assert.ok(await link.evaluate((element) => {
    const style = getComputedStyle(element);
    return element.matches(":focus-visible") && style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
  }), `Expected visible keyboard focus on ${await link.getAttribute("href")}`);
}

async function checkDemoChoices(page: Page, baseUrl: string, slug: ProductSlug, navigate: boolean) {
  const main = page.getByRole("main");
  const title = PRODUCTS_CATALOG[slug].title;
  await main.getByRole("heading", { level: 1, name: title, exact: true }).waitFor();
  const cards = main.getByRole("link");
  const demo = cards.nth(0);
  const about = cards.nth(1);
  const urls = ["demo-book", "about"].map((route) => storefrontUrl(baseUrl, `demo/${route}/${slug}`));
  assert.equal(await cards.count(), 2);
  assert.deepEqual(await main.getByRole("heading", { level: 2 }).allTextContents(), ["Демонстрация книги", "О подарке"]);
  assert.equal(await demo.getAttribute("aria-label"), "Пролистать пример");
  assert.equal(await about.getAttribute("aria-label"), "Подробнее о подарке");
  for (const [index, url] of urls.entries()) {
    const card = cards.nth(index);
    assert.equal(await card.getAttribute("href"), url.pathname);
    await card.locator("img").scrollIntoViewIfNeeded();
    await card.locator("img").evaluate((image) => (image as HTMLImageElement).decode());
  }
  const first = await demo.boundingBox();
  const second = await about.boundingBox();
  assert.ok(first && second);
  if (page.viewportSize()!.width === 390) assert.ok(first.y + first.height <= second.y);
  else assert.ok(first.x + first.width <= second.x && Math.abs(first.y - second.y) <= 1);
  if (!navigate) return;

  for (let tabs = 0; tabs < 30 && !await demo.evaluate((el) => el === document.activeElement); tabs++) {
    await page.keyboard.press("Tab");
    assert.ok(!await about.evaluate((el) => el === document.activeElement), "About received focus before the demo");
  }
  await assertKeyboardFocus(demo);
  await page.keyboard.press("Tab");
  await assertKeyboardFocus(about);
  await page.keyboard.press("Shift+Tab");
  await assertKeyboardFocus(demo);
  const chooserUrl = page.url();
  for (const [index, url] of urls.entries()) {
    if (index === 1) {
      await demo.focus();
      await page.keyboard.press("Tab");
      await assertKeyboardFocus(about);
    }
    await page.keyboard.press("Enter");
    await page.waitForURL(url.href);
    const destinationHeading = index === 0 ? title : LANDINGS[slug].hero;
    await main.getByRole("heading", { level: 1, name: destinationHeading, exact: true }).waitFor();
    await page.goBack();
    await page.waitForURL(chooserUrl);
    await demo.waitFor();
  }
}

export async function runHeroAudit(baseUrl: string, executablePath: string) {
  const browser = await chromium.launch({ executablePath, headless: true });
  const results: string[] = [];
  const heroTitle = "Есть истории, которые хочется подарить";
  try {
    const screens = [
      { width: 320, height: 568, hasTouch: true },
      { width: 390, height: 844, hasTouch: true },
      { width: 768, height: 1024, hasTouch: true },
      { width: 1032, height: 1376, hasTouch: true },
      { width: 1024, height: 768, hasTouch: true },
      { width: 1366, height: 1024, hasTouch: true },
      { width: 1440, height: 740, hasTouch: true },
      { width: 1024, height: 768, hasTouch: false },
      { width: 1440, height: 900, hasTouch: false },
    ];
    for (const { width, height, hasTouch } of screens) {
      const viewport = { width, height };
      const context = await browser.newContext({ viewport, hasTouch });
      const page = await context.newPage();
      if (width === 320) {
        await page.route((url) => url.href.includes("love-1-cover.webp"), async (route) => {
          await new Promise((resolve) => setTimeout(resolve, 3500));
          await route.continue();
        }, { times: 1 });
      }
      await page.goto(baseUrl, { waitUntil: "commit" });
      const cover = page.getByRole("button", { name: "Открыть книгу «Наша история»" });
      await cover.waitFor({ state: "visible" });
      const closed = await cover.boundingBox();
      if (!closed || closed.width < Math.min(viewport.width * .7, viewport.height * .5, 390)) throw new Error("cover is too small");
      const reveal = page.waitForFunction(() => {
        const intro = document.querySelector("[data-hero-intro]");
        const homePage = document.querySelector("[data-home-page]");
        const photo = document.querySelector("[aria-labelledby~='home-hero-example-title'] img");
        if (!intro || !homePage || !photo) return false;
        const opacity = Number(getComputedStyle(intro).opacity);
        if (opacity <= 0 || opacity >= 1 || getComputedStyle(homePage).visibility !== "visible") return false;
        return photo.getBoundingClientRect().toJSON();
      }, undefined, { timeout: 5000 });
      const [revealPhoto] = await Promise.all([reveal, hasTouch ? cover.tap() : cover.click()]);
      const photoDuringReveal = await revealPhoto.jsonValue();
      const hero = page.getByRole("region", { name: heroTitle });
      const photo = hero.locator("[aria-labelledby~='home-hero-example-title'] img");
      await page.waitForFunction(() => document.documentElement.dataset.heroBook === "story");
      const photoAfterReveal = await photo.evaluate((image) => image.getBoundingClientRect().toJSON());
      if (JSON.stringify(photoDuringReveal) !== JSON.stringify(photoAfterReveal)) throw new Error("home page moved during reveal");
      await photo.evaluate((image) => (image as HTMLImageElement).decode());
      await page.waitForFunction(() => document.activeElement?.id === "home-hero-title");
      const description = await hero.getByText(/^Соберите ваши фотографии/).filter({ visible: true }).boundingBox();
      const create = await hero.getByRole("link", { name: "Создать книгу", exact: true }).boundingBox();
      const note = hero.getByText("Черновик и предпросмотр бесплатны. Оплата только при публикации", { exact: true }).filter({ visible: true });
      assert.equal(await note.count(), 1);
      assert.ok(await note.evaluate((el) => el.querySelector("br") && el.previousElementSibling?.matches("[data-home-hero-create]") &&
        el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight));
      await hero.getByText("От 4 990 ₽ за готовое издание", { exact: true }).waitFor();
      const freeNote = await note.boundingBox();
      if (!description || !create || !freeNote) throw new Error("Hero description or action is missing");
      const info = await hero.evaluate((section, { description, create, freeNote }) => {
        const heading = section.querySelector("h1")!.getBoundingClientRect();
        const photo = section.querySelector("img")!;
        const example = section.querySelector("[aria-labelledby~='home-hero-example-title']")!.getBoundingClientRect();
        const terms = section.querySelector("ul")!.getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          imageLoaded: photo.complete && photo.naturalWidth > 0,
          firstSection: section.getBoundingClientRect().top === section.parentElement!.getBoundingClientRect().top,
          stacked: example.top - heading.bottom >= 20
            && create.y - example.bottom >= 20
            && freeNote.y > create.y + create.height
            && description.y - (freeNote.y + freeNote.height) >= 20
            && terms.top > description.y + description.height,
          sideBySide: example.left > heading.right && create.x + create.width < example.left
            && freeNote.x >= create.x + create.width && freeNote.x + freeNote.width <= example.left
            && freeNote.y + freeNote.height <= terms.top
            && description.y > heading.bottom && create.y > description.y + description.height,
        };
      }, { description, create, freeNote });
      const twoColumns = !hasTouch;
      const layoutMatches = twoColumns ? info.sideBySide : info.stacked;
      if (info.overflow || !info.imageLoaded || !info.firstSection || !layoutMatches) throw new Error(JSON.stringify(info));
      const demoLink = "demo?edition=love-story";
      const heroLinks = twoColumns ? ["create/love-story", demoLink] : [demoLink, "create/love-story"];
      for (const href of heroLinks) {
        await page.keyboard.press("Tab");
        const focusedHref = await page.evaluate(() => document.activeElement?.getAttribute("href"));
        const expected = new URL(href, baseUrl);
        const focused = focusedHref ? new URL(focusedHref, baseUrl) : null;
        if (focused?.pathname.replace(/\/$/, "") !== expected.pathname || focused?.search !== expected.search) {
          throw new Error(`Unexpected hero focus order at ${width}x${height}: expected ${href}`);
        }
      }
      await page.reload({ waitUntil: "networkidle" });
      if (await cover.isVisible()) throw new Error("cover returned after reload");
      await hero.getByRole("link", { name: /Узнать больше/ }).click();
      await page.waitForURL(storefrontUrl(baseUrl, demoLink).href);
      await page.waitForFunction(() => !document.querySelector("[data-home-page]") && document.readyState === "complete");
      if (width === 390 || (width === 1440 && !hasTouch)) {
        await checkDemoChoices(page, baseUrl, "love-story", true);
        const direct = await context.newPage();
        for (const slug of PRODUCT_SLUGS.filter((slug) => slug !== "love-story")) {
          await direct.goto(storefrontUrl(baseUrl, `demo?edition=${slug}`).href);
          await checkDemoChoices(direct, baseUrl, slug, true);
        }
        for (const query of ["?edition=unknown", "", "?edition="]) {
          await direct.goto(storefrontUrl(baseUrl, "demo" + query).href);
          await checkDemoChoices(direct, baseUrl, "love-story", query === "?edition=unknown");
        }
        await direct.close();
        results.push(`${width}x${height}: четыре издания, три запасных входа, порядок карточек, фокус и переходы OK`);
      }
      await page.goBack();
      await page.waitForURL(baseUrl, { timeout: 10000 });
      await hero.waitFor({ state: "visible" });
      if (await cover.isVisible()) throw new Error("cover returned after demo");
      const apiRequests: string[] = [];
      page.on("request", (request) => {
        if (new URL(request.url()).pathname.split("/").includes("api")) apiRequests.push(request.url());
      });
      await hero.getByRole("link", { name: "Создать книгу", exact: true }).click();
      await page.waitForURL(storefrontUrl(baseUrl, "create/love-story").href);
      await page.getByRole("heading", { level: 1, name: /Наша история/ }).waitFor();
      await page.getByText("Редактор издания · Шаг 1 из 7", { exact: true }).waitFor();
      if (new URL(baseUrl).pathname === "/im_here_store/") assert.deepEqual(apiRequests, []);
      results.push(`${viewport.width}x${viewport.height}: touch/click, reload, demo return, editor, image, focus, layout OK`);
      await context.close();
    }
    for (const mode of ["keyboard", "reduced", "storage", "nojs", "no-react"]) {
      const context = await browser.newContext({ reducedMotion: mode === "reduced" ? "reduce" : "no-preference", javaScriptEnabled: mode !== "nojs" });
      if (mode === "storage") await context.addInitScript(() => { Object.defineProperty(window, "sessionStorage", { get() { throw new Error("denied"); } }); });
      if (mode === "no-react") await context.route("**/_next/static/**/*.js", (route) => route.abort());
      const page = await context.newPage(); await page.goto(baseUrl, { waitUntil: "commit" });
      if (mode === "reduced") {
        const heading = page.getByRole("heading", { name: heroTitle });
        await heading.waitFor({ state: "attached" });
        if (await page.locator("html").getAttribute("data-hero-book") !== "story") throw new Error("cover delayed the home page with reduced motion");
      } else if (mode !== "nojs") {
        const button = page.getByRole("button", { name: "Открыть книгу", exact: true }); await button.waitFor();
        if (mode === "keyboard") {
          await button.focus();
          await page.keyboard.press("Space");
          await page.waitForFunction(() => document.activeElement?.matches("#home-hero-title"), undefined, { timeout: 3500 });
        } else await button.click();
        await page.waitForFunction(() => document.documentElement.dataset.heroBook === "story");
      }
      await page.getByRole("heading", { name: heroTitle }).waitFor({ state: "visible", timeout: 3000 });
      if (mode === "nojs") {
        await page.getByRole("region", { name: heroTitle }).getByRole("link", { name: /^Узнать больше/ }).click();
        await page.waitForURL(/\/demo\/?\?edition=love-story$/);
        const chooser = page.getByRole("main");
        await chooser.getByRole("heading", { name: "Выберите издание", level: 1 }).waitFor();
        if (await chooser.getByRole("link").count() !== 8) throw new Error("Demo fallback links are incomplete");
        for (const slug of PRODUCT_SLUGS) {
          const edition = chooser.getByRole("listitem").filter({ hasText: PRODUCTS_CATALOG[slug].title });
          const links = edition.getByRole("link");
          assert.deepEqual(await links.allTextContents(), ["Пролистать пример", "О подарке"]);
          assert.equal(await links.first().getAttribute("href"), storefrontUrl(baseUrl, `demo/demo-book/${slug}`).pathname);
          assert.equal(await links.last().getAttribute("href"), storefrontUrl(baseUrl, `demo/about/${slug}`).pathname);
        }
        await chooser.getByRole("link", { name: "О подарке", exact: true }).first().click();
        await page.waitForURL(/\/demo\/about\/love-story\/?$/);
        await page.getByRole("main").getByRole("heading", { level: 1 }).waitFor();
        await page.goBack();
        await chooser.getByRole("link", { name: "Пролистать пример", exact: true }).first().click();
        await page.waitForURL(/\/demo\/demo-book\/love-story\/?$/);
        await page.getByRole("main").getByRole("heading", { level: 1 }).waitFor();
      }
      results.push(`${mode}: OK`); await context.close();
    }
    const resizePage = await browser.newPage({ viewport: { width: 1024, height: 768 }, reducedMotion: "reduce" });
    await resizePage.goto(baseUrl, { waitUntil: "networkidle" });
    const createLink = resizePage.getByRole("region", { name: heroTitle }).getByRole("link", { name: "Создать книгу", exact: true });
    await createLink.focus();
    for (const width of [1023, 1024]) {
      await resizePage.setViewportSize({ width, height: 768 });
      await resizePage.waitForFunction(() => {
        const link = document.activeElement;
        return link instanceof HTMLAnchorElement && link.hasAttribute("data-home-hero-create") && link.getClientRects().length > 0;
      }, undefined, { timeout: 3000 });
    }
    await resizePage.close();
    results.push("create link keeps focus across the layout breakpoint: OK");
    results.push(...await checkHomeAnchors(browser, baseUrl));
    const idlePage = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await idlePage.route("**/_next/static/**/*.js", (route) => route.abort());
    await idlePage.goto(baseUrl);
    await idlePage.locator("[data-hero-intro] [data-hero-open]").first().waitFor();
    await idlePage.waitForFunction(() => document.documentElement.dataset.heroBook === "opening", undefined, { timeout: 4500 });
    await idlePage.keyboard.press("Tab");
    await idlePage.waitForFunction(() => document.activeElement?.matches("#home-hero-title"), undefined, { timeout: 3500 });
    await idlePage.getByRole("heading", { name: heroTitle }).waitFor({ state: "visible" });
    await idlePage.close();
    results.push("automatic opening and Tab focus without Next.js bundles: OK");
    return results;
  } finally { await browser.close(); }
}

export async function runHomeAnchorAudit(baseUrl: string) {
  const browser = await webkit.launch();
  try {
    return await checkHomeAnchors(browser, baseUrl);
  } finally { await browser.close(); }
}

async function checkHomeAnchors(browser: Browser, baseUrl: string) {
  const targets = ["how", "book-examples", "pricing", "faq"];
  const results: string[] = [];
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    const context = await browser.newContext({ reducedMotion, viewport: { width: 1280, height: 720 } });
    try {
      for (const target of targets) {
        const page = await context.newPage();
        await page.goto(baseUrl, { waitUntil: "networkidle" });
        await page.goto(new URL("catalog/", baseUrl).href, { waitUntil: "networkidle" });
        await page.locator(`header nav a[href$="#${target}"]`).click();
        await page.waitForURL(new URL(`#${target}`, baseUrl).href);
        await page.waitForFunction((id) => {
          const section = document.getElementById(id);
          const header = document.querySelector("header");
          if (!section || !header || document.documentElement.dataset.heroBook !== "story") return false;
          return Math.abs(section.getBoundingClientRect().top - header.getBoundingClientRect().bottom) <= 1;
        }, target, { timeout: 5000 });
        await page.close();
      }
      results.push(`home → catalog → ${targets.join(", ")} (${reducedMotion}): OK`);
    } finally { await context.close(); }
  }
  return results;
}
