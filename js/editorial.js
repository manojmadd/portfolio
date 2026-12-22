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

  /* ---------- Door curtains: small verlet cloth, kicked when a cube passes ---------- */
  (() => {
    const flaps = $$('.sc__flap');
    if (!flaps.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const M = 6, G = 0.16, DAMP = 0.962, K = 0.006;
    let CYCLE = 2000;
    const sims = flaps.map(el => {
      const [x1, y1, x2, y2] = el.dataset.rail.split(' ').map(Number);
      const [ox, oy] = el.dataset.out.split(' ').map(Number);
      const L = +el.dataset.len, dir = +el.dataset.dir, ph = +el.dataset.ph;
      const strips = [...el.querySelectorAll('.sc__strip')], N = strips.length;
      const rl = Math.hypot(x2 - x1, y2 - y1), rx = (x2 - x1) / rl, ry = (y2 - y1) / rl, sw = rl / N - 1.2, seg = L / (M - 1);
      const st = strips.map((node, i) => {
        const t = (i + .5) / N, px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t, p = [];
        for (let k = 0; k < M; k++) p.push({ x: px, y: py + k * seg, ox: px, oy: py + k * seg, rx: px, ry: py + k * seg });
        return { node, p, jit: .8 + Math.random() * .4, lag: Math.random() * 70, kick: 0 };
      });
      return { ox: ox * dir, oy: oy * dir, ph, seg, hx: rx * sw / 2, hy: ry * sw / 2, st };
    });
    let beltAnim = null, prevPhase = null, running = true, visible = true, raf = 0, lastT = 0, acc = 0;
    const DT = 1000 / 60;
    const phase = () => {
      if (!beltAnim || beltAnim.playState === 'idle') { beltAnim = document.getAnimations().find(x => x.animationName === 'sc-belt') || null; if (beltAnim && beltAnim.effect) { const d = beltAnim.effect.getComputedTiming().duration; if (typeof d === 'number' && d > 0) CYCLE = d; } }
      const t = beltAnim && beltAnim.currentTime != null ? beltAnim.currentTime : performance.now();
      return (t % CYCLE) / CYCLE;
    };
    const crossed = (a, b, p) => ((b - p + 1) % 1) < ((a - p + 1) % 1);
    const frame = (now) => {
      raf = 0;
      if (!running || !visible) return;
      // fixed 60 Hz physics steps regardless of the display refresh rate; skip if the tab was asleep
      acc += lastT ? Math.min(now - lastT, 100) : DT; lastT = now;
      const steps = Math.floor(acc / DT); acc -= steps * DT;
      if (steps < 1) { raf = requestAnimationFrame(frame); return; }
      const ph = phase();
      sims.forEach(s => {
        if (prevPhase != null && crossed(prevPhase, ph, s.ph)) s.st.forEach(k => { k.kick = now + k.lag; });
        s.st.forEach(k => {
          for (let sIdx = 0; sIdx < steps; sIdx++) {
          if (k.kick && now >= k.kick) {
            k.kick = 0;
            const imp = 3.4 * k.jit;
            for (let i = 1; i < M; i++) { const w = i / (M - 1); k.p[i].ox -= s.ox * imp * w; k.p[i].oy -= (s.oy * imp - 1.4) * w; }
          }
          // verlet
          for (let i = 1; i < M; i++) {
            const q = k.p[i], vx = (q.x - q.ox) * DAMP, vy = (q.y - q.oy) * DAMP;
            q.ox = q.x; q.oy = q.y;
            q.x += vx + (q.rx - q.x) * K + Math.sin(now / 430 + k.lag) * 0.012 * i; q.y += vy + G + (q.ry - q.y) * K;
          }
          // keep the strip the same length (pinned at the rail)
          for (let it = 0; it < 3; it++) for (let i = 1; i < M; i++) {
            const a = k.p[i - 1], b = k.p[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, e = (d - s.seg) / d;
            if (i === 1) { b.x -= dx * e; b.y -= dy * e; } else { a.x += dx * e * .5; a.y += dy * e * .5; b.x -= dx * e * .5; b.y -= dy * e * .5; }
          }
          }
          let left = '', right = '';
          for (let i = 0; i < M; i++) { const q = k.p[i]; left += (i ? ' L' : 'M') + (q.x - s.hx).toFixed(1) + ',' + (q.y - s.hy).toFixed(1); right = ' L' + (q.x + s.hx).toFixed(1) + ',' + (q.y + s.hy).toFixed(1) + right; }
          k.node.setAttribute('d', left + right + ' Z');
        });
      });
      prevPhase = ph;
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && running && visible) raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', () => { running = !document.hidden; prevPhase = null; lastT = 0; start(); });
    const frameEl = $('#iso');
    if (frameEl && 'IntersectionObserver' in window) new IntersectionObserver(en => { visible = en[0].isIntersecting; prevPhase = null; start(); }).observe(frameEl);
    start();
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
