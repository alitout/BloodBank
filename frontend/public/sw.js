/**
 * Service Worker for LSA Blood Bank PWA
 * Handles offline functionality, caching, and push notifications
 */

const CACHE_VERSION = 'v3';
const CACHE_NAME = `lsa-blood-bank-${CACHE_VERSION}`;

// Assets to cache on install
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/app-192.png',
  '/icons/app-512.png',
  '/icons/app-maskable-512.png',
  '/icons/app-apple-180.png',
  '/sw.js'
];

// Install event - cache essential assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
            return await cache.addAll(ASSETS_TO_CACHE);
        } catch {
            console.warn('[ServiceWorker] Some assets failed to cache');
        }
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  //console.log('[ServiceWorker] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName.startsWith('lsa-blood-bank-') && cacheName !== CACHE_NAME) {
            //console.log('[ServiceWorker] Removing old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - network first, fallback to cache
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Keep authenticated responses out of the offline cache.
  if (request.method !== 'GET' || url.origin !== self.location.origin ||
      url.pathname === '/api' || url.pathname.startsWith('/api/') ||
      request.headers.has('Authorization')) {
    return;
  }

  // Refresh the app shell online so a newer deployment can load.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/index.html')));
    return;
  }

  // Cache only the app's static resources.
  if (!['script', 'style', 'image', 'font', 'manifest'].includes(request.destination)) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }

          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });

          return response;
        })
        .catch(() => {
          // Fallback page for offline
          return new Response('Offline - Please check your connection', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({ 'Content-Type': 'text/plain' })
          });
        });
    })
  );
});

// Handle push notifications
self.addEventListener('push', (event) => {
  if (event.data) {
    try {
      const data = event.data.json();
      const options = {
        body: data.body || 'New notification from LSA Blood Bank',
        icon: '/icons/app-192.png',
        tag: data.tag || 'lsa-notification',
        requireInteraction: data.requireInteraction || false,
        data: data.data || {}
      };

      event.waitUntil(
        self.registration.showNotification(data.title || '🩸 LSA Blood Bank', options)
      );
    } catch (err) {
      console.error('[ServiceWorker] Push notification error:', err);
    }
  }
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // Check if window already open
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      // Open new window if not found
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});

// Handle background sync (for offline actions)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-blood-requests') {
    event.waitUntil(
      fetch('/api/db/requesters')
        .then(() => console.log('[ServiceWorker] Background sync successful'))
        .catch((err) => console.error('[ServiceWorker] Background sync failed:', err))
    );
  }
});
