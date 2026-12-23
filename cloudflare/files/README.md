# Free space for the website's big files

GitHub Pages allows 1 GB for the published site, and the catalogue PDFs alone take about 485 MB.
This small Cloudflare Worker (`smg-files`, free plan, no payment card) serves them instead, at
smgply.in/catalogues/... It has been live since 23 Dec 2026, and the PDFs are no longer in this repo.

The PDFs are kept in the project files, in `website/catalogue-files/catalogues/`.

## Add or change a catalogue
Every deploy replaces the whole set, so the folder must always hold **all** the PDFs.
1. Put the PDF in that `catalogues/` folder.
2. `node build.mjs <the catalogue-files folder>` and check the number of files it prints.
3. `npx wrangler dev`, then `node test.mjs <same folder> http://localhost:8787`
4. `npx wrangler deploy` (needs a Cloudflare token for the smgply.in zone)
5. `node test.mjs <same folder> https://smgply.in`

Undo: restore `catalogues/` from git history, wait for GitHub to publish it, then remove the
Worker's route in Cloudflare.

## Good to know
- Files are cut into 2 MiB pieces, because the free plan allows 25 MiB a file and 20,000 files.
- worker.js answers part-requests (`Range`), which Cloudflare's plain asset hosting ignores.
- The free plan allows 100,000 Worker requests a day. Reading one whole catalogue uses about 60.
- Films stay on GitHub Pages: Cloudflare's terms restrict video on free plans.
