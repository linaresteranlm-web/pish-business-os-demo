/* PISH Business OS — minimal service worker placeholder.
   Prevents stale browser registrations from returning 404. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
