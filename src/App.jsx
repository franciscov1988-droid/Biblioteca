// Generado desde el index.html clásico con scripts/convertir.mjs.
// Antes React y Babel venían de internet y Babel traducía este código en el teléfono
// cada vez que se abría la app. Ahora Vite lo traduce una sola vez al publicar.
import React from "react";
import * as ReactDOM from "react-dom/client";
const { useState, useEffect, useRef, useCallback, useMemo } = React;

/* ============================================================
   CONFIGURACIÓN — Google Drive
   Pega aquí tu Client ID de Google (ver instrucciones abajo).
   Si lo dejas vacío podrás pegarlo desde Ajustes dentro de la app.
   ============================================================ */
const DRIVE_CLIENT_ID = "182478435193-uhsk9a2mofsmp0btoqiq6th85hmogus9.apps.googleusercontent.com"; // tu Client ID
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
// La copia de prueba pone esto en true: usa otra base local y otra carpeta de Drive
const TEST_BUILD = false;
const DRIVE_FOLDER_NAME = TEST_BUILD ? "Mi Biblioteca — PRUEBA sincronización" : "Mi Biblioteca — Libros leídos";

/* ============================================================
   ICONOS (SVG en línea, sin dependencias)
   ============================================================ */
const Ic = {
  book:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  plus:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
  search:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  settings:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  x:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  star:(p)=><svg width={p.s||16} height={p.s||16} viewBox="0 0 24 24" fill={p.fill?"currentColor":"none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  grid:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  list:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  upload:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>,
  download:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>,
  file:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>,
  edit:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>,
  trash:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6M14 11v6"/></svg>,
  cloud:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  json:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/></svg>,
  check:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>,
  alert:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>,
  image:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>,
  loader:(p)=><svg className="spin" width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.5"/></svg>,
  open:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/></svg>,
  books:(p)=><svg width={p.s||22} height={p.s||22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h6"/></svg>,
  bookOpen:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  chevL:(p)=><svg width={p.s||26} height={p.s||26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>,
  chevR:(p)=><svg width={p.s||26} height={p.s||26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>,
  contrast:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>,
  chart:(p)=><svg width={p.s||20} height={p.s||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1" fill="currentColor" stroke="none"/><rect x="12" y="8" width="3" height="10" rx="1" fill="currentColor" stroke="none"/><rect x="17" y="4" width="3" height="14" rx="1" fill="currentColor" stroke="none"/></svg>,
  move:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/></svg>,
  send:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>,
  flag:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>,
  library:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 3h4v18H4zM10 3h4v18h-4z"/><path d="M16.5 3.6l3.5.9-4 16.4-3.4-.9"/></svg>,
  headphones:(p)=><svg width={p.s||18} height={p.s||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a1 1 0 01-1-1v-3a1 1 0 011-1h3zM3 19a2 2 0 002 2h1a1 1 0 001-1v-3a1 1 0 00-1-1H3z"/></svg>,
};

/* ============================================================
   INDEXEDDB — base de datos local
   Stores: books (metadatos+portada), files (blobs), settings
   ============================================================ */
const DB = (() => {
  const NAME = TEST_BUILD ? "BibliotecaLeidosDB_PRUEBA" : "BibliotecaLeidosDB", VER = 1;
  let _p = null;
  function open() {
    if (_p) return _p;
    _p = new Promise((res, rej) => {
      const r = indexedDB.open(NAME, VER);
      r.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("books")) db.createObjectStore("books", { keyPath: "id" });
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files", { keyPath: "id" });
        if (!db.objectStoreNames.contains("settings")) db.createObjectStore("settings", { keyPath: "key" });
      };
      r.onsuccess = (e) => res(e.target.result);
      r.onerror = (e) => rej(e.target.error);
    });
    return _p;
  }
  function tx(store, mode, fn) {
    return open().then((db) => new Promise((res, rej) => {
      const t = db.transaction(store, mode);
      const s = t.objectStore(store);
      let out;
      Promise.resolve(fn(s)).then((v) => { out = v; });
      t.oncomplete = () => res(out);
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error);
    }));
  }
  const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  return {
    getAllBooks: () => tx("books", "readonly", (s) => req(s.getAll())),
    putBook: (b) => tx("books", "readwrite", (s) => req(s.put(b))),
    deleteBook: (id) => tx("books", "readwrite", (s) => req(s.delete(id))),
    getFile: (id) => tx("files", "readonly", (s) => req(s.get(id))),
    putFile: (id, blob) => tx("files", "readwrite", (s) => req(s.put({ id, blob }))),
    deleteFile: (id) => tx("files", "readwrite", (s) => req(s.delete(id))),
    getSetting: (key) => tx("settings", "readonly", (s) => req(s.get(key))).then((r) => (r ? r.value : undefined)),
    setSetting: (key, value) => tx("settings", "readwrite", (s) => req(s.put({ key, value }))),
  };
})();

/* ============================================================
   GOOGLE DRIVE — subir/descargar archivos (scope drive.file)
   ============================================================ */
const Drive = (() => {
  let tokenClient = null, accessToken = null, tokenExpiry = 0, folderId = null, clientId = "";

  let pending = null;
  const stats = { up: 0, down: 0, calls: 0 };   // datos usados en esta sesión (bytes)

  // El permiso de Google dura ~1 hora. Se guarda en este dispositivo para que, si cierras y
  // vuelves a abrir la app dentro de esa hora, la sincronización funcione sin ventana de Google.
  function rememberToken() {
    try { DB.setSetting("driveToken", accessToken ? { value: accessToken, exp: tokenExpiry } : null); } catch (e) {}
  }
  function setToken(t, exp) { accessToken = t || null; tokenExpiry = exp || 0; }

  function ready() { return typeof google !== "undefined" && google.accounts && google.accounts.oauth2; }
  function tokenValid() { return !!accessToken && Date.now() < tokenExpiry - 60000; }

  function mapErr(e) {
    const t = (e && e.type) || (e && e.error) || "";
    if (t === "popup_closed") return "Se cerró la ventana de Google antes de otorgar el permiso. Reintenta y elige tu cuenta sin cerrar el popup.";
    if (t === "popup_failed_to_open") return "El navegador bloqueó la ventana emergente. Permite las ventanas emergentes para este sitio y vuelve a intentar.";
    if (t === "access_denied") return "Google denegó el acceso. Agrega tu cuenta como usuario de prueba en la consola de Google.";
    if (t === "interaction_required" || t === "login_required" || t === "consent_required")
      return "Tu sesión de Google caducó. Pulsa «Conectar Google Drive» en Ajustes para reconectar.";
    return "No se pudo autorizar en Google (" + (t || "motivo desconocido") + "). Activa las cookies de terceros para accounts.google.com o prueba en Chrome de escritorio.";
  }

  function init(cid) {
    clientId = cid;
    if (!ready() || !cid) return false;
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: cid,
      scope: DRIVE_SCOPE,
      callback: (resp) => {
        if (resp && resp.access_token) {
          accessToken = resp.access_token;
          tokenExpiry = Date.now() + ((resp.expires_in ? resp.expires_in : 3600) * 1000);
          rememberToken();
          if (pending) { pending.resolve(accessToken); pending = null; }
        } else if (pending) {
          pending.reject(new Error(mapErr(resp))); pending = null;
        }
      },
      error_callback: (err) => {
        if (pending) { pending.reject(new Error(mapErr(err))); pending = null; }
      },
    });
    return true;
  }

  // Una sola petición de permiso a la vez: si ya hay una en curso, todos esperan esa misma
  // (antes, dos peticiones juntas dejaban a la primera esperando para siempre).
  let pendingP = null;
  function requestToken(interactive, fresh) {
    if (pendingP && !interactive && !fresh) return pendingP;
    if (pending) { pending.reject(new Error("Se pidió el permiso de nuevo")); pending = null; }
    const p = new Promise((res, rej) => {
      if (!tokenClient && clientId) init(clientId); // el script de Google pudo llegar después de arrancar
      if (!tokenClient) return rej(new Error("Google Drive no está configurado. Agrega tu Client ID en Ajustes."));
      const timer = setTimeout(() => {
        if (pending && pending.resolve === done) { pending = null; rej(new Error("Google no respondió. Toca la nube para sincronizar.")); }
      }, interactive ? 180000 : 20000);
      const done = (t) => { clearTimeout(timer); res(t); };
      pending = { resolve: done, reject: (e) => { clearTimeout(timer); rej(e); } };
      try { tokenClient.requestAccessToken({ prompt: interactive ? "consent" : "" }); }
      catch (e) { clearTimeout(timer); pending = null; rej(e); }
    });
    pendingP = p;
    const clear = () => { if (pendingP === p) pendingP = null; };
    p.then(clear, clear);
    return p;
  }

  // Devuelve un token válido. Si caducó o falta, lo refresca EN SILENCIO (sin popup)
  // cuando ya diste permiso antes. Solo connect() abre la ventana de Google.
  async function getToken() {
    if (tokenValid()) return accessToken;
    return requestToken(false);
  }

  // Conexión interactiva (botón «Conectar Google Drive» en Ajustes)
  async function connect() {
    return requestToken(true);
  }

  // fetch autenticado: añade el token y, si Google responde 401 (token vencido),
  // lo refresca una vez en silencio y reintenta. Esto evita las desconexiones.
  async function authFetch(url, opts, _retried) {
    opts = opts || {};
    let token = await getToken();
    const headers = Object.assign({}, opts.headers || {}, { Authorization: "Bearer " + token });
    const b = opts.body;
    stats.calls++;
    stats.up += (b && (b.size || b.length)) || 0;
    let r = await fetch(url, Object.assign({}, opts, { headers }));
    const len = +((r.headers && r.headers.get && r.headers.get("content-length")) || 0);
    if (len) stats.down += len;
    else if (TEST_BUILD && r.clone) { try { r.clone().blob().then(x => { stats.down += x.size; }).catch(() => {}); } catch (e) {} }
    if (r.status === 401 && !_retried) {
      accessToken = null; tokenExpiry = 0;
      await getToken();
      return authFetch(url, opts, true);
    }
    return r;
  }

  function getToken_legacy(silent) { return getToken(); }

  // Traduce el error real que devuelve la API de Drive a un mensaje claro
  async function apiErr(r) {
    let j = null; try { j = await r.json(); } catch (e) {}
    const m = j && j.error && j.error.message;
    const reason = j && j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason;
    if (reason === "accessNotConfigured" || (m && /has not been used in project|is disabled/i.test(m)))
      return "La API de Google Drive no está habilitada en tu proyecto de Google. Actívala en «APIs y servicios → Biblioteca → Google Drive API → Habilitar» (en el MISMO proyecto del Client ID) y espera 1-2 minutos.";
    if (reason === "insufficientPermissions" || (m && /insufficient authentication scopes/i.test(m)))
      return "El permiso otorgado no incluye acceso a Drive. Desconecta y vuelve a conectar, aceptando el permiso de archivos.";
    if (reason === "storageQuotaExceeded" || (m && /quota/i.test(m)))
      return "Tu Google Drive no tiene espacio disponible.";
    return "Google Drive respondió " + r.status + (m ? ": " + m : "");
  }

  async function ensureFolder() {
    if (folderId) return folderId;
    const token = await getToken();
    const q = encodeURIComponent(`name='${DRIVE_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
    const r = await authFetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)`, {
      headers: { Authorization: "Bearer " + token },
    });
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    if (d.files && d.files.length) { folderId = d.files[0].id; return folderId; }
    const r2 = await authFetch("https://www.googleapis.com/drive/v3/files?fields=id", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ name: DRIVE_FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" }),
    });
    if (!r2.ok) throw new Error(await apiErr(r2));
    const d2 = await r2.json();
    folderId = d2.id;
    return folderId;
  }

  async function upload(fileBlob, name, mime) {
    const token = await getToken();
    const parent = await ensureFolder();
    const meta = { name, parents: [parent] };
    const boundary = "-------bib" + Date.now();
    const head = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: ${mime || "application/octet-stream"}\r\n\r\n`;
    const tail = `\r\n--${boundary}--`;
    const body = new Blob([head, fileBlob, tail], { type: "multipart/related; boundary=" + boundary });
    const r = await authFetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink,size", {
      method: "POST", headers: { Authorization: "Bearer " + token }, body,
    });
    if (!r.ok) throw new Error(await apiErr(r));
    return r.json();
  }

  async function download(fileId) {
    const token = await getToken();
    const r = await authFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
      headers: { Authorization: "Bearer " + token },
    });
    if (!r.ok) throw new Error(await apiErr(r));
    return r.blob();
  }

  async function remove(fileId) {
    try {
      const token = await getToken();
      await authFetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        method: "DELETE", headers: { Authorization: "Bearer " + token },
      });
    } catch (e) { /* silencioso: el archivo puede ya no existir */ }
  }

  // --- Sincronización de datos: un único archivo JSON en la carpeta de la app ---
  const DATA_NAME = "__biblioteca_datos.json";
  let libFileId = null;

  async function findLibraryFile() {
    if (libFileId) return libFileId;
    const token = await getToken();
    const parent = await ensureFolder();
    const q = encodeURIComponent(`name='${DATA_NAME}' and '${parent}' in parents and trashed=false`);
    const r = await authFetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc`, {
      headers: { Authorization: "Bearer " + token },
    });
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    libFileId = (d.files && d.files[0] && d.files[0].id) || null;
    return libFileId;
  }

  // Datos mínimos del archivo de la biblioteca (unos cientos de bytes): sirven para saber si
  // otro dispositivo lo cambió sin tener que bajarlo entero.
  async function libraryMeta() {
    if (libFileId) {
      const r = await authFetch(`https://www.googleapis.com/drive/v3/files/${libFileId}?fields=id,version,modifiedTime,trashed`, {});
      if (r.ok) { const d = await r.json(); if (!d.trashed) return d; }
      else if (r.status !== 404) throw new Error(await apiErr(r));
      libFileId = null;
    }
    const parent = await ensureFolder();
    const q = encodeURIComponent(`name='${DATA_NAME}' and '${parent}' in parents and trashed=false`);
    const r = await authFetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,version,modifiedTime)&orderBy=modifiedTime desc`, {});
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    const f = (d.files && d.files[0]) || null;
    libFileId = f ? f.id : null;
    return f;
  }

  // Portadas: un archivo pequeño por portada, nombrado por su huella. Si la portada no cambia,
  // no se vuelve a subir ni a bajar.
  const COVER_PREFIX = "__portada_";
  async function listCovers() {
    const parent = await ensureFolder();
    const q = encodeURIComponent(`'${parent}' in parents and name contains '${COVER_PREFIX}' and trashed=false`);
    const out = {};
    let pageToken = "";
    for (let i = 0; i < 50; i++) {
      const r = await authFetch(`https://www.googleapis.com/drive/v3/files?q=${q}&pageSize=1000&fields=nextPageToken,files(id,name,createdTime)` + (pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : ""), {});
      if (!r.ok) throw new Error(await apiErr(r));
      const d = await r.json();
      for (const f of (d.files || [])) {
        const m = /^__portada_([0-9a-f]+)/.exec(f.name || "");
        if (m && !out[m[1]]) out[m[1]] = { id: f.id, createdTime: f.createdTime };
      }
      if (!d.nextPageToken) break;
      pageToken = d.nextPageToken;
    }
    return out;
  }
  async function uploadCover(key, blob) {
    const parent = await ensureFolder();
    const ext = /png/.test(blob.type) ? "png" : /webp/.test(blob.type) ? "webp" : "jpg";
    const meta = { name: COVER_PREFIX + key + "." + ext, parents: [parent], mimeType: blob.type || "image/jpeg" };
    const boundary = "-------cov" + Date.now();
    const head = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: ${blob.type || "image/jpeg"}\r\n\r\n`;
    const tail = `\r\n--${boundary}--`;
    const body = new Blob([head, blob, tail], { type: "multipart/related; boundary=" + boundary });
    const r = await authFetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", { method: "POST", body });
    if (!r.ok) throw new Error(await apiErr(r));
    return (await r.json()).id;
  }

  async function loadLibrary() {
    const id = await findLibraryFile();
    if (!id) return null;
    const token = await getToken();
    const r = await authFetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`, {
      headers: { Authorization: "Bearer " + token },
    });
    if (!r.ok) throw new Error(await apiErr(r));
    try { return await r.json(); } catch (e) { return null; }
  }

  async function saveLibrary(payload) {
    const token = await getToken();
    const parent = await ensureFolder();
    const json = new Blob([JSON.stringify(payload)], { type: "application/json" });
    const id = await findLibraryFile();
    if (id) {
      // Actualiza el contenido del archivo existente
      const r = await authFetch(`https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media&fields=id,version`, {
        method: "PATCH", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: json,
      });
      if (r.status === 404) { libFileId = null; return saveLibrary(payload); }
      if (!r.ok) throw new Error(await apiErr(r));
      const d = await r.json();
      return { id: d.id || id, version: d.version };
    }
    // Crea el archivo la primera vez
    const meta = { name: DATA_NAME, parents: [parent] };
    const boundary = "-------lib" + Date.now();
    const head = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n`;
    const tail = `\r\n--${boundary}--`;
    const body = new Blob([head, json, tail], { type: "multipart/related; boundary=" + boundary });
    const r = await authFetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,version", {
      method: "POST", headers: { Authorization: "Bearer " + token }, body,
    });
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    libFileId = d.id;
    return { id: d.id, version: d.version };
  }

  return {
    init, getToken, connect, authFetch, upload, download, remove, ensureFolder,
    loadLibrary, saveLibrary, libraryMeta, listCovers, uploadCover, downloadCover: download,
    ready, isConfigured: () => !!clientId, hasToken: () => tokenValid(), setToken,
    waitingToken: () => !!pendingP,
    retryToken: () => requestToken(false, true),   // con tu toque, pide el permiso de nuevo si el anterior quedó esperando
    stats: () => ({ ...stats }),
    clearToken: () => { accessToken = null; tokenExpiry = 0; folderId = null; libFileId = null; rememberToken(); },
  };
})();

/* ============================================================
   SINCRONIZACIÓN — piezas sin estado (combinar, preparar lo que va a Drive)
   - En Drive viaja un JSON liviano: sin las portadas, que van como archivos aparte.
   - Antes de subir se combina con lo que ya hay en Drive.
   ============================================================ */
// Registro de tiempos de la última sincronización (lo muestra la copia de prueba)
const SyncTrace = { last: null, cur: null,
  start(kind) { this.cur = { kind, t0: performance.now(), t: performance.now(), steps: [] }; },
  mark(label) { const c = this.cur; if (!c) return; const now = performance.now(); c.steps.push(label + " " + ((now - c.t) / 1000).toFixed(1) + " s"); c.t = now; },
  end(ok) { const c = this.cur; if (!c) return; c.total = (performance.now() - c.t0) / 1000; c.ok = ok; c.at = Date.now(); this.cur = null;
    if (!(ok && c.kind === "mirada" && c.steps.length <= 2)) this.last = c; },  // una mirada sin novedades no tapa la anterior
};

const SyncKit = (() => {
  // Corre fn sobre items con hasta n a la vez (para portadas: mucho más rápido que una por una)
  async function pool(items, n, fn) {
    let i = 0, err = null;
    const worker = async () => { while (i < items.length && !err) { const it = items[i++]; try { await fn(it); } catch (e) { err = e; } } };
    await Promise.all(Array.from({ length: Math.min(n, items.length) }, worker));
    if (err) throw err;
  }
  // JSON con las claves ordenadas: el mismo contenido siempre da el mismo texto
  function stable(v) {
    if (v === null || v === undefined || typeof v !== "object") return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
    return "{" + Object.keys(v).filter(k => v[k] !== undefined).sort()
      .map(k => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
  }
  async function sha(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  const isDataCover = (c) => typeof c === "string" && c.startsWith("data:") && c.indexOf(";base64,") > 0;
  const keyCache = new Map();
  async function coverKey(cover) {
    let k = keyCache.get(cover);
    if (!k) {
      if (keyCache.size > 3000) keyCache.clear();
      k = (await sha(cover)).slice(0, 24);
      keyCache.set(cover, k);
    }
    return k;
  }
  function dataUrlToBlob(u) {
    const i = u.indexOf(",");
    const mime = u.slice(5, i).split(";")[0] || "image/jpeg";
    const bin = atob(u.slice(i + 1));
    const arr = new Uint8Array(bin.length);
    for (let j = 0; j < bin.length; j++) arr[j] = bin.charCodeAt(j);
    return new Blob([arr], { type: mime });
  }
  function blobToDataUrl(blob) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.onerror = () => rej(fr.error);
      fr.readAsDataURL(blob);
    });
  }
  const stamp = (b) => { const v = (b && (b.dateModified || b.dateAdded)) || 0; return typeof v === "string" ? (Date.parse(v) || 0) : v; };

  // Combina local y Drive por libro: gana la versión editada más recientemente; la posición de
  // lectura se combina aparte (gana la página leída más reciente); y se aplican los borrados.
  // Si el ganador llega sin portada pero esta copia tiene esa misma portada, se conserva la de aquí.
  async function merge(localBooks, localTomb, remote) {
    const remoteBooks = (remote && remote.books) || [];
    const remoteTomb = (remote && remote.deleted) || [];
    const tombMap = new Map();
    [...(localTomb || []), ...remoteTomb].forEach(t => {
      if (!t || !t.id) return;
      const p = tombMap.get(t.id);
      if (!p || (t.at || 0) > (p.at || 0)) tombMap.set(t.id, t);
    });
    const localMap = new Map();
    (localBooks || []).forEach(b => { if (b && b.id) localMap.set(b.id, b); });
    const remoteMap = new Map();
    remoteBooks.forEach(b => { if (b && b.id) remoteMap.set(b.id, b); });
    const ids = new Set([...localMap.keys(), ...remoteMap.keys()]);
    const out = [];
    for (const id of ids) {
      const l = localMap.get(id), r = remoteMap.get(id);
      let w = (!l || (r && stamp(r) >= stamp(l))) ? r : l;
      const o = w === l ? r : l;
      if (o && (o.readerCfiAt || 0) > (w.readerCfiAt || 0)) w = { ...w, readerCfi: o.readerCfi, readerCfiAt: o.readerCfiAt };
      if (!w.cover && w.coverKey && l && isDataCover(l.cover) && await coverKey(l.cover) === w.coverKey) {
        w = { ...w, cover: l.cover }; delete w.coverKey;
      } else if (w.cover && w.coverKey) {
        w = { ...w }; delete w.coverKey;
      }
      const t = tombMap.get(id);
      if (t) {
        if ((t.at || 0) >= stamp(w)) continue;   // el borrado es más nuevo → se elimina
        tombMap.delete(id);                       // el libro se re-editó después → revive
      }
      out.push(w);
    }
    return { books: out, tomb: Array.from(tombMap.values()) };
  }

  // Lo que va a Drive: cada portada se cambia por su huella (coverKey).
  // covers: huella → portada, para subir las que Drive aún no tenga.
  async function slim(books, tomb) {
    const list = [], covers = new Map();
    for (const b of (books || [])) {
      if (!b || !b.id) continue;
      const s = { ...b };
      if (isDataCover(b.cover)) {
        const k = await coverKey(b.cover);
        s.coverKey = k; delete s.cover; covers.set(k, b.cover);
      } else if (b.cover) {
        delete s.coverKey;          // enlace corto: viaja tal cual
      } else {
        delete s.cover;
        if (!b.coverKey) delete s.coverKey;   // si tiene huella, la portada aún no se bajó aquí
      }
      list.push(s);
    }
    list.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const deleted = (tomb || []).filter(t => t && t.id).slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const hash = await sha(stable({ books: list, deleted }));
    return { books: list, deleted, hash, covers };
  }

  return { stable, sha, coverKey, isDataCover, dataUrlToBlob, blobToDataUrl, merge, slim, pool };
})();

/* ============================================================
   DROPBOX — tercer servicio de almacenamiento (opcional)
   Usa OAuth de token (implícito) con redirección; carpeta de la app.
   ============================================================ */
const Dropbox = (() => {
  let appKey = "", token = null;

  function setKey(k) { appKey = (k || "").trim(); }
  function isConfigured() { return !!appKey; }
  function hasToken() { return !!token; }
  function clear() { token = null; }

  function connect() {
    if (!appKey) throw new Error("Falta la App key de Dropbox (ponla en Ajustes).");
    const redirect = location.origin + location.pathname;
    const url = "https://www.dropbox.com/oauth2/authorize"
      + "?client_id=" + encodeURIComponent(appKey)
      + "&response_type=token&token_access_type=online"
      + "&redirect_uri=" + encodeURIComponent(redirect)
      + "&state=dbx";
    location.href = url;   // redirección de página completa; vuelve con el token
  }

  // Se llama al cargar la app para capturar el token tras volver de Dropbox
  function captureFromHash() {
    const h = location.hash || "";
    if (h.includes("access_token") && h.includes("state=dbx")) {
      const p = new URLSearchParams(h.replace(/^#/, ""));
      token = p.get("access_token");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      return !!token;
    }
    return false;
  }

  async function upload(fileBlob, name) {
    if (!token) throw new Error("Conéctate a Dropbox primero.");
    const path = "/" + (name || "libro").replace(/[\\/:*?\"<>|]/g, "_");
    const r = await fetch("https://content.dropboxapi.com/2/files/upload", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Dropbox-API-Arg": JSON.stringify({ path, mode: "add", autorename: true, mute: true }),
        "Content-Type": "application/octet-stream",
      },
      body: fileBlob,
    });
    if (!r.ok) throw new Error("Dropbox: error al subir (" + r.status + ")");
    const d = await r.json();
    return { storage: "dropbox", dropboxId: d.id, dropboxPath: d.path_lower };
  }

  async function download(pathOrId) {
    if (!token) throw new Error("Conéctate a Dropbox primero.");
    const r = await fetch("https://content.dropboxapi.com/2/files/download", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Dropbox-API-Arg": JSON.stringify({ path: pathOrId }) },
    });
    if (!r.ok) throw new Error("Dropbox: no se pudo descargar (" + r.status + ")");
    return r.blob();
  }

  async function remove(pathOrId) {
    if (!token) return;
    try {
      await fetch("https://api.dropboxapi.com/2/files/delete_v2", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathOrId }),
      });
    } catch (e) {}
  }

  return { setKey, isConfigured, hasToken, clear, connect, captureFromHash, upload, download, remove };
})();

/* ============================================================
   TELEGRAM — almacenamiento en un canal, vía Worker de Cloudflare
   Necesita: URL del Worker (proxy CORS), token del bot y chat_id
   del canal (el bot debe ser administrador del canal).
   ============================================================ */
const Telegram = (() => {
  let worker = "", token = "", chatId = "";

  function config(w, t, c) {
    worker = (w || "").trim().replace(/\/+$/, "");
    token = (t || "").trim();
    chatId = (c || "").trim();
  }
  function isConfigured() { return !!(worker && token && chatId); }
  function base() { return worker + "/bot" + token; }

  async function apiErr(r) {
    let j = null; try { j = await r.json(); } catch (e) {}
    if (j && j.description) return "Telegram: " + j.description;
    return "Telegram respondió " + r.status + ". Revisa la URL del Worker y el token del bot.";
  }

  async function upload(blob, name) {
    if (!isConfigured()) throw new Error("Configura Telegram en Ajustes (URL del Worker, token del bot y canal).");
    if (blob.size > 50 * 1024 * 1024) throw new Error("Telegram (vía bot) solo admite archivos de hasta 50 MB.");
    const fd = new FormData();
    fd.append("chat_id", chatId);
    fd.append("document", blob, name || "libro.epub");
    const r = await fetch(base() + "/sendDocument", { method: "POST", body: fd });
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    if (!d.ok) throw new Error("Telegram: " + (d.description || "no se pudo subir el archivo."));
    const doc = d.result && d.result.document;
    if (!doc || !doc.file_id) throw new Error("Telegram no devolvió el identificador del archivo.");
    return { fileId: doc.file_id, messageId: d.result.message_id, chatId };
  }

  async function download(fileId) {
    if (!isConfigured()) throw new Error("Configura Telegram en Ajustes.");
    const r = await fetch(base() + "/getFile?file_id=" + encodeURIComponent(fileId));
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    if (!d.ok || !d.result || !d.result.file_path) throw new Error("Telegram: no se encontró el archivo (¿se borró del canal?).");
    const fr = await fetch(worker + "/file/bot" + token + "/" + d.result.file_path);
    if (!fr.ok) throw new Error("Telegram: no se pudo descargar el archivo.");
    return fr.blob();
  }

  async function remove(messageId) {
    if (!isConfigured() || !messageId) return;
    try { await fetch(base() + "/deleteMessage?chat_id=" + encodeURIComponent(chatId) + "&message_id=" + messageId); } catch (e) {}
  }

  // Prueba: valida el bot y el acceso al canal
  async function test() {
    if (!isConfigured()) throw new Error("Faltan datos: URL del Worker, token del bot y canal.");
    let r;
    try { r = await fetch(base() + "/getMe"); }
    catch (e) { throw new Error("No se pudo contactar el Worker. Revisa que la URL sea correcta y esté publicada."); }
    if (!r.ok) throw new Error(await apiErr(r));
    const d = await r.json();
    if (!d.ok) throw new Error("El token del bot no es válido.");
    const r2 = await fetch(base() + "/getChat?chat_id=" + encodeURIComponent(chatId));
    const d2 = await r2.json().catch(() => ({}));
    if (!r2.ok || !d2.ok) throw new Error("No se pudo acceder al canal. Verifica el chat_id y añade el bot como administrador del canal.");
    return { bot: d.result && d.result.username, chat: d2.result && (d2.result.title || d2.result.username || chatId) };
  }

  return { config, isConfigured, upload, download, remove, test };
})();

/* Fecha de hoy (AAAA-MM-DD) en la hora del teléfono, no en UTC */
function todayLocal() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

/* Ubicaciones de un libro (soporta varias). Compatible con libros antiguos de una sola. */
function getFiles(book) {
  if (book.files && book.files.length) return book.files;
  return book.file ? [book.file] : [];
}

/* Elimina UNA ubicación (borra el archivo del servicio correspondiente) */
async function removeLocation(bookId, f) {
  if (!f) return;
  try {
    if (f.storage === "local") await DB.deleteFile(bookId);
    else if (f.storage === "drive" && f.driveFileId) await Drive.remove(f.driveFileId);
    else if (f.storage === "dropbox" && (f.dropboxPath || f.dropboxId)) await Dropbox.remove(f.dropboxPath || f.dropboxId);
    else if (f.storage === "telegram" && f.messageId) await Telegram.remove(f.messageId);
    // link: no hay nada que borrar en el servicio externo
  } catch (e) { /* silencioso: puede que ya no exista */ }
}

/* Descarga el blob de un libro sea cual sea su ubicación */
async function fetchFromLocation(book, f) {
  if (f.storage === "link") throw new Error("Ubicación de solo enlace.");
  if (f.storage === "drive") return Drive.download(f.driveFileId);
  if (f.storage === "dropbox") return Dropbox.download(f.dropboxPath || f.dropboxId);
  if (f.storage === "telegram") return Telegram.download(f.fileId);
  const rec = await DB.getFile(book.id);
  if (!rec) throw new Error("El archivo no está en este dispositivo.");
  return rec.blob;
}

async function getBookBlob(book, preferStorage) {
  const files = getFiles(book);
  if (!files.length) throw new Error("Este libro no tiene archivo.");
  // Orden de preferencia: la ubicación pedida, luego local, luego nube (link al final: no descargable)
  const order = files.slice().sort((a, bb) => {
    const rank = (x) => x.storage === preferStorage ? 0 : x.storage === "local" ? 1 : x.storage === "link" ? 9 : 2;
    return rank(a) - rank(bb);
  });
  let lastErr = null;
  for (const f of order) {
    if (f.storage === "link") continue;
    try { return await fetchFromLocation(book, f); }
    catch (e) { lastErr = e; }
  }
  throw new Error(lastErr ? lastErr.message : "Este libro solo está guardado como enlace. Usa «Abrir enlace».");
}

const STORAGE_LABEL = { local: "En este dispositivo", drive: "Google Drive", dropbox: "Dropbox", telegram: "Telegram", link: "Enlace externo" };

/* ============================================================
   UTILIDADES
   ============================================================ */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const GENEROS = ["Ficción","No ficción","Novela","Fantasía","Ciencia ficción","Misterio","Romance","Historia","Biografía","Autoayuda","Espiritualidad","Teología","Derecho","Filosofía","Ensayo","Poesía","Técnico","Negocios","Infantil","Otro"];

function fmtSize(b) {
  if (!b) return "";
  if (b < 1024) return b + " B";
  if (b < 1048576) return (b / 1024).toFixed(0) + " KB";
  return (b / 1048576).toFixed(1) + " MB";
}
function fileToDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = () => rej(r.error);
    r.readAsDataURL(file);
  });
}
function blobToBase64(blob) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result.split(",")[1]);
    r.onerror = () => rej(r.error);
    r.readAsDataURL(blob);
  });
}
function base64ToBlob(b64, type) {
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: type || "application/octet-stream" });
}
// Redimensiona/comprime la portada para no inflar la base de datos ni el JSON
async function compressCover(file, maxW = 520) {
  const dataUrl = await fileToDataURL(file);
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      res(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => res(dataUrl);
    img.src = dataUrl;
  });
}
function fmtOf(file) {
  const n = (file.fileName || file.name || "").toLowerCase();
  if (n.endsWith(".epub") || (file.fileType || "").includes("epub")) return "EPUB";
  if (n.endsWith(".pdf") || (file.fileType || "").includes("pdf")) return "PDF";
  if (/\.(mp3|m4a|m4b|aac|ogg|opus|wav|flac)(\?|#|$)/.test(n) || (file.fileType || "").startsWith("audio")) return "AUDIO";
  return "";
}

// Formato mostrado del libro: "AUDIO" si es audiolibro, si no, según su archivo.
function bookFmt(book) {
  if (book && book.type === "audio") return "AUDIO";
  const f = (book && (book.file || (book.files && book.files[0]))) || null;
  return f ? fmtOf(f) : "";
}

/* ============================================================
   CARGA DE LIBRERÍAS BAJO DEMANDA (JSZip, epub.js, pdf.js)
   Se descargan solo la primera vez que se usan.
   ============================================================ */
const CDN = {
  jszip: "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
  epub: "https://cdn.jsdelivr.net/npm/epubjs@0.3.93/dist/epub.min.js",
  pdf: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  pdfWorker: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",
};
const _libs = {};
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = () => res();
    s.onerror = () => rej(new Error("No se pudo cargar una librería (revisa tu conexión): " + src));
    document.head.appendChild(s);
  });
}
async function ensureJSZip() {
  if (window.JSZip) return;
  if (!_libs.jszip) _libs.jszip = loadScript(CDN.jszip);
  await _libs.jszip;
}
async function ensureEpub() {
  await ensureJSZip();                 // epub.js necesita JSZip como global
  if (window.ePub) return;
  if (!_libs.epub) _libs.epub = loadScript(CDN.epub);
  await _libs.epub;
}
async function ensurePdf() {
  if (window.pdfjsLib) return;
  if (!_libs.pdf) _libs.pdf = loadScript(CDN.pdf).then(() => {
    if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = CDN.pdfWorker;
  });
  await _libs.pdf;
}

/* ============================================================
   EXTRACCIÓN AUTOMÁTICA DE DATOS DEL ARCHIVO
   ============================================================ */
function dcText(doc, tag) {
  // Busca metadatos Dublin Core, con o sin espacio de nombres
  let el = doc.getElementsByTagNameNS("http://purl.org/dc/elements/1.1/", tag)[0];
  if (!el) el = doc.getElementsByTagName("dc:" + tag)[0];
  if (!el) { const all = doc.getElementsByTagName(tag); if (all.length) el = all[0]; }
  return el ? (el.textContent || "").trim() : "";
}

async function extractEpubMeta(file) {
  await ensureJSZip();
  const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
  const containerXml = await zip.file("META-INF/container.xml").async("string");
  const cdoc = new DOMParser().parseFromString(containerXml, "application/xml");
  const rootfile = cdoc.querySelector("rootfile");
  const opfPath = rootfile.getAttribute("full-path");
  const opf = await zip.file(opfPath).async("string");
  const doc = new DOMParser().parseFromString(opf, "application/xml");
  const title = dcText(doc, "title");
  const author = dcText(doc, "creator");
  const dateRaw = dcText(doc, "date");
  const year = (dateRaw.match(/\d{4}/) || [])[0] || "";
  const publisher = dcText(doc, "publisher");

  // Descripción / sinopsis incrustada en el propio EPUB
  let description = dcText(doc, "description");
  if (description) {
    description = description.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&").replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();
  }

  // Estimación de páginas + muestra del texto (en orden del spine, saltando preliminares)
  let words = 0, sample = "";
  try {
    const opfDir = opfPath.includes("/") ? opfPath.slice(0, opfPath.lastIndexOf("/") + 1) : "";
    const manifest = {};
    doc.querySelectorAll("manifest > item").forEach(it => { manifest[it.getAttribute("id")] = it.getAttribute("href"); });
    const spine = Array.from(doc.querySelectorAll("spine > itemref")).map(r => r.getAttribute("idref"));
    const order = spine.length ? spine.map(id => manifest[id]).filter(Boolean)
      : Object.keys(zip.files).filter(n => /\.x?html?$/i.test(n));
    const skip = /(cover|title|copyright|toc|nav|index|colophon|dedicat|acknowledg|credit|legal)/i;
    for (const href of order) {
      const path = href.startsWith(opfDir) ? href : (opfDir + href).replace(/^\.\//, "");
      const f = zip.file(path) || zip.file(decodeURIComponent(path));
      if (!f) continue;
      const txt = await f.async("string");
      const plain = txt.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();
      words += (plain.match(/\S+/g) || []).length;
      if (sample.length < 2600 && !skip.test(href) && plain.length > 200) {
        sample += (sample ? "\n\n" : "") + plain.slice(0, 2600 - sample.length);
      }
    }
  } catch (e) {}
  const pages = words ? String(Math.max(1, Math.round(words / 300))) : "";
  return { title, author, year, publisher, description, sample, pages, pagesApprox: !!words };
}

async function extractPdfMeta(file) {
  await ensurePdf();
  const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
  const pages = String(pdf.numPages);
  let title = "", author = "", year = "";
  try {
    const md = await pdf.getMetadata();
    const info = md.info || {};
    title = (info.Title || "").trim();
    author = (info.Author || "").trim();
    const cd = info.CreationDate || info.ModDate || "";
    const m = String(cd).match(/D:(\d{4})/) || String(cd).match(/(\d{4})/);
    if (m) year = m[1];
  } catch (e) {}
  // Muestra de texto de las primeras páginas (para generar descripción)
  let sample = "";
  try {
    const max = Math.min(pdf.numPages, 8);
    for (let i = 1; i <= max && sample.length < 2600; i++) {
      const page = await pdf.getPage(i);
      const tc = await page.getTextContent();
      const t = tc.items.map(it => it.str).join(" ").replace(/\s+/g, " ").trim();
      if (t.length > 120) sample += (sample ? "\n\n" : "") + t.slice(0, 2600 - sample.length);
    }
  } catch (e) {}
  return { title, author, year, description: "", sample, pages, pagesApprox: false };
}

async function extractMetadata(file) {
  const n = file.name.toLowerCase();
  if (n.endsWith(".epub")) return extractEpubMeta(file);
  if (n.endsWith(".pdf")) return extractPdfMeta(file);
  return {};
}

/* ============================================================
   IA (opcional) — genera una descripción con tu propia API key
   ============================================================ */
const AI = (() => {
  let key = "";
  function setKey(k) { key = (k || "").trim(); }
  function isConfigured() { return !!key; }
  async function generateSynopsis({ title, author, sample }) {
    if (!key) throw new Error("Configura tu API key de Anthropic en Ajustes para generar descripciones.");
    if (!sample || sample.length < 120) throw new Error("No hay suficiente texto del libro para generar la descripción.");
    const prompt = "A partir de este fragmento del inicio de un libro, escribe una descripción breve (2 a 3 oraciones) en español que explique de qué trata, con un tono neutral de contraportada. No inventes datos que no estén sugeridos por el texto y no incluyas encabezados ni comillas.\n\n"
      + "Título: " + (title || "(desconocido)") + "\nAutor: " + (author || "(desconocido)") + "\n\nFragmento:\n\"\"\"\n" + sample.slice(0, 2400) + "\n\"\"\"";
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 320,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!r.ok) {
      let msg = "Error de la API (" + r.status + ")";
      try { const e = await r.json(); if (e.error && e.error.message) msg = e.error.message; } catch (x) {}
      if (r.status === 401) msg = "API key de Anthropic inválida. Revísala en Ajustes.";
      throw new Error(msg);
    }
    const d = await r.json();
    const text = (d.content || []).filter(b => b.type === "text").map(b => b.text).join(" ").trim();
    if (!text) throw new Error("La IA no devolvió texto.");
    return text;
  }
  return { setKey, isConfigured, generateSynopsis };
})();

/* ============================================================
   COMPONENTES pequeños
   ============================================================ */
function Stars({ value, size = 15 }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => <span key={i} className={i <= value ? "" : "off"}><Ic.star s={size} fill={i <= value} /></span>)}
    </div>
  );
}

function RateInput({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="rate" onMouseLeave={() => setHover(0)}>
      {[1,2,3,4,5].map(i => (
        <button key={i} type="button" className={(hover || value) >= i ? "on" : ""}
          onMouseEnter={() => setHover(i)} onClick={() => onChange(i === value ? 0 : i)}>
          <Ic.star s={26} fill={(hover || value) >= i} />
        </button>
      ))}
    </div>
  );
}

/* ============================================================
   TARJETA / FILA de libro
   ============================================================ */
// Lista compacta de números de página con "…" para los huecos
function pageList(cur, total) {
  const s = new Set([1, total, cur, cur - 1, cur + 1]);
  const arr = [...s].filter(n => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = []; let prev = 0;
  for (const n of arr) { if (n - prev > 1) out.push("…"); out.push(n); prev = n; }
  return out;
}

function Pager({ page, pages, onPage }) {
  if (pages <= 1) return null;
  const nums = pageList(page, pages);
  return (
    <div className="pager">
      <button className="pg-btn" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Anterior"><Ic.chevL s={16}/></button>
      {nums.map((n, i) => n === "…"
        ? <span key={"d"+i} className="pg-dots">…</span>
        : <button key={n} className={"pg-btn" + (n === page ? " on" : "")} onClick={() => onPage(n)}>{n}</button>)}
      <button className="pg-btn" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Siguiente"><Ic.chevR s={16}/></button>
    </div>
  );
}

// Colección paginada: muestra una "página" de libros y los controles de paginación.
function PagedGrid({ items, view, onOpen, leaderId, resetKey }) {
  const pageSize = view === "list" ? 20 : 12;
  const [page, setPage] = useState(1);
  useEffect(() => { setPage(1); }, [resetKey]);
  const pages = Math.max(1, Math.ceil(items.length / pageSize));
  const curr = Math.min(page, pages);
  const start = (curr - 1) * pageSize;
  const slice = items.slice(start, start + pageSize);
  const go = (p) => { setPage(p); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <>
      {view === "grid"
        ? <div className="grid">{slice.map(b => <BookCard key={b.id} book={b} onOpen={onOpen} leader={b.id === leaderId} />)}</div>
        : <div className="list">{slice.map(b => <BookRow key={b.id} book={b} onOpen={onOpen} />)}</div>}
      <Pager page={curr} pages={pages} onPage={go} />
    </>
  );
}

function BookCard({ book, onOpen, leader }) {
  const fmt = bookFmt(book);
  const stores = getFiles(book).map(f => f.storage);
  const unread = book.status === "unread";
  const reading = book.status === "reading";
  return (
    <div className={"card" + (leader ? " card-leader" : "")} onClick={() => onOpen(book)}>
      <div className="cover">
        {unread && <span className="cover-status unread">POR LEER</span>}
        {leader
          ? <span className="leader-tag"><Ic.flag s={11}/> Por terminar</span>
          : reading && <span className="cover-status reading">LEYENDO</span>}
        <div className="cover-badges">
          {fmt && <span className="fmt-badge">{fmt}</span>}
          {stores.includes("drive") && <span className="fmt-badge drive-badge">Drive</span>}
          {stores.includes("dropbox") && <span className="fmt-badge drive-badge">Dropbox</span>}
          {stores.includes("telegram") && <span className="fmt-badge drive-badge">Telegram</span>}
          {stores.includes("link") && <span className="fmt-badge drive-badge">Enlace</span>}
        </div>
        {book.cover
          ? <img src={book.cover} alt={book.title} loading="lazy" />
          : <div className="cover-empty"><span className="ti">{book.title}</span><span className="au">{book.author}</span></div>}
        {reading && <div className="card-progress"><div style={{width:(book.progress||0)+"%"}}></div></div>}
      </div>
      <div className="card-body">
        <div className="card-title">{book.title}</div>
        <div className="card-author">{book.author || "—"}</div>
        {reading ? (() => {
          const pct = Math.max(0, Math.min(100, Math.round(book.progress || 0)));
          const almost = pct >= 85;
          const totalPg = parseInt(book.pages, 10);
          let note;
          if (totalPg) {
            const cur = Math.round((pct / 100) * totalPg);
            note = almost
              ? <>Te faltan <b>{Math.max(0, totalPg - cur)}</b> págs para terminar</>
              : <>Página <b>~{cur}</b> de {totalPg}</>;
          } else {
            note = almost ? <>¡<b>{100 - pct}%</b> para el final!</> : <>Te falta <b>{100 - pct}%</b></>;
          }
          return (
            <div className={"cp" + (almost ? " almost" : "")}>
              <div className="cp-head">
                <span className="cp-lbl">{almost ? "¡Casi lo terminas!" : "Leyendo"}</span>
                <span className="cp-pct">{pct}<small>%</small></span>
              </div>
              <div className="cp-track"><div className={"cp-fill" + (almost ? " almost" : "")} style={{width:pct+"%"}}></div></div>
              <span className="cp-note">{note}</span>
            </div>
          );
        })() : (
          <div className="card-meta">
            {book.rating ? <Stars value={book.rating} size={13} /> : <span className="muted" style={{fontSize:11}}>{unread ? "Por leer" : "Sin nota"}</span>}
            {book.genre && <span className="card-genre">{book.genre}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function BookRow({ book, onOpen }) {
  const fmt = bookFmt(book);
  const stores = getFiles(book).map(f => f.storage);
  const unread = book.status === "unread";
  return (
    <div className="row" onClick={() => onOpen(book)}>
      <div className="row-cover">
        {book.cover ? <img src={book.cover} alt="" /> : <div className="ph"><Ic.book s={18} /></div>}
      </div>
      <div className="row-main">
        <div className="t">{book.title}</div>
        <div className="a">{book.author || "—"}{book.year ? " · " + book.year : ""}</div>
      </div>
      <div className="row-side">
        {book.rating ? <Stars value={book.rating} size={13} /> : <span className="muted" style={{fontSize:11}}>—</span>}
        <div className="row-tags">
          {unread && <span className="chip badge-unread">Por leer</span>}
          {book.genre && <span className="chip">{book.genre}</span>}
          {fmt && <span className="chip chip-accent">{fmt}</span>}
          {stores.includes("drive") && <span className="chip" style={{color:"#7fb0e0"}}>Drive</span>}
          {stores.includes("dropbox") && <span className="chip" style={{color:"#7fb0e0"}}>Dropbox</span>}
          {stores.includes("telegram") && <span className="chip" style={{color:"#7fb0e0"}}>Telegram</span>}
          {stores.includes("link") && <span className="chip" style={{color:"#7fb0e0"}}>Enlace</span>}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FORMULARIO agregar/editar
   ============================================================ */
function BookForm({ initial, driveEnabled, dropboxEnabled, telegramEnabled, defaultStorage, aiEnabled, onSave, onClose, toast }) {
  const [b, setB] = useState(() => initial || {
    id: uid(), title: "", author: "", genre: "", year: "", pages: "",
    readDate: todayLocal(), rating: 0, review: "", synopsis: "",
    cover: "", file: null, status: "read", dateAdded: Date.now(),
  });
  const [newFile, setNewFile] = useState(null);       // File pendiente de guardar
  const [removeFile, setRemoveFile] = useState(false);
  const [dests, setDests] = useState(() => {
    const existing = getFiles(initial || {}).map(f => f.storage);
    if (existing.length) return existing;
    return [defaultStorage || "local"];
  });
  const [linkUrl, setLinkUrl] = useState(() => {
    const l = getFiles(initial || {}).find(f => f.storage === "link");
    return (l && l.url) || "";
  });
  const [isAudio, setIsAudio] = useState(() => !!(initial && initial.type === "audio"));
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState("");
  const [reading, setReading] = useState(false);       // leyendo metadatos del archivo
  const [genAI, setGenAI] = useState(false);           // generando descripción con IA
  const [isbn, setIsbn] = useState("");
  const [isbnBusy, setIsbnBusy] = useState(false);
  const sampleRef = useRef("");                        // muestra de texto para la IA
  const coverRef = useRef(), fileRef = useRef();
  const set = (k, v) => setB(p => ({ ...p, [k]: v }));
  const toggleDest = (s) => setDests(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  function pickAudio(on) {
    setIsAudio(on);
    set("type", on ? "audio" : null);
    if (on) { setDests(["link"]); setNewFile(null); setRemoveFile(false); if (fileRef.current) fileRef.current.value = ""; }
  }

  // Autocompletar desde el ISBN usando Open Library (gratis, sin clave).
  async function fetchByISBN() {
    const clean = (isbn || "").replace(/[^0-9Xx]/g, "");
    if (clean.length !== 10 && clean.length !== 13) { toast("Escribe un ISBN de 10 o 13 dígitos", "err"); return; }
    setIsbnBusy(true);
    try {
      const r = await fetch("https://openlibrary.org/api/books?bibkeys=ISBN:" + clean + "&format=json&jscmd=data");
      if (!r.ok) throw new Error("No se pudo consultar Open Library");
      const j = await r.json();
      const d = j["ISBN:" + clean];
      if (!d) throw new Error("No se encontró ningún libro con ese ISBN");
      const authorNames = (d.authors || []).map(a => a.name).filter(Boolean).join(", ");
      const yearMatch = (d.publish_date || "").match(/\d{4}/);
      setB(p => {
        const n = { ...p };
        if (!p.title.trim() && d.title) n.title = d.title + (d.subtitle ? ": " + d.subtitle : "");
        if (!p.author.trim() && authorNames) n.author = authorNames;
        if (!p.year && yearMatch) n.year = yearMatch[0];
        if (!p.pages && d.number_of_pages) n.pages = String(d.number_of_pages);
        return n;
      });
      // Portada: solo si aún no hay una
      let gotCover = false;
      const coverUrl = d.cover && (d.cover.large || d.cover.medium || d.cover.small);
      if (coverUrl && !b.cover) {
        try {
          const cr = await fetch(coverUrl);
          if (cr.ok) {
            const blob = await cr.blob();
            if (blob.size > 100) { set("cover", await compressCover(blob)); gotCover = true; }
          }
        } catch (e) { /* la portada es opcional */ }
      }
      toast("Datos encontrados" + (gotCover ? " (con portada)" : ""), "ok");
    } catch (e) {
      toast(e.message || "No se pudo buscar por ISBN", "err");
    } finally { setIsbnBusy(false); }
  }

  async function pickCover(e) {
    const f = e.target.files[0]; if (!f) return;
    try { set("cover", await compressCover(f)); }
    catch { toast("No se pudo procesar la imagen", "err"); }
  }

  async function runAI(sample) {
    setGenAI(true);
    try {
      const txt = await AI.generateSynopsis({ title: b.title, author: b.author, sample });
      setB(p => ({ ...p, synopsis: txt }));
      toast("Descripción generada con IA", "ok");
    } catch (e) { toast(e.message || "No se pudo generar la descripción", "err"); }
    finally { setGenAI(false); }
  }

  async function pickFile(e) {
    const f = e.target.files[0]; if (!f) return;
    const ok = /\.(epub|pdf)$/i.test(f.name);
    if (!ok) { toast("Solo se admiten archivos EPUB o PDF", "err"); return; }
    setNewFile(f); setRemoveFile(false);
    // Lee datos del archivo y rellena solo los campos que estén vacíos
    setReading(true);
    let meta = {};
    try {
      meta = await extractMetadata(f);
      sampleRef.current = meta.sample || "";
      const hadSynopsis = !!b.synopsis.trim();
      setB(p => {
        const n = { ...p };
        if (!p.title.trim() && meta.title) n.title = meta.title;
        if (!p.author.trim() && meta.author) n.author = meta.author;
        if (!p.year && meta.year) n.year = meta.year;
        if (!p.pages && meta.pages) n.pages = meta.pages;
        if (!p.synopsis.trim() && meta.description) n.synopsis = meta.description;
        return n;
      });
      if (meta.title || meta.author || meta.year || meta.pages) {
        toast(meta.pagesApprox ? "Datos tomados del archivo (páginas aproximadas)" : "Datos tomados del archivo", "ok");
      }
      // Si no traía descripción incrustada y la IA está activa, la genera del texto
      if (!hadSynopsis && !meta.description && aiEnabled && meta.sample) {
        await runAI(meta.sample);
      } else if (meta.description) {
        toast("Descripción tomada del EPUB", "ok");
      }
    } catch (err) {
      toast("No se pudieron leer los datos del archivo", "err");
    } finally { setReading(false); }
  }

  async function save() {
    if (!b.title.trim()) { toast("El título es obligatorio", "err"); return; }
    const sel = dests.slice();
    const oldFiles = getFiles(b);
    const hasExistingLink = oldFiles.some(f => f.storage === "link");
    if (sel.includes("link") && !linkUrl.trim() && !hasExistingLink) {
      toast("Pega el enlace (TeraBox, Telegram…) o quítalo de los destinos", "err"); return;
    }
    if (!sel.length && oldFiles.length && !removeFile) {
      toast("Elige al menos un lugar donde guardar el libro, o quita el archivo con la ✕", "err"); return;
    }
    setSaving(true);
    // Copias nuevas ya subidas: si algo falla a medio camino se borran para no dejar basura
    const uploaded = [];
    let noFileNote = false;
    try {
      // ¿Hay que reconstruir las ubicaciones?
      const oldStores = oldFiles.map(f => f.storage).sort().join(",");
      const newStores = sel.slice().sort().join(",");
      const oldLink = (oldFiles.find(f => f.storage === "link") || {}).url || "";
      const linkChanged = sel.includes("link") && linkUrl.trim() && linkUrl.trim() !== oldLink;
      const rebuild = !!newFile || removeFile || !initial || oldStores !== newStores || linkChanged;

      let files = oldFiles;
      let toRemove = [];   // ubicaciones viejas que se borran SOLO después de guardar todo lo nuevo

      if (removeFile) {
        // Quitar el archivo por completo
        toRemove = oldFiles.slice();
        files = [];
      } else if (rebuild) {
        let needBlobStores = sel.filter(s => s !== "link");
        // Consigue el blob si algún destino real lo necesita
        let blob = newFile || null;
        if (needBlobStores.length && !blob) {
          const src = oldFiles.find(f => f.storage !== "link");
          if (src) { setProgress("Obteniendo el archivo…"); blob = await getBookBlob(b, src.storage); }
        }
        if (needBlobStores.length && !blob) {
          // Libro sin archivo (por ejemplo, uno en papel o por conseguir): se guarda solo la ficha
          needBlobStores = [];
          noFileNote = true;
        }
        // Nombre/tipo/tamaño de referencia
        const name = (newFile && newFile.name) || (oldFiles[0] && oldFiles[0].fileName) || (b.title.trim() + ".epub");
        const type = (newFile && newFile.type) || (oldFiles[0] && oldFiles[0].fileType) || "application/octet-stream";
        const size = (newFile && newFile.size) || (blob && blob.size) || 0;
        const common = { fileName: name, fileType: type, fileSize: size };

        const built = [];
        // Primero la nube; el dispositivo al final, porque sobrescribe la copia local anterior
        const order = sel.filter(s => s !== "local").concat(sel.includes("local") ? ["local"] : []);
        for (const s of order) {
          if (s === "link") {
            const url = (linkUrl.trim() || oldLink);
            if (url) {
              const ft = /\.epub(\?|#|$)/i.test(url) ? "application/epub+zip" : (/\.pdf(\?|#|$)/i.test(url) ? "application/pdf" : "");
              built.push({ storage: "link", url, fileName: name, fileType: (type !== "application/octet-stream" ? type : ft), fileSize: 0 });
            }
            continue;
          }
          if (!needBlobStores.includes(s)) continue;
          if (s === "drive") {
            if (!driveEnabled) throw new Error("Conéctate a Google Drive o quítalo de los destinos.");
            setProgress("Subiendo a Google Drive…");
            const up = await Drive.upload(blob, name, type);
            const loc = { storage: "drive", driveFileId: up.id, driveLink: up.webViewLink, ...common };
            uploaded.push(loc); built.push(loc);
          } else if (s === "dropbox") {
            if (!dropboxEnabled) throw new Error("Conéctate a Dropbox o quítalo de los destinos.");
            setProgress("Subiendo a Dropbox…");
            const up = await Dropbox.upload(blob, name);
            const loc = { storage: "dropbox", dropboxId: up.dropboxId, dropboxPath: up.dropboxPath, ...common };
            uploaded.push(loc); built.push(loc);
          } else if (s === "telegram") {
            if (!telegramEnabled) throw new Error("Configura Telegram en Ajustes o quítalo de los destinos.");
            setProgress("Subiendo a Telegram…");
            const up = await Telegram.upload(blob, name);
            const loc = { storage: "telegram", fileId: up.fileId, messageId: up.messageId, chatId: up.chatId, ...common };
            uploaded.push(loc); built.push(loc);
          } else {
            setProgress("Guardando en este dispositivo…");
            await DB.putFile(b.id, blob);
            built.push({ storage: "local", ...common });
          }
        }
        // Mismo orden que los destinos elegidos (el primero es el principal del libro)
        files = built.sort((x, y) => sel.indexOf(x.storage) - sel.indexOf(y.storage));
        // Las ubicaciones viejas se borran al final. La copia local no, si se volvió a guardar
        // en el dispositivo (es la misma entrada y ya tiene el archivo nuevo).
        const keptLocal = built.some(f => f.storage === "local");
        toRemove = oldFiles.filter(f => f.storage !== "link" && !(f.storage === "local" && keptLocal));
      }

      const rec = { ...b, title: b.title.trim(), author: b.author.trim(), files, file: files[0] || null, dateModified: Date.now() };
      await DB.putBook(rec);
      uploaded.length = 0;   // ya forman parte del libro guardado
      for (const f of toRemove) await removeLocation(b.id, f);
      onSave(rec);
      toast(initial ? "Libro actualizado" : (noFileNote ? "Libro agregado sin archivo; puedes adjuntarlo después" : "Libro agregado a tu biblioteca"), "ok");
    } catch (e) {
      // Deshace las subidas nuevas que no llegaron a guardarse; las copias viejas siguen intactas
      for (const f of uploaded) await removeLocation(b.id, f);
      toast(e.message || "Ocurrió un error al guardar", "err");
    } finally { setSaving(false); setProgress(""); }
  }

  const curFile = removeFile ? null : (newFile || b.file);
  const curFileName = newFile ? newFile.name : (b.file && b.file.fileName);
  const curFileSize = newFile ? newFile.size : (b.file && b.file.fileSize);

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{initial ? "Editar libro" : "Agregar libro"}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Ic.x /></button>
        </div>
        <div className="modal-body">
          <div className="cover-pick" style={{marginBottom:20}}>
            <div className="cover-preview">
              {b.cover ? <img src={b.cover} alt="" />
                : <div className="ph"><Ic.image s={26} /><span>Sin portada</span></div>}
            </div>
            <div style={{flex:1, minWidth:0}}>
              <label className="lbl">Portada del libro</label>
              <input ref={coverRef} type="file" accept="image/*" className="hidden" onChange={pickCover} />
              <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => coverRef.current.click()}>
                  <Ic.upload s={16}/> {b.cover ? "Cambiar" : "Subir portada"}
                </button>
                {b.cover && <button type="button" className="btn btn-danger btn-sm" onClick={() => set("cover","")}>Quitar</button>}
              </div>
              <p className="muted" style={{fontSize:12, marginTop:10, lineHeight:1.5}}>
                JPG o PNG. Se optimiza automáticamente para que la biblioteca pese poco.
              </p>
            </div>
          </div>

          <div className="isbn-box" style={{marginBottom:20}}>
            <label className="lbl">Autollenar por ISBN</label>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              <input className="inp" style={{flex:1, minWidth:150}} value={isbn} inputMode="numeric"
                onChange={e => setIsbn(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); fetchByISBN(); } }}
                placeholder="978-84-… (10 o 13 dígitos)" />
              <button type="button" className="btn btn-ghost btn-sm" onClick={fetchByISBN} disabled={isbnBusy}>
                {isbnBusy ? <Ic.loader s={16}/> : <Ic.search s={16}/>} Buscar
              </button>
            </div>
            <p className="muted" style={{fontSize:12, marginTop:8, lineHeight:1.5}}>
              Trae título, autor, año, páginas y portada desde Open Library. Solo rellena los campos que estén vacíos.
            </p>
          </div>

          <div className="form-grid">
            <div className="full">
              <label className="lbl">Estado</label>
              <div className="seg">
                <button type="button" className={b.status === "unread" ? "on" : ""} onClick={() => set("status", "unread")}>
                  <Ic.bookOpen s={16}/> Por leer
                </button>
                <button type="button" className={b.status === "reading" ? "on" : ""} onClick={() => set("status", "reading")}>
                  <Ic.book s={16}/> Leyendo
                </button>
                <button type="button" className={(b.status === "read" || !b.status) ? "on" : ""} onClick={() => set("status", "read")}>
                  <Ic.check s={16}/> Leído
                </button>
              </div>
            </div>
            <div className="full">
              <label className="lbl">Progreso de lectura</label>
              <div style={{display:"flex", gap:10, alignItems:"center", flexWrap:"wrap"}}>
                <input className="inp" style={{maxWidth:110}} value={b.progress != null ? b.progress : ""} inputMode="numeric"
                  onChange={e => { const v = Math.max(0, Math.min(100, parseInt(e.target.value.replace(/\D/g,"")||"0",10))); setB(p => ({ ...p, progress: v, status: v >= 100 ? "read" : (v > 0 ? "reading" : p.status) })); }}
                  placeholder="0" />
                <span className="muted">% leído</span>
                <div className="reader-progress" style={{flex:1, minWidth:120}}><div style={{width:(b.progress||0)+"%"}}></div></div>
              </div>
            </div>
            <div className="full">
              <label className="lbl">Título *</label>
              <input className="inp" value={b.title} onChange={e => set("title", e.target.value)} placeholder="Ej: Asombro" autoFocus />
            </div>
            <div className="full">
              <label className="lbl">Autor</label>
              <input className="inp" value={b.author} onChange={e => set("author", e.target.value)} placeholder="Ej: Paul David Tripp" />
            </div>
            <div>
              <label className="lbl">Género</label>
              <select className="inp" value={b.genre} onChange={e => set("genre", e.target.value)}>
                <option value="">Sin género</option>
                {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            {(b.status || "read") === "read" && (
            <div>
              <label className="lbl">Fecha de lectura</label>
              <input type="date" className="inp" value={b.readDate} onChange={e => set("readDate", e.target.value)} />
            </div>
            )}
            <div>
              <label className="lbl">Año de publicación</label>
              <input className="inp" value={b.year} onChange={e => set("year", e.target.value.replace(/\D/g,"").slice(0,4))} placeholder="2021" inputMode="numeric" />
            </div>
            <div>
              <label className="lbl">Páginas</label>
              <input className="inp" value={b.pages} onChange={e => set("pages", e.target.value.replace(/\D/g,""))} placeholder="320" inputMode="numeric" />
            </div>
            <div className="full">
              <label className="lbl">Mi calificación</label>
              <RateInput value={b.rating} onChange={v => set("rating", v)} />
            </div>
            <div className="full">
              <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:10, marginBottom:7, flexWrap:"wrap"}}>
                <label className="lbl" style={{marginBottom:0}}>Descripción / sinopsis</label>
                <button type="button" className="btn btn-ghost btn-sm"
                  onClick={() => {
                    if (!aiEnabled) { toast("Configura tu API key de Anthropic en Ajustes para usar la IA", "err"); return; }
                    if (!sampleRef.current) { toast("Adjunta primero el EPUB/PDF para tomar texto del libro", "err"); return; }
                    runAI(sampleRef.current);
                  }}
                  disabled={genAI || reading}>
                  {genAI ? <><Ic.loader s={15}/> Generando…</> : <><Ic.book s={15}/> Generar con IA</>}
                </button>
              </div>
              <textarea className="inp" value={b.synopsis} onChange={e => set("synopsis", e.target.value)}
                placeholder="Se toma automáticamente del EPUB al adjuntarlo. También puedes escribirla o generarla con IA." />
            </div>
            <div className="full">
              <label className="lbl">Reseña / notas</label>
              <textarea className="inp" value={b.review} onChange={e => set("review", e.target.value)} placeholder="Qué te dejó, frases favoritas, para quién lo recomendarías…" />
            </div>

            <div className="full">
              <label className="lbl">Tipo</label>
              <div className="seg" style={{marginBottom:16}}>
                <button type="button" className={!isAudio ? "on" : ""} onClick={() => pickAudio(false)}>
                  <Ic.book s={15}/> Libro (EPUB/PDF)
                </button>
                <button type="button" className={isAudio ? "on" : ""} onClick={() => pickAudio(true)}>
                  <Ic.headphones s={15}/> Audiolibro
                </button>
              </div>

              {isAudio ? (
                <>
                  <label className="lbl">Enlace del audiolibro (TeraBox, Drive público…)</label>
                  <input className="inp" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} placeholder="https://terabox.com/…" style={{marginBottom:8}} />
                  <p className="muted" style={{fontSize:12, lineHeight:1.5}}>
                    Sube el audiolibro a TeraBox (o donde prefieras), copia el enlace para compartir y pégalo aquí. La app lo guarda y lo abre con el botón «Escuchar» cuando lo necesites.
                  </p>
                </>
              ) : (
              <>
              <label className="lbl">¿Dónde guardar este libro?</label>
              <p className="muted" style={{fontSize:12, margin:"0 0 9px", lineHeight:1.5}}>Puedes marcar más de una opción y el libro se guardará (o copiará) en todas.</p>
              <div className="seg seg-multi" style={{marginBottom:12, flexWrap:"wrap"}}>
                <button type="button" className={dests.includes("local") ? "on" : ""} onClick={() => toggleDest("local")}>
                  {dests.includes("local") ? <Ic.check s={14}/> : <Ic.file s={15}/>} Este dispositivo
                </button>
                <button type="button" className={dests.includes("drive") ? "on" : ""} onClick={() => driveEnabled ? toggleDest("drive") : toast("Conéctate a Google Drive en Ajustes", "err")} disabled={!driveEnabled}>
                  {dests.includes("drive") ? <Ic.check s={14}/> : <Ic.cloud s={15}/>} Google Drive
                </button>
                <button type="button" className={dests.includes("dropbox") ? "on" : ""} onClick={() => dropboxEnabled ? toggleDest("dropbox") : toast("Conéctate a Dropbox en Ajustes", "err")} disabled={!dropboxEnabled}>
                  {dests.includes("dropbox") ? <Ic.check s={14}/> : <Ic.cloud s={15}/>} Dropbox
                </button>
                <button type="button" className={dests.includes("telegram") ? "on" : ""} onClick={() => telegramEnabled ? toggleDest("telegram") : toast("Configura Telegram en Ajustes", "err")} disabled={!telegramEnabled}>
                  {dests.includes("telegram") ? <Ic.check s={14}/> : <Ic.send s={15}/>} Telegram
                </button>
                <button type="button" className={dests.includes("link") ? "on" : ""} onClick={() => toggleDest("link")}>
                  {dests.includes("link") ? <Ic.check s={14}/> : <Ic.open s={15}/>} Enlace (TeraBox…)
                </button>
              </div>

              <input ref={fileRef} type="file" accept=".epub,.pdf,application/pdf,application/epub+zip" className="hidden" onChange={pickFile} />

              {dests.some(s => s !== "link") && (
                curFile ? (
                  <div className="dropzone">
                    <div className="dz-ic">{reading ? <Ic.loader /> : <Ic.file />}</div>
                    <div className="dz-txt">
                      <b>{curFileName}</b>
                      <span>{reading ? "Leyendo datos del libro…" : (fmtSize(curFileSize) + " · " + (newFile ? "listo para guardar" : "ya guardado"))}</span>
                    </div>
                    <button type="button" className="icon-btn" onClick={() => { setNewFile(null); setRemoveFile(true); if(fileRef.current) fileRef.current.value=""; }} aria-label="Quitar archivo"><Ic.x /></button>
                  </div>
                ) : (
                  <div className="dropzone" onClick={() => fileRef.current.click()} style={{cursor:"pointer"}}>
                    <div className="dz-ic"><Ic.upload /></div>
                    <div className="dz-txt">
                      <b>Subir EPUB o PDF</b>
                      <span>Se guardará en: {dests.filter(s => s !== "link").map(s => STORAGE_LABEL[s]).join(", ").toLowerCase()}</span>
                    </div>
                  </div>
                )
              )}

              {dests.includes("link") && (
                <div style={{marginTop:12}}>
                  <label className="lbl">Enlace del libro (TeraBox, Telegram, Drive público…)</label>
                  <input className="inp" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} placeholder="https://…" style={{marginBottom:8}} />
                  <p className="muted" style={{fontSize:12, lineHeight:1.5}}>
                    Sube el libro a TeraBox, a un canal de Telegram, etc., copia el enlace para compartir y pégalo aquí. La app lo guarda y lo abre cuando lo necesites.
                  </p>
                </div>
              )}

              {!dests.length && (
                <p className="muted" style={{fontSize:12}}>Sin destino: se guarda solo la ficha del libro (útil para libros en papel o por conseguir).</p>
              )}
              </>
              )}
            </div>
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancelar</button>
          <button className="btn btn-primary" onClick={save} disabled={saving || reading}>
            {saving ? <><Ic.loader/> {progress || "Guardando…"}</> : <><Ic.check/> Guardar libro</>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   DETALLE del libro
   ============================================================ */
function BookDetail({ book, onClose, onEdit, onDelete, onRead, onUpdate, onCopy, onRemoveLocation, migrating, driveConnected, dropboxConnected, telegramConnected, toast }) {
  const [busy, setBusy] = useState(false);
  const [progInput, setProgInput] = useState(book.progress != null ? String(book.progress) : "");
  const [progUnit, setProgUnit] = useState("percent");
  const locs = getFiles(book);
  const linkLoc = locs.find(f => f.storage === "link");
  const fetchable = locs.filter(f => f.storage !== "link");
  const primary = fetchable[0] || locs[0] || null;
  const fmt = bookFmt(book);

  function applyProgress() {
    let percent, page;
    const n = parseInt((progInput || "").replace(/\D/g, "") || "0", 10);
    if (progUnit === "page" && book.pages) { page = n; percent = Math.round((n / parseInt(book.pages, 10)) * 100); }
    else { percent = n; if (book.pages) page = Math.round((n / 100) * parseInt(book.pages, 10)); }
    percent = Math.max(0, Math.min(100, percent));
    const status = percent >= 100 ? "read" : (percent > 0 ? "reading" : (book.status === "read" ? "read" : "unread"));
    const log = (Array.isArray(book.readingLog) ? book.readingLog.slice(-40) : []);
    log.push({ at: Date.now(), progress: percent });
    onUpdate({ ...book, progress: percent, currentPage: page != null ? page : book.currentPage, status,
      startedAt: book.startedAt || (percent > 0 ? Date.now() : undefined),
      finishedAt: percent >= 100 ? (book.finishedAt || Date.now()) : undefined,
      readDate: (status === "read" && book.status && book.status !== "read") ? todayLocal() : book.readDate,
      readingLog: log, dateModified: Date.now() });
    toast("Progreso actualizado", "ok");
  }

  function quickStatus(s) {
    onUpdate({ ...book, status: s,
      progress: s === "read" ? 100 : (s === "unread" ? 0 : (book.progress || 0)),
      finishedAt: s === "read" ? (book.finishedAt || Date.now()) : undefined,
      startedAt: (s === "reading" || s === "read") ? (book.startedAt || Date.now()) : book.startedAt,
      // Al marcarlo como leído, la fecha de lectura pasa a ser hoy (antes quedaba la fecha en que lo agregaste)
      readDate: (s === "read" && book.status && book.status !== "read") ? todayLocal() : book.readDate,
      dateModified: Date.now() });
    if (s === "read") setProgInput("100");
    if (s === "unread") setProgInput("0");
  }

  async function openFile() {
    if (!book.file) return;
    setBusy(true);
    try {
      if (book.file.storage === "drive" && book.file.driveLink) { window.open(book.file.driveLink, "_blank"); setBusy(false); return; }
      const blob = await getBookBlob(book);
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (e) { toast(e.message || "No se pudo abrir el archivo", "err"); }
    finally { setBusy(false); }
  }

  async function downloadFile() {
    if (!book.file) return;
    setBusy(true);
    try {
      const blob = await getBookBlob(book);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = book.file.fileName || (book.title + (fmt === "PDF" ? ".pdf" : ".epub"));
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (e) { toast(e.message || "No se pudo descargar", "err"); }
    finally { setBusy(false); }
  }

  const facts = [
    ["Género", book.genre],
    ["Año", book.year],
    ["Páginas", book.pages],
    ["Leído el", ((book.status || "read") === "read" && book.readDate) ? new Date(book.readDate + "T00:00:00").toLocaleDateString("es", { day:"numeric", month:"long", year:"numeric" }) : ""],
  ].filter(f => f[1]);

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2 style={{fontSize:16, color:"var(--ink-soft)"}}>Detalle del libro</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Ic.x /></button>
        </div>
        <div className="modal-body">
          <div className="detail">
            <div className="detail-cover">
              <div className="cv">
                {book.cover ? <img src={book.cover} alt="" /> : <div className="ph"><Ic.book s={34} /></div>}
              </div>
            </div>
            <div className="detail-main">
              <h1>{book.title}</h1>
              <div className="by">{book.author || "Autor desconocido"}{
                book.status === "unread" ? <span className="chip badge-unread" style={{marginLeft:10, verticalAlign:"middle"}}>Por leer</span>
                : book.status === "reading" ? <span className="chip chip-accent" style={{marginLeft:10, verticalAlign:"middle"}}>Leyendo</span>
                : <span className="chip chip-accent" style={{marginLeft:10, verticalAlign:"middle"}}>Leído</span>}</div>
              {book.rating ? <Stars value={book.rating} size={20} /> : <span className="muted">Sin calificación</span>}

              <div className="detail-facts">
                {facts.map(([k,v]) => (
                  <div className="fact" key={k}><div className="k">{k}</div><div className="v">{v}</div></div>
                ))}
              </div>

              {(fetchable.length > 0) ? (
                <div style={{display:"flex", gap:9, flexWrap:"wrap", marginTop:4}}>
                  {fmt === "EPUB" ? (
                    <button className="btn btn-primary btn-sm" onClick={() => onRead(book)}>
                      <Ic.bookOpen s={16}/> {book.readerCfi ? "Continuar lectura" : "Leer"}
                    </button>
                  ) : (
                    <button className="btn btn-primary btn-sm" onClick={openFile} disabled={busy}>
                      {busy ? <Ic.loader/> : <Ic.open s={16}/>} Abrir {fmt}
                    </button>
                  )}
                  {fmt === "EPUB" && (
                    <button className="btn btn-ghost btn-sm" onClick={openFile} disabled={busy}>
                      {busy ? <Ic.loader/> : <Ic.open s={16}/>} Abrir externo
                    </button>
                  )}
                  <button className="btn btn-ghost btn-sm" onClick={downloadFile} disabled={busy}>
                    <Ic.download s={16}/> Descargar
                  </button>
                  {linkLoc && (
                    <button className="btn btn-ghost btn-sm" onClick={() => window.open(linkLoc.url, "_blank", "noopener")}>
                      <Ic.open s={16}/> Abrir enlace
                    </button>
                  )}
                </div>
              ) : linkLoc ? (
                <div style={{display:"flex", gap:9, flexWrap:"wrap", marginTop:4}}>
                  <button className="btn btn-primary btn-sm" onClick={() => window.open(linkLoc.url, "_blank", "noopener")}>
                    {book.type === "audio" ? <><Ic.headphones s={16}/> Escuchar audiolibro</> : <><Ic.open s={16}/> Abrir enlace{fmt ? " (" + fmt + ")" : ""}</>}
                  </button>
                </div>
              ) : null}

              {locs.length > 0 && (
                <div style={{display:"flex", gap:7, flexWrap:"wrap", marginTop:10}}>
                  {locs.map((f, i) => (
                    <span key={i} className="chip" style={{fontSize:11.5}}>
                      {STORAGE_LABEL[f.storage] || "En este dispositivo"}{f.fileSize ? " · " + fmtSize(f.fileSize) : ""}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="review" style={{marginTop:16}}>
            <div className="k">Progreso de lectura</div>
            <div style={{display:"flex", alignItems:"center", gap:11, marginBottom:12}}>
              <div className="reader-progress" style={{flex:1, height:8}}><div style={{width:(book.progress||0)+"%"}}></div></div>
              <b style={{fontFamily:"var(--serif)", fontSize:17, minWidth:44, textAlign:"right"}}>{book.progress || 0}%</b>
            </div>
            {book.pages && book.progress ? (
              <p className="muted" style={{fontSize:12.5, margin:"0 0 12px"}}>Vas por la página ~{Math.round((book.progress/100)*parseInt(book.pages,10))} de {book.pages}.</p>
            ) : null}
            <div style={{display:"flex", gap:8, flexWrap:"wrap", alignItems:"center", marginBottom:12}}>
              <input className="inp" style={{maxWidth:100}} value={progInput} inputMode="numeric"
                onChange={e => setProgInput(e.target.value.replace(/\D/g,""))} placeholder={progUnit === "page" ? "página" : "%"} />
              <div className="seg">
                <button type="button" className={progUnit === "percent" ? "on" : ""} onClick={() => setProgUnit("percent")}>%</button>
                <button type="button" className={progUnit === "page" ? "on" : ""} onClick={() => setProgUnit("page")} disabled={!book.pages}>página</button>
              </div>
              <button className="btn btn-primary btn-sm" onClick={applyProgress}><Ic.check s={15}/> Actualizar</button>
            </div>
            <div className="seg">
              <button type="button" className={book.status === "unread" ? "on" : ""} onClick={() => quickStatus("unread")}>Por leer</button>
              <button type="button" className={book.status === "reading" ? "on" : ""} onClick={() => quickStatus("reading")}>Leyendo</button>
              <button type="button" className={(book.status === "read" || !book.status) ? "on" : ""} onClick={() => quickStatus("read")}>Leído</button>
            </div>
          </div>

          {fetchable.length > 0 && (
            <div className="review" style={{marginTop:14}}>
              <div className="k">Guardar también en otro almacenamiento</div>
              <div className="seg seg-multi" style={{marginTop:2, flexWrap:"wrap"}}>
                <button type="button" onClick={() => onCopy(book, "local")} disabled={migrating || locs.some(f => f.storage === "local")}><Ic.file s={15}/> Este dispositivo</button>
                <button type="button" onClick={() => onCopy(book, "drive")} disabled={migrating || locs.some(f => f.storage === "drive") || !driveConnected}><Ic.cloud s={15}/> Drive</button>
                <button type="button" onClick={() => onCopy(book, "dropbox")} disabled={migrating || locs.some(f => f.storage === "dropbox") || !dropboxConnected}><Ic.cloud s={15}/> Dropbox</button>
                <button type="button" onClick={() => onCopy(book, "telegram")} disabled={migrating || locs.some(f => f.storage === "telegram") || !telegramConnected}><Ic.send s={15}/> Telegram</button>
              </div>
              {locs.length > 1 && (
                <div style={{marginTop:12}}>
                  <div className="k" style={{marginBottom:6}}>Quitar de una ubicación</div>
                  <div style={{display:"flex", gap:7, flexWrap:"wrap"}}>
                    {locs.filter(f => f.storage !== "link").map((f, i) => (
                      <button key={i} type="button" className="btn btn-ghost btn-sm" onClick={() => onRemoveLocation(book, f.storage)} disabled={migrating}>
                        <Ic.x s={14}/> {STORAGE_LABEL[f.storage]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {migrating && <p className="muted" style={{fontSize:12.5, margin:"10px 0 0", display:"flex", alignItems:"center", gap:7}}><Ic.loader s={14}/> Procesando el archivo…</p>}
            </div>
          )}

          {book.synopsis && (
            <div className="review">
              <div className="k">Descripción</div>
              <p>{book.synopsis}</p>
            </div>
          )}

          {book.review && (
            <div className="review">
              <div className="k">Reseña</div>
              <p>{book.review}</p>
            </div>
          )}
        </div>
        <div className="modal-foot">
          <button className="btn btn-danger" onClick={() => onDelete(book)}><Ic.trash s={16}/> Eliminar</button>
          <button className="btn btn-ghost" onClick={() => onEdit(book)}><Ic.edit s={16}/> Editar</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   AJUSTES — Google Drive + exportar/importar JSON
   ============================================================ */
function Settings({ clientId, setClientId, driveConnected, connectDrive, disconnectDrive,
                    dropboxKey, setDropboxKey, dropboxConnected, connectDropbox, disconnectDropbox,
                    tgWorker, tgToken, tgChat, telegramConnected, saveTelegram, testTelegram, disconnectTelegram,
                    defaultStorage, setDefaultStorage,
                    aiKey, setAiKey,
                    onExport, onImport, onClose, exporting, importing,
                    autoSync, setAutoSync, syncing, lastSync, syncNow, pendingSync }) {
  const [cid, setCid] = useState(clientId);
  const [dbx, setDbx] = useState(dropboxKey);
  const [aik, setAik] = useState(aiKey);
  const [tgW, setTgW] = useState(tgWorker || "");
  const [tgT, setTgT] = useState(tgToken || "");
  const [tgC, setTgC] = useState(tgChat || "");
  const importRef = useRef();
  const lastTxt = lastSync ? new Date(lastSync).toLocaleString("es", { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" }) : null;
  const redirectUri = location.origin + location.pathname;

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2>Ajustes</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Ic.x /></button>
        </div>
        <div className="modal-body">

          <div className="set-block">
            <h3><Ic.file s={18}/> Dónde guardar los libros</h3>
            <p className="desc">Elige el destino por defecto al subir un archivo. En cada libro podrás cambiarlo. Útil si se te llena un servicio: repartes entre este dispositivo, Drive y Dropbox.</p>
            <div className="seg">
              <button className={defaultStorage === "local" ? "on" : ""} onClick={() => setDefaultStorage("local")}><Ic.file s={15}/> Este dispositivo</button>
              <button className={defaultStorage === "drive" ? "on" : ""} onClick={() => driveConnected ? setDefaultStorage("drive") : null} disabled={!driveConnected}><Ic.cloud s={15}/> Google Drive</button>
              <button className={defaultStorage === "dropbox" ? "on" : ""} onClick={() => dropboxConnected ? setDefaultStorage("dropbox") : null} disabled={!dropboxConnected}><Ic.cloud s={15}/> Dropbox</button>
              <button className={defaultStorage === "telegram" ? "on" : ""} onClick={() => telegramConnected ? setDefaultStorage("telegram") : null} disabled={!telegramConnected}><Ic.send s={15}/> Telegram</button>
              <button className={defaultStorage === "link" ? "on" : ""} onClick={() => setDefaultStorage("link")}><Ic.open s={15}/> Enlace externo</button>
            </div>
          </div>

          <div className="set-block">
            <h3><Ic.cloud s={18}/> Google Drive</h3>
            <p className="desc">Guarda los archivos EPUB/PDF en una carpeta de tu Drive («{DRIVE_FOLDER_NAME}»). El Client ID ya viene incluido en la app.</p>
            <label className="lbl">Client ID de Google</label>
            <input className="inp" value={cid} onChange={e => setCid(e.target.value.trim())}
                   placeholder="xxxx.apps.googleusercontent.com" style={{marginBottom:12}} />
            <div style={{display:"flex", gap:8, flexWrap:"wrap", marginBottom:14}}>
              <button className="btn btn-ghost btn-sm" onClick={() => setClientId(cid)}>Guardar Client ID</button>
            </div>
            <div className="drive-status">
              <span className={"dot " + (driveConnected ? "on" : "off")}></span>
              {driveConnected ? "Conectado a Google Drive" : (cid ? "Sin conectar" : "Falta el Client ID")}
            </div>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              {!driveConnected
                ? <button className="btn btn-primary btn-sm" onClick={connectDrive} disabled={!clientId}><Ic.cloud s={16}/> Conectar Drive</button>
                : <button className="btn btn-ghost btn-sm" onClick={disconnectDrive}>Desconectar</button>}
            </div>
          </div>

          <div className="set-block">
            <h3><Ic.cloud s={18}/> Dropbox</h3>
            <p className="desc">Tercer destino para tus archivos. Crea una app en dropbox.com/developers (tipo «Scoped access», acceso «App folder», permisos files.content.write y files.content.read) y pega aquí su App key.</p>
            <label className="lbl">App key de Dropbox</label>
            <input className="inp" value={dbx} onChange={e => setDbx(e.target.value.trim())}
                   placeholder="ej: a1b2c3d4e5f6g7h" style={{marginBottom:12}} />
            <div style={{display:"flex", gap:8, flexWrap:"wrap", marginBottom:14}}>
              <button className="btn btn-ghost btn-sm" onClick={() => setDropboxKey(dbx)}>Guardar App key</button>
            </div>
            <div className="drive-status">
              <span className={"dot " + (dropboxConnected ? "on" : "off")}></span>
              {dropboxConnected ? "Conectado a Dropbox" : (dbx ? "Sin conectar" : "Falta la App key")}
            </div>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              {!dropboxConnected
                ? <button className="btn btn-primary btn-sm" onClick={connectDropbox} disabled={!dropboxKey}><Ic.cloud s={16}/> Conectar Dropbox</button>
                : <button className="btn btn-ghost btn-sm" onClick={disconnectDropbox}>Desconectar</button>}
            </div>
            <p className="muted" style={{fontSize:12, marginTop:12, lineHeight:1.5}}>
              En la configuración de tu app de Dropbox agrega esta Redirect URI exacta:<br/>
              <span style={{color:"var(--ink-soft)", wordBreak:"break-all"}}>{redirectUri}</span>
            </p>
          </div>

          <div className="set-block">
            <h3><Ic.send s={18}/> Telegram</h3>
            <p className="desc">Guarda los libros en un canal de Telegram (hasta 50 MB por archivo). Necesita un pequeño «Worker» gratuito de Cloudflare como puente; sigue las instrucciones del archivo telegram-worker.js. Pasos: 1) crea un bot con @BotFather y copia su token; 2) crea un canal y añade el bot como administrador; 3) publica el Worker y pega su URL aquí; 4) pon el chat_id del canal (ej. @micanal o -100…).</p>
            <label className="lbl">URL del Worker de Cloudflare</label>
            <input className="inp" value={tgW} onChange={e => setTgW(e.target.value.trim())}
                   placeholder="https://biblioteca-telegram.tucuenta.workers.dev" style={{marginBottom:10}} />
            <label className="lbl">Token del bot (@BotFather)</label>
            <input className="inp" type="password" value={tgT} onChange={e => setTgT(e.target.value.trim())}
                   placeholder="123456789:ABC-DEF..." style={{marginBottom:10}} />
            <label className="lbl">Canal (chat_id)</label>
            <input className="inp" value={tgC} onChange={e => setTgC(e.target.value.trim())}
                   placeholder="@micanal  o  -1001234567890" style={{marginBottom:12}} />
            <div style={{display:"flex", gap:8, flexWrap:"wrap", marginBottom:14}}>
              <button className="btn btn-ghost btn-sm" onClick={() => saveTelegram(tgW, tgT, tgC)}>Guardar datos</button>
              <button className="btn btn-primary btn-sm" onClick={testTelegram} disabled={!tgW || !tgT || !tgC}><Ic.send s={15}/> Probar conexión</button>
            </div>
            <div className="drive-status">
              <span className={"dot " + (telegramConnected ? "on" : "off")}></span>
              {telegramConnected ? "Telegram conectado" : ((tgW && tgT && tgC) ? "Sin probar — pulsa «Probar conexión»" : "Faltan datos")}
            </div>
            {telegramConnected && (
              <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                <button className="btn btn-ghost btn-sm" onClick={disconnectTelegram}>Borrar datos de Telegram</button>
              </div>
            )}
            <p className="muted" style={{fontSize:12, marginTop:12, lineHeight:1.5}}>
              Nota: para obtener el chat_id de un canal privado, reenvía un mensaje del canal al bot @userinfobot o usa @getidsbot. Para canales públicos basta con @nombre.
            </p>
          </div>

          <div className="set-block">
            <h3><Ic.book s={18}/> Descripción automática con IA (opcional)</h3>
            <p className="desc">Para los libros que no traen sinopsis incrustada, la app puede generar una descripción a partir del inicio del texto usando tu propia API key de Anthropic. Si no la configuras, la descripción se toma igual del EPUB cuando exista.</p>
            <label className="lbl">API key de Anthropic</label>
            <input className="inp" type="password" value={aik} onChange={e => setAik(e.target.value.trim())}
                   placeholder="sk-ant-..." style={{marginBottom:12}} />
            <div style={{display:"flex", gap:8, flexWrap:"wrap", alignItems:"center"}}>
              <button className="btn btn-ghost btn-sm" onClick={() => setAiKey(aik)}>Guardar API key</button>
              {aiKey && <span className="drive-status" style={{margin:0}}><span className="dot on"></span>Activa</span>}
            </div>
            <p className="muted" style={{fontSize:12, marginTop:12, lineHeight:1.5}}>
              La clave se guarda solo en este dispositivo (no se sincroniza ni se incluye en los respaldos). Aun así, evita usar esta app en dispositivos ajenos. Consíguela en console.anthropic.com; el costo por descripción es mínimo.
            </p>
          </div>

          <div className="set-block">
            <h3><Ic.cloud s={18}/> Sincronización entre dispositivos</h3>
            <p className="desc">Guarda automáticamente tu biblioteca (datos y portadas) en Drive. Al abrir la app en otro celular o navegador, todo aparece solo sin usar JSON. Requiere tener el Client ID configurado arriba.</p>
            <div className="row-toggle">
              <div className="rt-txt">
                <b>Sincronizar automáticamente</b>
                <span>{autoSync ? ((pendingSync ? "Hay cambios sin subir. " : "") + (lastTxt ? "Última sincronización: " + lastTxt : "Activada")) : "Desactivada"}</span>
              </div>
              <label className="switch">
                <input type="checkbox" checked={autoSync} onChange={e => setAutoSync(e.target.checked)} disabled={!clientId} />
                <span className="sl"></span>
              </label>
            </div>
            {autoSync && (
              <div style={{display:"flex", gap:8, flexWrap:"wrap", marginTop:6}}>
                <button className="btn btn-ghost btn-sm" onClick={syncNow} disabled={syncing}>
                  {syncing ? <><Ic.loader s={16}/> Sincronizando…</> : <><Ic.cloud s={16}/> Sincronizar ahora</>}
                </button>
              </div>
            )}
            <p className="muted" style={{fontSize:12, marginTop:12, lineHeight:1.5}}>
              Para que los EPUB/PDF también se vean en los otros dispositivos, guárdalos en Google Drive o Dropbox (arriba eliges el destino). Los archivos guardados solo en este dispositivo no viajan.
            </p>
          </div>

          <div className="set-block">
            <h3><Ic.json s={18}/> Respaldo (JSON)</h3>
            <p className="desc">Exporta toda tu biblioteca a un archivo JSON para pasarla a otro celular o guardarla como respaldo. Al importar, se combinan con lo que ya tengas.</p>
            <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
              <button className="btn btn-ghost btn-sm" onClick={() => onExport(false)} disabled={exporting}>
                {exporting ? <Ic.loader s={16}/> : <Ic.download s={16}/>} Exportar (ligero)
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => onExport(true)} disabled={exporting}>
                <Ic.download s={16}/> Exportar con archivos locales
              </button>
              <input ref={importRef} type="file" accept=".json,application/json" className="hidden"
                     onChange={e => { if (e.target.files[0]) onImport(e.target.files[0]); e.target.value=""; }} />
              <button className="btn btn-ghost btn-sm" onClick={() => importRef.current.click()} disabled={importing}>
                {importing ? <Ic.loader s={16}/> : <Ic.upload s={16}/>} Importar JSON
              </button>
            </div>
            <p className="muted" style={{fontSize:12, marginTop:12, lineHeight:1.5}}>
              «Ligero» incluye metadatos, portadas y las referencias a Drive. La opción con archivos locales incrusta los EPUB/PDF guardados en el dispositivo (el archivo pesa más).
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CONFIRMACIÓN
   ============================================================ */
function Confirm({ title, message, confirmText, onConfirm, onClose }) {
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" style={{maxWidth:420}} onClick={e => e.stopPropagation()}>
        <div className="modal-body" style={{textAlign:"center", paddingTop:30}}>
          <div className="em-ic" style={{width:56,height:56,margin:"0 auto 16px",borderRadius:14,display:"grid",placeItems:"center",background:"rgba(214,96,74,.14)",color:"var(--danger)"}}><Ic.trash s={24}/></div>
          <h2 style={{fontFamily:"var(--serif)", fontSize:20, margin:"0 0 8px"}}>{title}</h2>
          <p className="muted" style={{margin:"0 auto", maxWidth:320, lineHeight:1.5}}>{message}</p>
        </div>
        <div className="modal-foot" style={{justifyContent:"center"}}>
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-danger" onClick={onConfirm}>{confirmText || "Eliminar"}</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   LECTOR EPUB (epub.js)
   ============================================================ */
function registerReaderThemes(rend) {
  const defs = {
    dark:  { bg: "#14110E", fg: "#EDE6DA", link: "#E0B25F" },
    sepia: { bg: "#F4ECD8", fg: "#5B4636", link: "#7A5A2F" },
    light: { bg: "#FFFFFF", fg: "#1A1A1A", link: "#1A5FB4" },
  };
  Object.keys(defs).forEach(name => {
    const c = defs[name];
    rend.themes.register(name, {
      "body": { background: c.bg + " !important", color: c.fg + " !important", "padding": "0 6px !important", "line-height": "1.6 !important" },
      "p, div, span, h1, h2, h3, h4, h5, h6, li, td, th, blockquote, figcaption": { color: c.fg + " !important" },
      "a, a *": { color: c.link + " !important" },
      "img, svg": { "max-width": "100% !important", "height": "auto !important" },
    });
  });
}

function EpubReader({ book, onClose, onSaveCfi, toast }) {
  const viewerRef = useRef(null);
  const bookRef = useRef(null);
  const rendRef = useRef(null);
  const cfiRef = useRef(book.readerCfi || null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [pct, setPct] = useState(0);
  const [fontSize, setFontSize] = useState(100);
  const themeRef = useRef("dark");
  const [theme, setTheme] = useState("dark");

  const next = () => { try { rendRef.current && rendRef.current.next(); } catch (e) {} };
  const prev = () => { try { rendRef.current && rendRef.current.prev(); } catch (e) {} };

  useEffect(() => {
    let cancelled = false;
    const onKey = (e) => { if (e.key === "ArrowLeft") prev(); else if (e.key === "ArrowRight") next(); };
    (async () => {
      try {
        await ensureEpub();
        const blob = await getBookBlob(book);
        if (cancelled) return;
        const buf = await blob.arrayBuffer();
        const epub = window.ePub(buf);
        bookRef.current = epub;
        const rend = epub.renderTo(viewerRef.current, { width: "100%", height: "100%", flow: "paginated", spread: "auto", allowScriptedContent: false });  // sin scripts del libro: no pueden leer tus claves guardadas
        rendRef.current = rend;
        registerReaderThemes(rend);
        rend.themes.select(themeRef.current);
        rend.themes.fontSize("100%");
        await rend.display(cfiRef.current || undefined);
        if (cancelled) return;
        setLoading(false);
        rend.on("relocated", (loc) => {
          cfiRef.current = loc.start.cfi;
          if (loc.start.percentage != null) setPct(Math.round(loc.start.percentage * 100));
          onSaveCfi(book.id, loc.start.cfi);
        });
        document.addEventListener("keyup", onKey);
        epub.locations.generate(1400).then(() => {
          try { const p = epub.locations.percentageFromCfi(cfiRef.current); if (p != null) setPct(Math.round(p * 100)); } catch (e) {}
        }).catch(() => {});
      } catch (e) {
        if (!cancelled) { setErr(e.message || "No se pudo abrir el libro"); setLoading(false); }
      }
    })();
    return () => {
      cancelled = true;
      document.removeEventListener("keyup", onKey);
      try { rendRef.current && rendRef.current.destroy(); } catch (e) {}
      try { bookRef.current && bookRef.current.destroy(); } catch (e) {}
    };
  }, []);

  function changeFont(d) {
    setFontSize(s => {
      const n = Math.min(170, Math.max(70, s + d));
      try { rendRef.current && rendRef.current.themes.fontSize(n + "%"); } catch (e) {}
      return n;
    });
  }
  function cycleTheme() {
    const order = ["dark", "sepia", "light"];
    const n = order[(order.indexOf(themeRef.current) + 1) % 3];
    themeRef.current = n; setTheme(n);
    try { rendRef.current && rendRef.current.themes.select(n); } catch (e) {}
  }

  return (
    <div className="reader">
      <div className="reader-top">
        <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Ic.x /></button>
        <div className="reader-title">{book.title}</div>
        <button className="reader-fbtn" onClick={() => changeFont(-10)} aria-label="Reducir letra">A−</button>
        <button className="reader-fbtn" onClick={() => changeFont(10)} aria-label="Aumentar letra" style={{fontSize:16}}>A+</button>
        <button className="reader-fbtn" onClick={cycleTheme} aria-label="Cambiar tema" title={"Tema: " + theme}><Ic.contrast s={18} /></button>
      </div>
      <div className="reader-view">
        {(loading || err) && (
          <div className="reader-loading">
            {err ? <Ic.alert s={26} /> : <Ic.loader s={28} />}
            <p style={{maxWidth:320, lineHeight:1.5}}>{err || "Abriendo el libro…"}</p>
            {err && <button className="btn btn-ghost btn-sm" onClick={onClose}>Cerrar</button>}
          </div>
        )}
        <button className="reader-arrow left" onClick={prev} aria-label="Página anterior"><Ic.chevL /></button>
        <div className="reader-canvas" ref={viewerRef}></div>
        <button className="reader-arrow right" onClick={next} aria-label="Página siguiente"><Ic.chevR /></button>
      </div>
      <div className="reader-bottom">
        <div className="reader-progress"><div style={{width: pct + "%"}}></div></div>
        <span className="reader-pct">{pct}%</span>
      </div>
    </div>
  );
}

/* ============================================================
   ESTADÍSTICAS DE LECTURA (tipo Goodreads)
   ============================================================ */
function ReadingStats({ books, onClose }) {
  const s = useMemo(() => {
    const read = books.filter(b => (b.status || "read") === "read");
    const reading = books.filter(b => b.status === "reading");
    const unread = books.filter(b => b.status === "unread");
    const pagesRead = books.reduce((acc, b) => {
      const pg = parseInt(b.pages, 10);
      if (!pg) return acc;
      if ((b.status || "read") === "read") return acc + pg;
      if (b.status === "reading") return acc + Math.round(((b.progress || 0) / 100) * pg);
      return acc;
    }, 0);
    const rated = books.filter(b => b.rating);
    const avg = rated.length ? (rated.reduce((a, b) => a + b.rating, 0) / rated.length) : 0;
    const now = new Date(), year = now.getFullYear();
    const finishDate = (b) => b.finishedAt ? new Date(b.finishedAt) : (b.readDate ? new Date(b.readDate + "T00:00:00") : null);
    const readThisYear = read.filter(b => { const d = finishDate(b); return d && d.getFullYear() === year; }).length;
    // Últimos 12 meses
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ key: d.getFullYear() + "-" + d.getMonth(), label: d.toLocaleDateString("es", { month: "short" }), count: 0 });
    }
    const idx = {}; months.forEach((m, i) => idx[m.key] = i);
    read.forEach(b => { const d = finishDate(b); if (d) { const k = d.getFullYear() + "-" + d.getMonth(); if (idx[k] != null) months[idx[k]].count++; } });
    const maxM = Math.max(1, ...months.map(m => m.count));
    // Géneros más leídos
    const gc = {};
    read.forEach(b => { if (b.genre) gc[b.genre] = (gc[b.genre] || 0) + 1; });
    const topGenres = Object.entries(gc).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxG = Math.max(1, ...topGenres.map(g => g[1]));
    return { read: read.length, reading: reading.length, unread: unread.length, pagesRead, avg, readThisYear, months, maxM, topGenres, maxG };
  }, [books]);

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2><Ic.chart s={18}/> Estadísticas de lectura</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Ic.x /></button>
        </div>
        <div className="modal-body">
          <div className="stats" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
            <div className="stat"><b>{s.read}</b><span>Leídos en total</span></div>
            <div className="stat"><b>{s.readThisYear}</b><span>Leídos este año</span></div>
            <div className="stat"><b>{s.reading}</b><span>Leyendo ahora</span></div>
            <div className="stat"><b>{s.pagesRead.toLocaleString("es")}</b><span>Páginas leídas</span></div>
            <div className="stat"><b>{s.unread}</b><span>Por leer</span></div>
            <div className="stat"><b>{s.avg ? s.avg.toFixed(1) : "—"}</b><span>Calificación media</span></div>
          </div>

          <div className="review" style={{marginTop:18}}>
            <div className="k">Libros terminados por mes (últimos 12 meses)</div>
            <div style={{display:"flex", alignItems:"flex-end", gap:6, height:130, marginTop:14}}>
              {s.months.map((m, i) => (
                <div key={i} style={{flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6, minWidth:0}}>
                  <div style={{fontSize:11, color:"var(--ink-soft)", height:14}}>{m.count || ""}</div>
                  <div title={m.count + " libros"} style={{width:"100%", maxWidth:26, height:Math.round((m.count / s.maxM) * 84) + 2, borderRadius:"5px 5px 0 0", background:m.count ? "linear-gradient(to top,var(--accent),var(--accent-soft))" : "var(--surface-3)"}}></div>
                  <div style={{fontSize:10, color:"var(--ink-faint)", whiteSpace:"nowrap"}}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {s.topGenres.length > 0 && (
            <div className="review" style={{marginTop:14}}>
              <div className="k">Géneros más leídos</div>
              <div style={{display:"flex", flexDirection:"column", gap:9, marginTop:12}}>
                {s.topGenres.map(([g, c]) => (
                  <div key={g} style={{display:"flex", alignItems:"center", gap:11}}>
                    <span style={{fontSize:13, width:110, flex:"none", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{g}</span>
                    <div className="reader-progress" style={{flex:1, height:9}}><div style={{width:Math.round((c / s.maxG) * 100) + "%"}}></div></div>
                    <span className="muted" style={{fontSize:12, width:24, textAlign:"right"}}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="muted" style={{fontSize:12.5, marginTop:16, lineHeight:1.5}}>
            Las páginas leídas suman los libros marcados como leídos más el avance de los que estás leyendo. Actualiza tu progreso desde el detalle de cada libro.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   APP principal
   ============================================================ */
// Solo en la copia de prueba: aviso fijo y cuántos datos ha usado la sincronización
function TestBanner({ pendingSync }) {
  const [st, setSt] = useState(Drive.stats());
  useEffect(() => { const t = setInterval(() => setSt(Drive.stats()), 1500); return () => clearInterval(t); }, []);
  const kb = (n) => n < 1024 * 1024 ? Math.round(n / 1024) + " KB" : (n / 1048576).toFixed(1) + " MB";
  return (
    <div style={{background:"#7a2e1f", color:"#fff", fontSize:12.5, padding:"7px 12px", lineHeight:1.4, textAlign:"center"}}>
      <b>COPIA DE PRUEBA.</b> No toca tu biblioteca real: usa otra base en este dispositivo y la carpeta «{DRIVE_FOLDER_NAME}» en Drive.
      {" "}Datos usados con Drive en esta sesión: subidos {kb(st.up)}, bajados {kb(st.down)} ({st.calls} consultas).
      {pendingSync ? " Hay cambios sin subir." : ""}
      {SyncTrace.last && <div style={{marginTop:3, opacity:.95}}>
        Última sincronización ({SyncTrace.last.kind}, {new Date(SyncTrace.last.at).toLocaleTimeString()}): <b>{SyncTrace.last.total.toFixed(1)} s</b>{SyncTrace.last.ok ? "" : " con error"} — {SyncTrace.last.steps.join(" · ")}
      </div>}
    </div>
  );
}

function App() {
  const [books, setBooks] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [genreF, setGenreF] = useState("");
  const [statusF, setStatusF] = useState("all");   // all | read | unread
  const [sort, setSort] = useState("recent");
  const [view, setView] = useState("grid");

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [detail, setDetail] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [confirmDel, setConfirmDel] = useState(null);
  const [reader, setReader] = useState(null);
  const [showStats, setShowStats] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const cfiTimer = useRef(null);

  const [clientId, setClientIdState] = useState(DRIVE_CLIENT_ID);
  const [driveConnected, setDriveConnected] = useState(false);
  const [dropboxKey, setDropboxKeyState] = useState("");
  const [dropboxConnected, setDropboxConnected] = useState(false);
  const [tgWorker, setTgWorkerState] = useState("");
  const [tgToken, setTgTokenState] = useState("");
  const [tgChat, setTgChatState] = useState("");
  const [telegramConnected, setTelegramConnected] = useState(false);
  const [defaultStorage, setDefaultStorageState] = useState("local");
  const [aiKey, setAiKeyState] = useState("");
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [autoSync, setAutoSyncState] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [toasts, setToasts] = useState([]);

  const booksRef = useRef(books);
  useEffect(() => { booksRef.current = books; }, [books]);
  // Cambia la lista y deja booksRef al día en el acto (la sincronización lee booksRef)
  function updateBooks(fn) {
    booksRef.current = fn(booksRef.current);
    setBooks(prev => { const next = fn(prev); booksRef.current = next; return next; });
  }
  const tombRef = useRef([]);
  const syncTimer = useRef(null);
  const syncDue = useRef(0);               // cuándo está programada la próxima subida
  const syncRun = useRef(null);            // sincronización en curso (solo una a la vez)
  const syncAgain = useRef(false);         // hubo cambios durante la sincronización
  const editSeq = useRef(0);               // cuenta los cambios locales
  const syncState = useRef({ fileId: null, version: null, hash: null, covers: {}, dirty: false });
  const [pendingSync, setPendingSync] = useState(false);   // hay cambios sin subir a Drive
  const autoSyncRef = useRef(false);
  useEffect(() => { autoSyncRef.current = autoSync; }, [autoSync]);
  const cfiPending = useRef(null);         // libro cuya página aún no se guardó en el dispositivo

  const toast = useCallback((msg, kind = "ok") => {
    const id = uid();
    setToasts(t => [...t, { id, msg, kind }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3600);
  }, []);

  // Carga inicial
  useEffect(() => {
    // Pide al navegador que no borre la biblioteca de este dispositivo cuando le falte espacio
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persisted().then(ok => { if (!ok) navigator.storage.persist().catch(() => {}); }).catch(() => {});
      }
    } catch (e) {}
    (async () => {
      try {
        // Captura el token de Dropbox si venimos de su redirección (antes de cualquier otra cosa)
        const dbxBack = Dropbox.captureFromHash();
        const [bks, cid, defStore, auto, tomb, last, dbxKey, savedAiKey, tgW, tgT, tgC, syncSt, savedTok] = await Promise.all([
          DB.getAllBooks(), DB.getSetting("driveClientId"), DB.getSetting("defaultStorage"),
          DB.getSetting("autoSync"), DB.getSetting("tombstones"), DB.getSetting("lastSync"),
          DB.getSetting("dropboxAppKey"), DB.getSetting("aiKey"),
          DB.getSetting("tgWorker"), DB.getSetting("tgToken"), DB.getSetting("tgChat"),
          DB.getSetting("driveSync"), DB.getSetting("driveToken"),
        ]);
        if (syncSt) { syncState.current = { ...syncState.current, ...syncSt, covers: syncSt.covers || {} }; setPendingSync(!!syncSt.dirty); }
        // Permiso de Google guardado y aún vigente: se usa sin abrir la ventana de Google
        if (savedTok && savedTok.value && savedTok.exp > Date.now() + 60000) Drive.setToken(savedTok.value, savedTok.exp);
        setBooks(bks || []);
        booksRef.current = bks || [];
        tombRef.current = tomb || [];
        if (last) setLastSync(last);
        if (defStore) setDefaultStorageState(defStore);
        if (dbxKey) { setDropboxKeyState(dbxKey); Dropbox.setKey(dbxKey); }
        if (savedAiKey) { setAiKeyState(savedAiKey); AI.setKey(savedAiKey); }
        if (tgW || tgT || tgC) {
          setTgWorkerState(tgW || ""); setTgTokenState(tgT || ""); setTgChatState(tgC || "");
          Telegram.config(tgW || "", tgT || "", tgC || "");
          if (Telegram.isConfigured()) setTelegramConnected(true);
        }
        if (dbxBack) { setDropboxConnected(true); toast("Conectado a Dropbox", "ok"); }
        const useCid = (DRIVE_CLIENT_ID || cid || "").trim();
        if (useCid) {
          setClientIdState(useCid);
          Drive.init(useCid);
          if (useCid !== cid) DB.setSetting("driveClientId", useCid); // corrige un ID viejo/roto guardado en este dispositivo
        }
        if (auto) { setAutoSyncState(true); autoSyncRef.current = true; if (useCid) tryAutoSync(useCid); }
      } catch (e) {
        toast("No se pudo abrir la base de datos local", "err");
      } finally { setLoaded(true); }
    })();
  }, [toast]);

  // Espera a que cargue el script de Google y sincroniza sin popup (si ya diste permiso antes)
  async function tryAutoSync(cid) {
    for (let i = 0; i < 25 && !Drive.ready(); i++) await new Promise(r => setTimeout(r, 200));
    if (!Drive.ready()) return;
    if (!Drive.isConfigured()) Drive.init(cid);
    // Si el permiso guardado caducó, Google intenta renovarlo en silencio. Si no puede (sin un toque
    // tuyo a veces no abre su ventana), la espera se corta sola y basta tocar la nube.
    try { await syncFromDrive({ silent: true }); } catch (e) { /* si no hay sesión activa, se conecta manualmente */ }
  }

  // ---- Sincronización con Google Drive ----
  async function saveSyncState(patch) {
    syncState.current = { ...syncState.current, ...patch };
    if ("dirty" in patch) setPendingSync(!!syncState.current.dirty);
    try { await DB.setSetting("driveSync", syncState.current); } catch (e) {}
  }

  async function persistMerged(localBooks, mergedBooks) {
    const localMap = new Map((localBooks || []).map(b => [b.id, b]));
    const mergedIds = new Set(mergedBooks.map(b => b.id));
    for (const b of mergedBooks) if (localMap.get(b.id) !== b) await DB.putBook(b);   // solo lo que cambió
    for (const b of (localBooks || [])) if (!mergedIds.has(b.id)) await DB.deleteBook(b.id);
  }

  // Aplica en pantalla el resultado combinado sin perder libros agregados mientras tanto
  function applyMerged(snapshot, merged, tomb) {
    const snapIds = new Set(snapshot.map(b => b.id));
    const tombIds = new Set(tomb.map(t => t.id));
    updateBooks(prev => [...prev.filter(b => !snapIds.has(b.id) && !tombIds.has(b.id)), ...merged]);
  }

  // Un ciclo completo: mira si Drive cambió (consulta pequeña), baja y combina solo si cambió,
  // baja las portadas que falten, sube solo las portadas nuevas y el JSON solo si hay diferencias.
  async function syncCore(opts) {
    const st = syncState.current;
    const seq = editSeq.current;
    const meta = await Drive.libraryMeta();
    SyncTrace.mark("revisar Drive");
    let remote = null, fetched = false;
    if (meta && (opts.full || meta.id !== st.fileId || String(meta.version) !== String(st.version))) {
      remote = await Drive.loadLibrary();
      SyncTrace.mark("bajar lista");
      fetched = true;
    }
    if (fetched) {
      let snap, m;
      for (let i = 0; i < 3; i++) {           // si editaste algo mientras combinaba, se combina de nuevo
        const s0 = editSeq.current;
        snap = booksRef.current;
        m = await SyncKit.merge(snap, tombRef.current, remote);
        if (editSeq.current === s0) break;
      }
      await persistMerged(snap, m.books);
      SyncTrace.mark("combinar");
      tombRef.current = m.tomb;
      await DB.setSetting("tombstones", m.tomb);
      applyMerged(snap, m.books, m.tomb);
    }

    // Portadas que llegaron de otro dispositivo y aquí aún no están
    let covers = { ...(st.covers || {}) };
    let listed = null;
    const listAll = async () => {
      if (!listed) {
        listed = await Drive.listCovers();
        covers = {};
        for (const k of Object.keys(listed)) covers[k] = listed[k].id;
      }
    };
    const pend = booksRef.current.filter(b => !b.cover && b.coverKey);
    if (opts.full || pend.some(b => !covers[b.coverKey])) await listAll();
    await SyncKit.pool(pend, 8, async (b) => {
      const fid = covers[b.coverKey];
      if (!fid) return;
      try {
        const blob = await Drive.downloadCover(fid);
        const url = await SyncKit.blobToDataUrl(blob);
        const cur = booksRef.current.find(x => x.id === b.id);
        if (!cur || cur.cover || cur.coverKey !== b.coverKey) return;
        const rec = { ...cur, cover: url }; delete rec.coverKey;
        await DB.putBook(rec);
        updateBooks(prev => prev.map(x => x.id === rec.id ? rec : x));
      } catch (e) { /* se reintenta en la próxima sincronización */ }
    });

    // Subida: solo si lo de aquí es distinto de lo que ya está en Drive
    if (pend.length) SyncTrace.mark("bajar " + pend.length + " portadas");
    const sl = await SyncKit.slim(booksRef.current, tombRef.current);
    SyncTrace.mark("preparar");
    let need;
    if (!meta) need = true;
    else if (fetched) need = !(remote && remote.version === 3) || sl.hash !== (await SyncKit.slim((remote && remote.books) || [], (remote && remote.deleted) || [])).hash;
    else need = sl.hash !== st.hash;

    let fileId = meta ? meta.id : null, version = meta ? meta.version : null;
    if (need) {
      const missing = Array.from(sl.covers.keys()).filter(k => !covers[k]);
      if (missing.length && !listed) { await listAll(); }
      const toUp = Array.from(sl.covers.keys()).filter(k => !covers[k]);
      let done = 0;
      await SyncKit.pool(toUp, 8, async (k) => {
        covers[k] = await Drive.uploadCover(k, SyncKit.dataUrlToBlob(sl.covers.get(k)));
        if (++done % 6 === 0 || done === toUp.length) await saveSyncState({ covers });  // guarda el avance por si se corta
      });
      if (toUp.length) SyncTrace.mark("subir " + toUp.length + " portadas");
      const res = await Drive.saveLibrary({ app: "BibliotecaLeidos", version: 3, updatedAt: new Date().toISOString(), books: sl.books, deleted: sl.deleted });
      fileId = res.id; version = res.version;
    }

    // Limpieza: portadas que ya nadie usa desde hace más de 30 días
    if (need) SyncTrace.mark("subir lista");
    if (opts.full && listed) {
      const used = new Set([...sl.covers.keys(), ...sl.books.map(b => b.coverKey).filter(Boolean)]);
      const old = Date.now() - 30 * 86400000;
      for (const k of Object.keys(listed)) {
        const c = listed[k];
        if (used.has(k) || !(Date.parse(c.createdTime || "") < old)) continue;
        await Drive.remove(c.id);
        delete covers[k];
      }
    }

    const clean = editSeq.current === seq;
    await saveSyncState({ fileId, version, hash: sl.hash, covers, ...(clean ? { dirty: false } : {}) });
    const now = Date.now(); setLastSync(now); await DB.setSetting("lastSync", now);
    if (!clean) syncAgain.current = true;
  }

  // opts.full: baja siempre el JSON y revisa las portadas (botón de la nube, al conectar).
  // opts.background: sin ventana de Google; si el permiso venció, los cambios quedan pendientes.
  function syncFromDrive(opts) {
    opts = opts || {};
    if (!Drive.ready()) { if (!opts.silent) toast("Google Drive solo funciona en la app publicada", "err"); return Promise.resolve(false); }
    if (!Drive.isConfigured()) Drive.init(clientId);
    if (opts.background && !Drive.hasToken()) return Promise.resolve(false);
    if (syncRun.current) {
      syncAgain.current = true;
      // Si la sincronización en curso sigue esperando el permiso de Google y tocaste la nube,
      // se vuelve a pedir con tu toque (así Google sí puede abrir su ventana).
      if (!opts.silent && Drive.waitingToken()) Drive.retryToken().catch(() => {});
      return syncRun.current;
    }
    const tokenP = Drive.getToken();   // primero, para que la ventana de Google abra con tu toque
    const run = (async () => {
      if (!opts.peek) setSyncing(true);   // una mirada rápida a Drive no muestra el indicador
      try {
        SyncTrace.start(opts.peek ? "mirada" : opts.full ? "completa" : "cambios");
        await tokenP;
        SyncTrace.mark("permiso de Google");
        setDriveConnected(true);
        await syncCore(opts);
        SyncTrace.end(true);
        if (!opts.silent) toast("Biblioteca sincronizada con Drive", "ok");
        return true;
      } catch (e) {
        SyncTrace.mark("error: " + ((e && e.message) || "desconocido").slice(0, 60)); SyncTrace.end(false);
        if (!opts.silent) toast(e.message || "No se pudo sincronizar", "err");
        return false;
      } finally {
        setSyncing(false);
        syncRun.current = null;
        if (syncAgain.current) { syncAgain.current = false; scheduleSync("edit", true); }
      }
    })();
    syncRun.current = run;
    tokenP.catch(() => {});
    return run;
  }

  // Marca que hubo un cambio y programa la subida. No sube en cada página que pasas:
  // los cambios se juntan (2 s tras editar un libro; hasta 2 min mientras lees) y se suben
  // de inmediato al cerrar el lector o salir de la app.
  function scheduleSync(kind, already) {
    if (!already) {
      editSeq.current++;
      if (!syncState.current.dirty) saveSyncState({ dirty: true });
    }
    if (!autoSyncRef.current) return;
    const wait = kind === "reading" ? 120000 : 2000;
    const due = Date.now() + wait;
    if (syncTimer.current && syncDue.current <= due) return;   // ya hay una subida antes
    if (syncTimer.current) clearTimeout(syncTimer.current);
    syncDue.current = due;
    syncTimer.current = setTimeout(() => {
      syncTimer.current = null; syncDue.current = 0;
      syncFromDrive({ silent: true, background: true });
    }, wait);
  }

  // Sube ya lo pendiente (al cerrar el lector, salir de la app o volver la señal)
  function flushSync() {
    flushCfi();
    if (!autoSyncRef.current || !syncState.current.dirty) return;
    if (syncTimer.current) { clearTimeout(syncTimer.current); syncTimer.current = null; syncDue.current = 0; }
    syncFromDrive({ silent: true, background: true });
  }
  const flushRef = useRef(null);
  flushRef.current = flushSync;
  // Mirada rápida: solo con sincronización automática, permiso vigente y sin otra sincronización en curso
  const lastPeek = useRef(0);
  const peekRef = useRef(null);
  peekRef.current = () => {
    if (!autoSyncRef.current || syncRun.current || syncTimer.current) return;
    if (Date.now() - lastPeek.current < 20000) return;
    lastPeek.current = Date.now();
    syncFromDrive({ silent: true, background: true, peek: true });
  };
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") flushRef.current();
      else peekRef.current();                 // al volver a la app, mira si otro equipo cambió algo
    };
    const onAny = () => flushRef.current();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onAny);
    window.addEventListener("online", onAny);
    // Con la app abierta, cada minuto una consulta pequeña a Drive trae lo que cambiaste en otro equipo
    const tick = setInterval(() => { if (document.visibilityState === "visible") peekRef.current(); }, 60000);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onAny);
      window.removeEventListener("online", onAny);
    };
  }, []);

  async function setAutoSync(v) {
    setAutoSyncState(v); autoSyncRef.current = v; await DB.setSetting("autoSync", v);
    if (v) await syncFromDrive({ silent: false, full: true });
    else toast("Sincronización automática desactivada");
  }

  function setClientId(cid) {
    setClientIdState(cid);
    DB.setSetting("driveClientId", cid);
    Drive.clearToken(); setDriveConnected(false);
    if (cid && Drive.init(cid)) toast("Client ID guardado");
    else if (cid) toast("Client ID guardado (se activará al abrir la app publicada)", "ok");
  }
  function setDefaultStorage(v) { setDefaultStorageState(v); DB.setSetting("defaultStorage", v); }

  function setAiKey(k) {
    const key = (k || "").trim();
    setAiKeyState(key); DB.setSetting("aiKey", key); AI.setKey(key);
    if (key) toast("API key guardada");
  }

  function setDropboxKey(k) {
    const key = (k || "").trim();
    setDropboxKeyState(key); DB.setSetting("dropboxAppKey", key);
    Dropbox.setKey(key); Dropbox.clear(); setDropboxConnected(false);
    if (key) toast("App key de Dropbox guardada");
  }
  function connectDropbox() {
    try {
      if (!dropboxKey) { toast("Primero pega tu App key de Dropbox", "err"); return; }
      Dropbox.setKey(dropboxKey);
      Dropbox.connect();   // redirige a Dropbox y vuelve con el token
    } catch (e) { toast(e.message || "No se pudo iniciar Dropbox", "err"); }
  }
  function disconnectDropbox() { Dropbox.clear(); setDropboxConnected(false); if (defaultStorage === "dropbox") setDefaultStorage("local"); toast("Sesión de Dropbox cerrada"); }

  // --- Telegram ---
  function saveTelegram(w, t, c) {
    const W = (w || "").trim(), T = (t || "").trim(), C = (c || "").trim();
    setTgWorkerState(W); setTgTokenState(T); setTgChatState(C);
    DB.setSetting("tgWorker", W); DB.setSetting("tgToken", T); DB.setSetting("tgChat", C);
    Telegram.config(W, T, C);
    setTelegramConnected(false);
  }
  async function testTelegram() {
    try {
      Telegram.config(tgWorker, tgToken, tgChat);
      const info = await Telegram.test();
      setTelegramConnected(true);
      toast("Telegram conectado: canal «" + (info.chat || "") + "»", "ok");
    } catch (e) { setTelegramConnected(false); toast(e.message || "No se pudo conectar a Telegram", "err"); }
  }
  function disconnectTelegram() {
    saveTelegram("", "", ""); setTelegramConnected(false);
    if (defaultStorage === "telegram") setDefaultStorage("local");
    toast("Datos de Telegram borrados");
  }

  async function connectDrive() {
    try {
      if (!Drive.ready()) { toast("Google Drive solo funciona en la app publicada (no en la vista previa)", "err"); return; }
      if (!Drive.isConfigured()) Drive.init(clientId);
      await Drive.connect();
      await Drive.ensureFolder();
      setDriveConnected(true);
      toast("Conectado a Google Drive", "ok");
      if (autoSync) await syncFromDrive({ silent: false, full: true });
    } catch (e) { toast(e.message || "No se pudo conectar a Drive", "err"); }
  }
  function disconnectDrive() { Drive.clearToken(); setDriveConnected(false); if (defaultStorage === "drive") setDefaultStorage("local"); toast("Sesión de Drive cerrada"); }

  function upsertBook(rec) {
    updateBooks(prev => {
      const i = prev.findIndex(x => x.id === rec.id);
      if (i < 0) return [rec, ...prev];
      const next = [...prev]; next[i] = rec; return next;
    });
    setShowForm(false); setEditing(null);
    if (detail && detail.id === rec.id) setDetail(rec);
    scheduleSync();
  }

  // Guarda el punto de lectura (CFI) sin marcar el libro como modificado, con retardo
  // La hora de la página (readerCfiAt) permite combinar la posición entre dispositivos.
  function saveReaderCfi(id, cfi) {
    const at = Date.now();
    updateBooks(list => list.map(b => b.id === id ? { ...b, readerCfi: cfi, readerCfiAt: at } : b));
    if (cfiTimer.current) clearTimeout(cfiTimer.current);
    cfiPending.current = id;
    cfiTimer.current = setTimeout(flushCfi, 800);
    scheduleSync("reading");
  }
  function flushCfi() {
    if (cfiTimer.current) { clearTimeout(cfiTimer.current); cfiTimer.current = null; }
    const id = cfiPending.current; cfiPending.current = null;
    if (!id) return;
    const bk = booksRef.current.find(b => b.id === id);
    if (bk) DB.putBook(bk).catch(() => {});
  }

  // Persiste un libro (progreso, estado, etc.) a IndexedDB, estado y sincronización
  async function persistBook(rec) {
    try {
      await DB.putBook(rec);
      updateBooks(prev => {
        const i = prev.findIndex(x => x.id === rec.id);
        if (i < 0) return [rec, ...prev];
        const next = [...prev]; next[i] = rec; return next;
      });
      if (detail && detail.id === rec.id) setDetail(rec);
      scheduleSync();
    } catch (e) { toast("No se pudo guardar el cambio", "err"); }
  }

  // Copia el libro a OTRO almacenamiento (conserva las ubicaciones que ya tenía)
  async function copyToStorage(book, target) {
    const files = getFiles(book);
    if (!files.length) { toast("Este libro no tiene archivo para copiar", "err"); return; }
    if (files.some(f => f.storage === target)) { toast("El libro ya está en " + (STORAGE_LABEL[target] || target), "err"); return; }
    if (target === "drive" && !driveConnected) { toast("Conéctate a Google Drive en Ajustes", "err"); return; }
    if (target === "dropbox" && !dropboxConnected) { toast("Conéctate a Dropbox en Ajustes", "err"); return; }
    if (target === "telegram" && !telegramConnected) { toast("Configura Telegram en Ajustes", "err"); return; }
    setMigrating(true);
    try {
      const blob = await getBookBlob(book);
      const src = files[0];
      const name = src.fileName || (book.title + ".epub");
      const type = src.fileType || "application/octet-stream";
      const common = { fileName: name, fileType: type, fileSize: blob.size };
      let nf;
      if (target === "drive") { const up = await Drive.upload(blob, name, type); nf = { storage: "drive", driveFileId: up.id, driveLink: up.webViewLink, ...common }; }
      else if (target === "dropbox") { const up = await Dropbox.upload(blob, name); nf = { storage: "dropbox", dropboxId: up.dropboxId, dropboxPath: up.dropboxPath, ...common }; }
      else if (target === "telegram") { const up = await Telegram.upload(blob, name); nf = { storage: "telegram", fileId: up.fileId, messageId: up.messageId, chatId: up.chatId, ...common }; }
      else { await DB.putFile(book.id, blob); nf = { storage: "local", ...common }; }
      const newFiles = [...files, nf];
      await persistBook({ ...book, files: newFiles, file: newFiles[0], dateModified: Date.now() });
      toast("Copia guardada en " + (STORAGE_LABEL[target] || target), "ok");
    } catch (e) { toast(e.message || "No se pudo copiar el libro", "err"); }
    finally { setMigrating(false); }
  }

  // Quita UNA ubicación del libro (borra ese archivo; conserva las demás)
  async function removeBookLocation(book, storage) {
    const files = getFiles(book);
    const f = files.find(x => x.storage === storage);
    if (!f) return;
    if (files.length <= 1) { toast("Es la única ubicación. Usa Editar o Eliminar el libro.", "err"); return; }
    setMigrating(true);
    try {
      await removeLocation(book.id, f);
      const newFiles = files.filter(x => x.storage !== storage);
      await persistBook({ ...book, files: newFiles, file: newFiles[0] || null, dateModified: Date.now() });
      toast("Quitado de " + (STORAGE_LABEL[storage] || storage), "ok");
    } catch (e) { toast(e.message || "No se pudo quitar la ubicación", "err"); }
    finally { setMigrating(false); }
  }

  async function reallyDelete(book) {
    try {
      for (const f of getFiles(book)) await removeLocation(book.id, f);
      await DB.deleteBook(book.id);
      tombRef.current = [...tombRef.current.filter(t => t.id !== book.id), { id: book.id, at: Date.now() }];
      await DB.setSetting("tombstones", tombRef.current);
      updateBooks(prev => prev.filter(x => x.id !== book.id));
      setConfirmDel(null); setDetail(null);
      toast("Libro eliminado");
      scheduleSync();
    } catch (e) { toast("No se pudo eliminar", "err"); }
  }

  // Exportar
  async function exportJSON(includeFiles) {
    setExporting(true);
    try {
      const out = [];
      for (const b of books) {
        const rec = { ...b };
        if (includeFiles && getFiles(b).some(f => f.storage === "local")) {
          const f = await DB.getFile(b.id);
          if (f && f.blob) rec._localData = await blobToBase64(f.blob);
        }
        out.push(rec);
      }
      const payload = { app: "BibliotecaLeidos", version: 2, exportedAt: new Date().toISOString(), count: out.length, books: out };
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `biblioteca-${new Date().toISOString().slice(0,10)}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      toast(`Respaldo exportado (${out.length} libros)`);
    } catch (e) { toast("No se pudo exportar", "err"); }
    finally { setExporting(false); }
  }

  // Importar
  async function importJSON(file) {
    setImporting(true);
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const list = Array.isArray(data) ? data : data.books;
      if (!Array.isArray(list)) throw new Error("Formato no reconocido");
      let added = 0, skipped = 0;
      const current = new Map(booksRef.current.map(b => [b.id, b]));
      const tombIds = new Set(tombRef.current.map(t => t.id));
      const revived = new Set();
      const toAdd = [];
      const stamp = (x) => { const v = (x && (x.dateModified || x.dateAdded)) || 0; return typeof v === "string" ? (Date.parse(v) || 0) : v; };
      for (const raw of list) {
        if (!raw || !raw.id) continue;
        const cur = current.get(raw.id);
        // Si en este dispositivo hay una versión más nueva del libro, se conserva la tuya
        if (cur && stamp(cur) > stamp(raw)) { skipped++; continue; }
        const b = { ...raw };
        // Un libro que habías borrado y ahora restauras: se marca como reciente para que
        // la sincronización no lo vuelva a borrar
        if (!cur && tombIds.has(b.id)) { b.dateModified = Date.now(); revived.add(b.id); }
        // Reconstruye la copia local embebida (formato nuevo _localData, o el antiguo file.data)
        const localData = b._localData || (b.file && b.file.data) || null;
        if (localData) {
          const locMeta = getFiles(b).find(f => f.storage === "local") || b.file || {};
          const blob = base64ToBlob(localData, locMeta.fileType);
          await DB.putFile(b.id, blob);
        }
        delete b._localData;
        if (b.file && b.file.data) delete b.file.data;
        if (b.files) b.files.forEach(f => { if (f && f.data) delete f.data; });
        delete b.dataURL;
        const rec = b;
        await DB.putBook(rec);
        if (!current.has(rec.id)) added++;
        toAdd.push(rec);
      }
      if (revived.size) {
        tombRef.current = tombRef.current.filter(t => !revived.has(t.id));
        await DB.setSetting("tombstones", tombRef.current);
      }
      // Fusiona en el estado (reemplaza por id)
      updateBooks(prev => {
        const map = new Map(prev.map(b => [b.id, b]));
        toAdd.forEach(r => map.set(r.id, r));
        return Array.from(map.values());
      });
      if (toAdd.length) scheduleSync();
      const pl = (n, uno, varios) => n + " " + (n === 1 ? uno : varios);
      toast(`Importados ${pl(toAdd.length, "libro", "libros")} (${pl(added, "nuevo", "nuevos")})` +
        (skipped ? `; ${pl(skipped, "se dejó como estaba", "se dejaron como estaban")} porque aquí tienes una versión más reciente` : ""));
    } catch (e) { toast("No se pudo importar: " + (e.message || "archivo inválido"), "err"); }
    finally { setImporting(false); }
  }

  // Filtro + orden
  const filtered = useMemo(() => {
    let r = books;
    const q = query.trim().toLowerCase();
    if (q) r = r.filter(b => (b.title + " " + b.author + " " + (b.genre||"")).toLowerCase().includes(q));
    if (genreF) r = r.filter(b => b.genre === genreF);
    if (statusF === "read") r = r.filter(b => (b.status || "read") === "read");
    if (statusF === "reading") r = r.filter(b => b.status === "reading");
    if (statusF === "unread") r = r.filter(b => b.status === "unread");
    if (statusF === "audio") r = r.filter(b => b.type === "audio");
    const s = [...r];
    s.sort((a, b) => {
      if (sort === "recent") return (b.dateAdded||0) - (a.dateAdded||0);
      if (sort === "title") return a.title.localeCompare(b.title, "es");
      if (sort === "author") return (a.author||"").localeCompare(b.author||"", "es");
      if (sort === "rating") return (b.rating||0) - (a.rating||0);
      if (sort === "readDate") return (b.readDate||"").localeCompare(a.readDate||"");
      if (sort === "progress") return (b.progress||0) - (a.progress||0);
      return 0;
    });
    return s;
  }, [books, query, genreF, statusF, sort]);

  // Separa lo filtrado en leyendo / por leer / leídos.
  // "Leyendo" SIEMPRE se ordena de mayor a menor avance: el libro por
  // llegar al 100% queda arriba (desempata el que se tocó más recientemente).
  const groups = useMemo(() => ({
    reading: filtered.filter(b => b.status === "reading")
      .sort((a, b) => ((b.progress || 0) - (a.progress || 0)) || ((b.dateModified || 0) - (a.dateModified || 0))),
    unread: filtered.filter(b => b.status === "unread"),
    read: filtered.filter(b => (b.status || "read") === "read"),
  }), [filtered]);

  const stats = useMemo(() => {
    const total = books.length;
    const unread = books.filter(b => b.status === "unread").length;
    const reading = books.filter(b => b.status === "reading").length;
    const read = books.filter(b => (b.status || "read") === "read").length;
    const audio = books.filter(b => b.type === "audio").length;
    const rated = books.filter(b => b.rating);
    const avg = rated.length ? (rated.reduce((s,b) => s + b.rating, 0) / rated.length) : 0;
    return { total, read, reading, unread, audio, avg };
  }, [books]);

  const usedGenres = useMemo(() => {
    const s = new Set(books.map(b => b.genre).filter(Boolean));
    return GENEROS.filter(g => s.has(g));
  }, [books]);

  if (!loaded) {
    return <div style={{minHeight:"100vh", display:"grid", placeItems:"center", color:"var(--ink-faint)"}}>
      <div style={{textAlign:"center"}}><Ic.loader s={30}/><p style={{marginTop:14}}>Abriendo tu biblioteca…</p></div>
    </div>;
  }

  const sectionDefs = [
    { key: "reading", title: "Leyendo", ic: <Ic.book s={16}/>, bg: "var(--accent-dim)", color: "var(--accent)" },
    { key: "unread", title: "Por leer", ic: <Ic.bookOpen s={16}/>, bg: "rgba(127,176,224,.14)", color: "#8fbce8" },
    { key: "read", title: "Leídos", ic: <Ic.check s={16}/>, bg: "var(--accent-dim)", color: "var(--accent)" },
  ];

  return (
    <>
      {TEST_BUILD && <TestBanner pendingSync={pendingSync} />}
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><Ic.books s={22} /></div>
          <div className="brand-txt">
            <b>Mi Biblioteca</b>
            <span>Libros leídos</span>
          </div>
        </div>
        <div className="topbar-spacer" />
        <button className="icon-btn" onClick={() => setShowStats(true)} aria-label="Estadísticas de lectura" title="Estadísticas de lectura"><Ic.chart /></button>
        {autoSync && (
          <button className="icon-btn" onClick={() => syncFromDrive({ silent: false })}
            aria-label={pendingSync ? "Sincronizar: hay cambios sin subir" : "Sincronizar"}
            title={pendingSync ? "Hay cambios sin subir a Drive: toca para sincronizar" : "Sincronizar ahora"} disabled={syncing}>
            {syncing ? <Ic.loader /> : <Ic.cloud />}
            {pendingSync && !syncing && <span className="sync-dot" />}
          </button>
        )}
        <button className="icon-btn" onClick={() => setShowSettings(true)} aria-label="Ajustes" title="Ajustes"><Ic.settings /></button>
        <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          <Ic.plus s={18} /> <span className="hide-sm">Agregar libro</span>
        </button>
      </header>

      <main className="wrap">
        <div className="stats">
          <div className="stat stat-total"><b>{stats.total}</b><span>Total de libros</span><div className="spark"><Ic.library s={52}/></div></div>
          <div className="stat"><b>{stats.read}</b><span>Leídos</span><div className="spark"><Ic.check s={50}/></div></div>
          <div className="stat"><b>{stats.reading}</b><span>Leyendo</span><div className="spark"><Ic.book s={48}/></div></div>
          <div className="stat"><b>{stats.unread}</b><span>Por leer</span><div className="spark"><Ic.bookOpen s={48}/></div></div>
          <div className="stat stat-click" onClick={() => setStatusF(statusF === "audio" ? "all" : "audio")} role="button" title="Ver solo audiolibros"><b>{stats.audio}</b><span>Audiolibros</span><div className="spark"><Ic.headphones s={48}/></div></div>
          <div className="stat"><b>{stats.avg ? stats.avg.toFixed(1) : "—"}</b><span>Calificación media</span><div className="spark"><Ic.star s={54} fill/></div></div>
        </div>

        {books.length > 0 && (
          <div className="toolbar">
            <div className="search">
              <Ic.search />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por título, autor o género…" />
            </div>
            <div className="seg" style={{padding:4}}>
              <button className={statusF === "all" ? "on" : ""} onClick={() => setStatusF("all")}>Todos</button>
              <button className={statusF === "reading" ? "on" : ""} onClick={() => setStatusF("reading")}>Leyendo</button>
              <button className={statusF === "unread" ? "on" : ""} onClick={() => setStatusF("unread")}>Por leer</button>
              <button className={statusF === "read" ? "on" : ""} onClick={() => setStatusF("read")}>Leídos</button>
              <button className={statusF === "audio" ? "on" : ""} onClick={() => setStatusF("audio")}><Ic.headphones s={14}/> Audiolibros</button>
            </div>
            <select className="field-select" value={genreF} onChange={e => setGenreF(e.target.value)}>
              <option value="">Todos los géneros</option>
              {usedGenres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <select className="field-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="recent">Agregados recientes</option>
              <option value="title">Título (A-Z)</option>
              <option value="author">Autor (A-Z)</option>
              <option value="rating">Mejor calificados</option>
              <option value="readDate">Leídos recientemente</option>
              <option value="progress">Más avanzados</option>
            </select>
            <div className="view-toggle">
              <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")} aria-label="Cuadrícula"><Ic.grid /></button>
              <button className={view === "list" ? "on" : ""} onClick={() => setView("list")} aria-label="Lista"><Ic.list /></button>
            </div>
          </div>
        )}

        {books.length === 0 ? (
          <div className="empty">
            <div className="em-ic"><Ic.books s={30} /></div>
            <h3>Tu biblioteca está vacía</h3>
            <p>Registra tus libros, marca si los leíste, están por leer o los estás leyendo, y ve actualizando tu progreso. Todo queda en tu dispositivo y puedes respaldarlo cuando quieras.</p>
            <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}><Ic.plus s={18}/> Agregar mi primer libro</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <div className="em-ic">{statusF === "audio" ? <Ic.headphones s={26} /> : <Ic.search s={26} />}</div>
            <h3>{statusF === "audio" ? "Aún no tienes audiolibros" : "Sin resultados"}</h3>
            <p>{statusF === "audio"
              ? "Cuando agregues un libro, elige el tipo «Audiolibro» y pega su enlace de TeraBox. Aquí aparecerán todos los que tengas en audio."
              : "No hay libros que coincidan con tu búsqueda. Prueba con otro término o quita los filtros."}</p>
            <button className="btn btn-ghost" onClick={() => { setQuery(""); setGenreF(""); setStatusF("all"); }}>{statusF === "audio" ? "Ver toda la biblioteca" : "Limpiar filtros"}</button>
          </div>
        ) : (statusF === "all" && sectionDefs.filter(sd => groups[sd.key].length > 0).length > 1) ? (
          <>
            {sectionDefs.filter(sd => groups[sd.key].length > 0).map(sd => (
              <React.Fragment key={sd.key}>
                <div className="section-head">
                  <div className="sh-ic" style={{background:sd.bg, color:sd.color}}>{sd.ic}</div>
                  <h2>{sd.title}</h2><span className="count">{groups[sd.key].length}</span><div className="line"/>
                </div>
                <PagedGrid
                  items={groups[sd.key]}
                  view={view}
                  onOpen={setDetail}
                  leaderId={sd.key === "reading" && groups.reading.length > 1 ? groups.reading[0].id : null}
                  resetKey={sd.key + "|" + query + "|" + genreF + "|" + sort}
                />
              </React.Fragment>
            ))}
          </>
        ) : (
          <>
            {statusF === "audio" && (
              <div className="section-head">
                <div className="sh-ic" style={{background:"rgba(200,150,62,.14)", color:"var(--accent)"}}><Ic.headphones s={16}/></div>
                <h2>Audiolibros</h2><span className="count">{filtered.length}</span><div className="line"/>
              </div>
            )}
            <PagedGrid
              items={filtered}
              view={view}
              onOpen={setDetail}
              resetKey={"flat|" + query + "|" + statusF + "|" + genreF + "|" + sort}
            />
          </>
        )}
      </main>

      {showForm && (
        <BookForm
          initial={editing}
          driveEnabled={driveConnected}
          dropboxEnabled={dropboxConnected}
          telegramEnabled={telegramConnected}
          defaultStorage={defaultStorage}
          aiEnabled={!!aiKey}
          onSave={upsertBook}
          onClose={() => { setShowForm(false); setEditing(null); }}
          toast={toast}
        />
      )}

      {detail && !showForm && (
        <BookDetail
          book={detail}
          onClose={() => setDetail(null)}
          onEdit={(b) => { setEditing(b); setShowForm(true); }}
          onDelete={(b) => setConfirmDel(b)}
          onRead={(b) => setReader(b)}
          onUpdate={persistBook}
          onCopy={copyToStorage}
          onRemoveLocation={removeBookLocation}
          migrating={migrating}
          driveConnected={driveConnected}
          dropboxConnected={dropboxConnected}
          telegramConnected={telegramConnected}
          toast={toast}
        />
      )}

      {showStats && (
        <ReadingStats books={books} onClose={() => setShowStats(false)} />
      )}

      {reader && (
        <EpubReader
          book={reader}
          onClose={() => { setReader(null); flushSync(); }}
          onSaveCfi={saveReaderCfi}
          toast={toast}
        />
      )}

      {confirmDel && (
        <Confirm
          title="¿Eliminar este libro?"
          message={`«${confirmDel.title}» se quitará de tu biblioteca junto con su archivo. Esta acción no se puede deshacer.`}
          confirmText="Sí, eliminar"
          onConfirm={() => reallyDelete(confirmDel)}
          onClose={() => setConfirmDel(null)}
        />
      )}

      {showSettings && (
        <Settings
          clientId={clientId} setClientId={setClientId}
          driveConnected={driveConnected} connectDrive={connectDrive} disconnectDrive={disconnectDrive}
          dropboxKey={dropboxKey} setDropboxKey={setDropboxKey}
          dropboxConnected={dropboxConnected} connectDropbox={connectDropbox} disconnectDropbox={disconnectDropbox}
          tgWorker={tgWorker} tgToken={tgToken} tgChat={tgChat} telegramConnected={telegramConnected}
          saveTelegram={saveTelegram} testTelegram={testTelegram} disconnectTelegram={disconnectTelegram}
          defaultStorage={defaultStorage} setDefaultStorage={setDefaultStorage}
          aiKey={aiKey} setAiKey={setAiKey}
          onExport={exportJSON} onImport={importJSON}
          exporting={exporting} importing={importing}
          autoSync={autoSync} setAutoSync={setAutoSync}
          syncing={syncing} lastSync={lastSync} pendingSync={pendingSync}
          syncNow={() => syncFromDrive({ silent: false })}
          onClose={() => setShowSettings(false)}
        />
      )}

      <div className="toasts">
        {toasts.map(t => (
          <div key={t.id} className={"toast " + t.kind}>
            <span className="ic">{t.kind === "err" ? <Ic.alert/> : <Ic.check/>}</span>
            {t.msg}
          </div>
        ))}
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

