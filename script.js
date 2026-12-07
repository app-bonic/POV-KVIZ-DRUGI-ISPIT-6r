/* Put do 5: logika kviza (bez vanjskih biblioteka) */
(() => {
  'use strict';

  const DATA = window.KVIZ;
  const app = document.getElementById('app');
  const totalEl = document.getElementById('totalPoints');
  const totalLabel = document.getElementById('totalLabel');

  const STORAGE_KEY = 'put-do-krune-v1';
  const PASS = 0.6;          // 60 % točnih otključava sljedeću razinu
  const STREAK_BONUS = 5;    // dodatni bodovi od trećeg točnog odgovora zaredom

  const LEVELS = [
    { n: 1, roman: 'I', kind: 'mc', name: 'Odaberi točan odgovor', desc: 'Četiri ponuđena odgovora, samo je jedan točan.', count: 10, points: 10 },
    { n: 2, roman: 'II', kind: 'hint', name: 'Upiši uz pomoć', desc: 'Odgovor pišeš sam. Vidiš prvo slovo i koliko slova ima.', count: 8, points: 15 },
    { n: 3, roman: 'III', kind: 'free', name: 'Upiši bez pomoći', desc: 'Nema ponuđenih odgovora. Pomoć možeš uzeti za pola bodova.', count: 8, points: 20 },
    { n: 4, roman: 'IV', kind: 'cloze', name: 'Dopuni tekst do kraja', desc: 'Popuni sve praznine u tekstu lekcije.', points: 10 }
  ];

  // Završni ispit: 6 pitanja s ponuđenim odgovorima i 6 za upisivanje, ravnomjerno iz lekcija odabira.
  const FINAL = { mcCount: 6, freeCount: 6, mcPoints: 10, freePoints: 20 };

  // Skupovi lekcija koji se biraju u zaglavlju. Svaki ima svoj napredak, ocjenu i boju.
  const SETS = {
    '12': { label: '1–2', name: 'Lekcije 1–2', pages: 'str. 50.–59.', lead: 'Od doseljenja Hrvata do kralja Tomislava.', scope: 'iz obiju lekcija', finalKey: 'final', themeColor: '#0A0E3A' },
    '34': { label: '3–4', name: 'Lekcije 3–4', pages: 'str. 60.–69.', lead: 'Od kralja Držislava do Anžuvinaca.', scope: 'iz obiju lekcija', finalKey: 'final-34', themeColor: '#2A0626' },
    '5': { label: '5', name: 'Lekcija 5', pages: 'str. 70.–73.', lead: 'Od Karla I. Anžuvinca do prodaje Dalmacije.', scope: 'iz cijele lekcije', finalKey: 'final-5', themeColor: '#032619' },
    '67': { label: '6–7', name: 'Lekcije 6–7', pages: 'str. 74.–83.', lead: 'Vladari, velikaši, seljaci, žene i ratnici srednjovjekovne Hrvatske.', scope: 'iz obiju lekcija', finalKey: 'final-67', themeColor: '#24063F' }
  };
  // Redoslijed na naslovnici (ključevi poput '5' i '12' inače bi se poredali po brojčanoj vrijednosti)
  const SET_ORDER = ['12', '34', '5', '67'];
  let SET = '12';
  const lessonsOf = () => DATA.lessons.filter(l => l.set === SET);
  const finalKey = () => SETS[SET].finalKey;

  // Ocjene od 1 do 5: indeks + 1 je ocjena.
  const RANKS = ['nedovoljan', 'dovoljan', 'dobar', 'vrlo dobar', 'odličan'];
  // Bodovi za ocjene 1–4 kad odabir ima dvije lekcije; za jednu lekciju pragovi su upola manji.
  // Petica se dobiva samo prolaskom završnog ispita.
  const RANK_MIN_TWO = [0, 150, 450, 850];
  const rankMin = () => RANK_MIN_TWO.map(v => Math.round((v * lessonsOf().length) / 2 / 5) * 5);
  const gradeText = i => `${i + 1} (${RANKS[i]})`;

  const ICON_LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7zm2 0h4V5a2 2 0 0 0-4 0z" fill="currentColor"/></svg>';
  const ICON_FIVE = '<span class="seal big" aria-hidden="true">5</span>';

  /* ---------- Spremanje napretka ---------- */

  const store = {
    data: { best: {} },
    load() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.best && typeof parsed.best === 'object') this.data = parsed;
        }
      } catch (e) { /* preglednik ne dopušta spremanje: kviz radi i bez toga */ }
    },
    save() {
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data)); } catch (e) { /* ništa */ }
    },
    reset() {
      this.data = { best: {} };
      this.save();
    }
  };

  const levelKey = (lessonId, n) => lessonId + '-' + n;
  const best = key => store.data.best[key] || null;
  const starsOf = key => (best(key) ? best(key).stars : 0);
  // Bodovi, otključavanje i ocjena računaju se samo za odabrani skup lekcija.
  function totalPoints() {
    const keys = lessonsOf().flatMap(l => LEVELS.map(lv => levelKey(l.id, lv.n))).concat(finalKey());
    return keys.reduce((s, k) => s + (best(k) ? best(k).score || 0 : 0), 0);
  }
  const isUnlocked = (lessonId, n) => n === 1 || starsOf(levelKey(lessonId, n - 1)) >= 1;
  const passedCount = () => lessonsOf().reduce((s, l) => s + LEVELS.filter(lv => starsOf(levelKey(l.id, lv.n)) >= 1).length, 0);
  const finalUnlocked = () => passedCount() === lessonsOf().length * LEVELS.length;

  function rankIndex() {
    if (starsOf(finalKey()) >= 1) return 4;
    const t = totalPoints();
    let r = 0;
    rankMin().forEach((min, i) => { if (t >= min) r = i; });
    return r;
  }

  /* ---------- Pomoćne funkcije ---------- */

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const pick = (arr, n) => shuffle(arr).slice(0, n);

  function bodWord(n) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (b === 1 && a !== 11) return 'bod';
    if (b >= 2 && b <= 4 && (a < 12 || a > 14)) return 'boda';
    return 'bodova';
  }

  function starsHTML(n) {
    let html = '';
    for (let i = 0; i < 3; i++) html += i < n ? '<span>★</span>' : '<span class="off">★</span>';
    return `<span class="stars" role="img" aria-label="${n} od 3 zvjezdice">${html}</span>`;
  }

  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Provjera upisanih odgovora ---------- */

  // Riječi koje se smiju dodati uz odgovor („kod rijeke Kupe”, „knez Borna”, „819. godine”).
  const FILLER = new Set(['knez', 'kneza', 'knezu', 'kralj', 'kralja', 'car', 'cara', 'papa', 'pape', 'grad', 'grada', 'gradu',
    'rijeka', 'rijeke', 'rijeci', 'u', 'kod', 'na', 'iz', 'od', 'godine', 'godina', 'g', 'st', 'stoljece', 'stoljeca',
    'stoljecu', 'vlast', 'mjesto', 'mjestu', 'zaselak', 'zaseoka', 'redovnici', 'redovnike', 'narod', 'dukata', 'dukati']);

  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[„“”"'’‘«»]/g, '')
      .replace(/[.,;:!?()[\]\-–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // bez kvačica: č→c, ć→c, š→s, ž→z, đ/dj→d
  function fold(s) {
    return s.replace(/đ/g, 'd').replace(/dj/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function base(s) {
    return norm(s).split(' ').filter(w => w && !FILLER.has(fold(w))).join(' ');
  }

  function lev(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 99;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  // Brojevi i rimski brojevi moraju biti točni, bez tolerancije za tipfeler.
  const hasNumber = s => s.split(' ').some(t => /^\d+$/.test(t) || /^[ivxlc]+$/.test(t));

  /**
   * Vraća { ok, exact }. exact = false znači da je odgovor prihvaćen,
   * ali je napisan bez kvačica ili s malom pogreškom.
   * context = tekst pitanja; riječi iz pitanja smiju se ponoviti u odgovoru.
   */
  function matchAnswer(input, answers, context) {
    const ni = norm(input);
    if (!ni) return { ok: false };
    const first = base(input) || ni;
    const cands = [first];
    if (context) {
      const ctx = new Set(norm(context).split(' ').map(fold));
      const stripped = first.split(' ').filter(w => !ctx.has(fold(w))).join(' ');
      if (stripped && stripped !== first) cands.push(stripped);
    }
    const forms = answers.map(a => base(a) || norm(a));

    for (const c of cands) if (forms.includes(c)) return { ok: true, exact: true };

    for (const c of cands) {
      const fc = fold(c);
      for (const f of forms) {
        const ff = fold(f);
        if (ff === fc) return { ok: true, exact: false };
        if (hasNumber(ff)) continue;
        const tol = ff.length >= 9 ? 2 : ff.length >= 5 ? 1 : 0;
        if (tol && lev(fc, ff) <= tol) return { ok: true, exact: false };
      }
    }
    return { ok: false };
  }

  /* ---------- Priprema razina ---------- */

  let S = null; // trenutačna igra

  const mcItem = (d, points) => ({ kind: 'mc', d, points, options: shuffle([d.a].concat(d.w)) });
  const typeItem = (d, points, hint) => ({ kind: 'type', d, points, hint, canHelp: !hint });

  function clozeItem(d, points) {
    const parts = [];
    const blanks = [];
    const re = /\{([^}]+)\}/g;
    let last = 0;
    let plain = '';
    let m;
    while ((m = re.exec(d.text))) {
      const before = d.text.slice(last, m.index);
      parts.push({ t: before });
      plain += before;
      let body = m[1];
      let group = null;
      const h = body.indexOf('#');
      if (h >= 0) { group = body.slice(h + 1); body = body.slice(0, h); }
      const answers = body.split('|').map(s => s.trim()).filter(Boolean);
      let tail = plain.slice(-60);
      if (plain.length > 60) tail = '…' + tail.replace(/^\S*\s/, '');
      const b = { i: blanks.length, answers, group, ctx: tail.trim() };
      blanks.push(b);
      parts.push({ b });
      plain += answers[0];
      last = re.lastIndex;
    }
    parts.push({ t: d.text.slice(last) });
    return { kind: 'cloze', d, points, parts, blanks };
  }

  function startLevel(lessonId, n) {
    const lesson = DATA.lessons.find(l => l.id === lessonId);
    const lv = LEVELS[n - 1];
    if (!lesson || !lv || !isUnlocked(lessonId, n)) return goHome();
    let items;
    if (lv.kind === 'mc') items = pick(lesson.mc, lv.count).map(d => mcItem(d, lv.points));
    else if (lv.kind === 'hint') items = pick(lesson.hint, lv.count).map(d => typeItem(d, lv.points, true));
    else if (lv.kind === 'free') items = pick(lesson.free, lv.count).map(d => typeItem(d, lv.points, false));
    else items = lesson.cloze.map(d => clozeItem(d, lv.points));
    begin({ key: levelKey(lessonId, n), lessonId, n, title: lesson.title, label: `Razina ${lv.roman}: ${lv.name}`, items });
  }

  function startFinal() {
    if (!finalUnlocked()) return goHome();
    const mcs = [];
    const frees = [];
    lessonsOf().forEach(l => {
      const k = lessonsOf().length;
      mcs.push(...pick(l.mc, Math.ceil(FINAL.mcCount / k)));
      frees.push(...pick(l.free, Math.ceil(FINAL.freeCount / k)));
    });
    const items = shuffle(mcs).map(d => mcItem(d, FINAL.mcPoints))
      .concat(shuffle(frees).map(d => typeItem(d, FINAL.freePoints, false)));
    begin({ key: finalKey(), lessonId: null, n: 0, title: SETS[SET].name, label: 'Završni ispit', items });
  }

  function begin(cfg) {
    S = Object.assign(cfg, {
      idx: 0, score: 0, streak: 0, unitsOk: 0, mistakes: [], marks: [],
      answered: false, helped: false, done: false
    });
    S.units = S.items.reduce((s, it) => s + (it.kind === 'cloze' ? it.blanks.length : 1), 0);
    enterQuizHistory();
    renderItem();
  }

  /* ---------- Povijest preglednika ---------- */

  // Koraci: naslovnica (0) → lekcije (1) → igra (2). Tipka Natrag vraća korak unatrag
  // i nikad ne izlazi sa stranice dok se ne dođe do naslovnice.
  let depth = 0;
  let VIEW = 'cover';

  function pushView(view) {
    try { history.pushState({ view }, ''); depth++; } catch (e) { /* ništa */ }
  }

  function replaceView(view) {
    try { history.replaceState({ view }, ''); } catch (e) { /* ništa */ }
  }

  function enterQuizHistory() {
    if (depth >= 2) replaceView('quiz');
    else pushView('quiz');
  }

  function goHome() {
    if (depth >= 2) {
      try { history.back(); return; } catch (e) { /* ništa */ }
    }
    renderHome();
  }

  function goCover() {
    if (depth > 0) {
      try { history.go(-depth); return; } catch (e) { /* ništa */ }
    }
    renderCover();
  }

  window.addEventListener('popstate', () => {
    const view = history.state && history.state.view;
    S = null;
    if (view === 'home' || view === 'quiz') {
      depth = 1;
      if (view === 'quiz') replaceView('home');
      renderHome();
    } else {
      depth = 0;
      renderCover();
    }
  });

  // Nakon osvježavanja stranica uvijek kreće s naslovnice.
  try { if (history.state && (history.state.view || history.state.quiz)) history.replaceState(null, ''); } catch (e) { /* ništa */ }

  /* ---------- Odabir lekcija i boje ---------- */

  const setButtons = Array.from(document.querySelectorAll('.set-switch [data-set]'));
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  // id je oznaka skupa ('12', '34', '5') ili 'cover' za naslovnicu
  function applyTheme(id) {
    document.documentElement.dataset.set = id; // CSS mijenja boje prema ovome
    setButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === id)));
    if (themeMeta) themeMeta.setAttribute('content', id === 'cover' ? '#0A0628' : SETS[id].themeColor);
  }

  function openSet(id) {
    if (!SETS[id]) return;
    if (depth >= 2 && id === SET) return; // usred igre isti gumb ne prekida igru
    SET = id;
    store.data.set = SET;
    store.save();
    if (depth === 0) { pushView('home'); renderHome(); return; }
    goHome();
  }

  // Bodovi i ocjena bilo kojeg skupa (za naslovnicu)
  function statsFor(id) {
    const prev = SET;
    SET = id;
    const out = { points: totalPoints(), grade: rankIndex() + 1 };
    SET = prev;
    return out;
  }

  function updateTotals(allSets) {
    const t = allSets ? Object.keys(SETS).reduce((s, id) => s + statsFor(id).points, 0) : totalPoints();
    totalEl.textContent = t;
    totalLabel.textContent = bodWord(t);
  }

  /* ---------- Ispiti (zasebna stranica, napredak u svom ključu u pregledniku) ---------- */

  const EXAMS = [
    { key: 'ispit-pp2-v1', href: 'ispit.html', num: '2.', kicker: 'pisana provjera', count: 36, max: 84,
      title: '2. pisana provjera', desc: 'Gradivo lekcija 1–7: tvrdnje, kratki odgovori, crta vremena, povijesni tekst, slika i zemljovid.' }
  ];

  function examStatus(ex) {
    let d = null;
    try { d = JSON.parse(window.localStorage.getItem(ex.key) || 'null'); } catch (e) { d = null; }
    const run = d && d.run;
    if (run && !run.done && run.res) {
      const ok = Object.values(run.res).filter(r => r && r.st === 'ok').length;
      return `U tijeku: točno <b>${ok}</b> od ${ex.count}`;
    }
    if (d && d.record) return `Riješeno ✓ prvi pokušaj <b>${d.record.first}</b>/${d.record.max}`;
    return 'Još nije rješavano';
  }

  /* ---------- Naslovnica ---------- */

  // Tron s peharom; brojka na peharu je ukupna ocjena
  function throneSVG(grade) {
    return `<svg class="throne" viewBox="0 0 200 230" aria-hidden="true">
      <g class="rays"><path d="M100 4 V18 M58 14 L68 28 M142 14 L132 28 M28 40 L44 48 M172 40 L156 48"/></g>
      <path class="throne-back" d="M38 136 V46 L54 26 L70 46 L85 16 L100 36 L115 16 L130 46 L146 26 L162 46 V136 Z"/>
      <rect class="throne-panel" x="54" y="54" width="92" height="70" rx="6"/>
      <rect class="throne-arm" x="14" y="112" width="42" height="26" rx="5"/>
      <rect class="throne-arm" x="144" y="112" width="42" height="26" rx="5"/>
      <rect class="throne-leg" x="38" y="160" width="22" height="46"/>
      <rect class="throne-leg" x="140" y="160" width="22" height="46"/>
      <rect class="throne-seat" x="24" y="134" width="152" height="28" rx="5"/>
      <rect class="throne-base" x="12" y="204" width="176" height="20" rx="5"/>
      <g class="cup">
        <path class="cup-handle" d="M74 76 C52 76 52 104 80 104 M126 76 C148 76 148 104 120 104"/>
        <path class="cup-handle-in" d="M74 76 C52 76 52 104 80 104 M126 76 C148 76 148 104 120 104"/>
        <rect class="cup-body" x="93" y="110" width="14" height="14"/>
        <rect class="cup-body" x="76" y="121" width="48" height="14" rx="3"/>
        <path class="cup-body" d="M68 62 H132 V78 Q132 110 100 114 Q68 110 68 78 Z"/>
        <path class="cup-shine" d="M78 70 V84"/>
        <text class="cup-num" x="100" y="101" text-anchor="middle">${grade}</text>
      </g>
    </svg>`;
  }

  // Ukupna ocjena = prosjek ocjena svih odabira (x,5 se zaokružuje prema gore)
  function overallStats() {
    const grades = SET_ORDER.map(id => ({ id, grade: statsFor(id).grade }));
    const avg = grades.reduce((s, g) => s + g.grade, 0) / grades.length;
    const overall = Math.min(5, Math.max(1, Math.floor(avg + 0.5)));
    return { grades, avg, overall };
  }

  function renderTrophy() {
    const { grades, avg, overall } = overallStats();
    const tier = overall === 5 ? 'gold' : overall === 4 ? 'silver' : overall === 3 ? 'bronze' : 'none';
    const msg = {
      gold: 'Zlatni pehar je tvoj i tron je tvoj!',
      silver: 'Srebrni pehar! Za zlatni ti treba prosjek barem 4,50.',
      bronze: 'Brončani pehar. Podigni ocjene u lekcijama za srebrni.',
      none: 'Pehar čeka na tronu. Riješi razine i podigni ocjene.'
    }[tier];
    const chips = grades.map(g =>
      `<li data-set="${g.id}"><span>${SETS[g.id].label}</span><b>${g.grade}</b></li>`).join('');
    return `<section class="trophy tier-${tier}" aria-labelledby="trophy-title">
      <div class="trophy-art">${throneSVG(overall)}</div>
      <div class="trophy-info">
        <h2 id="trophy-title">Ukupna ocjena</h2>
        <p class="trophy-grade"><b>${overall}</b><span>${RANKS[overall - 1]}</span></p>
        <p class="trophy-avg">Prosjek svih lekcija: ${avg.toFixed(2).replace('.', ',')}</p>
        <ul class="trophy-sets" aria-label="Ocjene po lekcijama">${chips}</ul>
        <p class="trophy-msg">${msg}</p>
      </div>
    </section>`;
  }

  function renderCover() {
    S = null;
    VIEW = 'cover';
    applyTheme('cover');
    updateTotals(true);

    const cards = SET_ORDER.map(id => {
      const set = SETS[id];
      const st = statsFor(id);
      const titles = DATA.lessons.filter(l => l.set === id)
        .map(l => `<span class="sc-lesson">${esc(l.title)}</span>`).join('');
      return `<button class="set-card" type="button" data-action="open" data-set="${id}">
        <span class="sc-top">
          <span class="sc-num">${set.label}</span>
          <span class="sc-kicker">${id.length > 1 ? 'Lekcije' : 'Lekcija'}<br>${set.pages}</span>
        </span>
        <span class="sc-body">${titles}</span>
        <span class="sc-foot">
          <span class="sc-grade">Ocjena <b>${st.grade}</b></span>
          <span class="sc-pts">${st.points} ${bodWord(st.points)}</span>
          <span class="sc-go">Igraj</span>
        </span>
      </button>`;
    }).join('');

    const exams = EXAMS.map(ex => {
      const st = examStatus(ex);
      return `<a class="set-card exam-card" href="${ex.href}">
        <span class="sc-top">
          <span class="sc-num">${ex.num}</span>
          <span class="sc-kicker">${ex.kicker}<br>${ex.count} zadataka</span>
          <span class="exam-lock" title="Otvara se PIN-om">${ICON_LOCK}PIN</span>
        </span>
        <span class="sc-body"><span class="sc-lesson">${esc(ex.title)}</span><span class="exam-desc">${esc(ex.desc)}</span></span>
        <span class="sc-foot">
          <span class="exam-st">${st}</span>
          <span class="sc-go">Rješavaj</span>
        </span>
      </a>`;
    }).join('');

    app.innerHTML = `
      <section class="cover" aria-labelledby="cover-title">
        <p class="cover-badge">6. razred</p>
        <h1 class="cover-title" id="cover-title">Kviz povijesti</h1>
        <p class="cover-sub">Pitanja su napravljena prema udžbeniku <b>Povijest 6</b> izdavača <b>Alfa</b>.</p>
        ${renderTrophy()}
        <p class="cover-lead">Igra se zove <b>Put do 5</b>: rješavaj razine, skupljaj bodove i podigni ocjenu od 1 do petice. Odaberi lekcije:</p>
        <h2 class="cat-title">Lekcije</h2>
        <div class="set-cards">${cards}</div>
        <h2 class="cat-title" id="ispiti">Ispiti</h2>
        <p class="cat-lead">Zadatci s pravog ispita, složeni kao na papiru. Netočni se ponavljaju dok ne budu točni.</p>
        <div class="set-cards exam-cards">${exams}</div>
        <section class="how" aria-labelledby="how-title">
          <h2 id="how-title">Kako se igra</h2>
          <ol class="how-steps">
            <li><b>I</b><span>Odaberi točan odgovor</span></li>
            <li><b>II</b><span>Upiši odgovor uz pomoć</span></li>
            <li><b>III</b><span>Upiši odgovor bez pomoći</span></li>
            <li><b>IV</b><span>Dopuni tekst do kraja</span></li>
            <li><b class="gold">5</b><span>Završni ispit za peticu</span></li>
          </ol>
          <p class="how-note">Svaka razina otključava se s barem 60 % točnih odgovora.</p>
        </section>
      </section>`;
    window.scrollTo(0, 0);
  }

  /* ---------- Lekcije odabranog skupa ---------- */

  function renderHome() {
    S = null;
    VIEW = 'home';
    applyTheme(SET);
    updateTotals();
    const total = totalPoints();
    const r = rankIndex();

    const steps = RANKS.map((name, i) =>
      `<li class="step${i < r ? ' done' : i === r ? ' now' : ''}"><i></i><b>${i + 1}</b><span>${name}</span></li>`).join('');

    let nextLine;
    if (r === 4) nextLine = 'Imaš peticu! Bodove možeš i dalje skupljati ponavljanjem razina.';
    else if (r === 3) nextLine = `Za peticu prođi završni ispit ${SETS[SET].scope}.`;
    else {
      const need = rankMin()[r + 1] - total;
      nextLine = `Još ${need} ${bodWord(need)} do ocjene ${r + 2}.`;
    }

    const lessons = lessonsOf().map(lesson => {
      const levels = LEVELS.map(lv => {
        const key = levelKey(lesson.id, lv.n);
        const st = starsOf(key);
        const unlocked = isUnlocked(lesson.id, lv.n);
        const b = best(key);
        const cls = st >= 1 ? ' done' : unlocked ? ' next' : '';
        let side;
        if (!unlocked) side = `<span class="lock">${ICON_LOCK}Zaključano</span>`;
        else if (b) side = `${starsHTML(b.stars)}<span class="best">rekord ${b.score} ${bodWord(b.score)}</span>`;
        else side = `${starsHTML(0)}<span class="best">nije igrano</span>`;
        return `<li>
          <button class="level${cls}" type="button" data-action="start" data-lesson="${lesson.id}" data-level="${lv.n}"${unlocked ? '' : ' disabled'}>
            <span class="num" aria-hidden="true">${lv.roman}</span>
            <span class="level-card">
              <span class="level-text"><b>${lv.name}</b><small>${unlocked ? lv.desc : 'Otključava se kad na prethodnoj razini osvojiš barem jednu zvjezdicu.'}</small></span>
              <span class="level-side">${side}</span>
            </span>
          </button>
        </li>`;
      }).join('');
      return `<section class="lesson" aria-labelledby="h-${lesson.id}">
        <div class="lesson-head">
          <h2 id="h-${lesson.id}">${esc(lesson.title)}</h2>
          <p>${esc(lesson.pages)}</p>
        </div>
        <ol class="path">${levels}</ol>
      </section>`;
    }).join('');

    const fu = finalUnlocked();
    const fb = best(finalKey());
    const crownText = fu
      ? `Pitanja ${SETS[SET].scope}. Prođi ga i dobij peticu.`
      : `Otključava se kad na svih ${lessonsOf().length * LEVELS.length} razina osvojiš barem jednu zvjezdicu. Dosad: ${passedCount()} od ${lessonsOf().length * LEVELS.length}.`;

    app.innerHTML = `
      <section class="hero">
        <p class="home-nav"><button class="link-btn" type="button" data-action="cover">‹ Naslovnica</button><span class="set-tag">${SETS[SET].name}</span></p>
        <h1>Put do 5</h1>
        <p class="lead">${SETS[SET].lead} Rješavaj razine redom: prvo biraš točan odgovor, zatim ga sam upisuješ, a na kraju dopunjavaš cijeli tekst. Bodovi ti podižu ocjenu od 1 do 5.</p>
        <div class="ladder">
          <div class="ladder-head">
            <p>Tvoja ocjena: <strong>${r + 1}</strong> ${RANKS[r]}</p>
            <p class="ladder-sum">${total} ${bodWord(total)}</p>
          </div>
          <ol class="steps" aria-label="Ocjene">${steps}</ol>
          <p class="ladder-next">${nextLine}</p>
        </div>
      </section>
      ${lessons}
      <button class="crown-card" type="button" data-action="final"${fu ? '' : ' disabled'}>
        ${ICON_FIVE}
        <span>
          <span class="crown-title">Završni ispit</span>
          <span class="crown-desc">${crownText}</span>
          ${fb ? starsHTML(fb.stars) : ''}
        </span>
      </button>`;
    window.scrollTo(0, 0);
  }

  /* ---------- Pitanja ---------- */

  function renderItem() {
    const it = S.items[S.idx];
    VIEW = 'quiz';
    S.answered = false;
    S.helped = false;
    const n = S.items.length;
    const segs = S.items.map((_, i) => `<li class="${S.marks[i] || (i === S.idx ? 'cur' : '')}"></li>`).join('');
    const counter = it.kind === 'cloze' ? `Tekst ${S.idx + 1} od ${n}` : `Pitanje ${S.idx + 1} od ${n}`;
    const streak = S.streak >= 2 ? `<span class="streak">Niz točnih: ${S.streak}</span>` : '';
    const body = it.kind === 'mc' ? mcHTML(it) : it.kind === 'type' ? typeHTML(it) : clozeHTML(it);

    app.innerHTML = `
      <section class="quiz">
        <div class="quiz-bar">
          <button class="link-btn" type="button" data-action="home">Prekini</button>
          <div class="quiz-title"><span>${esc(S.title)}</span><b>${esc(S.label)}</b></div>
          <div class="quiz-score"><b id="runScore">${S.score}</b><span id="runLabel">${bodWord(S.score)}</span></div>
        </div>
        <div class="run" aria-hidden="true">
          <div class="runbar">
            <ol class="segments">${segs}</ol>
            <span class="marker" id="marker" style="${markerStyle(S.idx, n)}"></span>
          </div>
          <span class="runpct" id="runPct">${Math.round((S.idx / n) * 100)} %</span>
        </div>
        <p class="counter"><span>${counter}</span>${streak}</p>
        ${body}
        <div id="feedback"></div>
      </section>`;

    window.scrollTo(0, 0);
    if (it.kind === 'type') {
      const inp = document.getElementById('answer');
      if (inp) inp.focus({ preventScroll: true });
    } else {
      app.focus({ preventScroll: true });
    }
  }

  function mcHTML(it) {
    const short = it.options.every(o => o.length <= 24);
    const opts = it.options.map((o, i) =>
      `<button class="opt" type="button" data-opt="${i}"><span class="key" aria-hidden="true">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('');
    return `<article class="card">
      <h2 class="q">${esc(it.d.q)}</h2>
      <div class="options${short ? ' short' : ''}" role="group" aria-label="Ponuđeni odgovori">${opts}</div>
    </article>`;
  }

  function patternHTML(answer) {
    let letters = 0;
    let first = '';
    const words = answer.split(/\s+/).filter(Boolean).map(w => {
      const chars = Array.from(w).map((c, k) => {
        if (!/[\p{L}\p{N}]/u.test(c)) return `<span class="ch punct">${esc(c)}</span>`;
        letters++;
        if (!first) first = c;
        return k === 0 ? `<span class="ch first">${esc(c)}</span>` : '<span class="ch"></span>';
      }).join('');
      return `<span class="pw">${chars}</span>`;
    }).join('');
    const word = letters % 10 === 1 && letters % 100 !== 11 ? 'slovo' : 'slova';
    return `<div class="pattern" aria-hidden="true">${words}</div>
      <p class="pattern-count">Počinje slovom ${esc(first)} i ima ${letters} ${word}.</p>`;
  }

  function typeHTML(it) {
    return `<article class="card">
      <h2 class="q" id="qtext">${esc(it.d.q)}</h2>
      <form id="answerForm" novalidate>
        <div id="hintBox">${it.hint ? patternHTML(it.d.a[0]) : ''}</div>
        <label class="sr-only" for="answer">Tvoj odgovor</label>
        <div class="answer-row">
          <input id="answer" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Upiši odgovor" aria-describedby="qtext">
          <button class="btn primary" type="submit" id="answerBtn">Provjeri</button>
        </div>
        <p class="form-note" id="formNote" role="alert"></p>
        ${it.canHelp ? '<div class="help-row" id="helpRow"><button class="link-btn" type="button" data-action="help">Treba mi pomoć (pola bodova)</button></div>' : ''}
      </form>
    </article>`;
  }

  function clozeHTML(it) {
    const html = it.parts.map(p => {
      if (p.t !== undefined) return esc(p.t);
      // praznine iz iste grupe dobivaju istu širinu jer odgovori mogu zamijeniti mjesta
      const same = p.b.group ? it.blanks.filter(b => b.group === p.b.group) : [p.b];
      const len = Math.max(...same.map(b => b.answers[0].length));
      const w = Math.min(Math.max(len + 3, 7), 20);
      return `<input class="blank" type="text" data-b="${p.b.i}" style="width:${w}ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Praznina ${p.b.i + 1}">`;
    }).join('');
    return `<article class="card">
      <h2 class="cloze-title">${esc(it.d.title)}</h2>
      <p class="cloze-text">${html}</p>
    </article>
    <div class="cloze-actions" id="clozeActions">
      <p class="cloze-left" id="clozeLeft" aria-live="polite">Popunjeno 0 od ${it.blanks.length}</p>
      <button class="btn primary" type="button" id="clozeCheck" data-action="checkCloze" disabled>Provjeri tekst</button>
    </div>`;
  }

  /* ---------- Bodovanje ---------- */

  function updateScore() {
    const el = document.getElementById('runScore');
    const lb = document.getElementById('runLabel');
    if (el) el.textContent = S.score;
    if (lb) lb.textContent = bodWord(S.score);
  }

  function award(points) {
    S.streak++;
    const bonus = S.streak >= 3 ? STREAK_BONUS : 0;
    S.score += points + bonus;
    S.unitsOk++;
    updateScore();
    return { points, bonus };
  }

  // Kocka na traci napretka: pomakne se i okrene za 90° nakon svakog odgovora.
  function markerStyle(done, total) {
    return `left: calc(3px + (100% - 6px) * ${done / total}); transform: rotate(${done * 90}deg);`;
  }

  function mark(cls) {
    S.marks[S.idx] = cls;
    const li = app.querySelectorAll('.segments li')[S.idx];
    if (li) li.className = cls;
    const done = S.idx + 1;
    const marker = document.getElementById('marker');
    const pct = document.getElementById('runPct');
    if (marker) marker.setAttribute('style', markerStyle(done, S.items.length));
    if (pct) pct.textContent = `${Math.round((done / S.items.length) * 100)} %`;
  }

  function feedback(tone, verdict, gain, bodyHTML) {
    const last = S.idx === S.items.length - 1;
    let pts = '';
    if (gain && gain.points > 0) {
      const sum = gain.points + gain.bonus;
      pts = `<span class="pts">+${sum} ${bodWord(sum)}${gain.bonus ? ` (${gain.bonus} za niz)` : ''}</span>`;
    }
    const box = document.getElementById('feedback');
    box.innerHTML = `<div class="feedback ${tone}" role="status">
      <p class="verdict">${verdict}${pts}</p>
      ${bodyHTML}
      <button class="btn primary" type="button" data-action="next">${last ? 'Pogledaj rezultat' : 'Dalje'}</button>
    </div>`;
    box.querySelector('[data-action="next"]').focus({ preventScroll: true });
    box.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  /* ---------- Odgovaranje ---------- */

  function answerMC(i) {
    const it = S.items[S.idx];
    if (S.answered || it.kind !== 'mc') return;
    S.answered = true;
    const chosen = it.options[i];
    const ok = chosen === it.d.a;
    app.querySelectorAll('.opt').forEach((b, k) => {
      b.disabled = true;
      if (it.options[k] === it.d.a) b.classList.add('right');
      else if (k === i) b.classList.add('wrong');
    });
    let gain = null;
    let body = '';
    if (ok) {
      gain = award(it.points);
    } else {
      S.streak = 0;
      S.mistakes.push({ q: it.d.q, your: chosen, right: it.d.a });
      body += `<p>Točan odgovor: <b>${esc(it.d.a)}</b>.</p>`;
    }
    if (it.d.e) body += `<p>${esc(it.d.e)}</p>`;
    feedback(ok ? 'ok' : 'bad', ok ? 'Točno!' : 'Nije točno.', gain, body);
    mark(ok ? 'ok' : 'bad');
  }

  function answerType() {
    const it = S.items[S.idx];
    if (S.answered || it.kind !== 'type') return;
    const inp = document.getElementById('answer');
    const val = inp.value.trim();
    if (!val) {
      document.getElementById('formNote').textContent = 'Upiši odgovor pa klikni Provjeri.';
      inp.focus();
      return;
    }
    S.answered = true;
    const r = matchAnswer(val, it.d.a, it.d.q);
    const right = it.d.a[0];
    inp.readOnly = true;
    inp.classList.add(r.ok ? 'is-ok' : 'is-bad');
    document.getElementById('answerBtn').disabled = true;
    const help = document.getElementById('helpRow');
    if (help && !S.helped) help.remove();

    let gain = null;
    let body = '';
    if (r.ok) {
      gain = award(S.helped ? Math.round(it.points / 2) : it.points);
      if (!r.exact) body += `<p>Pazi kako se piše: <b>${esc(right)}</b>.</p>`;
    } else {
      S.streak = 0;
      S.mistakes.push({ q: it.d.q, your: val, right });
      body += `<p>Točan odgovor: <b>${esc(right)}</b>.</p>`;
    }
    if (it.d.e) body += `<p>${esc(it.d.e)}</p>`;
    feedback(r.ok ? 'ok' : 'bad', r.ok ? 'Točno!' : 'Nije točno.', gain, body);
    mark(r.ok ? 'ok' : 'bad');
  }

  function useHelp() {
    const it = S.items[S.idx];
    if (S.answered || it.kind !== 'type' || S.helped) return;
    S.helped = true;
    document.getElementById('hintBox').innerHTML = patternHTML(it.d.a[0]);
    const row = document.getElementById('helpRow');
    if (row) row.innerHTML = '<p class="pattern-count">Pomoć je uključena, pa ovo pitanje nosi pola bodova.</p>';
    document.getElementById('answer').focus();
  }

  function updateClozeCount() {
    const inputs = Array.from(app.querySelectorAll('.blank'));
    const filled = inputs.filter(i => i.value.trim()).length;
    const left = document.getElementById('clozeLeft');
    const btn = document.getElementById('clozeCheck');
    if (left) left.textContent = filled === inputs.length ? 'Sve je popunjeno. Provjeri tekst.' : `Popunjeno ${filled} od ${inputs.length}`;
    if (btn) btn.disabled = filled !== inputs.length;
  }

  // Praznine iz iste grupe (npr. Split i Dubrovnik) smiju zamijeniti mjesta.
  function gradeCloze(blanks, values) {
    const res = new Array(blanks.length);
    const groups = {};
    blanks.forEach((b, i) => {
      if (b.group) {
        (groups[b.group] = groups[b.group] || []).push(i);
      } else {
        const r = matchAnswer(values[i], b.answers);
        res[i] = { ok: r.ok, exact: !!r.exact, right: b.answers[0] };
      }
    });
    Object.values(groups).forEach(idxs => {
      const unused = idxs.slice();
      idxs.forEach(i => {
        const k = unused.findIndex(j => matchAnswer(values[i], blanks[j].answers).ok);
        if (k >= 0) {
          const j = unused.splice(k, 1)[0];
          const r = matchAnswer(values[i], blanks[j].answers);
          res[i] = { ok: true, exact: r.exact, right: blanks[j].answers[0] };
        }
      });
      idxs.forEach(i => {
        if (res[i]) return;
        const own = unused.indexOf(i);
        const j = own >= 0 ? unused.splice(own, 1)[0] : unused.shift();
        res[i] = { ok: false, exact: false, right: blanks[j].answers[0] };
      });
    });
    return res;
  }

  function checkCloze() {
    const it = S.items[S.idx];
    if (S.answered || it.kind !== 'cloze') return;
    const inputs = Array.from(app.querySelectorAll('.blank'));
    const values = inputs.map(i => i.value.trim());
    if (values.some(v => !v)) { updateClozeCount(); return; }
    S.answered = true;

    const results = gradeCloze(it.blanks, values);
    let okCount = 0;
    inputs.forEach((inp, i) => {
      const r = results[i];
      inp.readOnly = true;
      inp.classList.add(r.ok ? 'is-ok' : 'is-bad');
      if (r.ok) okCount++;
      if (!r.ok || !r.exact) {
        const fix = document.createElement('span');
        fix.className = r.ok ? 'fix soft' : 'fix';
        fix.textContent = r.right;
        inp.after(fix);
      }
      if (!r.ok) S.mistakes.push({ q: `${it.d.title}: ${it.blanks[i].ctx} ___`, your: values[i], right: r.right });
    });

    const gained = okCount * it.points;
    S.score += gained;
    S.unitsOk += okCount;
    updateScore();
    const actions = document.getElementById('clozeActions');
    if (actions) actions.remove();

    const all = okCount === inputs.length;
    const tone = all ? 'ok' : okCount === 0 ? 'bad' : 'mid';
    const verdict = all ? 'Sve točno!' : `Točno ${okCount} od ${inputs.length}`;
    const body = all ? '' : '<p>Pogrešni odgovori su prekriženi, a pokraj njih zeleno piše točan odgovor.</p>';
    feedback(tone, verdict, gained ? { points: gained, bonus: 0 } : null, body);
    mark(all ? 'ok' : okCount === 0 ? 'bad' : 'part');
  }

  function next() {
    if (!S || !S.answered || S.done) return;
    if (S.idx < S.items.length - 1) {
      S.idx++;
      renderItem();
    } else {
      finish();
    }
  }

  /* ---------- Rezultat ---------- */

  function finish() {
    const pct = S.units ? S.unitsOk / S.units : 0;
    const stars = pct >= 1 ? 3 : pct >= 0.8 ? 2 : pct >= PASS ? 1 : 0;
    const prev = best(S.key) || { score: 0, stars: 0, pct: 0 };
    const rankBefore = rankIndex();
    const finalBefore = finalUnlocked();
    const isFinal = S.key === finalKey();

    store.data.best[S.key] = {
      score: Math.max(prev.score, S.score),
      stars: Math.max(prev.stars, stars),
      pct: Math.max(prev.pct || 0, pct)
    };
    store.save();
    S.done = true;
    updateTotals();

    const rankAfter = rankIndex();
    const notices = [];
    if (stars === 0) {
      notices.push({ warn: true, text: isFinal
        ? `Za peticu treba barem ${Math.round(PASS * 100)} % točnih odgovora. Ponovi pogreške ispod pa pokušaj opet.`
        : `Za sljedeću razinu treba barem ${Math.round(PASS * 100)} % točnih odgovora. Ponovi pogreške ispod pa pokušaj opet.` });
    }
    if (!isFinal && stars >= 1 && prev.stars === 0 && S.n < LEVELS.length) {
      const nl = LEVELS[S.n];
      notices.push({ text: `Otključana je razina ${nl.roman}: ${nl.name}.` });
    }
    if (!finalBefore && finalUnlocked()) notices.push({ text: `Otključan je završni ispit ${SETS[SET].scope}.` });
    if (rankAfter > rankBefore) notices.push({ text: `Nova ocjena: ${gradeText(rankAfter)}!` });
    if (S.score > prev.score && prev.score > 0) notices.push({ text: `Novi rekord na ovoj razini! Prijašnji je bio ${prev.score} ${bodWord(prev.score)}.` });

    let headline;
    if (isFinal && stars >= 1) headline = 'Petica je tvoja!';
    else if (stars === 3) headline = 'Savršeno!';
    else if (stars === 2) headline = 'Odlično!';
    else if (stars === 1) headline = 'Razina je prijeđena';
    else headline = 'Još malo vježbe';

    const again = isFinal
      ? 'data-action="final"'
      : `data-action="start" data-lesson="${S.lessonId}" data-level="${S.n}"`;
    const buttons = [];
    if (!isFinal && S.n < LEVELS.length && isUnlocked(S.lessonId, S.n + 1)) {
      buttons.push(`<button class="btn primary" type="button" data-action="start" data-lesson="${S.lessonId}" data-level="${S.n + 1}">Sljedeća razina</button>`);
    } else if (!isFinal && S.n === LEVELS.length && finalUnlocked()) {
      buttons.push('<button class="btn primary" type="button" data-action="final">Idi na završni ispit</button>');
    }
    buttons.push(`<button class="btn ${buttons.length ? 'secondary' : 'primary'}" type="button" ${again}>Ponovi razinu</button>`);
    buttons.push('<button class="btn secondary" type="button" data-action="home">Na početnu</button>');

    const review = S.mistakes.length
      ? `<section class="review" aria-labelledby="revh">
          <h2 id="revh">Ponovi ovo</h2>
          <ul>${S.mistakes.map(m => `<li>
            <p class="rq">${esc(m.q)}</p>
            <p class="ra">Tvoj odgovor: <span class="your">${esc(m.your)}</span>. Točno: <span class="right">${esc(m.right)}</span>.</p>
          </li>`).join('')}</ul>
        </section>`
      : '<p class="perfect">Bez ijedne pogreške.</p>';

    app.innerHTML = `
      <section class="results${stars === 0 ? ' fail' : ''}">
        <h1>${headline}</h1>
        <p class="sub">${esc(S.title)}, ${esc(S.label)}</p>
        <div class="big-stars" role="img" aria-label="${stars} od 3 zvjezdice">${[0, 1, 2].map(i => `<span${i < stars ? '' : ' class="off"'}>★</span>`).join('')}</div>
        <p class="score-line"><b>${S.score}</b> ${bodWord(S.score)}, točno ${S.unitsOk} od ${S.units} (${Math.round(pct * 100)} %)</p>
        ${notices.length ? `<div class="notices">${notices.map(n => `<p class="notice${n.warn ? ' warn' : ''}">${esc(n.text)}</p>`).join('')}</div>` : ''}
        <div class="actions">${buttons.join('')}</div>
        ${review}
      </section>`;
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  /* ---------- Događaji ---------- */

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-action], [data-opt]');
    if (!t || t.disabled) return;
    if (t.hasAttribute('data-opt')) { if (S) answerMC(Number(t.dataset.opt)); return; }
    switch (t.dataset.action) {
      case 'home': goHome(); break;
      case 'start': startLevel(t.dataset.lesson, Number(t.dataset.level)); break;
      case 'final': startFinal(); break;
      case 'next': next(); break;
      case 'help': if (S) useHelp(); break;
      case 'checkCloze': if (S) checkCloze(); break;
      case 'set':
      case 'open': openSet(t.dataset.set); break;
      case 'cover': goCover(); break;
      case 'reset':
        if (window.confirm('Izbrisati sve bodove i zvjezdice za sve lekcije? To se ne može vratiti.')) {
          store.reset();
          store.data.set = SET;
          store.save();
          if (VIEW === 'cover') renderCover();
          else goHome();
        }
        break;
      default: break;
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id !== 'answerForm') return;
    e.preventDefault();
    if (S) answerType();
  });

  document.addEventListener('input', e => {
    if (!S) return;
    if (e.target.classList.contains('blank')) updateClozeCount();
    if (e.target.id === 'answer') {
      const note = document.getElementById('formNote');
      if (note) note.textContent = '';
    }
  });

  document.addEventListener('keydown', e => {
    if (!S || S.done) return;
    const it = S.items[S.idx];

    // Enter u praznini skače na sljedeću praznu, a kad je sve popunjeno, provjerava tekst.
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('blank')) {
      e.preventDefault();
      if (S.answered) return;
      const blanks = Array.from(app.querySelectorAll('.blank'));
      const i = blanks.indexOf(e.target);
      const nextEmpty = blanks.slice(i + 1).concat(blanks.slice(0, i)).find(b => !b.value.trim());
      if (nextEmpty) nextEmpty.focus();
      else if (e.target.value.trim()) checkCloze();
      return;
    }

    // Tipke 1–4 ili A–D biraju odgovor.
    if (it.kind === 'mc' && !S.answered && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.target.tagName === 'INPUT') return;
      const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
      const k = map[e.key.toLowerCase()];
      if (k !== undefined && k < it.options.length) {
        e.preventDefault();
        answerMC(k);
      }
    }
  });

  /* ---------- Pokretanje ---------- */

  store.load();
  SET = SETS[store.data.set] ? store.data.set : '12';
  renderCover();
})();
