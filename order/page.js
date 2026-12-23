/* The order slip page: samples, the form for one item, the box to type in, and the slip.
   What a sentence means comes from brain.js, every text from words.js.
   Nothing typed is sent anywhere by this page: it only fills the WhatsApp link. */
(function () {
  'use strict';
  const B = window.SMGBrain, W = window.SMGWords, KEY = 'smg-slip';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const wide = matchMedia('(min-width:960px)'), touch = matchMedia('(pointer:coarse)'), still = matchMedia('(prefers-reduced-motion:reduce)');

  /* what the form asks for each product: all of it optional */
  const PLY = { kitchen: 'BWR', bathroom: 'BWP', wardrobe: 'MR', bed: 'MR', outside: 'Marine' };      /* the usual grade for each place */
  const FORM = {
    ply: [['where', Object.keys(PLY)], ['thick', [4, 6, 9, 12, 16, 18, 25]], ['qty']],
    lam: [['where', ['kitchen', 'wardrobe', 'doors', 'wall', 'table']], ['finish', ['high gloss', 'matt', 'suede', 'textured', 'wood grain', 'stone look', 'plain colour']], ['code'], ['qty']],
    door: [['where', ['main entrance', 'bedroom', 'bathroom', 'office']], ['type', ['Flush', 'Laminate', 'Veneer', 'Pine', 'PVC', 'WPC', 'Solid hardwood', 'Carved', 'Steel grill']], ['size', 'door'], ['qty']],
    board: [['type', ['MDF', 'Pre-laminated MDF', 'HDHMR', 'WPC', 'NFC', 'Rubberwood']], ['where', ['kitchen', 'bathroom', 'wardrobe', 'furniture']], ['qty']],
    ven: [['type', ['Natural', 'Recon', 'Dyed', 'Hybrid', 'Smoked', 'Open grain']], ['where', ['wall', 'doors', 'wardrobe', 'furniture']], ['qty']],
    louv: [['where', ['TV wall', 'bed back wall', 'ceiling', 'reception', 'outside']], ['type', ['Charcoal', 'Wood-look', 'Fabric-look', 'Flexible']], ['size', 'wall']],
    wall: [['type', ['Charcoal panels', '3D panels', 'Backlit panels', 'Rattan and cane', 'Metal partition', 'Mouldings', 'Glass bricks']], ['where', ['TV wall', 'bed back wall', 'pooja room', 'reception']], ['size', 'wall']],
    clad: [['type', ['Stone veneer', 'PU stone', 'Clay', 'Exterior', 'Mineral stone sheets']], ['where', ['inside', 'outside']], ['size', 'wall']],
    floor: [['type', ['Wooden (laminate)', 'Vinyl']], ['where', ['bedroom', 'living room', 'office', 'shop']], ['size', 'floor']],
    solid: [['where', ['kitchen', 'bathroom vanity', 'reception', 'table']], ['size', 'solid']],
    cork: [['type', ['Cork', 'Mosaic', 'Profiles', 'Corners and mouldings']], ['size', 'area'], ['qty']],
    hard: [['type', ['Door handles', 'Door locks', 'Hinges', 'Channels', 'Fevicol', 'Edge band', 'Waterproofing', 'Tile fixing']], ['qty']]
  };

  const empty = () => ({ items: [], place: '', pickup: false, name: '', when: '', questions: [], words: [], photo: false });
  let slip = empty(), lang = 'en', T = W.en;
  let open = null;              /* the item whose form is open */
  let patch = null;             /* details typed before saying what they are for */
  let last = null;              /* the last thing typed, with how it was understood */
  let sent = '';                /* the time WhatsApp was opened */
  const fresh = new Set();      /* lines to write in with the pen */

  const ga = (name, more) => { try { gtag('event', name, Object.assign({ section: 'order' }, more)); } catch (e) { /* counting never stops an order */ } };
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ slip, lang, sent })); } catch (e) { /* private mode */ } };
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const name = v => T.opt[v] ? cap(T.opt[v]) : cap(String(v));
  const bare = it => !Object.keys(it).some(k => k !== 'cat' && it[k]);
  const lines = () => slip.items.length + slip.questions.length + slip.words.length;
  const any = () => !!(lines() || slip.place || slip.pickup || slip.name || slip.when || slip.photo);

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (typeof v === 'function') n.addEventListener(k, v);
      else if (k === 'value') n.value = v;
      else if (v !== false && v != null) n.setAttribute(k, v);
    });
    n.append(...kids.flat().filter(Boolean));
    return n;
  }
  const btn = (text, count, go) => el('button', { type: 'button', class: 'plain', 'data-ga': count, click: go }, text);
  const show = (n, block) => n.scrollIntoView({ block: block || 'nearest', behavior: still.matches ? 'auto' : 'smooth' });

  /* ---------- the form for one item ---------- */

  function ring() {                                            /* the pen's circle around a choice */
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path');
    s.setAttribute('viewBox', '0 0 100 40'); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', 'M20 5C4 9 0 20 4 28c6 11 34 10 56 9 24-1 38-7 37-19C96 5 70 2 46 3 32 3 18 6 11 12'); p.setAttribute('vector-effect', 'non-scaling-stroke');
    s.append(p); return s;
  }

  function choices(it, key, label, list) {
    const tip = el('p', { class: 'tip', hidden: '' }), is = v => String(it[key]).split(' and ').includes(v);
    const buttons = list.map(o => {
      const v = key === 'thick' ? o + ' mm' : o, grade = it.cat === 'ply' && key === 'where' && PLY[o];
      const b = el('button', { type: 'button', class: 'opt', 'data-ga': 'choice', click() {
        const on = !is(v);
        it[key] = on ? v : '';
        if (grade) it.grade = on ? grade : '';
        paint(); changed();
      } }, key === 'thick' ? String(o) : name(o), grade && el('small', {}, grade), ring());
      b.value = v;
      return b;
    });
    function paint() {
      buttons.forEach(b => b.setAttribute('aria-pressed', is(b.value)));
      let t = key === 'where' && it.where ? B.guide(T, it.cat + ':' + it.where) : '';
      if (t === T.guide[it.cat + ':any']) t = '';                 /* only advice for that very place */
      tip.textContent = t; tip.hidden = !t || $('#answer').textContent.includes(t);      /* not twice, when it was just said */
    }
    paint();
    return el('div', { class: 'row' }, el('span', { class: 'q' }, label), el('div', { class: 'opts', role: 'group', 'aria-label': label }, buttons), tip);
  }

  function written(it, key, label, hint, tidy) {
    return el('label', { class: 'row' }, el('span', { class: 'q' }, label), el('input', { class: 'type', type: 'text', maxlength: 40, autocomplete: 'off', autocapitalize: 'none', placeholder: hint, value: it[key],
      input() { it[key] = this.value.trim(); changed(); },
      change() { it[key] = this.value = tidy(this.value.trim()); changed(); } }));
  }

  function amount(it) {
    const box = el('input', { type: 'text', inputmode: 'numeric', maxlength: 10, autocomplete: 'off', 'aria-label': T.qty, input() { set(this.value.trim(), true); } });
    const unit = el('span', { 'aria-hidden': 'true' });
    function set(v, typing) {
      it.qty = v; it.unit = v ? B.unitFor(it.cat, v, it.unit) : '';
      if (!typing) box.value = v;
      unit.textContent = it.unit || B.unitFor(it.cat, 2, '');
      changed();
    }
    const step = d => set(String(Math.max(0, (parseInt(it.qty, 10) || 0) + d) || ''));
    box.value = it.qty; unit.textContent = it.unit || B.unitFor(it.cat, 2, '');
    return el('div', { class: 'row' }, el('span', { class: 'q' }, T.qty), el('div', { class: 'step' },
      el('button', { type: 'button', 'aria-label': T.less, 'data-ga': 'less', click() { step(-1); } }, '−'), box,
      el('button', { type: 'button', 'aria-label': T.more, 'data-ga': 'more', click() { step(1); } }, '+'), unit));
  }

  function drawForm() {
    const box = $('#tray');
    box.hidden = !open;
    box.replaceChildren();
    if (!open) return;
    const it = open, label = T.cats[it.cat];
    box.append(el('h2', { id: 'trayname', tabindex: -1 }, label), el('p', {}, T.skip), ...FORM[it.cat].map(([key, more]) =>
      key === 'qty' ? amount(it)
        : key === 'code' ? written(it, 'code', T.code, T.codePh, v => v.toUpperCase())
        : key === 'size' ? written(it, 'size', T.size[more][0], T.size[more][1], v => B.size(v, it.cat) || v)
        : choices(it, key, key === 'thick' ? T.thick + ' (mm)' : T[key], more)),
      el('div', { class: 'trayfoot' },
        btn(T.another, 'add another', () => { add(B.blank(it.cat)); drawForm(); $('#trayname').focus({ preventScroll: true }); show(box); }),
        btn(T.remove, 'remove', () => { drop(it); }),
        btn(T.done, 'done', () => { close(); if (!wide.matches) show($('#ask'), 'center'); })));
  }

  /* spot: where the form opens. Right where the customer just tapped or typed. */
  function openForm(it, spot) {
    open = it;
    const box = $('#tray');
    if (spot === 'answer') $('#answer').after(box);
    else if (spot === 'slip' && !wide.matches) $('#pad').prepend(box);
    else $('#samples').after(box);
    drawForm(); drawSamples();
    if (spot === 'slip') $('#trayname').focus({ preventScroll: true });
    if (spot !== 'answer') show(box);
  }
  function close() { open = null; drawForm(); drawSamples(); }

  /* ---------- the slip ---------- */

  function add(it) { slip.items.push(it); fresh.add(it); if (it.cat in FORM) open = it; ga('order_item', { item: it.cat }); changed(); }
  function drop(it) {
    const list = ['items', 'questions', 'words'].map(k => slip[k]).find(l => l.includes(it));
    if (list) list.splice(list.indexOf(it), 1);
    if (open === it) close();
    changed();
  }

  function changed() { sent = ''; drawSlip(); drawSamples(); save(); }

  function drawSamples() {
    $$('.chip').forEach(c => {
      const cat = c.dataset.cat, on = slip.items.map((it, n) => it.cat === cat ? n + 1 : 0).filter(Boolean);
      c.querySelector('b').textContent = T.cats[cat];
      const tag = c.querySelector('i');
      if (on.length && tag) tag.textContent = on.join(', '); else if (on.length) c.append(el('i', { 'aria-hidden': 'true' }, on.join(', '))); else if (tag) tag.remove();
      c.setAttribute('aria-pressed', !!on.length);
      c.setAttribute('aria-expanded', !!open && open.cat === cat);
    });
  }

  function drawSlip() {
    const list = $('#lines');
    const row = (no, thing, text, label, edit) => el('li', { class: fresh.has(thing) ? 'new' : null }, el('span', { class: 'no', 'aria-hidden': no ? null : 'true' }, no || ''),
      el(edit ? 'button' : 'span', edit ? { type: 'button', class: 'txt', title: T.edit, 'data-ga': 'slip line', click: edit } : { class: 'txt' }, el('span', {}, label && el('em', {}, label), text)),
      el('button', { type: 'button', class: 'x', 'aria-label': T.remove + ': ' + text, 'data-ga': 'remove', click() { if (thing === 'when') { slip.when = ''; changed(); } else drop(thing); } }, '×'));
    const rows = slip.items.map((it, n) => row(String(n + 1), it, B.line(it), '', () => openForm(it, 'slip')));
    if (slip.when) rows.push(row('', 'when', slip.when, T.needed));
    slip.words.forEach(w => rows.push(row('', w, w, T.own)));
    slip.questions.forEach(q => rows.push(row('', q, q, T.asked)));
    list.replaceChildren(...(rows.length ? rows : [el('li', { class: 'none' }, T.empty)]));
    fresh.clear();
    $('#live').textContent = lines() ? T.things(lines()) : '';

    [['#place', 'place'], ['#name', 'name']].forEach(([s, k]) => { if (document.activeElement !== $(s)) $(s).value = slip[k]; });
    $('#pickup').checked = slip.pickup; $('#photo').checked = slip.photo;
    $('#placerow').hidden = slip.pickup;

    const url = B.link(B.message(slip));
    $('#send').href = $('#send2').href = url;
    $('#send').textContent = any() ? T.send : T.chat;
    $('#stamp').hidden = $('#after').hidden = !sent;
    $('#hint').hidden = !!sent || !any();
    if (sent) $('#stamp').replaceChildren(T.stamp, el('span', {}, sent));
    drawBar();
  }

  /* the slip follows along at the bottom of a phone while the real one is off the screen */
  let sendSeen = false, typing = false;
  function drawBar() {
    const n = lines(), on = !!n && !sendSeen && !typing && !wide.matches;
    if (on === $('#bar').hidden) { $('#bar').hidden = !on; document.body.classList.toggle('has-bar', on); }
    if (!n) return;
    const it = slip.items[slip.items.length - 1];
    $('#see b').textContent = T.things(n); $('#see b').style.fontWeight = 500;
    $('#see span').textContent = it ? B.line(it) : slip.words[slip.words.length - 1] || slip.questions[slip.questions.length - 1];
  }

  /* ---------- typing ---------- */

  function understand(text) {
    const r = B.read(text), first = r.asks[0] || '';
    let added = 0, merged = false;
    if (first === 'count' && r.items[0]) {                    /* "how many sheets for a 12 x 10 ft wall?" goes on the slip as sheets */
      const it = r.items[0], c = B.count(it.size);
      if (c) { r.count = [it.size, c.area, c.sheets]; it.qty = String(c.sheets); it.unit = B.unitFor('lam', it.qty, 'sheet'); it.note = 'to cover ' + it.size; it.size = ''; }
    }
    r.items.forEach(it => { slip.items.push(it); fresh.add(it); added++; ga('order_item', { item: it.cat }); });
    if (r.patch) {
      const to = open || (slip.items.length === 1 && slip.items[0]);
      if (to) { Object.keys(r.patch).forEach(k => { if (k !== 'cat' && r.patch[k]) to[k] = r.patch[k]; }); if (to.qty) to.unit = B.unitFor(to.cat, to.qty, to.unit); fresh.add(to); merged = true; }
      else patch = r.patch;
    }
    if (r.place) { slip.place = r.place; slip.pickup = false; }
    if (r.pickup) slip.pickup = true;
    if (r.name) slip.name = r.name;
    if (r.when) slip.when = r.when;
    if (first === 'photo') slip.photo = true;
    [['question', 'questions'], ['words', 'words']].forEach(([one, all]) => { if (r[one] && !slip[all].includes(r[one])) { slip[all].push(r[one]); fresh.add(r[one]); } });

    const it = added === 1 && r.items[0], ask = it && FORM[it.cat] && FORM[it.cat].some(([k]) => !it[k]);
    last = { text, r, added, merged, ask };
    ga('order_typed', { understood: r.unknown ? 'no' : 'yes', asked: r.asks.join(' ') || 'none' });
    if (ask) openForm(it, 'answer'); else if (open && !merged) close(); else if (open) drawForm();
    changed(); drawAnswer();
    if (!wide.matches) show($('#answer'), ask ? 'start' : 'nearest');
  }

  function answers() {
    const { r, added, merged, ask } = last, t = T.say_, out = [], links = [];
    const link = (key, href, count) => links.push(el('a', { href, 'data-ga': count, target: /^http/.test(href) ? '_blank' : null, rel: 'noopener' }, T[key]));
    if (added && !['stock', 'project', 'count', 'bulk'].includes(r.asks[0])) out.push(added > 1 ? t.wrote(added) : ask ? t.wrote(1) : t.noted);
    r.asks.forEach(a => {
      if (a === 'which') out.push(merged ? t.added : t.which);
      else if (a === 'hours') out.push(B.openNow(new Date()) ? t.open : t.closed);
      else if (a === 'deliver') out.push(r.place ? t.deliverTo(r.place) : t.deliver);
      else if (a === 'pay') out.push(r.question ? t.payOther : t.pay);
      else if (a === 'count') out.push(r.count ? t.count(...r.count) : t.team);
      else out.push(a.includes(':') ? B.guide(T, a) : t[a] || t.team);
      if (a === 'human') link('call', $('.links a[data-t=call]').href, 'call');
      if (a === 'find' || a === 'visit') link('dir', $('.links a[data-t=dir]').href, 'directions');
      if (a === 'books' || a === 'brands' || a === 'faq:lam-size') link('books', '/#catalogues', 'catalogues');
    });
    if (!out.length) out.push(merged ? t.added : r.unknown ? t.unknown : r.name && !r.place && !r.pickup ? t.name(r.name) : r.pickup ? t.pickup : r.place ? t.place(r.place) : t.noted);
    if (r.offer && !last.taken) links.push(btn(T.put(T.cats[r.offer.cat]), 'put on slip', () => {
      const it = Object.assign(B.blank(r.offer.cat), r.offer);
      if (it.cat === 'ply' && !it.grade) it.grade = PLY[it.where] || '';
      last.taken = true; add(it); drawAnswer(); openForm(it, 'answer');
      if (!wide.matches) show($('#answer'), 'start');
    }));
    return [el('p', { class: 'you' }, last.text), ...out.map(x => el('p', {}, x)), links.length && el('div', {}, links)];
  }

  function drawAnswer() {
    $('#answer').replaceChildren(...(last ? [el('span', { class: 'knot', 'aria-hidden': 'true' }), el('div', {}, answers())] : []));
  }

  /* ---------- language ---------- */

  function speak(l) {
    lang = W[l] ? l : 'en'; T = W[lang];
    document.documentElement.lang = lang === 'hi' ? 'hi-Latn' : lang;
    if (lang === 'bn' && !$('#bnfont')) document.head.append(el('link', { id: 'bnfont', rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500&display=swap' }));
    $$('[data-t]').forEach(n => { n.textContent = T[n.dataset.t]; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $('#say').placeholder = T.ph; $('#place').placeholder = T.area; $('#name').placeholder = T.namePh;
    $('#steps').replaceChildren(...T.next.map(x => el('li', {}, el('span', {}, x))));
    $('#quick').replaceChildren(...T.quick.map((q, n) => el('li', {}, el('button', { type: 'button', 'data-ga': 'question ' + W.en.quick[n], click() { understand(q); } }, q))));
    drawForm(); drawSamples(); drawSlip(); drawAnswer(); save();
  }

  /* ---------- start ---------- */

  const box = $('#say');
  const grow = () => { box.style.height = '52px'; if (box.value) box.style.height = Math.min(190, Math.max(52, box.scrollHeight)) + 'px'; };
  box.addEventListener('input', grow);
  box.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('#ask').requestSubmit ? $('#ask').requestSubmit() : tell(); } });
  function tell() {
    const text = box.value.trim();
    if (!text) { box.focus(); return; }
    box.value = ''; grow();
    if (touch.matches) box.blur();
    understand(text);
  }
  $('#ask').addEventListener('submit', e => { e.preventDefault(); tell(); });

  $('#samples').addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    const cat = c.dataset.cat, mine = slip.items.filter(i => i.cat === cat);
    c.classList.remove('swing'); void c.offsetWidth; c.classList.add('swing');
    if (open && open.cat === cat) { const it = open; if (bare(it)) drop(it); else close(); return; }      /* a second tap puts it back */
    let it = mine[mine.length - 1];
    if (!it) { it = B.blank(cat); if (patch) { B.merge(it, patch); it.unit = it.qty ? B.unitFor(cat, it.qty, it.unit) : ''; patch = null; } add(it); }
    openForm(it, 'samples');
  });

  [['#place', 'place'], ['#name', 'name']].forEach(([s, k]) => $(s).addEventListener('input', function () { slip[k] = this.value.trim(); changed(); }));
  [['#pickup', 'pickup'], ['#photo', 'photo']].forEach(([s, k]) => $(s).addEventListener('change', function () { slip[k] = this.checked; changed(); }));

  function opened() {
    ga('whatsapp_click', { link_label: 'order slip' }); ga('whatsapp_order_slip', { items: slip.items.length });
    sent = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    save();
    setTimeout(() => { drawSlip(); if (!wide.matches) show($('#after')); }, 400);
  }
  $('#send').addEventListener('click', opened); $('#send2').addEventListener('click', opened);
  $('#see').addEventListener('click', () => show($('#pad'), 'start'));
  $('#copy').addEventListener('click', () => {
    const text = B.message(slip), done = () => { $('#copy').textContent = T.copied; };
    const old = () => { const t = el('textarea', { value: text }); document.body.append(t); t.select(); try { document.execCommand('copy'); } finally { t.remove(); } done(); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, old); else old();
  });
  $('#fresh').addEventListener('click', () => { const who = slip.name; slip = empty(); slip.name = who; patch = last = null; $('#copy').textContent = T.copy; close(); changed(); drawAnswer(); show($('h1'), 'center'); });
  $$('.lang button').forEach(b => b.addEventListener('click', () => { speak(b.dataset.lang); ga('language', { to: lang }); }));
  document.addEventListener('click', e => { const n = e.target.closest('[data-ga]'); if (n) ga('any_tap', { link_label: n.dataset.ga }); }, true);

  new IntersectionObserver(es => { sendSeen = es[0].isIntersecting; drawBar(); }).observe($('#send'));
  const field = e => e.target.matches('textarea,input[type=text]');
  document.addEventListener('focusin', e => { if (field(e) && touch.matches) { typing = true; drawBar(); } });
  document.addEventListener('focusout', e => { if (field(e)) { typing = false; drawBar(); } });
  wide.addEventListener ? wide.addEventListener('change', drawBar) : wide.addListener(drawBar);

  let kept = null;
  try { kept = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { /* nothing kept */ }
  if (kept && kept.slip && Array.isArray(kept.slip.items)) { slip = Object.assign(empty(), kept.slip); sent = kept.sent || ''; }
  speak((location.search.match(/[?&]lang=(en|hi|bn)\b/) || [])[1] || (kept && kept.lang) || 'en');
})();
