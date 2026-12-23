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

  /* ---------- Door curtains: 3D strip-curtain simulation with cube contact ----------
     Each strip is a chain of points in door space (s along the face, o out of the face, z up).
     Gravity, air damping, length constraints and a little bending stiffness (PVC strips),
     and real contact with the belt cubes: a cube's body pushes strips aside, they ride over its
     top with friction and fall off its back. Points are projected with the same isometric
     mapping the scene uses, then drawn as thin quads. */
  (() => {
    const flaps = $$('.sc__flap');
    if (!flaps.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const A = 42, B = 24.25, T = 48.5, OX = 455, OY = 394;
    const M = 7, G = 0.09, DAMP = 0.975, BEND = 0.12, FRICTION = 0.55, DT = 1000 / 60;
    let CYCLE = 2600;
    const sims = flaps.map(el => {
      const d = el.dataset, face = d.face, at = +d.at, edge = +d.edge, DW = +d.w, L = +d.len, railZ = +d.railz;
      const [lo, hi, dir, step] = d.belt.split(' ').map(Number);
      const [cubeHalf, cubeBottom, cubeTop] = d.cube.split(' ').map(Number);
      const strips = [...el.querySelectorAll('.sc__strip')], N = strips.length, seg = L / (M - 1);
      const under = document.querySelector('.sc__flap-u[data-door="' + el.getAttribute('clip-path').slice(5, -1) + '"]');
      const gap = 1.2, sw = (DW - gap * (N - 1)) / N, hw = sw / 2;
      const rail = face === 'l' ? [0.866, 0.5] : [0.866, -0.5];
      const st = strips.map((node, i) => {
        const s = ((i + .5) / N - .5) * DW, p = [];
        for (let k = 0; k < M; k++) p.push({ o: 0, z: railZ - k * seg, po: 0, pz: railZ - k * seg });
        return { node, s, p, phase: Math.random() * 6.28, hits: Math.abs(s) < cubeHalf + hw, under: false };
      });
      // door-space -> scene px
      const proj = (s, o, z) => {
        const u = face === 'l' ? at + s / T : edge + o / T, v = face === 'l' ? edge + o / T : at - s / T;
        return [OX + (u - v) * A, OY + (u + v) * B - z];
      };
      // cube centres near the door (o in px, 0 = face plane, + = outside), for belt phase ph in [0,1)
      const cubesAt = ph => {
        const out = [];
        for (let k = -3; k < 8; k++) { const o = (dir > 0 ? (k - .5 + ph) * step : (hi - lo) - (k - .5 + ph) * step) * T; if (o > -60 && o < 90) out.push(o); }
        return out;
      };
      const vCube = () => dir * step * T / CYCLE * DT; // px per physics step, + = outward
      return { st, seg, hw, rail, proj, cubesAt, vCube, cubeHalf, cubeBottom, cubeTop, top: el, under };
    });
    let beltAnim = null, running = true, visible = true, raf = 0, lastT = 0, acc = 0;
    const phase = () => {
      if (!beltAnim || beltAnim.playState === 'idle') {
        beltAnim = document.getAnimations().find(x => x.animationName === 'sc-belt') || null;
        if (beltAnim && beltAnim.effect) { const dur = beltAnim.effect.getComputedTiming().duration; if (typeof dur === 'number' && dur > 0) CYCLE = dur; }
      }
      const t = beltAnim && beltAnim.currentTime != null ? beltAnim.currentTime : performance.now();
      return (t % CYCLE) / CYCLE;
    };
    const stepSim = (s, ph, now) => {
      const cubes = s.cubesAt(ph), vc = s.vCube();
      s.st.forEach(k => {
        const p = k.p;
        // integrate
        for (let i = 1; i < M; i++) {
          const q = p[i], vo = (q.o - q.po) * DAMP, vz = (q.z - q.pz) * DAMP;
          q.po = q.o; q.pz = q.z;
          q.o += vo + Math.sin(now / 900 + k.phase + i * .4) * 0.004 * i;   // faint air movement
          q.z += vz - G;
        }
        for (let it = 0; it < 4; it++) {
          // bending stiffness: each point wants to continue the previous segment's direction
          for (let i = 2; i < M; i++) {
            const a0 = p[i - 2], a1 = p[i - 1], q = p[i];
            const dx = a1.o - a0.o, dz = a1.z - a0.z, len = Math.hypot(dx, dz) || 1;
            const tx = a1.o + dx / len * s.seg, tz = a1.z + dz / len * s.seg;
            q.o += (tx - q.o) * BEND; q.z += (tz - q.z) * BEND;
          }
          // keep segment lengths (top point pinned to the rail)
          for (let i = 1; i < M; i++) {
            const a0 = p[i - 1], q = p[i], dx = q.o - a0.o, dz = q.z - a0.z, len = Math.hypot(dx, dz) || 1, e = (len - s.seg) / len;
            if (i === 1) { q.o -= dx * e; q.z -= dz * e; } else { a0.o += dx * e * .5; a0.z += dz * e * .5; q.o -= dx * e * .5; q.z -= dz * e * .5; }
          }
          // contact with the cubes passing through this door
          if (k.hits) for (let i = 1; i < M; i++) {
            const q = p[i];
            for (const oc of cubes) {
              const dl = q.o - (oc - s.cubeHalf), dr = (oc + s.cubeHalf) - q.o, dt = s.cubeTop - q.z;
              if (dl <= 0 || dr <= 0 || dt <= 0 || q.z < s.cubeBottom - 6) continue;
              if (dt <= dl && dt <= dr) { q.z = s.cubeTop; q.o += vc * FRICTION; q.po = q.o - vc * FRICTION; } // resting on the top: dragged along
              else if (dl < dr) { q.o = oc - s.cubeHalf; q.po = q.o - vc; }                                    // pushed by the back face
              else { q.o = oc + s.cubeHalf; q.po = q.o - vc; }                                                 // pushed by the front face
            }
          }
        }
        // draw
        let left = '', right = '';
        for (let i = 0; i < M; i++) {
          const [x, y] = s.proj(k.s, p[i].o, p[i].z), hx = s.rail[0] * s.hw, hy = s.rail[1] * s.hw;
          left += (i ? ' L' : 'M') + (x - hx).toFixed(1) + ',' + (y - hy).toFixed(1);
          right = ' L' + (x + hx).toFixed(1) + ',' + (y + hy).toFixed(1) + right;
        }
        k.node.setAttribute('d', left + right + ' Z');
        // depth: a cube that sits just in front of the whole strip hides it, so the strip goes behind the belt's cubes
        if (s.under) {
          let maxO = -1e9; for (let i = 0; i < M; i++) if (p[i].o > maxO) maxO = p[i].o;
          const behind = cubes.some(oc => { const gap = oc - s.cubeHalf - maxO; return gap > 0 && gap < 40; });
          if (behind !== k.under) { k.under = behind; (behind ? s.under : s.top).appendChild(k.node); }
        }
      });
    };
    const frame = now => {
      raf = 0;
      if (!running || !visible) return;
      acc += lastT ? Math.min(now - lastT, 100) : DT; lastT = now;
      const steps = Math.floor(acc / DT); acc -= steps * DT;
      if (steps >= 1) {
        const ph = phase();
        for (let n = 0; n < steps; n++) sims.forEach(s => stepSim(s, (ph + (n - steps + 1) * DT / CYCLE + 1) % 1, now));
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && running && visible) raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', () => { running = !document.hidden; lastT = 0; start(); });
    const frameEl = $('#iso');
    if (frameEl && 'IntersectionObserver' in window) new IntersectionObserver(en => { visible = en[0].isIntersecting; lastT = 0; start(); }).observe(frameEl);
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
