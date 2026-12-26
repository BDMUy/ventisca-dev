// Imágenes para compartir (1200×630) en public/og, armadas con los textos del
// sitio. Correr de nuevo si cambian los títulos `share` de content/pages, el lema
// de la portada o una captura: node scripts/og-images.mjs
// Usa el Chrome instalado y baja las tipografías de Google Fonts.
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import homeEs from "../content/es.ts";
import homeEn from "../content/en.ts";
import pagesEs from "../content/pages/es.ts";
import pagesEn from "../content/pages/en.ts";
import { demos } from "../data/demos.ts";

const file = (path) => new URL(`../${path}`, import.meta.url);
const dataUrl = async (path, type) => `data:${type};base64,${(await readFile(file(path))).toString("base64")}`;

const logoEs = await readFile(file("public/logo-ventisca.svg"), "utf8");
// El logo trae el rótulo en español: en inglés va el mismo rótulo traducido.
const tagline = /<g transform="translate\(0,59\.74\)" fill="#2bb5a8">[\s\S]*?<\/g>/;
if (!tagline.test(logoEs)) throw new Error("El logo cambió: no encuentro el rótulo para traducirlo.");
const logoEn = logoEs.replace(tagline, '<text x="0" y="70" fill="#2bb5a8" textLength="281" style="font:700 13.5px Montserrat">CUSTOM WEB DEVELOPMENT</text>');

const curve = (y) => `<path d="M0 ${y}C150 ${y - 40} 300 ${y + 40} 480 ${y + 14}S780 ${y - 60} 1200 ${y - 4}"/>`;
const background = `<svg class="lines" viewBox="0 0 1200 630">${[90, 170, 250, 330, 410, 490, 570].map(curve).join("")}</svg>`;

const copy = {
  es: { home: homeEs, pages: pagesEs, logo: logoEs, tags: "Tiendas · Reservas · Sistemas" },
  en: { home: homeEn, pages: pagesEn, logo: logoEn, tags: "Stores · Bookings · Systems" },
};
const captures = {
  tienda: "public/images/beta-stroller/fechas.webp",
  institucional: "public/images/demos/gastronomia.webp",
  sistema: "public/images/demos/panel.webp",
  "beta-stroller": "public/images/beta-stroller/inicio.webp",
};

const images = [];
for (const [locale, { home, pages, logo, tags }] of Object.entries(copy)) {
  const words = home.hero.words;
  images.push({ name: locale, logo, tags, title: `${words.slice(0, 2).join(" ")}<br><u>${words.slice(2).join(" ")}</u>` });
  for (const [id, capture] of Object.entries(captures)) {
    const page = id === "beta-stroller" ? pages.case : pages.services[id];
    images.push({ name: `${id}-${locale}`, logo, tags: page.name, title: page.meta.share, capture });
  }
}
for (const demo of demos) {
  images.push({ name: `demo-${demo.slug}`, logo: logoEs, tags: "Demo · negocio ficticio", title: demo.businessName, capture: `public/images/demos/${demo.slug}.webp` });
}

const html = ({ logo, tags, title, capture }) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=JetBrains+Mono:wght@700&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#1b232e;color:#f4f9fc;font-family:Montserrat}
.lines{position:absolute;inset:0;fill:none;stroke:#f4f9fc;stroke-opacity:.09;stroke-width:1.5}
.bar{position:absolute;inset:auto 0 0;height:10px;background:linear-gradient(90deg,#1d9a98,#18aee5)}
.logo{position:absolute;left:80px;top:64px;height:84px}
.logo svg{height:100%;width:auto;display:block;overflow:visible}
h1{position:absolute;left:80px;top:${capture ? 208 : 222}px;width:${capture ? 520 : 1040}px;font-weight:800;font-size:${capture ? 58 : 106}px;line-height:1.12;letter-spacing:-.02em;text-wrap:balance}
u{text-decoration:none;box-shadow:0 12px 0 #1d9a98}
.tags{position:absolute;left:80px;bottom:80px;font:700 ${capture ? 21 : 26}px "JetBrains Mono";letter-spacing:.09em;text-transform:uppercase;color:#2bb5a8}
.url{position:absolute;right:80px;bottom:64px;padding:14px 22px;border:3px solid #f4f9fc;background:#1b232e;box-shadow:8px 8px 0 #2bb5a8;font:700 26px "JetBrains Mono"}
.shot{position:absolute;left:650px;top:96px;width:760px;border:4px solid #f4f9fc;border-radius:16px 0 0 0;background:#141a22;padding:12px}
.shot img{display:block;width:100%;border-radius:6px}
</style>
${background}
${capture ? `<div class="shot"><img src="${capture}" alt=""></div>` : ""}
<div class="logo">${logo}</div><h1>${title}</h1><p class="tags">${tags}</p><p class="url">ventisca.dev</p><div class="bar"></div>`;

await mkdir(file("public/og"), { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const image of images) {
    const capture = image.capture && (await dataUrl(image.capture, "image/webp"));
    await page.setContent(html({ ...image, capture }), { waitUntil: "networkidle" });
    const ready = await page.evaluate(async () => {
      await document.fonts.ready;
      const title = document.querySelector("h1").getBoundingClientRect();
      const tags = document.querySelector(".tags").getBoundingClientRect();
      return { fonts: document.fonts.check("800 40px Montserrat") && document.fonts.check('700 20px "JetBrains Mono"'), fits: title.bottom < tags.top - 12 };
    });
    if (!ready.fonts || !ready.fits) throw new Error(`${image.name}: ${ready.fonts ? "el título no entra" : "faltan las tipografías"}`);
    await page.screenshot({ path: `public/og/${image.name}.jpg`, type: "jpeg", quality: 88 });
    console.log(image.name);
  }
} finally {
  await browser.close();
}
