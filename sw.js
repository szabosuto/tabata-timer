/* Keeps a copy of the app on the phone, so it opens without internet. The newest page is used when online. */
const V='tabata-5741076b',FILES=["./", "manifest.webmanifest", "text.woff2", "text-ext.woff2", "digits.woff2", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tabata-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const saved=q=>caches.open(V).then(c=>c.match(q,{ignoreSearch:true}));
async function page(q){
  try{
    const r=await Promise.race([fetch(q.url,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,3000))]);
    if(!r.ok)throw 0;
    const c=await caches.open(V);await c.put('./',r.clone());return r;
  }catch{return await saved('./')||fetch(q)}
}
addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(q.mode==='navigate'?page(q):saved(q).then(r=>r||fetch(q)));
});
