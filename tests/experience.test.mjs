import test from "node:test";
import assert from "node:assert/strict";
import { createContactMessage } from "../lib/contact-message.ts";
import { getWhatsAppLink } from "../data/config.ts";

test("optional project description does not produce an empty details paragraph", () => {
  const message = createContactMessage("project", "Tienda o reservas", "   ");
  assert.ok(message.includes("Me interesa: Tienda o reservas."));
  assert.ok(!message.includes("Sobre mi proyecto:"));
});
test("switching contact intent preserves the supplied text and changes its context", () => {
  const text = "Equipo de diseño & desarrollo\nMontevideo — ¿charlamos? 🧉";
  const project = createContactMessage("project", "Sistema a medida", text);
  const collaboration = createContactMessage("collaboration", "Sistema a medida", text);
  assert.ok(project.includes(text));
  assert.ok(collaboration.includes(text));
  assert.ok(collaboration.includes("Sobre la oportunidad:"));
  assert.ok(!collaboration.includes("Me interesa: Sistema a medida"));
  const link = new URL(getWhatsAppLink(collaboration));
  assert.equal(link.searchParams.get("text"), collaboration);
  assert.equal(link.hostname, "wa.me");
});

