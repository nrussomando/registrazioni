// Prende sempre la versione nuova dalla rete; la copia serve solo se manca la connessione.
var C='schedine-2';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(l){return Promise.all(l.filter(function(k){return k.indexOf('schedine-')===0&&k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.search)return;
  // la pagina si chiede con un indirizzo sempre diverso, cosi' GitHub non puo' rispondere con una copia vecchia
  var chiedi=e.request.mode==='navigate'?fetch(u.pathname+'?t='+Date.now(),{cache:'no-store'}):fetch(e.request,{cache:'no-cache'});
  e.respondWith(chiedi.then(function(r){var k=r.clone();if(r.ok)e.waitUntil(caches.open(C).then(function(c){return c.put(e.request,k)}));return r}).catch(function(){return caches.match(e.request)}));
});
