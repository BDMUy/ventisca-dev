import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const MONTHS = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

async function openScreen(page: Page, hash: string) {
  await page.evaluate((value) => {
    location.hash = value;
  }, hash);
  await page.waitForTimeout(150);
}

async function expectHealthy(page: Page, label: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect.soft(violations.map((v) => `${label}: ${v.id} ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3)}`)).toEqual([]);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect.soft(overflow, `${label} se desborda`).toBeLessThanOrEqual(0);
}

test.describe("demos", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  for (const file of ["turnos-clinica", "turnos-barberia"]) {
    test(`${file} es accesible y entra en la pantalla`, async ({ page }) => {
      await page.goto(`/demos-html/${file}.html`);
      await expect(page.locator("h1").first()).toBeVisible();
      await expectHealthy(page, file);
    });
  }

  test("gastronomía es accesible en todas sus pantallas", async ({ page }) => {
    await page.goto("/demos-html/gastronomia.html");
    for (const screen of ["inicio", "carta", "fuego", "reservar", "contacto"]) {
      await openScreen(page, `#/${screen}`);
      await expectHealthy(page, screen);
    }
  });

  test("viajes es accesible en todas sus pantallas", async ({ page }) => {
    test.slow();
    await page.goto("/demos-html/viajes.html");
    const screens = await page.evaluate(() => Object.keys((window as unknown as { DC_PAGES: object }).DC_PAGES));
    expect(screens.length).toBeGreaterThan(10);
    for (const screen of screens) {
      await openScreen(page, `#${screen}`);
      await expectHealthy(page, screen);
    }
  });

  test("el panel es accesible en todas sus secciones", async ({ page }) => {
    test.slow();
    await page.goto("/demos-html/panel.html");
    const sections = page.getByRole("navigation", { name: "Secciones del panel" }).getByRole("button");
    await expect(sections.first()).toBeVisible();
    for (let index = 0; index < (await sections.count()); index++) {
      await sections.nth(index).click();
      await expectHealthy(page, `sección ${index + 1}`);
    }
  });

  // Fin de mes, febrero, domingo y cambio de año: donde más fácil se rompe el cálculo.
  for (const day of ["2027-01-31", "2027-02-28", "2028-08-31", "2028-12-31"]) {
    test(`las fechas acompañan al día de la visita (${day})`, async ({ page }) => {
      const now = new Date(`${day}T15:00:00`);
      await page.clock.setFixedTime(now);

      await page.goto("/demos-html/viajes.html");
      const board = await page.evaluate(() => {
        const F = (0, eval)("FECHAS") as Record<string, Date>;
        return ["lima", "cusco", "polonio", "madrid", "chalten", "kioto", "vendimia", "lisboa", "traslado"].map((key) => F[key].getTime());
      });
      for (const time of board) expect(time).toBeGreaterThan(now.getTime());

      const screens = await page.evaluate(() => Object.keys((window as unknown as { DC_PAGES: object }).DC_PAGES));
      for (const screen of screens) {
        await openScreen(page, `#${screen}`);
        expect(await page.locator("body").innerText(), screen).not.toMatch(/undefined|NaN|Invalid Date|\{\{/);
      }

      // Los días que faltan coinciden con la fecha de la próxima salida.
      await openScreen(page, "#MiCuenta");
      const daysLeft = await page.evaluate(() => (0, eval)("Math.round((FECHAS.cusco - FECHAS.mas(FECHAS.hoy, 0)) / 86400000)") as number);
      expect(daysLeft).toBeGreaterThanOrEqual(27);
      await expect(page.getByLabel(`${daysLeft} DIAS`).or(page.getByText(`${daysLeft} DIAS`)).first()).toBeAttached();

      // El calendario del alojamiento muestra el mes siguiente, con el día 1 en su columna.
      await openScreen(page, "#AlojamientoDetalle");
      const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      const column = await page.getByRole("button", { name: /^1 de / }).evaluate((el) => {
        const button = el.closest("button")!;
        return [...button.parentElement!.querySelectorAll("button")].indexOf(button) % 7;
      });
      expect(column).toBe((next.getDay() + 6) % 7);
      await expect(page.getByText(`18 ${MONTHS[next.getMonth()]}`).first()).toBeVisible();

      await page.goto("/demos-html/panel.html");
      const today = new Intl.DateTimeFormat("es-UY", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
      await expect(page.getByText(new RegExp(today.replace("setiembre", "se(p)?tiembre"), "i"))).toBeVisible();
      expect(await page.locator("body").innerText()).not.toMatch(/undefined|NaN|Invalid Date|\{\{/);
    });
  }
});
