/* ── CURSOR ── */
(function() {
  const dot = document.getElementById('cdot');
  const ring = document.getElementById('cring');
  if (!dot || !ring) return;

  let mx = -100, my = -100, rx = -100, ry = -100;
  let hovering = false;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = 'translate(' + (mx - 3.5) + 'px,' + (my - 3.5) + 'px)';
  });

  document.addEventListener('mouseover', e => {
    const t = e.target;
    const isActive = t.closest('a') || t.closest('button') || t.closest('.fact') || t.closest('.proj-card') || t.closest('.svc-card');
    if (isActive && !hovering) { hovering = true; ring.classList.add('hovered'); }
    else if (!isActive && hovering) { hovering = false; ring.classList.remove('hovered'); }
  });

  (function tick() {
    const hw = hovering ? 24 : 16;
    rx += (mx - rx - hw) * 0.13;
    ry += (my - ry - hw) * 0.13;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    requestAnimationFrame(tick);
  })();
})();

/* ── SCROLL REVEAL + SKILL BARS ── */
(function() {
  const items = document.querySelectorAll('.reveal');

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('on');
      // If this element contains skill fills, animate them
      el.querySelectorAll('.skill-fill').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.pct + '%';
        }, 100 + i * 80);
      });
      io.unobserve(el);
    });
  }, { threshold: 0.15 });

  items.forEach((el, i) => {
    el.style.transitionDelay = '0s';
    io.observe(el);
  });
})();

/* ── STAGGER sibling cards ── */
(function() {
  ['.svc-grid', '.proj-grid'].forEach(sel => {
    const grid = document.querySelector(sel);
    if (!grid) return;
    grid.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = (i * 0.07) + 's';
    });
  });
})();

/* ── CONTACT FORM ── */
document.getElementById('cform').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = document.getElementById('cf-btn');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#34d399';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    btn.disabled = false;
    this.reset();
  }, 3500);
});
