/*
 * Udostępnianie do Skryby w Androidzie („Udostępnij → Skryba”): service worker przyjmuje formularz
 * z manifestu (share_target, POST multipart) — tekst, link i pliki (zdjęcia, PDF-y) — odkłada je
 * w pamięci podręcznej „skryba-udostepnione” i otwiera program z ?share_files=1. Program (lib/capture.ts)
 * odczytuje je, pokazuje w szybkiej notatce i usuwa z pamięci. Dołączane do sw.js przez importScripts.
 */
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'POST' || !url.pathname.endsWith('/share-target')) return
  event.respondWith(
    (async () => {
      const back = new URL('./?share_files=1', self.registration.scope).href
      try {
        const form = await event.request.formData()
        const cache = await caches.open('skryba-udostepnione')
        const meta = { title: String(form.get('title') || ''), text: String(form.get('text') || ''), url: String(form.get('url') || ''), files: [] }
        let i = 0
        for (const f of form.getAll('files')) {
          if (typeof f === 'string' || !f.size) continue
          const key = new URL(`./udostepnione/${Date.now()}-${i++}`, self.registration.scope).href
          await cache.put(key, new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream' } }))
          meta.files.push({ key, name: f.name || `plik-${i}`, type: f.type || '' })
        }
        await cache.put(new URL('./udostepnione/meta.json', self.registration.scope).href, new Response(JSON.stringify(meta), { headers: { 'content-type': 'application/json' } }))
      } catch (e) {
        /* nieudany odczyt — program otworzy się bez treści */
      }
      return Response.redirect(back, 303)
    })(),
  )
})
