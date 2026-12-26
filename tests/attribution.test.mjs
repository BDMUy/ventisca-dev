import test from "node:test";
import assert from "node:assert/strict";
import { visitOrigin } from "../lib/attribution.ts";

const home = "https://ventisca.dev/";

test("las etiquetas del enlace ganan al sitio anterior", () => {
  const tagged = `${home}?utm_source=instagram&utm_medium=bio&utm_campaign=verano`;
  assert.equal(visitOrigin(tagged, "https://l.instagram.com/"), "instagram / bio / verano");
  assert.equal(visitOrigin(`${home}?utm_source=tarjeta&utm_medium=`, ""), "tarjeta");
});

test("sin etiquetas vale el sitio desde el que se llegó, sin la dirección completa", () => {
  assert.equal(visitOrigin(home, "https://www.google.com/search?q=algo+privado"), "google.com");
});

test("navegar dentro del sitio o entrar directo no cuenta como origen", () => {
  assert.equal(visitOrigin(`${home}sistemas-a-medida`, home), "");
  assert.equal(visitOrigin(home, ""), "");
});

test("el primer origen se conserva y solo una etiqueta nueva lo reemplaza", () => {
  const google = "https://www.google.com/";
  assert.equal(visitOrigin(home, google, "instagram / bio"), "instagram / bio");
  assert.equal(visitOrigin(`${home}?utm_source=anuncio`, google, "instagram / bio"), "anuncio");
});

test("una etiqueta larga o con saltos de línea se recorta", () => {
  const origin = visitOrigin(`${home}?utm_source=${encodeURIComponent("a\nb" + "c".repeat(300))}`, "");
  assert.ok(origin.startsWith("a b"));
  assert.equal(origin.length, 120);
});
