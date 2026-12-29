// Service worker de ACTIVA-TE: precarga todo (app, configuración, WASM y modelos) para funcionar sin conexión.
// Nunca envía nada a la red: solo sirve ficheros propios. Generado en el build (vite.config.ts).
const VERSION = "23155957b7b36b87";
const FILES = ["./","./assets/OrbitControls-n0dh6gXg.js","./assets/figtree-latin-wght-normal-D_ZTVpCC.woff2","./assets/index-DNQenwZT.js","./assets/index-neCXRymA.css","./assets/three.core-C3sDzZx_.js","./assets/three.module-DBtdwdAP.js","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mediapipe/vision_wasm_internal.js","./mediapipe/vision_wasm_internal.wasm","./mediapipe/vision_wasm_module_internal.js","./mediapipe/vision_wasm_module_internal.wasm","./models/pose_landmarker_full.task","./models/pose_landmarker_lite.task"];
const CACHE = `activa-${VERSION}`;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("activa-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r ?? fetch(e.request)));
});
