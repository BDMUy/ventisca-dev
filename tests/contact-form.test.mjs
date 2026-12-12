import test from "node:test";
import assert from "node:assert/strict";
import { MIN_FILL_MS, parseContactForm } from "../lib/contact-form.ts";

function form(fields) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}
const now = 1_000_000;
const valid = { name: "Ana", email: "ana@ejemplo.com", message: "Hola", startedAt: String(now - MIN_FILL_MS - 1) };

test("acepta un envío válido", () => {
  const result = parseContactForm(form(valid), now);
  assert.equal(result.ok, true);
  assert.deepEqual(result.data, { name: "Ana", email: "ana@ejemplo.com", message: "Hola" });
});

test("trata como spam el honeypot y los envíos demasiado rápidos", () => {
  assert.deepEqual(parseContactForm(form({ ...valid, website: "x" }), now), { ok: false, spam: true });
  assert.deepEqual(parseContactForm(form({ ...valid, startedAt: String(now - 500) }), now), { ok: false, spam: true });
  assert.deepEqual(parseContactForm(form({ ...valid, startedAt: "" }), now), { ok: false, spam: true });
});

test("marca nombre y email inválidos", () => {
  const result = parseContactForm(form({ ...valid, name: " ", email: "ana@" }), now);
  assert.equal(result.ok, false);
  assert.equal(result.spam, false);
  assert.ok(result.state.fields.name);
  assert.ok(result.state.fields.email);
});
