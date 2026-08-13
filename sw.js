self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {
  const data = event.data
    ? event.data.json()
    : {};

  event.waitUntil(
    self.registration.showNotification(
      data.title || "🔔 پەیمانگا",
      {
        body: data.body || "کاتی وانەکەت هاتووە.",
        tag: "lesson"
      }
    )
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("./")
  );
});
