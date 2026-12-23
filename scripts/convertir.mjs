// Convierte el index.html clásico de Mi Biblioteca (React + Babel en el navegador)
// en el código fuente del proyecto Vite.
// Uso: node convertir.mjs <index.html clásico> <carpeta del proyecto Vite>
// Escribe: <proyecto>/index.html y <proyecto>/src/App.jsx. No toca nada más.
import fs from "node:fs";
import path from "node:path";

const [, , src, dest] = process.argv;
if (!src || !dest) { console.error("Uso: node convertir.mjs <index.html> <proyecto>"); process.exit(1); }
let html = fs.readFileSync(src, "utf8");

// 1) El código de la app: el único <script type="text/babel">.
const m = html.match(/<script type="text\/babel"[^>]*>([\s\S]*?)<\/script>\s*/);
if (!m) throw new Error("No encontré el <script type=\"text/babel\">");
let app = m[1];
const RENDER = 'ReactDOM.createRoot(document.getElementById("root")).render(<App />);';
if (!app.includes(RENDER)) throw new Error("No encontré la línea final que dibuja la app");
if (!/^\s*const \{[^}]*\} = React;/.test(app)) throw new Error("No encontré la línea que toma los hooks de React");
const header =
  "// Generado desde el index.html clásico con scripts/convertir.mjs.\n" +
  "// Antes React y Babel venían de internet y Babel traducía este código en el teléfono\n" +
  "// cada vez que se abría la app. Ahora Vite lo traduce una sola vez al publicar.\n" +
  'import React from "react";\n' +
  'import * as ReactDOM from "react-dom/client";\n';
// Arreglo necesario con Vite: ahora la app arranca en milisegundos, antes de que llegue el
// script de Google (accounts.google.com/gsi/client). Antes Babel tardaba lo suficiente para
// que casi siempre ya estuviera. Si Google llega tarde, el permiso se prepara al pedirlo.
const ANCLA_GOOGLE = '      if (!tokenClient) return rej(new Error("Google Drive no está configurado.';
const ARREGLO_GOOGLE = '      if (!tokenClient && clientId) init(clientId); // el script de Google pudo llegar después de arrancar\n';
if (!app.includes(ARREGLO_GOOGLE)) {
  const i = app.indexOf(ANCLA_GOOGLE);
  if (i < 0 || app.indexOf(ANCLA_GOOGLE, i + 1) >= 0) throw new Error("No encontré dónde preparar el permiso de Google (requestToken)");
  app = app.slice(0, i) + ARREGLO_GOOGLE + app.slice(i);
}
fs.mkdirSync(path.join(dest, "src"), { recursive: true });
fs.writeFileSync(path.join(dest, "src", "App.jsx"), header + app.replace(/^\n/, ""));

// 2) La página: sin React/Babel de internet y con el código compilado por Vite.
html = html.replace(m[0], '<script type="module" src="./src/App.jsx"></script>\n');
const cdn = [
  /[ \t]*<!-- React \+ Babel \(CDN\) -->\n/,
  /[ \t]*<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/react\/[^"]*"[^>]*><\/script>\n/,
  /[ \t]*<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/react-dom\/[^"]*"[^>]*><\/script>\n/,
  /[ \t]*<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/babel-standalone\/[^"]*"[^>]*><\/script>\n/,
];
for (const re of cdn) {
  if (!re.test(html)) throw new Error("No encontré en la página: " + re);
  html = html.replace(re, "");
}
// Vite deja los archivos de /public tal cual; el manifiesto y los íconos ya están ahí.
fs.writeFileSync(path.join(dest, "index.html"), html);
console.log("Listo:", path.join(dest, "index.html"), "y", path.join(dest, "src", "App.jsx"));
