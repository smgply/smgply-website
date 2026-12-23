# Free space for the website's big files

GitHub Pages allows 1 GB for the published site. The catalogue PDFs take about 485 MB of it.
This small Cloudflare Worker (free plan, no payment card) serves them from Cloudflare instead,
at the same smgply.in/catalogues/... addresses, so no page, QR code or link changes.

**Not deployed. Deploying puts the catalogues back online, so wait until the owner reopens the website.**

## Switch it on
1. `node build.mjs <folder that holds catalogues/>` (the repo root while the PDFs are still here)
2. `npx wrangler dev`, then `node test.mjs <same folder> http://localhost:8787`
3. `npx wrangler deploy` (needs a Cloudflare token for the smgply.in zone)
4. Check a few catalogues on smgply.in. Copy the PDFs to a safe place, because the next
   deploy needs all of them, and only then remove `catalogues/` from the repo.

Undo: remove the Worker's route in Cloudflare. While the PDFs are in the repo, GitHub serves them again.

## Good to know
- Files are cut into 2 MiB pieces, because the free plan allows 25 MiB a file and 20,000 files.
- worker.js answers part-requests (`Range`), which Cloudflare's plain asset hosting ignores.
- The free plan allows 100,000 Worker requests a day. Reading one whole catalogue uses about 60.
- Films stay on GitHub Pages: Cloudflare's terms restrict video on free plans.
