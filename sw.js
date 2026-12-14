/* Fiesta Racer: funciona sem internet. O jogo (index.html) vem sempre da rede quando há ligação, por isso as atualizações chegam logo; sem rede usa a cópia guardada. */
var V='fr-7b23935515',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
 if(r.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(ca){ca.put('index.html',c)});return res}).catch(function(){return caches.match('index.html')}));return}
 e.respondWith(caches.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque')){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)})}return res})}))});
