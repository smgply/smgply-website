// Joins the pieces made by build.mjs. Answers part-requests (206), which the catalogue
// reader and iPhone video need and Cloudflare's plain asset hosting does not give.
import { piece, files } from './files.json';

// undefined = send everything, null = impossible range
export function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
  if (!m || (!m[1] && !m[2])) return undefined;
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
  const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (m[1] && m[2] && +m[2] < start) return undefined;
  return start >= size || (!m[1] && +m[2] === 0) ? null : { start, end };
}

async function send(assets, origin, path, start, end, writable) {
  try {
    for (let i = Math.floor(start / piece); i * piece <= end; i++) {
      const res = await assets.fetch(new URL(encodeURI(`${path}.${i}`), origin));
      if (!res.ok) throw new Error(`Missing piece ${path}.${i}`);
      const from = Math.max(0, start - i * piece), to = Math.min(piece, end + 1 - i * piece);
      if (from === 0 && (to === piece || end + 1 === files[path].size)) {
        await res.body.pipeTo(writable, { preventClose: true });
      } else {
        const w = writable.getWriter();
        await w.write(new Uint8Array(await res.arrayBuffer(), from, to - from));
        w.releaseLock();
      }
    }
    await writable.close();
  } catch (err) {
    await writable.abort(err).catch(() => {}); // also reached when the visitor leaves
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'GET' && request.method !== 'HEAD')
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    const url = new URL(request.url);
    let path;
    try { path = decodeURIComponent(url.pathname); } catch { path = ''; }
    const file = Object.hasOwn(files, path) && files[path];
    if (!file) return new Response('Not found', { status: 404 });

    const etag = `"${file.etag}"`;
    const headers = new Headers({
      'Content-Type': file.type, 'Accept-Ranges': 'bytes', ETag: etag,
      'Cache-Control': 'public, max-age=14400', 'X-Content-Type-Options': 'nosniff',
    });
    const known = (request.headers.get('If-None-Match') || '').split(',').map(t => t.trim().replace(/^W\//, ''));
    if (known.includes(etag) || known.includes('*')) return new Response(null, { status: 304, headers });

    const ifRange = request.headers.get('If-Range');
    const range = request.method === 'GET' && (!ifRange || ifRange === etag)
      ? parseRange(request.headers.get('Range'), file.size) : undefined;
    if (range === null) {
      headers.set('Content-Range', `bytes */${file.size}`);
      return new Response(null, { status: 416, headers });
    }
    const { start, end } = range || { start: 0, end: file.size - 1 };
    if (range) headers.set('Content-Range', `bytes ${start}-${end}/${file.size}`);
    headers.set('Content-Length', end - start + 1);
    if (request.method === 'HEAD') return new Response(null, { headers });

    const { readable, writable } = new FixedLengthStream(end - start + 1);
    ctx.waitUntil(send(env.ASSETS, url.origin, path, start, end, writable));
    return new Response(readable, { status: range ? 206 : 200, headers, encodeBody: 'manual' });
  },
};
