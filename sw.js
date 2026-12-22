/* Revora service worker: notification clicks, optional push payloads and an offline shell cache. */
const CACHE = "revora-shell-v5";

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Network first so updates arrive at once; cached copies are only used when offline. */
self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") {
          return caches.match("./index.html").then(function (page) { return page || caches.match("./"); });
        }
        return Response.error();
      }).then(function (out) { return out || Response.error(); });
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const data = event.notification.data || {};
  const target = data.url || (self.registration.scope + "#/" + (data.route || "home"));
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (let i = 0; i < list.length; i++) {
        const client = list[i];
        if ("focus" in client) {
          try { if (client.navigate) client.navigate(target).catch(function () {}); } catch (e) { /* older clients */ }
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
      return undefined;
    })
  );
});

/* Web Push support is ready for a future server; nothing is sent without one. */
self.addEventListener("push", function (event) {
  let payload = { title: "Revora", body: "You have a new reminder.", route: "home" };
  try {
    if (event.data) payload = Object.assign(payload, event.data.json());
  } catch (e) {
    try { payload.body = event.data.text(); } catch (err) { /* keep defaults */ }
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: "assets/icons/icon-192.png",
      badge: "assets/icons/icon-192.png",
      data: { route: payload.route || "home" }
    })
  );
});
