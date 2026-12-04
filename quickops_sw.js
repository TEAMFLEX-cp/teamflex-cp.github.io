/* QUICKOPS 앱용 서비스워커 — 설치 가능 조건용. 화면은 항상 최신(네트워크)으로 받음. */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, {cache: 'no-store'}).catch(function(){ return new Response('<meta charset="utf-8"><body style="font-family:sans-serif;padding:40px;text-align:center"><h3>인터넷 연결을 확인해 주세요</h3><p>연결되면 다시 열어주세요.</p></body>', {headers: {'Content-Type': 'text/html; charset=utf-8'}}); }));
  }
});
