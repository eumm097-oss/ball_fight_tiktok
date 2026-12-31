self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{
    for(const c of L)if('focus' in c)return c.focus();
    if(self.clients.openWindow)return self.clients.openWindow('./');
  }));
});

/* 이름이 내용에 따라 정해지는 그림 파일은 한 번 받으면 다시 받지 않는다 */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!/\/a\/[0-9a-f]{14}\.\w+$/.test(u.pathname))return;
  e.respondWith(caches.open('bft-a1').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.status===200)c.put(e.request,r.clone());return r}))});
