/* Ispit: pisana provjera kao kviz. Netočni zadatci vraćaju se dok ne budu točni. */
(() => {
  'use strict';

  const X = window.ISPIT;
  const MAP = window.ISPIT_MAP;
  const app = document.getElementById('app');
  const scoreEl = document.getElementById('totalPoints');
  const scoreLabel = document.getElementById('totalLabel');

  // PIN se ne čuva kao broj nego kao sažetak (hash). Promjena PIN-a: vidi README.
  const PIN_HASH = '91eaaeb4';
  const PIN_SESSION = 'ispit-otkljucan';

  // Okvirna ocjena iz postotka bodova u prvom pokušaju: 50 % = 2, 63 % = 3, 76 % = 4, 89 % = 5.
  const GRADE_SCALE = [0.5, 0.63, 0.76, 0.89];
  const RANKS = ['nedovoljan', 'dovoljan', 'dobar', 'vrlo dobar', 'odličan'];

  /* ---------- Pomoćne funkcije ---------- */

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTERS = 'ABCD';

  function bodWord(n) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (b === 1 && a !== 11) return 'bod';
    if (b >= 2 && b <= 4 && (a < 12 || a > 14)) return 'boda';
    return 'bodova';
  }

  function zadatakWord(n) {
    const a = n % 100;
    const b = a % 10;
    if (b === 1 && a !== 11) return 'zadatak';
    if (b >= 2 && b <= 4 && (a < 12 || a > 14)) return 'zadatka';
    return 'zadataka';
  }

  // mala slova, bez kvačica i interpunkcije
  function fold(s) {
    return String(s).toLowerCase()
      .replace(/đ/g, 'd').replace(/dž/g, 'dz')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[„“”"'’‘«»]/g, '')
      .replace(/[.,;:!?()[\]\-–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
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

  // Upisani odgovor: ključna riječ (kw) ili poklapanje s odgovorom uz malu pogrešku u pisanju.
  function textOk(input, spec) {
    const f = fold(input);
    if (!f) return false;
    if (spec.kw && new RegExp(spec.kw).test(f)) return true;
    return [spec.a].concat(spec.acc || []).some(a => {
      const fa = fold(a);
      if (fa === f) return true;
      if (/\d/.test(fa)) return false;
      const tol = fa.length >= 9 ? 2 : fa.length >= 5 ? 1 : 0;
      return tol > 0 && lev(fa, f) <= tol;
    });
  }

  function hashPin(s) {
    let h = 0x811c9dc5;
    const str = 'ispit:' + s;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, '0');
  }

  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Zadatci i njihovi dijelovi ---------- */

  // Svaki zadatak ima dijelove (polja); svaki dio nosi bod(ove) i provjerava se zasebno.
  const TASKS = X.tasks.map((t, i) => {
    const parts = [];
    if (t.type === 'yn') parts.push({ id: 'p', kind: 'yn', a: t.a, pts: 1 });
    else if (t.type === 'text') parts.push({ id: 'p', kind: 'text', spec: t, pts: 1 });
    else if (t.type === 'choice') parts.push({ id: 'p', kind: 'choice', pts: 1 });
    else if (t.type === 'multi') parts.push({ id: 'p', kind: 'multi', pts: t.points || 2 });
    else if (t.type === 'match') t.rows.forEach((r, k) => parts.push({ id: 'r' + k, kind: 'sel', a: r[1], pts: 1 }));
    else if (t.type === 'timeline') t.boxes.forEach((b, k) => parts.push({ id: 'b' + k, kind: 'sel', a: String(b[1]), pts: 1 }));
    else {
      t.subs.forEach(s => {
        if (s.pool) {
          const count = s.count || 2;
          for (let k = 0; k < count; k++) parts.push({ id: s.l + k, kind: 'pool', sub: s, pts: 1 });
        } else if (s.yn) parts.push({ id: s.l, kind: 'yn', a: s.yn, sub: s, pts: 1 });
        else if (s.pick) parts.push({ id: s.l, kind: 'pick', sub: s, a: s.a, pts: 1 });
        else parts.push({ id: s.l, kind: 'text', spec: s, sub: s, pts: 1 });
      });
    }
    const max = parts.reduce((s, p) => s + p.pts, 0);
    return Object.assign({}, t, { n: i + 1, parts, max });
  });

  const PART_IDS = Object.keys(X.parts);
  const partRange = pid => {
    const nums = TASKS.filter(t => t.part === pid).map(t => t.n);
    return [Math.min(...nums), Math.max(...nums)];
  };
  const partMax = pid => TASKS.filter(t => t.part === pid).reduce((s, t) => s + t.max, 0);
  const TOTAL_MAX = TASKS.reduce((s, t) => s + t.max, 0);

  /* ---------- Spremanje ---------- */

  const store = {
    data: { run: null, record: null },
    load() {
      try {
        const raw = window.localStorage.getItem(X.key);
        if (raw) {
          const p = JSON.parse(raw);
          if (p && typeof p === 'object') this.data = { run: p.run || null, record: p.record || null };
        }
      } catch (e) { /* bez spremanja kviz i dalje radi */ }
      const r = this.data.run;
      if (r && (!Array.isArray(r.queue) || typeof r.res !== 'object')) this.data.run = null;
    },
    save() {
      try { window.localStorage.setItem(X.key, JSON.stringify(this.data)); } catch (e) { /* ništa */ }
    }
  };

  const run = () => store.data.run;
  const resOf = n => (run() && run().res[n]) || null;
  const firstScore = pid => TASKS.filter(t => !pid || t.part === pid)
    .reduce((s, t) => s + ((resOf(t.n) && resOf(t.n).first) || 0), 0);

  function gradeOf(pct) {
    let g = 1;
    GRADE_SCALE.forEach((min, i) => { if (pct >= min - 1e-9) g = i + 2; });
    return g;
  }

  function newRun() {
    store.data.run = { round: 1, queue: TASKS.map(t => t.n), pos: 0, res: {}, startedAt: Date.now(), done: false };
    store.save();
  }

  function updateHeader() {
    const s = run() ? firstScore() : 0;
    scoreEl.textContent = s;
    scoreLabel.textContent = bodWord(s);
  }

  /* ---------- Povijest preglednika (tipka Natrag) ---------- */

  let inExam = false;
  function enterExam() {
    if (!inExam) {
      try { history.pushState({ ispit: 1 }, ''); } catch (e) { /* ništa */ }
      inExam = true;
    }
  }
  function leaveExam() {
    if (inExam) {
      inExam = false;
      try { history.back(); return; } catch (e) { /* ništa */ }
    }
    renderIntro();
  }
  window.addEventListener('popstate', () => {
    inExam = false;
    if (unlocked()) renderIntro();
  });
  try { if (history.state && history.state.ispit) history.replaceState(null, ''); } catch (e) { /* ništa */ }

  /* ---------- PIN ---------- */

  function unlocked() {
    try { return window.sessionStorage.getItem(PIN_SESSION) === PIN_HASH; } catch (e) { return pinOk; }
  }
  let pinOk = false;

  function renderPin(msg) {
    app.innerHTML = `
      <section class="pin-gate" aria-labelledby="pin-title">
        <span class="pin-lock" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7zm2 0h4V5a2 2 0 0 0-4 0z" fill="currentColor"/></svg></span>
        <h1 id="pin-title">Ispit je zaključan</h1>
        <p>Upiši PIN da otvoriš ispit.</p>
        <form id="pinForm" class="pin-form" novalidate>
          <label class="sr-only" for="pin">PIN</label>
          <input id="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" placeholder="PIN" enterkeyhint="go">
          <button class="btn primary" type="submit">Otključaj</button>
        </form>
        <p class="form-note" id="pinNote" role="alert">${msg ? esc(msg) : ''}</p>
        <p><a class="link-btn" href="./">‹ Natrag na kvizove</a></p>
      </section>`;
    const inp = document.getElementById('pin');
    if (inp) inp.focus({ preventScroll: true });
  }

  function tryPin() {
    const inp = document.getElementById('pin');
    const v = inp ? inp.value.trim() : '';
    if (!v) return;
    if (hashPin(v) === PIN_HASH) {
      pinOk = true;
      try { window.sessionStorage.setItem(PIN_SESSION, PIN_HASH); } catch (e) { /* ništa */ }
      renderIntro();
    } else {
      renderPin('Pogrešan PIN. Pokušaj ponovno.');
    }
  }

  /* ---------- Uvod ---------- */

  function examHeadHTML(showScore) {
    return `<div class="exam-head">${PART_IDS.map(pid => {
      const [a, b] = partRange(pid);
      const max = partMax(pid);
      const got = showScore ? firstScore(pid) : null;
      return `<div class="eh-row">
        <span class="eh-name">${esc(X.parts[pid].name)}<small>zadatci ${a}.–${b}.</small></span>
        <span class="eh-pts"><b>${got === null ? '___' : got}</b> / ${max}<small>bodovi</small></span>
      </div>`;
    }).join('')}</div>`;
  }

  function renderIntro() {
    if (!unlocked()) { renderPin(); return; }
    cur = null;
    updateHeader();
    const r = run();
    const rec = store.data.record;
    const doneCount = r ? TASKS.filter(t => resOf(t.n) && resOf(t.n).st === 'ok').length : 0;
    let buttons;
    let status = '';
    if (r && !r.done) {
      const left = r.queue.length - r.pos;
      status = `<p class="intro-status">Ispit je u tijeku: ${r.round === 1 ? '1. krug' : `${r.round}. krug (ponavljanje)`}, ${r.round === 1 ? `riješeno ${r.pos} od ${TASKS.length}` : `još ${left} ${zadatakWord(left)} za ponoviti`}.</p>`;
      buttons = `<button class="btn primary" type="button" data-action="continue">Nastavi ispit</button>
        <button class="btn secondary" type="button" data-action="restart">Kreni ispočetka</button>`;
    } else {
      buttons = `<button class="btn primary" type="button" data-action="start">${rec ? 'Riješi ispit ponovno' : 'Počni ispit'}</button>`;
    }
    const recLine = rec
      ? `<p class="intro-record">Zadnji put riješeno: prvi pokušaj <b>${rec.first}</b> / ${rec.max} ${bodWord(rec.max)}, sve točno u ${rec.rounds}. krugu.</p>`
      : '';

    app.innerHTML = `
      <section class="exam-intro" aria-labelledby="intro-title">
        <p class="home-nav"><a class="link-btn" href="./">‹ Naslovnica</a><span class="set-tag">Ispiti</span></p>
        <p class="cover-badge">${esc(X.grade)}</p>
        <h1 class="exam-title" id="intro-title">${esc(X.title)}</h1>
        <p class="intro-sub">${esc(X.scope)} Svi zadatci s ispita, složeni redom kao na papiru.</p>
        ${examHeadHTML(!!(r && r.round > 0 && Object.keys(r.res).length))}
        <ul class="rules">
          <li><b>1</b><span>Rješavaš ${TASKS.length} zadataka redom, kao na ispitu.</span></li>
          <li><b>2</b><span>Netočni zadatci vraćaju se na kraju kruga dok ih ne riješiš točno. Točni dijelovi ostaju upisani.</span></li>
          <li><b>3</b><span>Bodovi se broje iz prvog pokušaja. Ispit je riješen tek kad je sve točno.</span></li>
        </ul>
        ${status}${recLine}
        <div class="actions">${buttons}</div>
        <p class="intro-progress">Riješeno točno: ${doneCount} od ${TASKS.length}</p>
      </section>`;
    window.scrollTo(0, 0);
  }

  /* ---------- Zadatak ---------- */

  // cur = zadatak na ekranu: vrijednosti polja, rezultati provjere, aktivni dio na karti
  let cur = null;

  function startTask() {
    const r = run();
    if (!r || r.done) return renderIntro();
    if (r.pos >= r.queue.length) return endRound();
    const t = TASKS[r.queue[r.pos] - 1];
    const res = r.res[t.n] || {};
    const vals = Object.assign({}, res.locked || {});
    cur = { t, vals, locked: Object.assign({}, res.locked || {}), results: null, active: null };
    const firstPick = t.parts.find(p => p.kind === 'pick' && !cur.locked[p.id]);
    cur.active = firstPick ? firstPick.id : null;
    enterExam();
    renderTask();
    window.scrollTo(0, 0);
  }

  const isLocked = p => Object.prototype.hasOwnProperty.call(cur.locked, p.id);

  function pointsBox(t) {
    const r = run();
    const res = r.res[t.n];
    const got = cur.results && r.round === 1 && res ? res.first : null;
    return `<span class="pbox" title="Bodovi"><b>${t.max}</b><i>${got === null ? '' : got}</i></span>`;
  }

  function renderTask() {
    const t = cur.t;
    const r = run();
    const segs = TASKS.map(x => {
      const st = resOf(x.n) ? resOf(x.n).st : '';
      const cls = x.n === t.n && !cur.results ? 'cur' : st === 'ok' ? 'ok' : st === 'bad' ? 'bad' : '';
      return `<li class="${cls}"></li>`;
    }).join('');
    const okCount = TASKS.filter(x => resOf(x.n) && resOf(x.n).st === 'ok').length;
    const counter = r.round === 1
      ? `Zadatak ${r.pos + 1} od ${r.queue.length}`
      : `Ponavljanje: ${r.pos + 1} od ${r.queue.length}`;
    const roundLabel = r.round === 1 ? '1. krug' : `${r.round}. krug · ponavljanje`;

    app.innerHTML = `
      <section class="quiz exam-quiz">
        <div class="quiz-bar">
          <button class="link-btn" type="button" data-action="quit">Prekini</button>
          <div class="quiz-title"><span>${esc(X.title)}</span><b>${roundLabel}</b></div>
          <div class="quiz-score"><b>${firstScore()}</b><span>${bodWord(firstScore())}</span></div>
        </div>
        <div class="run" aria-hidden="true">
          <div class="runbar"><ol class="segments">${segs}</ol></div>
          <span class="runpct">${okCount}/${TASKS.length}</span>
        </div>
        <p class="counter"><span>${counter}</span><span class="part-tag">${esc(X.parts[t.part].name)}</span></p>
        <article class="card task" data-type="${t.type}">
          ${t.q ? `<p class="instr">${esc(t.instr)}</p>` : ''}
          ${bodyHTML(t)}
        </article>
        ${cur.results ? '' : actionsHTML(t)}
        <div id="feedback"></div>
      </section>`;
    if (t.type === 'map') drawMarks();
    if (!cur.results) updateReady();
  }

  function head(t, text) {
    return `<div class="task-head"><h2 class="q"><span class="qn">${t.n}.</span> ${esc(text)}</h2>${pointsBox(t)}</div>`;
  }

  function actionsHTML(t) {
    if (t.type === 'yn' || t.type === 'choice') return '';
    return `<div class="check-row">
      <p class="check-left" id="checkLeft" aria-live="polite"></p>
      <button class="btn primary" type="button" id="checkBtn" data-action="check" disabled>Provjeri</button>
    </div>`;
  }

  function bodyHTML(t) {
    switch (t.type) {
      case 'yn': return head(t, t.q) + ynButtons(t.parts[0], true);
      case 'text': return head(t, t.q) + textField(t.parts[0], 'Upiši odgovor');
      case 'choice': return head(t, t.q) + choiceHTML(t);
      case 'multi': return head(t, t.q) + multiHTML(t);
      case 'match': return head(t, t.instr) + matchHTML(t);
      case 'timeline': return head(t, t.instr) + timelineHTML(t);
      case 'source': return head(t, t.instr) + sourceHTML(t);
      case 'picture': return head(t, t.instr) + pictureHTML(t);
      case 'map': return head(t, t.instr) + mapHTML(t);
      default: return '';
    }
  }

  // stanje jednog dijela nakon provjere: '', 'is-ok', 'is-bad'
  function stateCls(p) {
    if (isLocked(p) && !cur.results) return 'is-ok locked';
    if (!cur.results) return '';
    return cur.results[p.id].ok ? 'is-ok' : 'is-bad';
  }

  function fixHTML(p) {
    if (!cur.results || cur.results[p.id].ok) return '';
    return `<span class="fix">${esc(cur.results[p.id].right)}</span>`;
  }

  const frozen = p => !!cur.results || isLocked(p);

  function ynButtons(p, big) {
    const v = cur.vals[p.id] || '';
    const done = frozen(p);
    const btn = val => {
      let cls = 'yn-btn';
      if (v === val) cls += ' on';
      if (cur.results || isLocked(p)) {
        if (val === p.a && (v === val || cur.results)) cls += ' right';
        else if (v === val) cls += ' wrong';
      }
      return `<button class="${cls}" type="button" data-yn="${p.id}" data-val="${val}" aria-pressed="${v === val}"${done ? ' disabled' : ''}>${val}</button>`;
    };
    return `<div class="yn${big ? ' big' : ''}" role="group" aria-label="DA ili NE">${btn('DA')}${btn('NE')}</div>`;
  }

  function textField(p, placeholder) {
    const v = cur.vals[p.id] || '';
    return `<div class="field ${stateCls(p)}">
      <input class="tinput" type="text" data-pid="${p.id}" value="${esc(v)}" placeholder="${esc(placeholder)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next"${frozen(p) ? ' readonly' : ''} aria-label="${esc(placeholder)}">
      ${fixHTML(p)}
    </div>`;
  }

  function choiceHTML(t) {
    const p = t.parts[0];
    const v = cur.vals[p.id];
    const opts = t.opts.map((o, i) => {
      let cls = 'opt';
      if (cur.results) {
        if (i === t.a) cls += ' right';
        else if (i === v) cls += ' wrong';
      }
      return `<button class="${cls}" type="button" data-choice="${i}"${cur.results ? ' disabled' : ''}><span class="key" aria-hidden="true">${LETTERS[i]}</span><span>${esc(o)}</span></button>`;
    }).join('');
    return `<div class="options" role="group" aria-label="Ponuđeni odgovori">${opts}</div>`;
  }

  function multiHTML(t) {
    const p = t.parts[0];
    const v = cur.vals[p.id] || [];
    const opts = t.opts.map((o, i) => {
      let cls = 'opt';
      const on = v.includes(i);
      if (on && !cur.results) cls += ' on';
      if (cur.results) {
        if (t.a.includes(i)) cls += on ? ' right' : ' missed';
        else if (on) cls += ' wrong';
      }
      return `<button class="${cls}" type="button" data-multi="${i}" aria-pressed="${on}"${cur.results ? ' disabled' : ''}><span class="key" aria-hidden="true">${LETTERS[i]}</span><span>${esc(o)}</span></button>`;
    }).join('');
    return `<p class="multi-note">Odaberi točno dva odgovora.</p><div class="options short" role="group" aria-label="Ponuđeni odgovori">${opts}</div>`;
  }

  function selectHTML(p, options, cls, label) {
    const v = cur.vals[p.id] || '';
    const opts = [`<option value="">${cls === 'tl-sel' ? '?' : 'odaberi…'}</option>`]
      .concat(options.map(o => `<option value="${esc(o.v)}"${o.v === v ? ' selected' : ''}>${esc(o.t)}</option>`)).join('');
    return `<select class="${cls}" data-pid="${p.id}" aria-label="${esc(label)}"${frozen(p) ? ' disabled' : ''}>${opts}</select>`;
  }

  function matchHTML(t) {
    const chips = t.list.map(x => `<li>${esc(x)}</li>`).join('');
    const options = t.list.map(x => ({ v: x, t: x }));
    const rows = t.rows.map((row, k) => {
      const p = t.parts[k];
      return `<div class="mrow ${stateCls(p)}">
        <span class="mdesc">${esc(row[0])}</span>
        <span class="mans">${selectHTML(p, options, 'msel', row[0])}${fixHTML(p)}</span>
      </div>`;
    }).join('');
    return `<ul class="chips" aria-label="Popis">${chips}</ul><div class="mtable">${rows}</div>`;
  }

  /* Crta vremena */
  const TL_FROM = 780;
  const TL_TO = 1130;
  const tlX = y => 4 + ((y - TL_FROM) / (TL_TO - TL_FROM)) * 92;

  function timelineHTML(t) {
    const showYears = !!cur.results;
    const events = t.events.map((e, i) => `<li><b>${i + 1}</b><span>${esc(e[0])}${showYears ? ` <em class="yr">${esc(e[1])}</em>` : ''}</span></li>`).join('');
    const ticks = [800, 850, 900, 950, 1000, 1050, 1100].map(y => `<span class="tl-tick" style="left:${tlX(y)}%">${y}.</span>`).join('');
    const n = t.boxes.length;
    const boxPct = k => 10 + (k * 80) / (n - 1);
    const lines = t.boxes.map((b, k) => `<line x1="${tlX(b[0]) * 10}" y1="0" x2="${boxPct(k) * 10}" y2="100" />`).join('');
    const dots = t.boxes.map(b => `<span class="tl-dot" style="left:${tlX(b[0])}%"></span>`).join('');
    const options = t.events.map((_, i) => ({ v: String(i + 1), t: String(i + 1) }));
    const boxes = t.boxes.map((b, k) => {
      const p = t.parts[k];
      return `<span class="tl-box ${stateCls(p)}" style="left:${boxPct(k)}%">${selectHTML(p, options, 'tl-sel', `Pravokutnik ${k + 1}`)}${fixHTML(p)}</span>`;
    }).join('');
    return `<ol class="tl-events">${events}</ol>
      <div class="tl" role="group" aria-label="Crta vremena">
        <div class="tl-bar">${ticks}${dots}</div>
        <svg class="tl-lines" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
        <div class="tl-boxes">${boxes}</div>
      </div>`;
  }

  /* Pitanja A, B, C… ispod teksta, slike ili zemljovida */
  function subsHTML(t, skip) {
    const out = [];
    const seen = new Set();
    t.parts.forEach(p => {
      const s = p.sub;
      if (!s || seen.has(s.l) || (skip && skip(p))) return;
      seen.add(s.l);
      const same = t.parts.filter(x => x.sub === s);
      let inner;
      if (s.pool) inner = `<div class="pool">${same.map((x, k) => textField(x, `${k + 1}. odgovor`)).join('')}</div>`;
      else if (s.yn) inner = ynButtons(p, false);
      else if (s.pick) inner = pickHTML(p);
      else inner = textField(p, 'Upiši odgovor');
      const pts = same.length > 1 ? `<small class="sq-pts">${same.length} boda</small>` : '';
      const active = s.pick && cur.active === p.id && !cur.results ? ' active' : '';
      out.push(`<div class="sq${s.pick ? ' sq-pick' : ''}${active}" data-sub="${p.id}">
        <p class="sq-q"><b>${s.l}</b><span>${esc(s.q)}${pts}</span></p>
        ${inner}
      </div>`);
    });
    return `<div class="subs">${out.join('')}</div>`;
  }

  function sourceHTML(t) {
    return `<figure class="source">
      <figcaption>${esc(t.cite)}</figcaption>
      <blockquote>${esc(t.text).replace(/xxxxxxx/g, '<mark>xxxxxxx</mark>')}</blockquote>
    </figure>${subsHTML(t)}`;
  }

  function pictureHTML(t) {
    const wide = t.w > t.h;
    return `<figure class="picture${wide ? ' wide' : ''}">
      <img src="${esc(t.img)}" alt="${esc(t.alt)}" width="${t.w}" height="${t.h}" loading="lazy">
    </figure>${subsHTML(t)}`;
  }

  /* Zemljovid */
  const pickList = type => Object.entries(MAP[type]).map(([id, o]) => ({ v: id, t: o.name }))
    .sort((a, b) => a.t.localeCompare(b.t, 'hr'));
  const placeName = (type, id) => (MAP[type][id] ? MAP[type][id].name : id);

  function pickHTML(p) {
    const type = p.sub.pick;
    const label = type === 'city' ? 'Odaberi grad' : type === 'island' ? 'Odaberi otok' : 'Odaberi pravokutnik';
    return `<div class="field ${stateCls(p)}">${selectHTML(p, pickList(type), 'psel', label)}${fixHTML(p)}</div>`;
  }

  function mapHTML(t) {
    const typed = t.parts.filter(p => p.kind === 'text');
    const hint = cur.results ? 'Tvoje oznake su plave ili crvene, točne su zelene.' : 'Dodirni mjesto na karti ili ga odaberi s popisa ispod.';
    return `${typed.length ? subsHTML(t, p => p.kind !== 'text') : ''}
      <div class="map-tools">
        <p class="map-hint" id="mapHint">${hint}</p>
        <button class="link-btn" type="button" data-action="zoom" aria-pressed="false">Povećaj kartu</button>
      </div>
      <div class="map-frame" id="mapFrame">
        <div class="map-inner" id="mapInner">
          <img src="${esc(MAP.img)}" alt="Zemljovid Hrvatske u srednjem vijeku s gradovima, rijekama i kneževinama označenim brojevima 1 i 2" width="${MAP.w}" height="${MAP.h}">
          <svg class="map-svg" id="mapSvg" viewBox="0 0 ${MAP.w} ${MAP.h}" aria-hidden="true"></svg>
        </div>
      </div>
      ${subsHTML(t, p => p.kind === 'text')}`;
  }

  function bbox(type, id) {
    const o = MAP[type][id];
    if (!o) return null;
    if (type === 'city') {
      const [dx, dy] = o.dot;
      const [x1, y1, x2, y2] = o.label;
      return { x1: Math.min(dx - 10, x1), y1: Math.min(dy - 10, y1), x2: Math.max(dx + 10, x2), y2: Math.max(dy + 10, y2) };
    }
    if (type === 'box') { const [x1, y1, x2, y2] = o.rect; return { x1, y1, x2, y2 }; }
    const [cx, cy] = o.c;
    const [rx, ry] = o.r;
    return { x1: cx - rx, y1: cy - ry, x2: cx + rx, y2: cy + ry };
  }

  function markSVG(mark, type, id, tone, letter) {
    const b = bbox(type, id);
    if (!b) return '';
    const cx = (b.x1 + b.x2) / 2;
    const cy = (b.y1 + b.y2) / 2;
    let shape = '';
    let tag = [b.x2 + 6, b.y1 - 6];
    if (type === 'island') {
      const o = MAP.island[id];
      shape = `<ellipse cx="${o.c[0]}" cy="${o.c[1]}" rx="${o.r[0] + 12}" ry="${o.r[1] + 12}" transform="rotate(${o.rot} ${o.c[0]} ${o.c[1]})"/>`;
      tag = [o.c[0] + o.r[0] + 8, o.c[1] - o.r[1]];
    } else if (mark === 'circle') {
      shape = `<ellipse cx="${cx}" cy="${cy}" rx="${(b.x2 - b.x1) / 2 + 16}" ry="${(b.y2 - b.y1) / 2 + 12}"/>`;
    } else if (mark === 'cross') {
      shape = `<path d="M${b.x1 - 8} ${b.y1 - 8} L${b.x2 + 8} ${b.y2 + 8} M${b.x2 + 8} ${b.y1 - 8} L${b.x1 - 8} ${b.y2 + 8}"/>`;
    } else if (mark === 'underline') {
      shape = `<path d="M${b.x1 - 6} ${b.y2 + 9} H${b.x2 + 6}"/>`;
    } else if (mark === 'arrow') {
      const y = MAP.city[id].dot[1];
      const x = b.x2 + 10;
      shape = `<path d="M${x + 90} ${y} H${x + 4} M${x + 26} ${y - 16} L${x + 4} ${y} L${x + 26} ${y + 16}"/>`;
      tag = [x + 92, y - 26];
    } else if (mark === 'boxX') {
      shape = `<path d="M${b.x1 + 16} ${b.y1 + 16} L${b.x2 - 16} ${b.y2 - 16} M${b.x2 - 16} ${b.y1 + 16} L${b.x1 + 16} ${b.y2 - 16}"/>`;
      tag = [b.x2 + 8, b.y1 + 4];
    }
    const label = letter
      ? `<g class="mtag"><circle cx="${tag[0] + 14}" cy="${tag[1] + 12}" r="17"/><text x="${tag[0] + 14}" y="${tag[1] + 19}" text-anchor="middle">${letter}</text></g>`
      : '';
    return `<g class="mk ${tone}">${shape}${label}</g>`;
  }

  function drawMarks() {
    const svg = document.getElementById('mapSvg');
    if (!svg) return;
    const parts = cur.t.parts.filter(p => p.kind === 'pick');
    let html = '';
    parts.forEach(p => {
      const v = cur.vals[p.id];
      const s = p.sub;
      if (cur.results) {
        const ok = cur.results[p.id].ok;
        if (v) html += markSVG(s.mark, s.pick, v, ok ? 'good' : 'badm', s.l);
        if (!ok) html += markSVG(s.mark, s.pick, p.a, 'want', s.l);
      } else if (v) {
        html += markSVG(s.mark, s.pick, v, isLocked(p) ? 'good' : 'pen', s.l);
      }
    });
    svg.innerHTML = html;
  }

  function setActive(pid) {
    cur.active = pid;
    app.querySelectorAll('.sq-pick').forEach(el => el.classList.toggle('active', el.dataset.sub === pid));
    const hint = document.getElementById('mapHint');
    const p = cur.t.parts.find(x => x.id === pid);
    if (hint && p) {
      const what = p.sub.pick === 'city' ? 'grad' : p.sub.pick === 'island' ? 'otok' : 'pravokutnik';
      hint.innerHTML = `Dodirni ${what} na karti za pitanje <b>${p.sub.l}</b> ili ga odaberi s popisa.`;
    }
  }

  function mapTap(ev) {
    if (!cur || cur.results || !cur.active) return;
    const p = cur.t.parts.find(x => x.id === cur.active);
    if (!p || isLocked(p)) return;
    const inner = document.getElementById('mapInner');
    const rect = inner.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * MAP.w;
    const y = ((ev.clientY - rect.top) / rect.height) * MAP.h;
    const type = p.sub.pick;
    let bestId = null;
    let bestD = Infinity;
    Object.keys(MAP[type]).forEach(id => {
      const b = bbox(type, id);
      const dx = Math.max(b.x1 - x, 0, x - b.x2);
      const dy = Math.max(b.y1 - y, 0, y - b.y2);
      const d = Math.hypot(dx, dy);
      if (d < bestD) { bestD = d; bestId = id; }
    });
    // dodir mora biti blizu mjesta; na malom ekranu dopušta se veća udaljenost
    const limit = Math.max(40, (28 / rect.width) * MAP.w);
    if (!bestId || bestD > limit) return;
    cur.vals[p.id] = bestId;
    const sel = app.querySelector(`select[data-pid="${p.id}"]`);
    if (sel) sel.value = bestId;
    drawMarks();
    updateReady();
    const nextPick = cur.t.parts.find(q => q.kind === 'pick' && !isLocked(q) && !cur.vals[q.id]);
    if (nextPick) setActive(nextPick.id);
  }

  /* ---------- Odgovaranje ---------- */

  function filled(p) {
    const v = cur.vals[p.id];
    if (p.kind === 'multi') return Array.isArray(v) && v.length === 2;
    return v !== undefined && String(v).trim() !== '';
  }

  function updateReady() {
    const open = cur.t.parts.filter(p => !isLocked(p));
    const done = open.filter(filled).length;
    const btn = document.getElementById('checkBtn');
    const left = document.getElementById('checkLeft');
    if (btn) btn.disabled = done !== open.length;
    if (left) {
      if (cur.t.type === 'multi') left.textContent = `Odabrano ${(cur.vals.p || []).length} od 2`;
      else if (open.length <= 1) left.textContent = '';
      else left.textContent = done === open.length ? 'Sve je popunjeno.' : `Popunjeno ${done} od ${open.length}`;
    }
  }

  function grade() {
    const t = cur.t;
    const out = {};
    const pools = {};
    t.parts.forEach(p => {
      const v = cur.vals[p.id];
      if (p.kind === 'pool') { (pools[p.sub.l] = pools[p.sub.l] || []).push(p); return; }
      if (isLocked(p)) { out[p.id] = { ok: true, earned: p.pts }; return; }
      let ok = false;
      let earned = 0;
      let right = '';
      if (p.kind === 'yn') { ok = v === p.a; right = p.a; }
      else if (p.kind === 'text') { ok = textOk(v || '', p.spec); right = p.spec.a; }
      else if (p.kind === 'sel') { ok = v === p.a; right = p.a; }
      else if (p.kind === 'pick') { ok = v === p.a; right = placeName(p.sub.pick, p.a); }
      else if (p.kind === 'choice') { ok = v === t.a; right = `${LETTERS[t.a]} – ${t.opts[t.a]}`; }
      else if (p.kind === 'multi') {
        const sel = Array.isArray(v) ? v : [];
        earned = sel.filter(i => t.a.includes(i)).length;
        ok = earned === t.a.length && sel.length === t.a.length;
        right = t.a.map(i => `${LETTERS[i]} – ${t.opts[i]}`).join(', ');
        out[p.id] = { ok, earned, right };
        return;
      }
      out[p.id] = { ok, earned: ok ? p.pts : 0, right };
    });
    // Odgovori iz popisa (npr. dva prava): svaki upisani odgovor mora biti drugi.
    Object.values(pools).forEach(ps => {
      const pool = ps[0].sub.pool;
      const used = new Set();
      ps.filter(isLocked).forEach(p => {
        const k = pool.findIndex((it, i) => !used.has(i) && textOk(cur.vals[p.id] || '', it));
        if (k >= 0) used.add(k);
        out[p.id] = { ok: true, earned: p.pts };
      });
      ps.filter(p => !isLocked(p)).forEach(p => {
        const k = pool.findIndex((it, i) => !used.has(i) && textOk(cur.vals[p.id] || '', it));
        if (k >= 0) { used.add(k); out[p.id] = { ok: true, earned: p.pts }; }
        else out[p.id] = { ok: false, earned: 0, right: '' };
      });
      const free = pool.filter((_, i) => !used.has(i)).map(it => it.a);
      ps.forEach(p => {
        if (!out[p.id].ok) out[p.id].right = free.length > 1 ? `npr. ${free[0]}` : (free[0] || pool[0].a);
      });
    });
    return out;
  }

  function check() {
    if (!cur || cur.results) return;
    const t = cur.t;
    const open = t.parts.filter(p => !isLocked(p));
    if (!open.every(filled)) { updateReady(); return; }
    const results = grade();
    cur.results = results;
    const r = run();
    const res = r.res[t.n] || { locked: {} };
    const allOk = t.parts.every(p => results[p.id].ok);
    if (res.first === undefined || res.first === null) {
      res.first = t.parts.reduce((s, p) => s + (results[p.id].earned || 0), 0);
      res.firstOk = allOk;
    }
    res.locked = res.locked || {};
    t.parts.forEach(p => { if (results[p.id].ok && p.kind !== 'multi' && p.kind !== 'choice' && t.type !== 'yn') res.locked[p.id] = cur.vals[p.id]; });
    res.st = allOk ? 'ok' : 'bad';
    res.tries = (res.tries || 0) + 1;
    r.res[t.n] = res;
    store.save();
    updateHeader();

    renderTask();
    const okParts = t.parts.filter(p => results[p.id].ok).length;
    const tone = allOk ? 'ok' : okParts === 0 ? 'bad' : 'mid';
    let verdict = allOk ? 'Točno!' : t.parts.length > 1 ? `Točno ${okParts} od ${t.parts.length}` : 'Nije točno.';
    if (t.type === 'multi' && !allOk) verdict = results.p.earned ? 'Jedan od dva je točan.' : 'Nije točno.';
    let pts = '';
    if (r.round === 1 && res.tries === 1) pts = `<span class="pts">${res.first} / ${t.max} ${bodWord(t.max)}</span>`;
    let body = '';
    if (!allOk) {
      if (t.type === 'yn' || t.type === 'text' || t.type === 'choice' || t.type === 'multi') {
        body += `<p>Točan odgovor: <b>${esc(results.p.right)}</b>.</p>`;
      } else if (t.type === 'map') {
        body += '<p>Netočne oznake su crvene, a zelene pokazuju gdje je točno.</p>';
      } else {
        body += '<p>Netočno je označeno crveno, a pokraj piše točan odgovor.</p>';
      }
      body += `<p class="again">Ovaj zadatak vraća se na kraju kruga.${t.parts.length > 1 ? ' Točni dijelovi ostat će upisani.' : ''}</p>`;
    }
    if (t.e) body += `<p>${esc(t.e)}</p>`;
    const last = r.pos >= r.queue.length - 1;
    const box = document.getElementById('feedback');
    box.innerHTML = `<div class="feedback ${tone}" role="status">
      <p class="verdict">${verdict}${pts}</p>
      ${body}
      <button class="btn primary" type="button" data-action="next">${last ? 'Završi krug' : 'Dalje'}</button>
    </div>`;
    const nb = box.querySelector('[data-action="next"]');
    nb.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  function next() {
    if (!cur || !cur.results) return;
    const r = run();
    r.pos++;
    store.save();
    if (r.pos >= r.queue.length) endRound();
    else startTask();
  }

  /* ---------- Kraj kruga i rezultat ---------- */

  function endRound() {
    const r = run();
    const bad = TASKS.filter(t => !resOf(t.n) || resOf(t.n).st !== 'ok');
    cur = null;
    if (!bad.length) {
      r.done = true;
      r.finishedAt = Date.now();
      const rec = { first: firstScore(), max: TOTAL_MAX, rounds: r.round, at: r.finishedAt };
      PART_IDS.forEach(pid => { rec[pid] = firstScore(pid); });
      store.data.record = rec;
      store.save();
      renderResult();
      return;
    }
    const finished = r.round;
    r.round++;
    r.queue = bad.map(t => t.n);
    r.pos = 0;
    store.save();
    renderRound(finished, bad);
  }

  function shortQ(t) {
    if (t.q) return t.q;
    if (t.type === 'match') return t.rows.map(r => r[0]).join(', ');
    if (t.type === 'timeline') return 'Crta vremena';
    if (t.type === 'source') return 'Povijesni tekst';
    if (t.type === 'picture') return 'Pitanja uz sliku';
    if (t.type === 'map') return 'Zemljovid';
    return '';
  }

  function renderRound(finished, bad) {
    updateHeader();
    const ok = TASKS.length - bad.length;
    app.innerHTML = `
      <section class="results round-end">
        <h1>${finished}. krug je gotov</h1>
        <p class="sub">Točno riješeno: ${ok} od ${TASKS.length} ${zadatakWord(TASKS.length)}.</p>
        <p class="score-line">Još <b>${bad.length}</b> ${zadatakWord(bad.length)} za ponoviti</p>
        <div class="notices"><p class="notice">Netočni zadatci sada idu ponovno. Točni dijelovi su već upisani, popravljaš samo ono što je bilo krivo.</p></div>
        <div class="actions">
          <button class="btn primary" type="button" data-action="continue">Ponovi netočne</button>
          <button class="btn secondary" type="button" data-action="quit">Pauza</button>
        </div>
        <section class="review" aria-labelledby="rev-r">
          <h2 id="rev-r">Za ponoviti</h2>
          <ul>${bad.map(t => `<li><p class="rq">${t.n}. ${esc(shortQ(t))}</p></li>`).join('')}</ul>
        </section>
      </section>`;
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  function answerText(t) {
    if (t.type === 'yn') return t.a;
    if (t.type === 'text') return t.a;
    if (t.type === 'choice') return `${LETTERS[t.a]} – ${t.opts[t.a]}`;
    if (t.type === 'multi') return t.a.map(i => `${LETTERS[i]} – ${t.opts[i]}`).join(', ');
    if (t.type === 'match') return t.rows.map(r => `${r[0]}: ${r[1]}`).join('; ');
    if (t.type === 'timeline') return t.boxes.map(b => `${b[1]} (${t.events[b[1] - 1][1]})`).join(' → ');
    return t.subs.map(s => {
      let a;
      if (s.pool) a = s.pool.map(it => it.a).join(' / ');
      else if (s.yn) a = s.yn;
      else if (s.pick) a = placeName(s.pick, s.a);
      else a = s.a;
      return `${s.l}: ${a}`;
    }).join('; ');
  }

  function renderResult() {
    updateHeader();
    const r = run();
    const rec = store.data.record;
    const rows = PART_IDS.map(pid => {
      const max = partMax(pid);
      const got = rec[pid];
      const g = gradeOf(got / max);
      return `<div class="eh-row">
        <span class="eh-name">${esc(X.parts[pid].name)}<small>${Math.round((got / max) * 100)} %</small></span>
        <span class="eh-pts"><b>${got}</b> / ${max}<small>okvirna ocjena <strong>${g}</strong></small></span>
      </div>`;
    }).join('');
    const totalPct = rec.first / rec.max;
    const g = gradeOf(totalPct);
    const missed = TASKS.filter(t => resOf(t.n) && !resOf(t.n).firstOk);
    const review = missed.length
      ? `<section class="review" aria-labelledby="rev-f">
          <h2 id="rev-f">Prvi put nije bilo točno</h2>
          <ul>${missed.map(t => `<li>
            <p class="rq">${t.n}. ${esc(shortQ(t))}</p>
            <p class="ra">Točno: <span class="right">${esc(answerText(t))}</span></p>
          </li>`).join('')}</ul>
        </section>`
      : '<p class="perfect">Sve točno iz prvog pokušaja!</p>';

    app.innerHTML = `
      <section class="results exam-result">
        <h1>Ispit riješen!</h1>
        <p class="sub">Svih ${TASKS.length} zadataka je točno${r.round > 1 ? `, u ${r.round}. krugu` : ' iz prvog kruga'}.</p>
        <p class="score-line">Prvi pokušaj: <b>${rec.first}</b> / ${rec.max} ${bodWord(rec.max)} (${Math.round(totalPct * 100)} %)</p>
        <p class="grade-big"><span>okvirna ocjena</span><b>${g}</b><span>${RANKS[g - 1]}</span></p>
        <div class="exam-head">${rows}</div>
        <p class="grade-note">Okvirna ocjena: 50 % = 2, 63 % = 3, 76 % = 4, 89 % = 5. U školi ljestvica može biti drukčija.</p>
        <div class="actions">
          <button class="btn primary" type="button" data-action="start">Riješi ponovno</button>
          <a class="btn secondary" href="./">Natrag na kvizove</a>
        </div>
        ${review}
      </section>`;
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  /* ---------- Događaji ---------- */

  document.addEventListener('click', e => {
    const yn = e.target.closest('[data-yn]');
    if (yn && cur && !cur.results && !yn.disabled) {
      const p = cur.t.parts.find(x => x.id === yn.dataset.yn);
      cur.vals[p.id] = yn.dataset.val;
      if (cur.t.type === 'yn') { check(); return; }
      yn.parentElement.querySelectorAll('[data-yn]').forEach(b => {
        const on = b === yn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      updateReady();
      return;
    }
    const ch = e.target.closest('[data-choice]');
    if (ch && cur && !cur.results && !ch.disabled) {
      cur.vals.p = Number(ch.dataset.choice);
      check();
      return;
    }
    const mu = e.target.closest('[data-multi]');
    if (mu && cur && !cur.results && !mu.disabled) {
      const i = Number(mu.dataset.multi);
      let v = (cur.vals.p || []).slice();
      if (v.includes(i)) v = v.filter(x => x !== i);
      else { v.push(i); if (v.length > 2) v.shift(); }
      cur.vals.p = v;
      app.querySelectorAll('[data-multi]').forEach(b => {
        const on = v.includes(Number(b.dataset.multi));
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      updateReady();
      return;
    }
    if (cur && !cur.results && e.target.closest('#mapInner')) { mapTap(e); return; }
    const sub = e.target.closest('.sq-pick');
    if (sub && cur && !cur.results) setActive(sub.dataset.sub);

    const t = e.target.closest('[data-action]');
    if (!t || t.disabled) return;
    switch (t.dataset.action) {
      case 'start': newRun(); startTask(); break;
      case 'restart':
        if (window.confirm('Krenuti ispočetka? Napredak ovog ispita bit će izbrisan.')) { newRun(); startTask(); }
        break;
      case 'continue': startTask(); break;
      case 'check': check(); break;
      case 'next': next(); break;
      case 'quit': leaveExam(); break;
      case 'zoom': {
        const f = document.getElementById('mapFrame');
        const on = f.classList.toggle('zoomed');
        t.setAttribute('aria-pressed', String(on));
        t.textContent = on ? 'Smanji kartu' : 'Povećaj kartu';
        break;
      }
      case 'reset':
        if (window.confirm('Izbrisati napredak i rezultat ovog ispita?')) {
          store.data = { run: null, record: null };
          store.save();
          leaveExam();
          renderIntro();
        }
        break;
      default: break;
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id === 'pinForm') { e.preventDefault(); tryPin(); }
  });

  document.addEventListener('input', e => {
    if (!cur || cur.results) return;
    const pid = e.target.dataset && e.target.dataset.pid;
    if (!pid) return;
    cur.vals[pid] = e.target.value;
    if (e.target.tagName === 'SELECT') {
      const p = cur.t.parts.find(x => x.id === pid);
      if (p && p.kind === 'pick') {
        drawMarks();
        setActive(pid);
      }
    }
    updateReady();
  });

  document.addEventListener('change', e => {
    if (!cur || cur.results) return;
    const pid = e.target.dataset && e.target.dataset.pid;
    if (!pid || e.target.tagName !== 'SELECT') return;
    cur.vals[pid] = e.target.value;
    const p = cur.t.parts.find(x => x.id === pid);
    if (p && p.kind === 'pick') drawMarks();
    updateReady();
  });

  document.addEventListener('focusin', e => {
    if (!cur || cur.results) return;
    const sub = e.target.closest && e.target.closest('.sq-pick');
    if (sub) setActive(sub.dataset.sub);
  });

  // Enter u polju skače na sljedeće prazno polje, a kad je sve popunjeno, provjerava.
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !cur || cur.results) return;
    if (!e.target.classList || !e.target.classList.contains('tinput')) return;
    e.preventDefault();
    const inputs = Array.from(app.querySelectorAll('.tinput:not([readonly])'));
    const i = inputs.indexOf(e.target);
    const nextEmpty = inputs.slice(i + 1).concat(inputs.slice(0, i)).find(x => !x.value.trim());
    if (nextEmpty) nextEmpty.focus();
    else {
      const btn = document.getElementById('checkBtn');
      if (btn && !btn.disabled) check();
    }
  });

  /* ---------- Pokretanje ---------- */

  store.load();
  updateHeader();
  if (unlocked()) renderIntro();
  else renderPin();
})();
