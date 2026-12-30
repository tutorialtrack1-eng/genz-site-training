// The portal registers a service worker; under a company's own name there is nothing to keep offline (its files
// come from blitzbook.co.in), so this one does nothing.
self.addEventListener('install', function () { self.skipWaiting(); });
