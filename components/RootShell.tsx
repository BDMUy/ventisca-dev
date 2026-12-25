import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { THEME_COLORS, THEME_STORAGE_KEY } from "@/lib/theme";
import { siteConfig } from "@/data/config";
import ConversionTracking from "./ConversionTracking";

// Base común de los tres layouts raíz: (site) en español, (en) en inglés y
// demos. Son raíces separadas para que <html lang> sea el correcto en cada una.

// Montserrat es la letra del wordmark: títulos. Archivo: texto e interfaz.
// JetBrains Mono: contadores, kickers y etiquetas técnicas, en dosis chicas.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
  // Solo etiquetas chicas: sin precarga, no compite con el titular al abrir la página.
  preload: false,
});

export const fontClassName = `${montserrat.variable} ${archivo.variable} ${jetbrains.variable}`;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  authors: [{ name: siteConfig.signature }],
  // Sin favicon.svg a propósito: así el navegador usa el pixel art de 16 px y el de 32 en HiDPI.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon-180.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const baseViewport: Viewport = {
  colorScheme: "dark light",
  themeColor: THEME_COLORS.dark,
};

// Corre antes de pintar: evita el destello del tema equivocado.
const themeInit = `(function(){var s;try{s=localStorage.getItem('${THEME_STORAGE_KEY}');}catch(e){}var r=document.documentElement;if(s==='light'){r.dataset.theme='light';r.classList.add('light');document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute('content','${THEME_COLORS.light}');});});}})();`;

export default function RootShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning className={fontClassName}>
      {/* Componente usado solo por los layouts raíz: <head> es válido acá (la regla solo reconoce app/layout). */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        <ConversionTracking />
      </body>
    </html>
  );
}
