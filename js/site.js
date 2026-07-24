/* =============================================================
   Portfolio — shared interactions
   1. Reading progress bar (scroll indicator)
   2. Scroll reveal (fade-up on enter)
   Both respect prefers-reduced-motion.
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
    '.section', '.explore', '.proj-wrap', '.milestone',
    '.pub', '.exp__item', '.shot', '.page-head', '.footer__inner'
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
