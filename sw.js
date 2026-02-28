const CACHE_NAME = &#x27;tnb-photos-v1&#x27;;
const urlsToCache = [
  &#x27;/&#x27;,
  &#x27;/index.html&#x27;,
  &#x27;/manifest.json&#x27;
];

self.addEventListener(&#x27;install&#x27;, event =&gt; {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache =&gt; cache.addAll(urlsToCache))
  );
});

self.addEventListener(&#x27;fetch&#x27;, event =&gt; {
  event.respondWith(
    caches.match(event.request)
      .then(response =&gt; response || fetch(event.request))
  );
});