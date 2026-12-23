/* Manoj Maddheshiya — portfolio · editorial direction · no dependencies */

/* ====== CONFIG: fill these once ====== */
const GITHUB_USER = 'manojmadd';        // e.g. 'manojmaddheshiya' -> GitHub links go live
const FRAMEWORK_REPO = 'playwright-ts-framework';     // e.g. 'playwright-ts-framework'
/* ===================================== */

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- GitHub links ---------- */
  $$('[data-github]').forEach(a => {
    if (!GITHUB_USER) { a.classList.add('is-pending'); a.setAttribute('aria-disabled', 'true'); a.innerHTML = a.innerHTML.replace(/<span[^>]*>.*?<\/span>/, '<span class="dim">· soon</span>'); return; }
    const base = `https://github.com/${GITHUB_USER}`;
    const kind = a.dataset.github;
    if (kind === 'repo' && FRAMEWORK_REPO) a.href = `${base}/${FRAMEWORK_REPO}`;
    else if (kind === 'readme' && FRAMEWORK_REPO) a.href = `${base}/${FRAMEWORK_REPO}#readme`;
    else a.href = base;
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuBtn'), menu = $('#menu');
  const setMenu = open => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn && menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  $$('[data-menu]').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  /* ---------- Latest result strip (auto-rotating) ---------- */
  const items = $$('.brief__item'), dots = $$('.brief__dots button');
  let cur = 0, timer;
  const show = i => {
    cur = (i + items.length) % items.length;
    items.forEach((el, k) => el.classList.toggle('is-on', k === cur));
    dots.forEach((d, k) => { d.classList.toggle('is-on', k === cur); d.setAttribute('aria-pressed', String(k === cur)); });
  };
  const play = () => { if (reduce) return; clearInterval(timer); timer = setInterval(() => show(cur + 1), 5200); };
  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.dot); play(); }));
  const brief = $('#brief');
  if (brief) { brief.addEventListener('pointerenter', () => clearInterval(timer)); brief.addEventListener('pointerleave', play); }
  show(0); play();

  /* ---------- Isometric stack: hover + legend + layer card ---------- */
  const iso = $('#iso');
  const layers = $$('.iso__layer');
  const keys = $$('.iso__key');
  const LAYER = {
    report: { no: '01', title: 'Report', text: 'Where a run becomes evidence: a trace, a screenshot and a clear reason for every failure, and a defect in Jira with the steps to reproduce it.',
      rows: [['Trace', 'trace.zip on first retry, opened in Trace Viewer'], ['Report', 'Allure / HTML report published from CI'], ['Triage', '50+ sprint defects logged and tracked in Jira']],
      chips: ['Trace Viewer', 'Allure', 'Jira', 'TestRail'], measure: 'Time to root cause on a failed run; defects that reach production (down 45%).' },
    tests: { no: '02', title: 'Tests', text: 'Specs read like the acceptance criteria they came from. One behaviour per test, web-first assertions, no sleeps, and tagged so smoke and regression can run apart.',
      rows: [['Spec', 'Playwright test / TestNG @Test, one scenario each'], ['BDD', '50+ Cucumber scenarios reviewed by the business'], ['Assert', 'expect(locator).toHaveText(), auto-retrying']],
      chips: ['Playwright Test', 'TestNG', 'Cucumber BDD', 'Web-first assertions'], measure: 'Flaky rate per run (down 40%); scenarios automated (150+).' },
    pom: { no: '03', title: 'Page objects & clients', text: 'Every screen and every endpoint gets one class. Tests talk to intent (checkout.pay()), never to selectors, so a UI change is a one-file fix.',
      rows: [['Page', 'LoginPage, CartPage: locators + actions only'], ['Client', 'REST clients for setup and verification'], ['Locator', 'role / test-id first, dynamic where data changes']],
      chips: ['POM', 'REST Assured', 'Dynamic locators', 'Swagger'], measure: 'Duplicate script across tests (down 35%); files touched per UI change.' },
    data: { no: '04', title: 'Fixtures & data', text: 'Test data is created through the API or seeded in SQL, never clicked into existence. Auth state is saved once and reused by every worker.',
      rows: [['Auth', 'storageState per role, created once per run'], ['Seed', 'test data via API / SQL before the spec'], ['Check', 'SQL against the source tables after the action']],
      chips: ['Fixtures', 'SQL', 'Postman', 'JSON schema'], measure: 'Setup time per test; data-related failures per run.' },
    runner: { no: '05', title: 'Runner', text: 'Parallel workers, sharding across machines, retries only on known-flaky tags, and the same command locally and in CI.',
      rows: [['Run', 'npx playwright test --shard=1/3 · mvn test -Psmoke'], ['Browsers', 'Chromium, Firefox, WebKit from one config'], ['Retry', 'once, with trace; never to hide a bug']],
      chips: ['Parallel', 'Sharding', '3 engines', 'TestNG suites'], measure: 'Wall-clock time of the regression run (down 40%).' },
    ci: { no: '06', title: 'CI/CD', text: 'If it is not in the pipeline, it is not automated. Smoke on every push, full regression nightly across environments, report attached to the run.',
      rows: [['Push', 'smoke suite in Azure DevOps / GitHub Actions'], ['Nightly', 'Jenkins regression across 3+ environments'], ['Gate', 'release blocked on failed smoke']],
      chips: ['Azure DevOps', 'Jenkins', 'GitHub Actions', 'Maven'], measure: 'Production-escaped defects (down 45%); time from merge to green.' }
  };
  const card = $('#layerCard');
  const renderCard = key => {
    const L = LAYER[key]; if (!L || !card) return;
    $('#lcNo').textContent = `Layer ${L.no} of 06`;
    $('#lcTitle').textContent = L.title;
    $('#lcText').textContent = L.text;
    $('#lcRows').innerHTML = L.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#lcChips').innerHTML = L.chips.map(c => `<span>${c}</span>`).join('');
    $('#lcMeasure').textContent = L.measure;
    card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap');
  };
  let activeKey = 'report';
  const flapGroups = $$('.sc__flaps');
  const hotFlaps = key => flapGroups.forEach(fg => fg.classList.toggle('is-hot', fg.dataset.for === key));
  const setHot = key => {
    hotFlaps(key);
    iso && iso.classList.toggle('has-hot', !!key);
    layers.forEach(g => g.classList.toggle('is-hot', g.dataset.layer === key));
    keys.forEach(k => k.classList.toggle('is-hot', k.dataset.layer === (key || activeKey)));
  };
  layers.forEach(g => {
    g.addEventListener('pointerenter', () => setHot(g.dataset.layer));
    g.addEventListener('pointerleave', () => setHot(null));
    g.addEventListener('focus', () => hotFlaps(g.dataset.layer));
    g.addEventListener('blur', () => hotFlaps(null));
    const pick = () => { activeKey = g.dataset.layer; renderCard(activeKey); setHot(null); const t = $('#layers'); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    g.addEventListener('click', pick);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
  keys.forEach(k => {
    k.setAttribute('tabindex', '0'); k.setAttribute('role', 'button');
    const pick = () => { activeKey = k.dataset.layer; renderCard(activeKey); setHot(null); };
    k.addEventListener('click', pick);
    k.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    k.addEventListener('pointerenter', () => { hotFlaps(k.dataset.layer); layers.forEach(g => g.classList.toggle('is-hot', g.dataset.layer === k.dataset.layer)); iso && iso.classList.add('has-hot'); });
    k.addEventListener('pointerleave', () => setHot(null));
  });
  setHot(null);
  if (iso) requestAnimationFrame(() => iso.classList.add('is-in'));

  /* ---------- Theme toggle (light default, remembered) ---------- */
  const root = document.documentElement;
  const themeBtns = $$('[data-theme-toggle]');
  const applyTheme = t => {
    if (t === 'dark') root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    themeBtns.forEach(b => { b.setAttribute('aria-pressed', String(t === 'dark')); b.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); });
  };
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  themeBtns.forEach(b => b.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  }));

  /* ---------- Door curtains: strip-curtain cloth, simulated in each door's face plane ----------
     Grid of points per door (cols x rows) in face coordinates: x along the face, z up, y = depth out of
     the face. Verlet integration with gravity, length constraints (6 passes), a floor and the door's side
     walls; the belt's cubes are solid boxes that push the strips aside and lift them over the top. Points
     project back to the face with the isometric depth shift (x + flip*y, down by y). */
  (() => {
    const cloths = $$('[data-cloth]');
    if (!cloths.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const DT = 1 / 120, DAMP = 0.985, GRAV = 3400, ITER = 6;
    const sims = cloths.map(el => {
      let spec; try { spec = JSON.parse(el.dataset.cloth); } catch (e) { return null; }
      const { cols, rows } = spec, paths = [...el.querySelectorAll('path')];
      if (paths.length !== cols - 1) return null;
      const ox = spec.w / (cols - 1), oz = spec.drop / (rows - 1);
      const pos = new Float32Array(cols * rows * 3), links = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        pos[3 * i] = spec.x + c * ox; pos[3 * i + 1] = 0; pos[3 * i + 2] = spec.top - r * oz;
        if (r > 0) links.push([i - cols, i, oz]);
        if (r > 0 && c > 0) links.push([i - 1, i, ox]);
      }
      const flow = document.querySelector('.sc__flow[data-belt="' + spec.belt + '"]');
      return { spec, paths, flow, pos, prev: pos.slice(), links, clock: NaN };
    }).filter(Boolean);
    if (!sims.length) return;
    const readClock = s => { const a = s.flow && s.flow.getAnimations()[0]; if (!a || a.playState !== 'running') return null; const dur = Number(a.effect && a.effect.getComputedTiming().duration), now = Number(a.currentTime); return dur > 100 && !Number.isNaN(now) ? { now, dur } : null; };
    const step = (s, t, dur) => {
      const { spec, pos, prev, links } = s, { cols, cube } = spec, n = pos.length / 3;
      for (let i = cols; i < n; i++) {
        for (let k = 0; k < 3; k++) { const idx = 3 * i + k, v = pos[idx]; pos[idx] = v + (v - prev[idx]) * DAMP; prev[idx] = v; }
        pos[3 * i + 2] -= GRAV * DT * DT;
      }
      const d = cube.inward ? -1 : 1, m = d * cube.gap / dur * DT, g = cube.at - cube.half - .6, gx = cube.at + cube.half + .6, b = cube.tall + .6;
      for (let it = 0; it < ITER; it++) {
        for (const [p, q, rest] of links) {
          const A = 3 * p, B = 3 * q, dx = pos[B] - pos[A], dy = pos[B + 1] - pos[A + 1], dz = pos[B + 2] - pos[A + 2];
          const len = Math.hypot(dx, dy, dz) || rest, pinned = p < cols, w = (len - rest) / len * (pinned ? 1 : .5);
          pos[B] -= dx * w; pos[B + 1] -= dy * w; pos[B + 2] -= dz * w;
          if (!pinned) { pos[A] += dx * w; pos[A + 1] += dy * w; pos[A + 2] += dz * w; }
        }
        for (let i = cols; i < n; i++) {
          const r = 3 * i;
          if (pos[r] < spec.x) pos[r] = spec.x; else if (pos[r] > spec.x + spec.w) pos[r] = spec.x + spec.w;
          if (pos[r + 2] < .6) pos[r + 2] = .6;
          if (pos[r] <= g || pos[r] >= gx || pos[r + 2] >= b) continue;
          for (let e = -1; e <= 1; e++) {
            const a = (t - cube.front + e) * cube.gap * d, lo = Math.min(a, a - d * cube.half * 2) - .6, hi = Math.max(a, a - d * cube.half * 2) + .6, y = pos[r + 1];
            if (y <= lo || y >= hi) continue;
            const u = b - pos[r + 2], f = y - lo, p = hi - y, xa = pos[r] - g, v = Math.min(u, f, p, xa, gx - pos[r]);
            if (v === u) { pos[r + 2] = b; prev[r + 1] += (pos[r + 1] - m - prev[r + 1]) * .5; }   // riding the top, dragged along
            else if (v === f) pos[r + 1] = lo; else if (v === p) pos[r + 1] = hi;                    // pushed by a face
            else if (v === xa) pos[r] = g; else pos[r] = gx;                                           // slid sideways off the cube
          }
        }
      }
    };
    const draw = s => {
      const { spec, pos, paths } = s, { cols, rows, flip, foot } = spec;
      const pt = i => { const r = 3 * i; return (pos[r] + flip * pos[r + 1]).toFixed(1) + ' ' + (foot - pos[r + 2] + pos[r + 1]).toFixed(1); };
      for (let e = 0; e < cols - 1; e++) {
        const q = [];
        for (let r = 0; r < rows; r++) q.push(pt(r * cols + e));
        for (let r = rows - 1; r >= 0; r--) q.push(pt(r * cols + e + 1));
        paths[e].setAttribute('d', 'M' + q.join('L') + 'Z');
      }
    };
    let raf = 0, visible = true;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      for (const s of sims) {
        const c = readClock(s); if (!c) continue;
        if (!(c.now - s.clock >= 0 && c.now - s.clock < 100)) s.clock = c.now - 16;
        const ms = DT * 1000;
        while (s.clock + ms <= c.now) { s.clock += ms; step(s, (s.clock % c.dur) / c.dur, c.dur / 1000); }
        draw(s);
      }
    };
    const sync = () => { const on = visible && !document.hidden; if (on && !raf) raf = requestAnimationFrame(frame); if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } };
    const frameEl = $('#iso');
    if (frameEl && 'IntersectionObserver' in window) new IntersectionObserver(en => { visible = en[0].isIntersecting; sync(); }).observe(frameEl);
    document.addEventListener('visibilitychange', sync);
    sync();
  })();

  /* ---------- Contact form: posts to FormSubmit without leaving the page ---------- */
  (() => {
    const form = $('#cform'); if (!form) return;
    const status = $('.cform__status', form);
    const say = (msg, cls) => { status.textContent = msg; status.className = 'cform__status mono' + (cls ? ' ' + cls : ''); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (form._honey && form._honey.value) return;
      form.classList.add('is-sending'); say('Sending…');
      try {
        const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
        const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))), signal: ctl.signal
        }).finally(() => clearTimeout(timer));
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) === 'false') { const e = new Error(data.message || ('HTTP ' + res.status)); e.fromService = true; throw e; }
        form.reset(); say('Sent. I will get back to you within a day.', 'is-ok');
      } catch (err) {
        const why = err.fromService ? err.message
          : err.name === 'AbortError' ? 'the request timed out (a firewall may be blocking formsubmit.co)'
          : 'the network blocked the request';
        say('Could not send: ' + why + '. Email me instead: manojmaddheshiya83@gmail.com', 'is-err');
      } finally { form.classList.remove('is-sending'); }
    });
  })();

  /* ---------- Counters + reveals ---------- */
  const fmt = n => n.toLocaleString('en-US');
  const count = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = fmt(end) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(Math.round(end * e)) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  $$('.feed__row, .case--feature, .case-list li, .grid-num article, .tools > div, .card-signal, .iso__key, .statement__text').forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    $$('[data-count]', en.target).forEach(count);
    io.unobserve(en.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .1 });
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- Active nav link (follows scroll position) ---------- */
  const navLinks = $$('.nav__links a[href^="#"]');
  const navIds = navLinks.map(a => a.getAttribute('href').slice(1));
  // every top-level section maps to the nearest nav link above it (layers -> Frameworks, numbers -> Work, toolbox -> Experience)
  const spySecs = $$('section[id]').map(s => {
    let el = s, owner = null;
    while (el && !owner) { if (navIds.includes(el.id)) owner = el.id; el = el.previousElementSibling; }
    return { el: s, owner };
  });
  let navRaf = 0;
  const spy = (syncHash) => {
    navRaf = 0;
    const navH = ($('.nav') || { offsetHeight: 0 }).offsetHeight;
    const y = window.scrollY + navH + window.innerHeight * 0.3;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = null;
    spySecs.forEach(s => { if (s.el.getBoundingClientRect().top + window.scrollY <= y) current = s.owner; });
    if (atBottom) current = navIds[navIds.length - 1];
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));
    // keep the URL hash in step with the section on screen (no history entries, no scroll jump)
    const hashId = location.hash.slice(1);
    const hashOwner = hashId ? (spySecs.find(s => s.el.id === hashId) || {}).owner || null : null;
    if (syncHash && hashOwner !== current && history.replaceState) {
      history.replaceState(null, '', current ? '#' + current : location.pathname + location.search);
    }
  };
  const queueSpy = () => { if (!navRaf) navRaf = requestAnimationFrame(() => spy(true)); };
  window.addEventListener('scroll', queueSpy, { passive: true });
  window.addEventListener('resize', queueSpy);
  navLinks.forEach(a => a.addEventListener('click', () => a.blur()));
  spy();
})();
