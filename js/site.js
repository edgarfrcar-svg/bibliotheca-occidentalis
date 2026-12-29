/* Bibliotheca Occidentalis: slow photographic backdrops and quiet reveals.
   Everything here is progressive: without JavaScript the first photograph shows and all text is visible. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }

  /* ---- backdrops that shift through the photographs ---- */
  document.querySelectorAll('.stage').forEach(function (stage) {
    var bd = stage.querySelector('.backdrop');
    if (!bd) return;
    var slides = [].slice.call(bd.querySelectorAll('.slide'));
    var credit = stage.querySelector('.plate-credit');
    var current = 0;

    function load() {
      slides.forEach(function (s) {
        if (s.dataset.src) { s.style.backgroundImage = 'url(' + s.dataset.src + ')'; s.removeAttribute('data-src'); }
      });
    }
    if (document.readyState === 'complete') load(); else window.addEventListener('load', load);

    if (reduce || slides.length < 2) return;
    var every = parseInt(bd.getAttribute('data-interval'), 10) || 9000;
    setInterval(function () {
      if (document.hidden || !inView(stage)) return;
      var next = (current + 1) % slides.length;
      slides[current].classList.remove('is-active');
      slides[next].classList.add('is-active');
      current = next;
      if (credit) {
        credit.classList.add('swap');
        setTimeout(function () { credit.innerHTML = slides[current].getAttribute('data-credit'); credit.classList.remove('swap'); }, 800);
      }
    }, every);
  });

  /* ---- card artwork: hide the broken-image icon and alt text if a remote image fails ---- */
  document.querySelectorAll('.t-card-image').forEach(function (img) {
    function fail() { img.classList.add('is-broken'); }
    if (img.complete && img.naturalWidth === 0) fail(); else img.addEventListener('error', fail);
  });

  /* ---- reveal on scroll ---- */
  if (reduce || !('IntersectionObserver' in window)) return;
  var targets = '.a-niche-wrap, .a-book, .a-pager a, .spine, .tease, .row, .group-head, .group-sum, .specs > div, .facts > div, .bundle, .devices li, .coll, .record > div, .spot-grid > *, .band .split > *, .bundle-band .split > *, .pager a, .plate-band .plate, .system > *';
  var els = [].slice.call(document.querySelectorAll(targets)).filter(function (el) {
    return el.getBoundingClientRect().top > window.innerHeight * 0.92;
  });
  els.forEach(function (el) {
    el.classList.add('reveal');
    var sibs = [].slice.call(el.parentNode.children).filter(function (c) { return c.classList.contains('reveal'); });
    el.style.transitionDelay = (Math.min(sibs.indexOf(el), 6) * 90) + 'ms';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  els.forEach(function (el) { io.observe(el); });
})();

/* The standing volumes are drawn by book-forge.js. The photograph stays if WebGL is missing. */
(function () {
  if (!document.querySelector(".a-vol img, .book-cover img.cover, .row-cover img.cover")) return;
  var tag = document.querySelector('script[src*="site.js"]');
  if (!tag) return;
  var s = document.createElement("script");
  s.src = tag.src.replace("site.js", "book-forge.js");
  document.body.appendChild(s);
})();
