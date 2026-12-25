import { defineConfig, devices } from "@playwright/test";

// Pruebas de interfaz sobre el build de producción (correr antes `npm run build`).
// Usan el Chrome ya instalado, sin descargar navegadores. e2e/fake-resend.mjs
// reemplaza a Resend: ninguna prueba envía correos.
const PORT = 3210;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  timeout: 20_000,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  outputDir: process.env.PLAYWRIGHT_OUTPUT_DIR ?? "test-results",
  use: { baseURL: `http://localhost:${PORT}`, channel: "chrome", trace: "retain-on-failure" },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 } } },
    { name: "celular", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    env: {
      NODE_OPTIONS: "--import ./e2e/fake-resend.mjs",
      RESEND_API_KEY: "prueba",
      CONTACT_TO: "destino@ventisca.ejemplo",
      CONTACT_FROM: "Ventisca <web@ventisca.ejemplo>",
    },
  },
});
