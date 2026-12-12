import type { NextConfig } from "next";

// Cabeceras de seguridad para todo el sitio. HSTS lo agrega Vercel.
// Sin CSP estricta con nonce: obligaría a renderizar cada página por pedido y el
// sitio es estático. Esta CSP solo cierra framing, plugins y <base>.
// frame-ancestors 'self' deja funcionando los iframes de /demos-html/* (mismo origen).
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  poweredByHeader: false,
  // Hay tres layouts raíz (español, inglés y demos): el 404 global vive en app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
  },
  images: {
    // Allow local images and future external URLs
    remotePatterns: [],
    // Placeholders in /public will work without this, but keeping for clarity
    unoptimized: false,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [{ source: "/demos/salud", destination: "/demos/turnos#clinica", permanent: false }];
  },
};

export default nextConfig;
