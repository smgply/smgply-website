// Checks every file byte for byte against the originals.
// Usage: node test.mjs <folder that holds catalogues/> <address of `wrangler dev`>
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [root, base] = process.argv.slice(2);
const { piece, files } = JSON.parse(readFileSync(new URL('./files.json', import.meta.url)));
const get = (path, headers = {}, method = 'GET') => fetch(base + encodeURI(path), { headers, method });
const body = async r => Buffer.from(await r.arrayBuffer());
let checks = 0;

async function check(path) {
  const want = readFileSync(join(root, path)), n = want.length;
  const all = await get(path);
  assert.equal(all.status, 200);
  assert.equal(all.headers.get('content-type'), files[path].type);
  assert.ok(want.equals(await body(all)), path + ' differs');
  const a = Math.floor(Math.random() * n), b = Math.min(n - 1, a + 262143);
  const ranges = [[0, 1], [0, n - 1], [n - 1, n - 1], [a, b]];
  if (n > piece) ranges.push([piece - 1, piece], [piece, Math.min(n, 2 * piece) - 1]);
  if (n > 2 * piece + 9) ranges.push([piece - 5, 2 * piece + 5]);
  for (const [s, e] of ranges) {
    const r = await get(path, { Range: `bytes=${s}-${e}` });
    assert.equal(r.status, 206);
    assert.equal(r.headers.get('content-range'), `bytes ${s}-${e}/${n}`);
    assert.ok(want.subarray(s, e + 1).equals(await body(r)), `${path} ${s}-${e} differs`);
    checks++;
  }
  checks++;
}
const queue = Object.keys(files), first = queue[0], size = files[first].size;
await Promise.all([1, 2, 3].map(async () => { while (queue.length) await check(queue.shift()); }));

const tail = await get(first, { Range: 'bytes=-10' });
assert.equal(tail.headers.get('content-range'), `bytes ${size - 10}-${size - 1}/${size}`);
const open = await get(first, { Range: `bytes=${size - 7}-` });
assert.equal((await body(open)).length, 7);
assert.equal((await get(first, { Range: `bytes=${size}-` })).status, 416);
const head = await get(first, {}, 'HEAD');
assert.equal(head.status, 200);
assert.equal(head.headers.get('accept-ranges'), 'bytes');
assert.equal((await get(first, { 'If-None-Match': head.headers.get('etag') })).status, 304);
const stale = await get(first, { Range: 'bytes=0-1', 'If-Range': '"old"' });
assert.equal(stale.status, 200); await stale.body.cancel();
assert.equal((await get('/catalogues/none.pdf')).status, 404);
assert.equal((await get(first + '.0')).status, 404);
assert.equal((await get(first, {}, 'POST')).status, 405);
console.log(`OK: ${Object.keys(files).length} files, ${checks + 9} checks`);
