import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import crypto from "node:crypto";

// Escribe sw.js al compilar: le pone la lista exacta de archivos de esta versión
// y un número de versión nuevo cada vez que cambia algo. Así los teléfonos notan
// la actualización solos y ya no hace falta subir "biblioteca-v1", "v2"... a mano.
function serviceWorker() {
  return {
    name: "mi-biblioteca-sw",
    apply: "build",
    generateBundle(_opts, bundle) {
      const publicFiles = fs.readdirSync(new URL("./public", import.meta.url));
      const assets = [...publicFiles, ...Object.keys(bundle).filter((f) => !f.endsWith(".html") && !f.endsWith(".map"))].sort();
      const html = Object.values(bundle).filter((f) => f.fileName.endsWith(".html"))
        .map((f) => String(f.source)).join("");
      const version = crypto.createHash("sha256").update(assets.join("|") + html).digest("hex").slice(0, 10);
      const sw = fs.readFileSync(new URL("./src/sw.js", import.meta.url), "utf8")
        .replace("__VERSION__", version)
        .replace('"__ASSETS__"', assets.map((a) => JSON.stringify("./" + a)).join(",\n  "));
      this.emitFile({ type: "asset", fileName: "sw.js", source: sw });
    },
  };
}

export default defineConfig({
  // Rutas relativas: funciona en franciscov1988-droid.github.io/biblioteca/ sin configurar nada.
  base: "./",
  plugins: [react(), serviceWorker()],
  build: { target: "es2020" },
});
