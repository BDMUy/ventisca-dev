import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { menuSections, sectionNumber, sectionOrder } from "../lib/sections";

const pages = ["/", "/en", "/privacidad", "/en/privacy"];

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

test("cada enlace interno lleva a una sección que existe", async ({ page }) => {
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const missing = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")!.slice(1)).filter((id) => !document.getElementById(id)));
    expect(missing, path).toEqual([]);
  }
});

test("los buscadores reciben imágenes que existen y pueden leer el noindex de las demos", async ({ page, request, baseURL }) => {
  await page.goto("/");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  const og = (await page.locator('meta[property="og:image"]').getAttribute("content"))!;
  for (const url of [data["@graph"][0].image, data["@graph"][0].logo, og]) {
    expect((await request.get(baseURL + new URL(url).pathname)).status(), url).toBe(200);
  }
  expect(await (await request.get("/robots.txt")).text()).not.toContain("Disallow");
  expect(await (await request.get("/demos/panel")).text()).toMatch(/name="robots" content="noindex/);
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
