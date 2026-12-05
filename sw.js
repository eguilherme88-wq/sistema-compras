/* Partner Compras — service worker
 * Isolado dos outros apps do mesmo domínio (ex.: /sistema-sst/):
 *  - atua só dentro do próprio escopo (/sistema-compras/);
 *  - usa caches com o prefixo "partner-compras-" e só apaga os próprios caches;
 *  - não intercepta pedidos de outros endereços (Firebase, CDN etc.).
 * © Partner Sistemas Modulares. Todos os direitos reservados.
 */
const VERSAO = 'partner-compras-v33';
const PREFIXO = 'partner-compras-';
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './essencis/',
  './essencis/manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter(n => n.startsWith(PREFIXO) && n !== VERSAO).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

// O app pede para ativar a nova versão quando o usuário clica em "Atualizar"
self.addEventListener('message', event => {
  if (event.data === 'partner-compras:atualizar') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const escopo = new URL(self.registration.scope);
  if (url.origin !== escopo.origin || !url.pathname.startsWith(escopo.pathname)) return;

  // Páginas (e o index.html pedido pelo app de cada empresa, ex.: /essencis/): rede primeiro,
  // cache se estiver sem internet. Cada endereço fica guardado com a própria chave.
  const pagina = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  if (pagina) {
    const chave = url.origin + url.pathname.replace(/\/$/, '/index.html');
    event.respondWith((async () => {
      try {
        const resp = await fetch(req, { cache: 'no-store' });
        if (resp.ok) (await caches.open(VERSAO)).put(chave, resp.clone());
        return resp;
      } catch (e) {
        return (await caches.match(chave)) || (await caches.match('./index.html', { ignoreSearch: true })) ||
          new Response('<!doctype html><meta charset="utf-8"><title>Partner Compras</title><body style="font:16px system-ui;padding:32px">Sem conexão e sem cópia salva. Abra o app uma vez com internet.</body>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 503 });
      }
    })());
    return;
  }

  // Ícones e manifesto: cache primeiro
  event.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const resp = await fetch(req);
    if (resp.ok) (await caches.open(VERSAO)).put(req, resp.clone());
    return resp;
  })());
});
