/* 旅行手帳離線用：只管 /trip/ 這個資料夾。改了 index.html 把 VERSION 加一。 */
const VERSION='tripbook-v3';
const ASSETS=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tripbook-v')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname)){
    const key=r.mode==='navigate'?new URL('index.html',location).href:u.origin+u.pathname;
    e.respondWith(caches.open(VERSION).then(async c=>{const hit=await c.match(key);const net=fetch(key,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(key,res.clone());return res});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}));return}
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open('tripbook-fonts').then(c=>c.put(r,cp))}return res})))}
});
