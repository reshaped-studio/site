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
  const isOpen = (s) => !s.panel.hidden;
  const box = document.querySelector('.services');
  const folder = box.appendChild(document.createElement('div'));
  folder.className = 'folder';
  // Fit the folder around the open tab. The first tab sits on the panel's edge.
  const placeFolder = () => {
    const open = services.find(isOpen);
    if (!open || !wide.matches) return;
    const left = open === services[0] ? 0 : open.button.parentElement.offsetLeft + 11;
    const right = open.button.parentElement.offsetLeft + open.button.offsetWidth - 11;
    box.style.setProperty('--x', left + 'px');
    box.style.setProperty('--w', right - left + 'px');
  };
  const show = (chosen) => {
    services.forEach((s) => {
      s.button.setAttribute('aria-expanded', String(s === chosen));
      s.panel.hidden = s !== chosen;
    });
    placeFolder();
  };
  services.forEach((s) => s.button.addEventListener('click', () => {
    if (!isOpen(s)) {
      const before = s.button.getBoundingClientRect().top;
      box.classList.add('glide');
      show(s);
      // Closing a panel above must not push the tapped row off screen.
      scrollBy({ top: s.button.getBoundingClientRect().top - before, behavior: 'instant' });
    } else if (!wide.matches) show(null);
  }));
  wide.addEventListener('change', () => { if (wide.matches && !services.some(isOpen)) show(services[0]); });
  new ResizeObserver(placeFolder).observe(box);
  show(services.find((s) => '#' + s.id === location.hash) || services[0]);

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
