/* SMG Ply & Decor: gentle page motion.
   - Content is fully visible without JavaScript; this file only adds motion.
   - Nothing moves for visitors whose device asks to reduce motion.
   - Only transform and opacity are animated, so it stays smooth on phones.
   - Colours and layout are untouched. */
(function () {
  var d = document, root = d.documentElement;
  if (!('IntersectionObserver' in window) || !('WeakSet' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  root.classList.add('m-on');

  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var css = [
    /* Scroll reveal: hidden only until the item is seen, then back to its own style */
    '.m-on .m-rv.m-rv{transition:opacity .8s ' + EASE + ',transform .8s ' + EASE + ';transition-delay:var(--m-d,0s)}',
    '.m-on .m-rv.m-rv:not(.m-in){opacity:0;transform:translateY(22px)}',
    /* Photos: soft zoom-out inside their frame as they appear */
    '.m-on .m-zoom img{transition:transform 1.6s ' + EASE + '}',
    '.m-on .m-zoom:not(.m-zin) img{transform:scale(1.08)}',
    /* Hero entrance */
    '@keyframes m-up{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}',
    '@keyframes m-arch{from{opacity:0;transform:translateY(30px) scale(.96)}to{opacity:1;transform:none}}',
    '@keyframes m-img{from{transform:scale(1.12)}to{transform:none}}',
    '@keyframes m-ink{from{transform:scaleX(0)}to{transform:scaleX(1)}}',
    '@keyframes m-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}',
    '@keyframes m-drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}',
    '.m-on .hero .kicker,.m-on .hero h1,.m-on .hero h1+p,.m-on .hero .cats,.m-on .hero .lead,.m-on .hero .ctas,.m-on .hero .cta{animation:m-up .9s ' + EASE + ' both}',
    '.m-on .hero .kicker{animation-delay:.05s}.m-on .hero h1{animation-delay:.15s}',
    '.m-on .hero .cats,.m-on .hero h1+p{animation-delay:.3s}.m-on .hero .lead{animation-delay:.4s}',
    '.m-on .hero .ctas,.m-on .hero .cta{animation-delay:.5s}',
    '.m-on .hero .arch{animation:m-arch 1.2s ' + EASE + ' .2s both}',
    '.m-on .hero .arch img{animation:m-img 1.8s ' + EASE + ' .2s both}',
    /* A gold line draws itself under the gold word of the main heading */
    '.m-on .hero h1 em{position:relative;display:inline-block}',
    '.m-on .hero h1 em::after{content:"";position:absolute;left:2%;right:2%;bottom:.02em;height:2px;background:var(--gold);border-radius:2px;transform-origin:left;animation:m-ink 1s cubic-bezier(.6,0,.2,1) 1s both}',
    /* Floating WhatsApp button pops in; phone menu slides down */
    '.m-on .wa-float{animation:m-pop .5s cubic-bezier(.3,1.4,.5,1) 1.2s both}',
    '@media(max-width:940px){.m-on header nav.open{animation:m-drop .25s ease-out}}',
    /* Small lifts on hover (mouse only) */
    '@media(hover:hover){',
    ' .m-on .btn{transition:background-color .35s,color .35s,border-color .35s,transform .25s}.m-on .btn:hover{transform:translateY(-2px)}',
    ' .m-on .pics figure,.m-on #vens>div,.m-on .swatches>div{transition:transform .35s ' + EASE + '}',
    ' .m-on .pics figure:hover,.m-on #vens>div:hover,.m-on .swatches>div:hover{transform:translateY(-4px)}',
    '}',
    '@media(hover:hover) and (min-width:941px){',
    ' .m-on header nav a{position:relative}',
    ' .m-on header nav a::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:1px;background:var(--gold);transform:scaleX(0);transform-origin:right;transition:transform .35s ' + EASE + '}',
    ' .m-on header nav a:hover::after{transform:scaleX(1);transform-origin:left}',
    '}',
    /* Thin gold reading-progress line at the very top */
    '.m-bar{position:fixed;top:0;left:0;right:0;height:2px;background:var(--gold,#c9a24a);transform:scaleX(0);transform-origin:left;z-index:60;pointer-events:none}'
  ].join('\n');
  var st = d.createElement('style');
  st.textContent = css;
  d.head.appendChild(st);

  /* What glides in as it scrolls into view */
  var SEL = [
    'main section:not(.hero) .kicker', 'main section:not(.hero) h2', 'section:not(.hero) > .wrap > .lead',
    'section:not(.hero) > .wrap > p', '.prod-head .btn', '.label', '.hint', 'table.stack', '.split > div',
    '.callout', '.more-links', '.port > a', '.brands > *', '.swatches > *', '.steps > *', '.values > *',
    '.vl > li', '.apps > *', '.stats > div', '.pics figure', 'details', '.visit .wrap > *', '.two > div',
    '.vg > *', '.tools > *', '.contact > *', '.sign', '.owners .wrap > *', 'section:not(.hero) > .wrap > div:not([class])',
    '.rv-sum', '.rv-grid'
  ].join(',');

  var seen = new WeakSet(), pending = new Set(), fired = false;

  function settle(el, delay) {
    // Once it has arrived, hand the element back to its normal styles
    // (so its usual hover effects are quick again).
    setTimeout(function () {
      el.classList.remove('m-rv', 'm-in');
      el.style.removeProperty('--m-d');
    }, 900 + delay * 1000);
  }

  function reveal(el, delay) {
    pending.delete(el);
    io.unobserve(el);
    if (el.classList.contains('stats')) { countUp(el); return; }
    if (el.classList.contains('m-rv')) {
      el.style.setProperty('--m-d', delay + 's');
      settle(el, delay);
    }
    if (el.classList.contains('m-zoom')) el.classList.add('m-zin');
    el.classList.add('m-in');
  }

  var io = new IntersectionObserver(function (entries) {
    fired = true;
    var n = 0;
    entries.forEach(function (e) {
      // Items that arrive together come in one after another.
      if (e.isIntersecting) reveal(e.target, Math.min(n++, 6) * 0.07);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

  function watch(el) { pending.add(el); io.observe(el); }

  function tag() {
    // Read first, then write, so the page is only measured once.
    var rv = [], zoom = [];
    d.querySelectorAll(SEL).forEach(function (el) {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.closest('.hero') && !el.closest('.stats')) return;
      if (el.closest('header,footer,[hidden]')) return;
      if (!el.getClientRects().length) return; // not shown yet (e.g. a later step of a form)
      for (var i = rv.length - 1; i >= 0; i--) if (rv[i].contains(el)) return; // its box already glides in
      rv.push(el);
    });
    d.querySelectorAll('.banner,.pics figure').forEach(function (el) {
      if (!el.closest('[hidden]') && el.getClientRects().length) zoom.push(el);
    });
    rv.forEach(function (el) { el.classList.add('m-rv'); watch(el); });
    zoom.forEach(function (el) { el.classList.add('m-zoom'); watch(el); });
  }

  /* The numbers under the hero count up once */
  function countUp(box) {
    box.querySelectorAll('b').forEach(function (b) {
      var txt = b.textContent.trim(), m = txt.match(/^([\d,]+)(.*)$/);
      if (!m) return;
      var end = parseInt(m[1].replace(/,/g, ''), 10), comma = m[1].indexOf(',') > -1, suf = m[2], t0 = null;
      if (end < 20) return;
      function fmt(v) { return comma ? v.toLocaleString('en-IN') : String(v); }
      function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
        b.textContent = p < 1 ? fmt(Math.round(end * e)) + suf : txt;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function start() {
    var stats = d.querySelector('.hero .stats');
    if (stats) watch(stats);
    tag();

    // Big product-name band: drifts sideways with the scroll (moves only when the visitor scrolls).
    var marqs = [].slice.call(d.querySelectorAll('.marq-track'));
    function drift() {
      marqs.forEach(function (t) {
        var r = t.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var p = (innerHeight - r.top) / (innerHeight + r.height);
        var range = Math.min(t.scrollWidth / 2, 1400) * 0.55;
        t.style.transform = 'translate3d(' + (-p * range).toFixed(1) + 'px,0,0)';
      });
    }

    var bar = d.createElement('div'), ticking = false;
    bar.className = 'm-bar';
    bar.setAttribute('aria-hidden', 'true');
    d.body.appendChild(bar);
    function draw() {
      var h = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ')';
      if (marqs.length) drift();
      // At the very bottom, bring in anything still waiting in view.
      if (h > 0 && scrollY >= h - 4) pending.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) reveal(el, 0);
      });
      ticking = false;
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener('resize', draw, { passive: true });
    draw();
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();

  // Safety net: if the browser never reports what is on screen, show everything.
  setTimeout(function () { if (!fired) root.classList.remove('m-on'); }, 3000);
})();
