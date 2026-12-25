// Se carga antes que Next en las pruebas de interfaz: responde en lugar de Resend.
// Un nombre con "falla" simula un rechazo del servicio.
const realFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : (input?.url ?? String(input));
  if (!url.startsWith("https://api.resend.com/")) return realFetch(input, init);
  const { subject } = JSON.parse(init.body);
  await new Promise((resolve) => setTimeout(resolve, 150));
  return Response.json({ id: "prueba" }, { status: subject.includes("falla") ? 422 : 200 });
};
