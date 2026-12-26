import { expect, test, type Page } from "@playwright/test";
import { HONEYPOT_FIELD } from "../lib/contact-form";
import { pagePaths } from "../lib/pages";

const SUCCESS = "Listo, me llegó tu mensaje.";
const FAILED = "No se pudo enviar el mensaje. Por WhatsApp respondo igual.";

// Cada prueba llega con su propia IP: el límite de envíos es por visitante.
let visitor = 0;
async function openForm(page: Page) {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.0.${test.info().workerIndex}.${++visitor}` });
  await page.goto("/");
  await page.getByRole("button", { name: "Prefiero que me respondan por email" }).click();
}
async function fillForm(page: Page, name = "Ana") {
  await page.getByLabel("Tu nombre").fill(name);
  await page.getByLabel("Tu email").fill("ana@ejemplo.com");
}
const submit = (page: Page) => page.getByRole("button", { name: "Enviar por email" }).click();

test("un envío rápido llega y el foco va a la confirmación", async ({ page }) => {
  await openForm(page);
  await fillForm(page);
  await submit(page);
  const confirmation = page.locator("div:focus", { hasText: SUCCESS });
  await expect(confirmation).toBeVisible();
});

test("si el navegador completa el campo trampa, se avisa en vez de fingir éxito", async ({ page }) => {
  await openForm(page);
  await fillForm(page);
  await page.locator(`[name="${HONEYPOT_FIELD}"]`).evaluate((input: HTMLInputElement) => (input.value = "x"));
  await submit(page);
  await expect(page.getByText(FAILED)).toBeVisible();
  await expect(page.getByText(SUCCESS)).toHaveCount(0);
});

test("si Resend rechaza el envío, se avisa y no se borra lo escrito", async ({ page }) => {
  await openForm(page);
  await fillForm(page, "Ana falla");
  await submit(page);
  await expect(page.getByText(FAILED)).toBeVisible();
  await expect(page.getByLabel("Tu nombre")).toHaveValue("Ana falla");
  await expect(page.getByRole("button", { name: "Enviar por email" })).toBeFocused();
});

test("los campos con error se marcan y reciben el foco", async ({ page }) => {
  await openForm(page);
  await page.getByLabel("Tu nombre").fill("Ana");
  await page.getByLabel("Tu email").fill("ana@");
  const border = () => page.getByLabel("Tu email").evaluate((input) => getComputedStyle(input).borderColor);
  const before = await border();
  await submit(page);
  await expect(page.getByLabel("Tu email")).toBeFocused();
  await expect(page.getByLabel("Tu email")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Ese email no parece válido: así no puedo responder.")).toBeVisible();
  await expect.poll(border).not.toBe(before);
});

test("el sexto envío seguido de la misma IP se frena con un aviso", async ({ page }) => {
  await openForm(page);
  await fillForm(page, "Ana falla");
  for (let sent = 0; sent < 5; sent++) {
    await submit(page);
    await expect(page.getByText(FAILED)).toBeVisible();
  }
  await submit(page);
  await expect(page.getByText("Son muchos envíos seguidos.")).toBeVisible();
});

test("la consulta lleva el tipo de proyecto y la campaña desde la que se llegó", async ({ page, context }) => {
  await context.route("https://wa.me/**", (route) => route.fulfill({ body: "" }));
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.1.${test.info().workerIndex}.1` });
  await page.goto("/?utm_source=instagram&utm_medium=bio");
  // El origen se anota cuando la página se activa: cambiar antes de página lo perdería.
  await page.waitForFunction(() => Object.values(sessionStorage).includes("instagram / bio"));
  await page.goto(pagePaths.sistema.es);

  const popup = page.waitForEvent("popup");
  await page.locator("#contacto").getByRole("link", { name: "Escribir por WhatsApp" }).click();
  await (await popup).close();

  await page.getByRole("button", { name: "Prefiero que me respondan por email" }).click();
  await fillForm(page);
  const request = page.waitForRequest((sent) => sent.method() === "POST" && sent.url().includes(pagePaths.sistema.es));
  await submit(page);
  expect((await request).postData()).toContain("instagram / bio");
  await expect(page.getByText(SUCCESS)).toBeVisible();

  // Vercel Analytics deja los eventos en esta cola hasta que carga su script.
  const events = await page.evaluate(() => (window as unknown as { vaq: [string, { name: string; data: object }][] }).vaq.filter(([kind]) => kind === "event").map(([, event]) => event));
  const origin = { type: "sistema", path: pagePaths.sistema.es, origin: "instagram / bio" };
  expect(events).toEqual([
    { name: "whatsapp_click", data: { source: "contacto", ...origin } },
    { name: "form_submit", data: { channel: "email", ...origin } },
  ]);
});
