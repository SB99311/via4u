// Via4U svetainės skriptai: meniu, taškų debesis, atsiradimo animacija, filtrai, užklausos forma.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobilus meniu
  const burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.nav .links a').forEach(a =>
      a.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', false);
      }));
  }

  // Atsiradimas slenkant
  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
    if (location.search.includes('shot')) rv.forEach(el => el.classList.add('in'));
  } else rv.forEach(el => el.classList.add('in'));

  // Taškų debesis: išsibarstę taškai susitelkia į vieną visumą
  const c = document.getElementById('dots');
  if (c) {
    const x = c.getContext('2d');
    const D = Math.min(devicePixelRatio || 1, 2);
    let W, H, t0 = performance.now(), visible = true;
    const N = 900, P = [];
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) {
      const y = 1 - 2 * (i + .5) / N, rad = Math.sqrt(1 - y * y), th = i * 2.39996, k = .75 + r() * .35;
      P.push({ hx: Math.cos(th) * rad * k, hy: y * k, hz: Math.sin(th) * rad * k,
        sx: (r() * 2 - 1) * 1.9, sy: (r() * 2 - 1) * 1.2, sz: r() * 2 - 1,
        d: r() * 1.2, o: r() < .07, s: .6 + r() * 1.4 });
    }
    let mcy = 0, mR = 0;
    const size = () => { W = c.clientWidth; H = c.clientHeight;
      // Mobiliajame: debesis telpa tarp teksto ir programos kortelės
      const hb = c.getBoundingClientRect().top, cp = document.querySelector('.hero-copy'), sp = document.querySelector('.hero .spec');
      if (cp && sp) { const top = cp.getBoundingClientRect().bottom - hb, bot = sp.getBoundingClientRect().top - hb; mcy = (top + bot) / 2; mR = Math.min(W * .36, (bot - top) / 2 / 1.2); } c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0); };
    addEventListener('resize', size); size(); document.fonts && document.fonts.ready.then(size);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible && !reduce) requestAnimationFrame(frame); }).observe(c);
    const ease = u => u < 0 ? 0 : u > 1 ? 1 : 1 - Math.pow(1 - u, 3);
    function frame(now) {
      const t = reduce ? 99 : (now - t0) / 1000 + (location.search.includes('shot') ? 20 : 0);
      x.clearRect(0, 0, W, H);
      const mob = W < 640, cx = mob ? W * .5 : W * .68, cy = mob ? (mcy || H * .62) : H * .44, R = mob ? (mR || W * .36) : Math.min(W, H) * .30;
      const a = t * .12, ca = Math.cos(a), sa = Math.sin(a);
      const gk = ease((t - 1.2) / 2.5), g = x.createRadialGradient(cx, cy, 0, cx, cy, R * .9);
      g.addColorStop(0, `rgba(224,138,60,${.38 * gk})`); g.addColorStop(1, 'rgba(224,138,60,0)');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * .9, 0, 7); x.fill();
      for (const p of P) {
        const u = ease((t - p.d) / 2.6), br = 1 + .03 * Math.sin(t * 1.3 + p.d * 9);
        const hx = (p.hx * ca - p.hz * sa) * br, hz = (p.hx * sa + p.hz * ca) * br, hy = p.hy * br;
        const X = p.sx + (hx - p.sx) * u, Y = p.sy + (hy - p.sy) * u, Z = p.sz + (hz - p.sz) * u;
        const f = 1 / (1.9 - Z * .6), al = .25 + .55 * (Z + 1) / 2;
        x.fillStyle = p.o ? `rgba(224,138,60,${Math.min(1, al + .3)})` : (Z > 0 ? `rgba(191,224,204,${al})` : `rgba(123,179,148,${al * .7})`);
        x.beginPath(); x.arc(cx + X * R * f * 1.3, cy + Y * R * f * 1.3, p.s * f * (p.o ? 1.6 : 1), 0, 7); x.fill();
      }
      if (!reduce && visible) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Mokymų filtras
  const fb = document.querySelectorAll('.filters button');
  fb.forEach(b => b.addEventListener('click', () => {
    fb.forEach(o => o.setAttribute('aria-pressed', o === b));
    const f = b.dataset.f;
    document.querySelectorAll('.cards .card').forEach(card => {
      card.hidden = f !== 'visi' && !card.dataset.tags.split(' ').includes(f);
    });
  }));

  // Užklausos forma
  const form = document.getElementById('uzklausos-forma');
  if (form) {
    // Iš nuorodos ?tema=... pažymime temą
    const tema = new URLSearchParams(location.search).get('tema');
    if (tema) { const cb = form.querySelector(`input[value="${CSS.escape(tema)}"]`); if (cb) cb.checked = true; }
    form.addEventListener('submit', async e => {
      const msg = form.querySelector('.form-msg');
      if (!form.action || form.getAttribute('action') === '#') {
        // Formos gavėjas dar nenustatytas: rodome pranešimą, nieko nesiunčiame.
        e.preventDefault();
        msg.textContent = 'Ačiū! Tai demonstracinė forma, todėl užklausa dar niekur neišsiųsta.';
        msg.classList.add('show');
        return;
      }
      e.preventDefault();
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        msg.textContent = res.ok ? 'Ačiū! Užklausą gavome ir atsakysime per dvi darbo dienas.' : 'Nepavyko išsiųsti. Pabandykite dar kartą arba parašykite el. paštu.';
        if (res.ok) form.reset();
      } catch { msg.textContent = 'Nepavyko išsiųsti. Pabandykite dar kartą arba parašykite el. paštu.'; }
      msg.classList.add('show');
    });
  }
})();
