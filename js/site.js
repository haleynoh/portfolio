/* =============================================================
   Portfolio — shared interactions
   1. Reading progress bar (scroll indicator)
   2. Scroll reveal (fade-up on enter)
   3. Click-to-play YouTube facades
   4. Case study table of contents (highlights current section)
   All respect prefers-reduced-motion.
   ============================================================= */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Reading progress bar ---- */
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);

  function updateProgress() {
    var h = document.documentElement;
    var scrollable = h.scrollHeight - h.clientHeight;
    var pct = scrollable > 0 ? (h.scrollTop || document.body.scrollTop) / scrollable : 0;
    bar.style.width = (pct * 100) + '%';
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { updateProgress(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---- 2. Scroll reveal ---- */
  // Tag the elements we want to animate in.
  var selectors = [
    '.section', '.proj-wrap', '.milestone', '.case', '.proj', '.skill',
    '.pub', '.exp__item', '.shot', '.page-head', '.cs-section', '.glance',
    '.cs-cover', '.cs-next', '.contact', '.footer__inner'
  ];
  var targets = [];
  selectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { targets.push(el); });
  });

  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('reveal-up', 'is-in'); });
    return;
  }

  targets.forEach(function (el) { el.classList.add('reveal-up'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  targets.forEach(function (el) { io.observe(el); });
})();

/* ---- 3. Click-to-play YouTube facades ---- */
(function () {
  document.querySelectorAll('.yt-lite').forEach(function (el) {
    el.addEventListener('click', function () {
      var id = el.getAttribute('data-yt');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
      iframe.title = el.getAttribute('aria-label') || 'Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      el.replaceWith(iframe);
    });
  });
})();

/* ---- 4. Case study TOC: mark the section being read ---- */
(function () {
  var links = document.querySelectorAll('.cs-toc a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var sections = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    var current = null;
    for (var i = 0; i < sections.length; i++) { if (visible[sections[i].id]) { current = sections[i].id; break; } }
    if (!current) return;
    links.forEach(function (a) { a.classList.remove('is-current'); });
    map[current].classList.add('is-current');
  }, { rootMargin: '-20% 0px -60% 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();
