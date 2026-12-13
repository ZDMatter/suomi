importScripts("./exercise-pages.js?course=9", "./exercise-audio.js?course=9");

const cacheName = "moi-finnish-v16";
const activationConfig = new URL("./activation-config.js", self.location.href).href;
const voiceClips = Array.from({length:9},(_,chapter)=>
  Array.from({length:3},(_,index)=>`./audio/chapter-${chapter+1}-${index+1}.wav`)
).flat();
const exercisePages = [...exerciseRanges, extraExerciseRange, solutionRange].flatMap(([first,last])=>
  Array.from({length:last-first+1},(_,index)=>`./exercises/page-${first+index}.jpg`)
);
const exerciseTracks = new Set(Object.values(textbookExerciseAudio).flat().map(track=>`./${track.file}`));
const shell = [
  "./index.html","./display.js?course=9","./style.css?course=13","./lessons.js?course=9","./chapters.js?course=9",
  "./readings.js?course=9","./reading-translations.js?course=9","./reader.js?course=9",
  "./exercise-pages.js?course=9","./exercise-audio.js?course=9","./exercise-catalog.js?course=9",
  "./exercise-answer-bank.js?course=9","./exercise-practice.js?course=9","./exercises.js?course=9",
  "./audio-lessons.js?course=9","./pronunciation.js?course=9","./audio-practice.js?course=9","./about.js?course=12",
  "./sanastot-data.js?course=13","./sanastot.js?course=13","./app.js?course=13",
  activationConfig,"./activation.js?course=10","./manifest.webmanifest","./icon-192.png","./icon-512.png",
  ...voiceClips,...exercisePages,...exerciseTracks
];
const entry = new URL("./index.html", self.location.href).href;
const assets = new Set(shell.map(path => new URL(path, self.location.href).href));

self.addEventListener("install", event=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(cacheName);
    for (let index=0;index<shell.length;index+=12) await cache.addAll(shell.slice(index,index+12));
  })());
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
  } else if (request.url===activationConfig) {
    event.respondWith((async()=>{
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(request,{cache:"no-store"});
        if (response.ok) {
          await cache.put(request,response.clone());
          return response;
        }
      } catch { /* Use the bundled configuration while offline. */ }
      return (await cache.match(request)) || Response.error();
    })());
  } else if (assets.has(request.url)) {
    event.respondWith((async()=>{
      const cache = await caches.open(cacheName);
      const cached = await cache.match(request.url);
      if (!cached) return fetch(request);
      const range = request.headers.get("Range");
      return range && /\.(wav|mp3)$/.test(request.url) ? audioRange(cached,range) : cached;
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
