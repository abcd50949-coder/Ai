self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // ទុកឱ្យ Browser ទាញទិន្នន័យតាមធម្មតា (ចាំបាច់សម្រាប់ឱ្យ Chrome/Brave ស្គាល់ជា PWA)
});