self.addEventListener("install", e => {
    e.waitUntil(
        caches.open("app").then(cache => {
            return cache.addAll(["index.html","dashboard.html","style.css","script.js"]);
        })
    );
});