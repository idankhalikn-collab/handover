self.addEventListener('push', e => {
  const d = (e.data && e.data.json().data) || {};
  e.waitUntil(self.registration.showNotification(d.title || 'Handover', { body: d.body || 'Ada pembaruan', icon: 'icon-192.png', vibrate: [300, 100, 300, 100, 300], requireInteraction: true }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
