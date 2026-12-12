// 404 para cualquier URL que no existe. Con varios layouts raíz no hay uno
// común desde el que componer el 404, así que este arma su propio documento.
import "./site.css";
import type { Metadata } from "next";
import RootShell, { baseMetadata } from "@/components/RootShell";
import FlowLines from "@/components/FlowLines";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "404 · Ventisca",
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="es">
      <main className="grid min-h-dvh place-items-center px-gutter text-fg">
        <FlowLines />
        <div className="max-w-xl">
          <p className="kicker">Error 404</p>
          <h1 className="mt-4 text-h1">Esta página se la llevó el viento.</h1>
          <p className="mt-4 text-body-lg text-fg-muted" lang="en">
            This page was blown away.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="btn btn-primary">
              Volver al inicio
            </a>
            <a href="/en" className="btn btn-secondary" lang="en">
              Back to home
            </a>
          </div>
        </div>
      </main>
    </RootShell>
  );
}
