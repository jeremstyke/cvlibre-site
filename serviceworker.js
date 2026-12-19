// Ancien service worker d'un service de notifications (notifpush), plus utilisé : il se désinstalle tout seul (19 déc 2026).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => { e.waitUntil(self.registration.unregister()); });
