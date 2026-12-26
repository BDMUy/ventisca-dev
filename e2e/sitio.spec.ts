import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { homePath, locales, privacyPath } from "../lib/i18n";
import { pagePaths } from "../lib/pages";
import { menuSections, sectionNumber, sectionOrder } from "../lib/sections";

// Todas las páginas indexables, en los dos idiomas.
const routes = [homePath, ...Object.values(pagePaths), privacyPath];
const pages = routes.flatMap(({ es, en }) => [es, en]);

test.describe("accesibilidad", () => {
  // Sin animaciones, axe mide los colores finales y no los de una entrada a medias.
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  for (const path of pages) {
    for (const theme of ["dark", "light"]) {
      test(`${path} en tema ${theme} no tiene fallas automáticas`, async ({ page }) => {
        await page.addInitScript((value) => localStorage.setItem("vt-theme", value), theme);
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(", ")}`)).toEqual([]);
      });
    }
  }
});

test("nada se sale de la pantalla a 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of pages) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(320);
  }
});

test("las secciones, sus números y el menú siguen el mismo orden", async ({ page, isMobile }) => {
  await page.goto("/");
  const ids = await page.locator("main > section").evaluateAll((sections) => sections.map((section) => section.id));
  expect(ids).toEqual(["inicio", ...sectionOrder]);
  for (const id of sectionOrder) await expect(page.locator(`#${id} .kicker`).first()).toContainText(`${sectionNumber(id)} ·`);

  if (isMobile) await page.getByRole("button", { name: "Abrir menú" }).click();
  const nav = page.getByRole("navigation", { name: isMobile ? "Navegación móvil" : "Navegación principal" });
  const links = await nav.getByRole("link").evaluateAll((items) => items.map((item) => item.getAttribute("href")));
  expect(links).toEqual([...menuSections, "contacto"].map((id) => `#${id}`));
});

test("los bloques esperan ocultos su entrada y no quedan vacíos al saltar de sección", async ({ page }) => {
  await page.goto("/");
  const pending = page.locator("[data-reveal-pending]");
  await expect(pending.first()).toBeAttached();
  // Lo que ya se ve al abrir nunca se oculta.
  expect(await pending.evaluateAll((items) => items.filter((item) => item.getBoundingClientRect().top < innerHeight).length)).toBe(0);

  await page.evaluate(() => document.getElementById("contacto")!.scrollIntoView({ behavior: "instant" }));
  await expect
    .poll(() => pending.evaluateAll((items) => items.filter((item) => item.getBoundingClientRect().top < innerHeight * 0.9).length))
    .toBe(0);
});

test("el visor muestra la captura grande y se recorre sin cambiar de pantalla", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.locator("#ficha-beta-stroller .project-image-button").click();
  const dialog = page.getByRole("dialog");
  const image = dialog.getByRole("img");
  await expect(image).toBeVisible();
  const box = await image.evaluate((img) => {
    const scroller = img.parentElement!;
    scroller.scrollLeft = 200;
    return { image: img.clientWidth, frame: scroller.clientWidth, viewport: innerWidth, scrolled: scroller.scrollLeft };
  });
  expect(box.frame).toBeLessThanOrEqual(box.viewport);
  if (isMobile) {
    expect(box.image).toBeGreaterThan(box.frame * 1.8);
    expect(box.scrolled).toBe(200);
  } else {
    expect(box.image).toBeLessThanOrEqual(box.frame);
  }
  await expect(dialog.getByRole("button", { name: "Cerrar" })).toBeInViewport();
  await expect(dialog.getByRole("button", { name: /Pantalla siguiente/ })).toBeInViewport();
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("02 / 05");
  await page.keyboard.press("Escape");
  await expect(page.locator("#ficha-beta-stroller .project-image-button")).toBeFocused();
});

test("los precios salen como estimados y con el formato de cada idioma", async ({ page }) => {
  const expected = {
    es: { card: "Precio estimado Desde USD 1.680", faq: "desde USD 1.680", fact: "desde USD 1.680" },
    en: { card: "Estimated price From USD 1,680", faq: "from USD 1,680", fact: "from USD 1,680" },
  };
  for (const locale of locales) {
    await page.goto(homePath[locale]);
    await expect(page.locator("#servicio-tienda")).toContainText(expected[locale].card);
    await expect(page.locator("#preguntas")).toContainText(expected[locale].faq);
    await page.goto(pagePaths.tienda[locale]);
    await expect(page.locator("#inicio")).toContainText(expected[locale].fact);
  }
  // Ningún texto queda con una clave sin completar, por ejemplo "{tienda}".
  for (const path of pages) {
    await page.goto(path);
    expect(await page.locator("main").textContent(), path).not.toMatch(/\{\w+\}/);
  }
});

test("cada enlace interno lleva a una página y una sección que existen", async ({ page, request }) => {
  const ids = new Map<string, string[]>();
  const links = new Map<string, string>();
  for (const path of pages) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    ids.set(path, await page.locator("[id]").evaluateAll((items) => items.map((item) => item.id)));
    const found = await page.locator("a[href]").evaluateAll((items) => items.map((item) => (item as HTMLAnchorElement).href).filter((href) => new URL(href).host === location.host));
    for (const href of found) links.set(href, path);
  }
  const broken: string[] = [];
  for (const [href, from] of links) {
    const { pathname, hash } = new URL(href);
    const known = ids.get(pathname);
    if (known ? hash && !known.includes(hash.slice(1)) : (await request.get(pathname)).status() !== 200) broken.push(`${from} → ${pathname}${hash}`);
  }
  expect(broken).toEqual([]);
});

test("cada página se presenta bien a buscadores y al compartirla", async ({ page, request, baseURL }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  expect(listed.sort()).toEqual([...pages].sort());

  const seen = { title: new Set<string>(), description: new Set<string>(), shareTitle: new Set<string>() };
  for (const route of routes) {
    for (const [locale, path] of Object.entries(route)) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const data = await page.evaluate(() => {
        const meta = (name: string) => document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute("content") ?? "";
        const pathOf = (url?: string | null) => (url ? new URL(url).pathname : "");
        return {
          lang: document.documentElement.lang,
          h1: document.querySelectorAll("h1").length,
          title: document.title,
          description: meta("description"),
          robots: meta("robots"),
          canonical: pathOf(document.querySelector('link[rel="canonical"]')?.getAttribute("href")),
          alternates: Object.fromEntries([...document.querySelectorAll("link[hreflang]")].map((link) => [link.getAttribute("hreflang"), pathOf(link.getAttribute("href"))])),
          shareTitle: meta("og:title"),
          shareUrl: pathOf(meta("og:url")),
          shareImage: pathOf(meta("og:image")),
          twitterImage: pathOf(meta("twitter:image")),
          graph: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((script) => JSON.parse(script.textContent!)["@graph"]),
        };
      });
      expect(data, path).toMatchObject({ lang: locale, h1: 1, canonical: path, shareUrl: path, robots: "max-image-preview:large", twitterImage: data.shareImage });
      expect(data.alternates, path).toEqual({ es: route.es, en: route.en, "x-default": route.es });
      // Lo que entra en un resultado antes de cortarse.
      expect(data.title.length, data.title).toBeLessThanOrEqual(60);
      expect(data.description.length, data.description).toBeLessThanOrEqual(160);
      expect((await request.get(baseURL + data.shareImage)).status(), data.shareImage).toBe(200);
      for (const key of ["title", "description", "shareTitle"] as const) {
        expect(seen[key].has(data[key]), `${key} repetido: ${data[key]}`).toBe(false);
        seen[key].add(data[key]);
      }
      // Ninguna referencia de los datos estructurados apunta a algo que no está en la página.
      const defined = data.graph.map((node) => node["@id"]).filter(Boolean);
      const references = [...JSON.stringify(data.graph).matchAll(/\{"@id":"([^"]+)"\}/g)].map(([, id]) => id);
      expect(references.filter((id) => !defined.includes(id)), path).toEqual([]);
    }
  }
});

test("las páginas internas marcan su sección y traen elegido su servicio", async ({ page, isMobile }) => {
  await page.goto(pagePaths.sistema.es);
  await expect(page.getByRole("radio", { name: "Sistema a medida" })).toBeChecked();
  if (isMobile) await page.getByRole("button", { name: "Abrir menú" }).click();
  const nav = page.getByRole("navigation", { name: isMobile ? "Navegación móvil" : "Navegación principal" });
  await expect(nav.locator('[aria-current="location"]')).toHaveAttribute("href", "/#servicios");
  await nav.getByRole("link", { name: "Proceso" }).click();
  await expect(page).toHaveURL(/\/#proceso$/);
  await expect(page.locator("#proceso h2").first()).toBeInViewport();
});

test("los buscadores reciben imágenes que existen y pueden leer el noindex de las demos", async ({ page, request, baseURL }) => {
  await page.goto("/");
  const graph: Record<string, string>[] = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)["@graph"];
  const byType = (type: string) => graph.find((node) => node["@type"] === type)!;
  expect(byType("WebSite")).toMatchObject({ name: "Ventisca", url: "https://ventisca.dev/" });
  for (const url of [byType("Organization").image, byType("Organization").logo, byType("Person").image]) {
    expect((await request.get(baseURL + new URL(url).pathname)).status(), url).toBe(200);
  }
  expect(await (await request.get("/robots.txt")).text()).not.toContain("Disallow");
  for (const slug of ["gastronomia", "turnos", "viajes", "panel"]) {
    const html = await (await request.get(`/demos/${slug}`)).text();
    expect(html, slug).toMatch(/name="robots" content="noindex/);
    expect(html, slug).toContain(`/og/demo-${slug}.jpg`);
    expect((await request.get(`/og/demo-${slug}.jpg`)).status(), slug).toBe(200);
  }
  expect(await (await request.get("/demos-html/panel.html")).text()).toMatch(/name="robots" content="noindex/);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("el contenido se ve y las preguntas se abren", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#proyectos h2")).toBeVisible();
    await page.locator("#preguntas summary").first().click();
    await expect(page.locator("#preguntas details").first().locator("p")).toBeVisible();
  });
});
