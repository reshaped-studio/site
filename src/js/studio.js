(() => {
  // Phone menu
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const narrow = matchMedia('(max-width: 820px)');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  };
  const showMenuButton = () => { menu.hidden = !narrow.matches; setMenu(false); };
  narrow.addEventListener('change', showMenuButton);
  showMenuButton();
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Services: one open at a time. As tabs on wide screens, one is always open.
  const wide = matchMedia('(min-width: 900px)');
  const services = [...document.querySelectorAll('.service')].map((el) => ({
    id: el.id, button: el.querySelector('button'), panel: el.querySelector('.panel'),
  }));
  const show = (chosen) => services.forEach((s) => {
    s.button.setAttribute('aria-expanded', String(s === chosen));
    s.panel.hidden = s !== chosen;
  });
  const isOpen = (s) => !s.panel.hidden;
  services.forEach((s) => s.button.addEventListener('click', () => {
    if (!isOpen(s)) {
      const before = s.button.getBoundingClientRect().top;
      show(s);
      // Closing a panel above must not push the tapped row off screen.
      scrollBy({ top: s.button.getBoundingClientRect().top - before, behavior: 'instant' });
    } else if (!wide.matches) show(null);
  }));
  wide.addEventListener('change', () => { if (wide.matches && !services.some(isOpen)) show(services[0]); });
  show(services.find((s) => '#' + s.id === location.hash) || services[0]);

  // Hero: drag through one day on the street
  const hero = document.querySelector('.hero');
  const slider = document.getElementById('day');
  const moments = JSON.parse(document.getElementById('moments').textContent);
  const bubbles = [...hero.querySelectorAll('.bubble')];
  const time = hero.querySelector('[data-time]');
  const line = hero.querySelector('[data-line]');
  const night = hero.querySelector('.scene-night');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ramp = (v, from, to) => Math.min(1, Math.max(0, (v - from) / (to - from)));
  let current = 0;
  let frame = 0;
  const loadNight = () => { if (night.dataset.srcset) { night.srcset = night.dataset.srcset; delete night.dataset.srcset; } };
  const nearest = (v) => moments.reduce((best, m, i) => (Math.abs(m.at - v) < Math.abs(moments[best].at - v) ? i : best), 0);
  const paint = (v) => {
    const dark = ramp(v, 74, 90);
    hero.style.setProperty('--day', v / 100);
    hero.style.setProperty('--dusk', ramp(v, 46, 68) * (1 - dark));
    hero.style.setProperty('--night', dark);
    hero.classList.toggle('dark', dark > 0.5);
    const i = nearest(v);
    slider.setAttribute('aria-valuetext', `${moments[i].time}. ${moments[i].line}`);
    if (i === current) return;
    current = i;
    hero.style.setProperty('--focus', moments[i].x);
    bubbles.forEach((b, n) => b.classList.toggle('show', n === i));
    time.textContent = moments[i].time;
    line.textContent = moments[i].line;
  };
  // Settle on the closest moment when the visitor lets go.
  const glide = (to) => {
    cancelAnimationFrame(frame);
    const from = Number(slider.value);
    const start = performance.now();
    const length = calm.matches ? 0 : 350;
    const tick = (now) => {
      const p = length ? Math.min(1, (now - start) / length) : 1;
      const v = from + (to - from) * (1 - (1 - p) ** 3);
      slider.value = v;
      paint(v);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };
  slider.addEventListener('input', () => { cancelAnimationFrame(frame); loadNight(); paint(Number(slider.value)); });
  slider.addEventListener('change', () => glide(moments[nearest(Number(slider.value))].at));
  slider.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1, Home: -9, End: 9 }[e.key];
    if (!step) return;
    e.preventDefault();
    loadNight();
    glide(moments[Math.min(moments.length - 1, Math.max(0, current + step))].at);
  });
  slider.value = moments[0].at;
  slider.hidden = false;
  hero.querySelector('.day small').hidden = false;
  if (document.readyState === 'complete') loadNight(); else addEventListener('load', loadNight);

  // Copy the email address
  const copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Copied'; }
      catch { copy.textContent = 'Couldn’t copy'; }
      setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
    });
  }
})();
