// Firebase Cloud Messaging Web Push Service Worker (Phase 1 stub)
self.addEventListener('push', function (event) {
  if (!event.data) return;
  try {
    const payload = event.data.json();
    const title = payload?.notification?.title || 'Vine B Digital';
    const options = {
      body: payload?.notification?.body || 'You have a new portal update.',
      icon: '/icon.png',
      badge: '/icon.png',
      data: payload?.data || {},
    };
    event.waitUntil(self.registration.showNotification(title, options));
  } catch {
    // Ignore malformed push payloads
  }
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || '/portal/dashboard';
  event.waitUntil(clients.openWindow(targetUrl));
});
