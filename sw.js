/* Chấm Công 2.0 – lưu app trong máy để mở được khi mất mạng */
const V='cc2-55837e4c';
const F=['./','index.html','icon.png','v400.woff2','v600.woff2','v800.woff2','l400.woff2','l600.woff2','l800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>fetch(u+'?v='+V,{cache:'reload'}).then(async r=>{if(!r.ok)throw new Error(u);if(/html|\/$/.test(u)&&(await r.clone().text()).indexOf('build '+V)<0)throw new Error('ban cu');return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('cc2-')===0&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){e.respondWith(caches.open(V).then(c=>c.match('index.html')).then(r=>r||fetch(e.request)));return}
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
