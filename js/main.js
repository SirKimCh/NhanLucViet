(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // header shadow + mobile menu
  const header = $('#header'), nav = $('#nav'), burger = $('#burger');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));

  // industry tabs
  const tabs = $$('.tabs [role=tab]');
  const pick = t => tabs.forEach(b => {
    const on = b === t;
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
    $('#' + b.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); pick(n);
    });
  });

  // stats count-up (one time, when visible)
  const fmt = new Intl.NumberFormat('vi-VN');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target, end = +el.dataset.count, t0 = performance.now();
      const tick = t => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = fmt.format(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: .6 });
    $$('[data-count]').forEach(el => io.observe(el));
  }

  // lead form -> Google Sheet
  const SHEET_URL = 'DAN_URL_APPS_SCRIPT_VAO_DAY';
  const form = $('#lead-form'), note = $('#form-note');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const name = f.get('name').trim(), phone = f.get('phone').replace(/[\s.\-]/g, '');
    const okPhone = /^(0|\+84)\d{9}$/.test(phone);
    form.name.classList.toggle('err', !name);
    form.phone.classList.toggle('err', !okPhone);
    note.className = 'form-note';
    if (!name || !okPhone) {
      note.textContent = 'Vui lòng nhập họ tên và số điện thoại hợp lệ (ví dụ 0789 123 456).';
      note.classList.add('bad');
      return;
    }
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    // ghi vào Google Sheet qua Apps Script (xem docs/05-google-sheet.md)
    fetch(SHEET_URL, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({name, phone, need: f.get('need'), msg: f.get('msg') || ''})})
      .then(() => {
        note.textContent = `Cảm ơn ${name}. Chúng tôi sẽ gọi lại số ${phone} trong 30 phút làm việc.`;
        note.classList.add('ok');
        form.reset();
      })
      .catch(() => {
        note.textContent = 'Gửi chưa được, vui lòng thử lại hoặc gọi hotline.';
        note.classList.add('bad');
      })
      .finally(() => { btn.disabled = false; });
  });
})();

// 3D tilt following the pointer (mouse only, skipped for reduced motion)
(() => {
  if (matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
  const set = [['.hero-visual', 9], ['.about-media', 7], ['.svc', 8], ['.voice', 5]];
  set.forEach(([sel, max]) => document.querySelectorAll(sel).forEach(el => {
    el.setAttribute('data-tilt', '');
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.classList.add('moving');
      el.style.setProperty('--ry', (x * max * 2).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-y * max * 2).toFixed(2) + 'deg');
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('moving');
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
    });
  }));
})();
