/* Service worker do Guia de bolso de Root.
 * - App shell em cache (funciona offline).
 * - Navegação: rede primeiro, caindo para o index.html em cache.
 * - Assets: cache primeiro, revalidando em segundo plano (stale-while-revalidate).
 * Ao publicar mudanças nos arquivos, troque a VERSION para renovar o cache.
 */
'use strict';

const VERSION = 'root-guia-v2';
const CACHE = VERSION;
const OFFLINE_URL = './index.html';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './assets/css/styles.css',
  './assets/css/faction.css',
  './assets/js/icons.js',
  './assets/js/data.js',
  './assets/js/ui.js',
  './assets/js/views-home.js',
  './assets/js/views-faction.js',
  './assets/js/app.js',
  './assets/js/factions/marqueses.js',
  './assets/js/factions/rapinas.js',
  './assets/js/factions/alianca.js',
  './assets/js/factions/malandro.js',
  './assets/js/factions/ribeirinhos.js',
  './assets/js/factions/lagartos.js',
  './assets/js/factions/toupeiras.js',
  './assets/fonts/fraunces-latin.woff2',
  './assets/fonts/fraunces-latin-ext.woff2',
  './assets/fonts/nunitosans-latin.woff2',
  './assets/fonts/nunitosans-latin-ext.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-48.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação (HTML): rede primeiro; offline usa o app shell em cache.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(OFFLINE_URL, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(OFFLINE_URL, { ignoreSearch: true })
            .then((cached) => cached || caches.match('./', { ignoreSearch: true }))
            .then((cached) => cached || new Response(
              '<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><title>Guia de Root</title><body style="font-family:system-ui;padding:32px;background:#F6EEDB;color:#1E2C24"><h1>Guia de bolso de Root</h1><p>Você está offline e o app ainda não foi guardado neste aparelho. Conecte-se uma vez e recarregue.</p></body></html>',
              { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            ))
        )
    );
    return;
  }

  // Demais assets do mesmo domínio: cache primeiro, atualizando em segundo plano.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });

    const network = fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      });

    if (cached) {
      network.catch(() => {});
      return cached;
    }

    try {
      return await network;
    } catch (error) {
      return new Response('Recurso indisponível offline.', {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
