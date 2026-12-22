/* Catalogue reader: opens our saved copies (/catalogues) on the page */
const BYR=Object.fromEntries(CATALOGUES.map(c=>[c.s,{t:c.t,b:c.b,u:'/catalogues/'+c.s+'.pdf'}]));
const READER=(()=>{
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const waLink=t=>'https://wa.me/918509093441?text='+encodeURIComponent(t);
const STAMP_HTML='<span class="smg-st"><img src="img/logo-lockup.png" alt="SMG Ply &amp; Decor"></span>';
return (() => {
 const box = document.getElementById('pv'), pages = document.getElementById('pv-pages'), $ = s => box.querySelector(s);
 let doc = null, slug = '', scale = 1, task = null, io = null, cur = 1, lastFocus = null, loadP = null;
 const lib = () => loadP || (loadP = new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/vendor/pdf.min.js'; s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.js'; ok(pdfjsLib); }; s.onerror = no; document.head.appendChild(s); }));
 const setPage = n => { cur = n; $('#pv-n').textContent = n; const i = BYR[slug]; $('#pv-ask').href = waLink(`Hello SMG Ply & Decor, I like a design on page ${n} of the ${i.b} ${i.t} catalogue. Please share the price and availability.`); };
 const draw = async (wrap) => {
  const n = +wrap.dataset.n, want = scale + ':' + pages.clientWidth;
  if (wrap.dataset.done === want) return; wrap.dataset.done = want;
  const p = await doc.getPage(n), v0 = p.getViewport({scale: 1});
  const w = Math.min(pages.clientWidth - 24, 1100) * scale, dpr = Math.min(devicePixelRatio || 1, 2);
  const vp = p.getViewport({scale: w / v0.width * dpr});
  const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.style.width = w + 'px';
  await p.render({canvasContext: c.getContext('2d'), viewport: vp}).promise;
  wrap.style.width = w + 'px'; wrap.style.aspectRatio = v0.width + '/' + v0.height; wrap.replaceChildren(c); wrap.insertAdjacentHTML('beforeend', STAMP_HTML);
 };
 const layout = async () => {
  const p1 = await doc.getPage(1), v = p1.getViewport({scale: 1});
  const w = Math.min(pages.clientWidth - 24, 1100) * scale;
  pages.querySelectorAll('.pv-p').forEach(el => { el.style.width = w + 'px'; el.style.aspectRatio = el.style.aspectRatio || (v.width + '/' + v.height); });
  pages.querySelectorAll('.pv-p').forEach(el => { if (el.dataset.done) { delete el.dataset.done; io.unobserve(el); io.observe(el); } });
 };
 const open = async s => {
  if (!READ[s]) return;
  const i = BYR[s]; slug = s; scale = 1; lastFocus = document.activeElement;
  $('#pv-t').textContent = i.t; $('#pv-b').textContent = i.b; $('#pv-of').textContent = READ[s];
  pages.replaceChildren(); pages.scrollTop = 0; box.hidden = false; document.documentElement.classList.add('pv-on');
  $('#pv-x').focus(); setPage(1);
  const msg = document.createElement('p'); msg.className = 'pv-msg'; msg.textContent = 'Opening the catalogue…'; pages.append(msg);
  try {
   const L = await lib(); if (task) task.destroy();
   task = L.getDocument({url: '/catalogues/' + s + '.pdf', disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144});
   doc = await task.promise; if (slug !== s) return;
   const v = (await doc.getPage(1)).getViewport({scale: 1});
   msg.remove();
   io && io.disconnect();
   io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) draw(e.target); }), {root: pages, rootMargin: '600px 0px'});
   for (let n = 1; n <= doc.numPages; n++) { const d = document.createElement('div'); d.className = 'pv-p'; d.dataset.n = n; d.setAttribute('aria-label', 'Page ' + n); d.style.aspectRatio = v.width + '/' + v.height; d.style.width = Math.min(pages.clientWidth - 24, 1100) + 'px'; pages.append(d); io.observe(d); }
  } catch (err) { msg.innerHTML = 'This catalogue could not open here. <a href="' + esc(i.u) + '" target="_blank" rel="noopener">Open the file</a>'; }
 };
 const close = () => { box.hidden = true; document.documentElement.classList.remove('pv-on'); if (task) { task.destroy(); task = null; } doc = null; slug = ''; pages.replaceChildren(); lastFocus && lastFocus.focus && lastFocus.focus(); };
 const zoom = d => { scale = Math.min(3, Math.max(1, +(scale + d).toFixed(2))); $('#pv-z').textContent = Math.round(scale * 100) + '%'; const at = cur; layout().then(() => pages.querySelector(`.pv-p[data-n="${at}"]`)?.scrollIntoView()); };
 $('#pv-x').addEventListener('click', () => { if (history.state && history.state.pv) history.back(); else location.hash = 'catalogues'; });
 $('#pv-in').addEventListener('click', () => zoom(.5)); $('#pv-out').addEventListener('click', () => zoom(-.5));
 let tick = 0;
 pages.addEventListener('scroll', () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; const line = pages.getBoundingClientRect().top + pages.clientHeight / 3; const p = [...pages.children].find(el => el.getBoundingClientRect().bottom > line); if (p && p.dataset.n && +p.dataset.n !== cur) setPage(+p.dataset.n); }); }, {passive: true});
 box.addEventListener('keydown', e => { if (e.key === 'Escape') $('#pv-x').click(); });
 addEventListener('resize', () => { if (doc) layout(); });
 return {open, close, isOpen: () => !box.hidden, slug: () => slug};
})();
})();
