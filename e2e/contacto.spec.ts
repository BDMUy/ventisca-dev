import { expect, test, type Page } from "@playwright/test";
import { HONEYPOT_FIELD } from "../lib/contact-form";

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
