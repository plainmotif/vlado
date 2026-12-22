(function () {
  'use strict';

  /* --- header scroll state --- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- mobile nav --- */
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav a').forEach((a) =>
      a.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* --- hero slider --- */
  const slides = [...document.querySelectorAll('.slide')];
  const dotsWrap = document.querySelector('.hero-dots');
  if (slides.length && dotsWrap) {
    let index = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));

    slides.forEach((_, n) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('aria-label', 'Slajd ' + (n + 1));
      b.addEventListener('click', () => { go(n); restart(); });
      dotsWrap.appendChild(b);
    });
    const dots = [...dotsWrap.children];

    function go(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
      dots.forEach((d, k) => d.classList.toggle('is-active', k === index));
    }
    go(index);

    let timer = null;
    const restart = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 7000); };
    restart();

    document.querySelector('.hero-arrow.next')?.addEventListener('click', () => { go(index + 1); restart(); });
    document.querySelector('.hero-arrow.prev')?.addEventListener('click', () => { go(index - 1); restart(); });

    const hero = document.querySelector('.hero');
    hero?.addEventListener('mouseenter', () => clearInterval(timer));
    hero?.addEventListener('mouseleave', restart);

    addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(index + 1); restart(); }
      if (e.key === 'ArrowLeft') { go(index - 1); restart(); }
    });
  }

  /* --- reveal on scroll --- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* --- gallery filter --- */
  const filterBtns = [...document.querySelectorAll('[data-filter]')];
  const items = [...document.querySelectorAll('.gallery-item')];
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      const f = btn.dataset.filter;
      items.forEach((it) => {
        it.classList.toggle('is-hidden', !(f === 'all' || it.dataset.cat === f));
      });
    });
  });

  /* --- lightbox --- */
  if (items.length) {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML =
      '<button class="lightbox-close" aria-label="Zamknij">&times;</button>' +
      '<button class="lightbox-arrow prev" aria-label="Poprzednie">&#8592;</button>' +
      '<button class="lightbox-arrow next" aria-label="Następne">&#8594;</button>' +
      '<figure><img alt=""><figcaption class="lightbox-cap"></figcaption></figure>';
    document.body.appendChild(box);

    const img = box.querySelector('img');
    const cap = box.querySelector('.lightbox-cap');
    let current = 0;

    const visible = () => items.filter((i) => !i.classList.contains('is-hidden'));

    function show(n) {
      const list = visible();
      if (!list.length) return;
      current = (n + list.length) % list.length;
      const el = list[current];
      const source = el.querySelector('img');
      img.src = source.currentSrc || source.src;
      img.alt = source.alt || '';
      cap.textContent = el.dataset.caption || source.alt || '';
    }
    function open(n) { show(n); box.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { box.classList.remove('open'); document.body.style.overflow = ''; }

    items.forEach((el) => el.addEventListener('click', () => open(visible().indexOf(el))));
    box.querySelector('.lightbox-close').addEventListener('click', close);
    box.querySelector('.next').addEventListener('click', () => show(current + 1));
    box.querySelector('.prev').addEventListener('click', () => show(current - 1));
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    addEventListener('keydown', (e) => {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft') show(current - 1);
    });
  }

  /* --- video (YouTube click-to-play) --- */
  document.querySelectorAll('.video-item').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.video;
      if (!id || el.dataset.loaded) return;
      const frame = document.createElement('div');
      frame.className = 'video-frame';
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      iframe.title = el.dataset.title || 'Wideo YouTube';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.allowFullscreen = true;
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      el.replaceChildren(frame);
      frame.appendChild(iframe);
      el.dataset.loaded = 'true';
    });
  });

  /* --- footer year --- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();