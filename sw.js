const cacheName = "moi-finnish-v11";
const voiceClips = Array.from({length:9},(_,chapter)=>
  Array.from({length:3},(_,index)=>`./audio/chapter-${chapter+1}-${index+1}.wav`)
).flat();
const shell = [
  "./index.html","./display.js?course=8","./style.css?course=8","./lessons.js?course=8","./chapters.js?course=8",
  "./readings.js?course=8","./reading-translations.js?course=8","./reader.js?course=8",
  "./exercise-audio.js?course=8","./exercise-catalog.js?course=8","./exercise-answer-bank.js?course=8",
  "./exercise-practice.js?course=8","./exercises.js?course=8",
  "./audio-lessons.js?course=8","./pronunciation.js?course=8","./audio-practice.js?course=8","./app.js?course=8",
  "./manifest.webmanifest","./icon-192.png","./icon-512.png",...voiceClips
];
const entry = new URL("./index.html", self.location.href).href;
const assets = new Set(shell.map(path => new URL(path, self.location.href).href));

self.addEventListener("install", event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)));
});
self.addEventListener("activate", event=>{
  event.waitUntil((async()=>{
    for (const name of await caches.keys()) {
      if (name.startsWith("moi-finnish-") && name!==cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event=>{
  const {request} = event;
  if (request.method!=="GET" || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode==="navigate") {
    event.respondWith(fetch(request).catch(async()=> (await caches.match(entry)) || Response.error()));
  } else if (assets.has(request.url)) {
    event.respondWith((async()=>{
      const cache = await caches.open(cacheName);
      const cached = await cache.match(request.url);
      if (!cached) return fetch(request);
      const range = request.headers.get("Range");
      return range && request.url.endsWith(".wav") ? audioRange(cached,range) : cached;
    })());
  }
});

async function audioRange(response, range) {
  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const invalid = ()=>new Response(null,{status:416,headers:{"Content-Range":`bytes */${size}`}});
  if (!match || (!match[1] && !match[2])) return invalid();
  const start = match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]));
  const last = match[1] && match[2] ? Math.min(size-1,Number(match[2])) : size-1;
  if (!Number.isSafeInteger(start) || start>last) return invalid();
  return new Response(bytes.slice(start,last+1),{status:206,headers:{
    "Content-Type":response.headers.get("Content-Type") || "audio/wav",
    "Content-Length":String(last-start+1),
    "Accept-Ranges":"bytes",
    "Content-Range":`bytes ${start}-${last}/${size}`
  }});
}
