const CACHE='taiso-v6.0';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "balance.jpg", "burpee.jpg", "climber.jpg", "cstest.jpg", "drawin.jpg", "heel.jpg", "hiplift.jpg", "jacks.jpg", "knee.jpg", "lunge.jpg", "march.jpg", "plank.jpg", "pushup.jpg", "sideplank.jpg", "squat.jpg", "squat2.jpg", "standtwist.jpg", "sutest.jpg", "twist.jpg", "wallpush.jpg", "legext.jpg", "chairpush.jpg", "st_front.jpg", "st_inner.jpg", "st_calf.jpg", "st_back.jpg", "jt_neck.jpg", "jt_shoulder.jpg", "jt_chest.jpg", "jt_hip.jpg", "jt_knee.jpg", "jt_ankle.jpg", "koshiwari.jpg", "legside.jpg", "legback.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin&&!/(fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|storage\.googleapis\.com)$/.test(u.hostname))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))
});
