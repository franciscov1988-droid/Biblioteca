/* ============================================================
   Service Worker — Mi Biblioteca
   Permite que la app funcione sin conexión (PWA).
   - La app (HTML) usa "red primero": si hay internet, trae lo último;
     si no, usa la copia guardada.
   - El código compilado y las librerías usan "caché primero".
   La versión (CACHE) y la lista de archivos las escribe Vite al compilar
   (ver vite.config.js): cada publicación nueva cambia este archivo y los
   celulares reciben la actualización solos.
   ============================================================ */
const PREFIX = "biblioteca-";
const CACHE = PREFIX + "__VERSION__";

// Recursos que se guardan al instalar (el "esqueleto" de la app).
const PRECACHE = [
  "./",
  "./index.html",
  "__ASSETS__",
];

// Orígenes cuyos recursos sí guardamos en caché al vuelo (librerías y fuentes).
const RUNTIME_HOSTS = [
  "cdnjs.cloudflare.com",
  "cdn.jsdelivr.net",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      // addAll falla si UN recurso falla; por eso los agregamos tolerando errores.
      Promise.allSettled(PRECACHE.map((u) => c.add(new Request(u, { cache: "reload" }))))
    )
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      // Solo borra cachés viejos de esta app ("biblioteca-v1", "biblioteca-v2"...).
      // Las otras apps publicadas en franciscov1988-droid.github.io comparten este
      // almacenamiento, así que sus cachés no se tocan.
      Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// La página puede pedir activar de inmediato la versión nueva.
self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  // Solo los archivos de esta app (no los de otras apps del mismo sitio).
  const scope = new URL(self.registration.scope);
  if (sameOrigin && !url.pathname.startsWith(scope.pathname)) return;
  const isNav = req.mode === "navigate" ||
                (sameOrigin && (url.pathname.endsWith("/") || url.pathname.endsWith(".html")));

  // 1) La app (HTML): RED PRIMERO, con respaldo en caché si no hay internet.
  if (isNav) {
    e.respondWith(
      fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy)).catch(() => {});
        }
        return resp;
      }).catch(() =>
        caches.match(req).then((r) => r || caches.match("./index.html").then((r2) => r2 || caches.match("./")))
      )
    );
    return;
  }

  // 2) Código compilado (con huella en el nombre), librerías, fuentes y recursos propios:
  //    CACHÉ PRIMERO, y si no, red (y se guarda).
  const cacheable = sameOrigin || RUNTIME_HOSTS.includes(url.hostname);
  if (cacheable) {
    e.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((resp) => {
          if (resp && (resp.ok || resp.type === "opaque")) {
            const copy = resp.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return resp;
        });
      }).catch(() => caches.match(req))
    );
    return;
  }

  // 3) Todo lo demás (APIs de Google/Dropbox/Telegram/Open Library): red normal,
  //    sin caché. Si no hay internet, simplemente falla como siempre.
});
