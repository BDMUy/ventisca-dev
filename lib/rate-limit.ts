// Tope de envíos por clave (la IP), en memoria. Cada instancia del servidor lleva
// su propia cuenta: frena ráfagas, no reemplaza a un firewall. Alcanza para un
// formulario de contacto sin sumar una base de datos.
export function createRateLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return function allow(key: string, now = Date.now()) {
    for (const [other, times] of hits) {
      if (now - times[times.length - 1] >= windowMs) hits.delete(other);
    }
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= max) return false;
    hits.set(key, [...recent, now]);
    return true;
  };
}
