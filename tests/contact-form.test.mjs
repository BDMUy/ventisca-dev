import test from "node:test";
import assert from "node:assert/strict";
import { contactFormMessages, HONEYPOT_FIELD, parseContactForm } from "../lib/contact-form.ts";
import { createRateLimiter } from "../lib/rate-limit.ts";

function form(fields) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}
const valid = { name: "Ana", email: "ana@ejemplo.com", message: "Hola" };

test("acepta un envío válido, sin importar cuánto tardó", () => {
  const result = parseContactForm(form(valid));
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, { ...valid, origin: "" });
});

test("el origen de la visita llega en una línea y con largo limitado", () => {
  const { data } = parseContactForm(form({ ...valid, origin: `instagram / bio\r\nBcc: otro${"x".repeat(300)}` }));
  assert.match(data.origin, /^instagram \/ bio Bcc: otrox+$/);
  assert.ok(data.origin.length <= 120);
});

test("el campo trampa devuelve un error visible, nunca un éxito falso", () => {
  for (const locale of ["es", "en"]) {
    const result = parseContactForm(form({ ...valid, locale, [HONEYPOT_FIELD]: "x" }));
    assert.equal(result.ok, false);
    assert.equal(result.reason, "honeypot");
    assert.deepEqual(result.state, { status: "error", message: contactFormMessages[locale].failed });
  }
});

test("un campo 'website' completado por el navegador no descarta el mensaje", () => {
  assert.equal(parseContactForm(form({ ...valid, website: "https://ejemplo.com" })).ok, true);
});

test("marca nombre y email inválidos", () => {
  const result = parseContactForm(form({ ...valid, name: " ", email: "ana@" }));
  assert.equal(result.ok, false);
  assert.equal(result.reason, "fields");
  assert.ok(result.state.fields.name);
  assert.ok(result.state.fields.email);
});

test("el nombre queda en una sola línea para el asunto", () => {
  assert.equal(parseContactForm(form({ ...valid, name: "Ana\r\nBcc: otro" })).data.name, "Ana Bcc: otro");
});

test("limita los envíos seguidos de una IP y vuelve a permitirlos", () => {
  const allow = createRateLimiter({ max: 2, windowMs: 1000 });
  assert.equal(allow("a", 0), true);
  assert.equal(allow("a", 10), true);
  assert.equal(allow("a", 20), false);
  assert.equal(allow("b", 20), true);
  assert.equal(allow("a", 1005), true);
  assert.equal(allow("a", 1006), false);
});
