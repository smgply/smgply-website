// Cuts files into small pieces for Cloudflare (free plan: 25 MiB a file, 20,000 files).
// Usage: node build.mjs <folder that holds catalogues/>
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';

const FOLDERS = ['catalogues'];
const PIECE = 2 * 1024 * 1024;
const TYPES = { '.pdf': 'application/pdf', '.mp4': 'video/mp4', '.jpg': 'image/jpeg' };

const root = process.argv[2];
if (!root) throw new Error('Give the folder that holds ' + FOLDERS.join(', '));
const here = import.meta.dirname, dist = join(here, 'dist');
const files = {};
rmSync(dist, { recursive: true, force: true });
for (const folder of FOLDERS) {
  for (const name of readdirSync(join(root, folder), { recursive: true }).sort()) {
    const from = join(root, folder, name);
    if (!statSync(from).isFile()) continue;
    const type = TYPES[extname(name).toLowerCase()];
    if (!type) throw new Error('Unknown kind of file: ' + from);
    const data = readFileSync(from), path = `/${folder}/${name}`;
    mkdirSync(dirname(join(dist, path)), { recursive: true });
    for (let i = 0; i * PIECE < data.length; i++)
      writeFileSync(join(dist, `${path}.${i}`), data.subarray(i * PIECE, (i + 1) * PIECE));
    files[path] = { size: data.length, type, etag: createHash('sha256').update(data).digest('hex').slice(0, 20) };
  }
}
writeFileSync(join(here, 'files.json'), JSON.stringify({ piece: PIECE, files }, null, 1) + '\n');
console.log(`${Object.keys(files).length} files, ${Math.round(Object.values(files).reduce((t, f) => t + f.size, 0) / 1e6)} MB`);
