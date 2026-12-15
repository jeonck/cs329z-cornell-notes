(function () {
  'use strict';
  const KEY = 'cs329z-cornell-v1';
  const SLIDE_BASE = 'https://web.stanford.edu/class/cs329z/slides/';
  const VIDEO_BASE = 'https://youtu.be/';

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const state = Object.assign({ ratings: {}, predict: {}, calib: {}, explain: {}, mysum: {}, cover: false }, load());
  if (!state.lang) state.lang = (navigator.language || 'en').toLowerCase().startsWith('ko') ? 'ko' : 'en';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ } };

  const revealed = new Set();      // per-session reveals while covered
  const openSummary = new Set();

  const L = (o) => (o ? (o[state.lang] || o.en) : '');
  const U = (k) => L(UI[k]);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const units = UNITS.slice().sort((a, b) => a.n - b.n);
  const byId = Object.fromEntries(units.map((u) => [u.id, u]));
  const modById = Object.fromEntries(MODULES.map((m) => [m.id, m]));

  function fmtDate(iso) {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString(state.lang === 'ko' ? 'ko-KR' : 'en-US', { month: 'short', day: 'numeric', weekday: 'short' });
  }

  function counts(filter) {
    const c = { know: 0, unsure: 0, dont: 0, total: 0 };
    units.filter(filter || (() => true)).forEach((u) => u.rows.forEach((_, i) => {
      c.total++; const r = state.ratings[u.id + ':' + i]; if (r) c[r]++;
    }));
    c.unrated = c.total - c.know - c.unsure - c.dont;
    return c;
  }

  function bar(c) {
    const pct = (n) => (c.total ? (100 * n / c.total) : 0).toFixed(2) + '%';
    return `<div class="bar" role="img" aria-label="${U('know')} ${c.know}, ${U('unsure')} ${c.unsure}, ${U('dont')} ${c.dont}, ${U('unrated')} ${c.unrated}">
      <span class="b-know" style="width:${pct(c.know)}"></span><span class="b-unsure" style="width:${pct(c.unsure)}"></span><span class="b-dont" style="width:${pct(c.dont)}"></span></div>`;
  }

  /* ---------- header & static texts ---------- */
  function renderChrome() {
    document.documentElement.lang = state.lang;
    document.title = U('siteTitle');
    $('#site-title').textContent = U('siteTitle');
    $('#site-sub').textContent = U('siteSub');
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    const cov = $('#cover-toggle');
    cov.setAttribute('aria-pressed', String(state.cover));
    $('#cover-label').textContent = U('coverOn');
    document.body.classList.toggle('covering', state.cover);
    $('#btn-export').textContent = U('export');
    $('#btn-import-label').textContent = U('import');
    $('#btn-reset').textContent = U('reset');
    $('#footer-text').textContent = U('footer');
    $('#toc-title').textContent = U('toc');
  }

  function renderHow() {
    $('#how').innerHTML = `<h2>${U('howTitle')}</h2><ol class="how">${UI.how.map((h) => `<li>${L(h)}</li>`).join('')}</ol><p class="muted">${U('saved')}</p>`;
  }

  function renderToc() {
    $('#toc').innerHTML = MODULES.map((m) => {
      const us = units.filter((u) => u.module === m.id);
      return `<div class="toc-group"><div class="toc-mod" style="--mc:${m.color}">${L(m.title)}</div>${us.map((u) => {
        const c = counts((x) => x.id === u.id);
        const done = c.total ? Math.round(100 * (c.total - c.unrated) / c.total) : 0;
        return `<a href="#${u.id}" class="toc-item"><span class="toc-n">${u.n}</span><span class="toc-t">${esc(L(u.title))}</span><span class="toc-p" title="${done}% ${U('rated')}" style="--p:${done}%"></span></a>`;
      }).join('')}</div>`;
    }).join('');
  }

  function renderDashboard() {
    const c = counts();
    const queue = [];
    units.forEach((u) => u.rows.forEach((r, i) => {
      const v = state.ratings[u.id + ':' + i];
      if (v === 'dont' || v === 'unsure') queue.push({ u, r, i, v });
    }));
    queue.sort((a, b) => (a.v === b.v ? a.u.n - b.u.n : a.v === 'dont' ? -1 : 1));
    $('#dashboard').innerHTML = `
      <h2>${U('dashboard')}</h2>
      <div class="stats">
        <div class="stat s-know"><b>${c.know}</b><span>${U('know')}</span></div>
        <div class="stat s-unsure"><b>${c.unsure}</b><span>${U('unsure')}</span></div>
        <div class="stat s-dont"><b>${c.dont}</b><span>${U('dont')}</span></div>
        <div class="stat"><b>${c.unrated}</b><span>${U('unrated')}</span></div>
      </div>
      ${bar(c)}
      <div class="mod-bars">${MODULES.map((m) => { const mc = counts((u) => u.module === m.id); return `<div class="mod-bar"><span class="mod-name" style="--mc:${m.color}">${L(m.title)}</span>${bar(mc)}</div>`; }).join('')}</div>
      <h3>${U('reviewQueue')} <span class="muted">(${queue.length})</span></h3>
      ${queue.length ? `<ul class="queue">${queue.map((q) => `<li><span class="chip c-${q.v}">${U(q.v)}</span> <a href="#${q.u.id}-r${q.i}">${q.u.n}. ${L(q.r.cue)}</a></li>`).join('')}</ul>` : `<p class="muted">${U('reviewEmpty')}</p>`}`;
  }

  function renderMap() {
    const head = units.map((u) => `<th scope="col"><a href="#${u.id}" title="${esc(L(u.title))}" style="--mc:${modById[u.module].color}">${u.n}</a></th>`).join('');
    const rows = THREADS.map((t) => `<tr><th scope="row"><b>${L(t.title)}</b><small>${L(t.desc)}</small></th>${units.map((u) => {
      const role = t.units[u.id];
      return role ? `<td><a class="dot" href="#${u.id}" style="--mc:${modById[u.module].color}" title="${esc(u.n + '. ' + L(u.title) + ' — ' + L(role))}" aria-label="${esc(u.n + '. ' + L(role))}"></a></td>` : '<td></td>';
    }).join('')}</tr>`).join('');
    $('#map').innerHTML = `<h2>${U('mapTitle')}</h2><p class="muted">${U('mapSub')}</p>
      <div class="map-wrap"><table class="map"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>
      <div class="legend">${MODULES.map((m) => `<span style="--mc:${m.color}">${L(m.title)}</span>`).join('')}</div>`;
  }

  function srcBadge(u) {
    const k = u.source === 'slides' ? 'srcSlides' : u.source === 'secondary' ? 'srcSecondary' : 'srcDerived';
    return `<span class="badge b-${u.source}">${U(k)}</span>`;
  }

  function renderUnit(u) {
    const m = modById[u.module];
    const kind = u.kind === 'guest' ? `<span class="badge">${U('guest')}</span>` : u.kind === 'chat' ? `<span class="badge">${U('chat')}</span>` : '';
    const slides = u.slides ? `<a href="${SLIDE_BASE + u.slides}" target="_blank" rel="noopener">${U('slides')} ↗</a>` : `<span class="muted">${U('noSlides')}</span>`;
    const calib = state.calib[u.id];
    const predict = u.predict.map((p, i) => {
      const k = u.id + ':' + i;
      return `<li><label for="p-${k}">${L(p)}</label><textarea id="p-${k}" data-store="predict" data-key="${k}" rows="2" placeholder="${U('predictPh')}">${esc(state.predict[k])}</textarea></li>`;
    }).join('');
    const rows = u.rows.map((r, i) => {
      const k = u.id + ':' + i; const v = state.ratings[k];
      const isRev = revealed.has(k);
      return `<div class="crow" id="${u.id}-r${i}">
        <div class="cue"><p>${L(r.cue)}</p>
          <div class="rate" role="group" aria-label="${esc(L(r.cue))}">
            ${['know', 'unsure', 'dont'].map((x) => `<button type="button" class="chip c-${x}${v === x ? ' on' : ''}" data-rate="${k}" data-val="${x}" aria-pressed="${v === x}">${U(x)}</button>`).join('')}
          </div></div>
        <div class="note${isRev ? ' revealed' : ''}" data-reveal="${k}" tabindex="0"><p>${L(r.note)}</p></div>
      </div>`;
    }).join('');
    const showSum = openSummary.has(u.id);
    return `<article class="unit" id="${u.id}" style="--mc:${m.color}">
      <header class="u-head">
        <div class="u-meta"><span class="u-num">${U(u.kind === 'lecture' ? 'lecture' : 'session')} ${u.n}</span><span>${fmtDate(u.date)}</span><span class="u-mod">${L(m.title)}</span>${kind}${srcBadge(u)}</div>
        <h2>${esc(L(u.title))}</h2>
        ${u.speakers ? `<div class="muted">${esc(u.speakers)}</div>` : ''}
        <div class="u-links"><a href="${VIDEO_BASE + u.video}" target="_blank" rel="noopener">▶ ${U('watch')} ↗</a>${slides}</div>
        ${u.sourceNote ? `<p class="src-note">${L(u.sourceNote)}</p>` : ''}
      </header>
      <section class="predict"><h3>① ${U('before')}</h3><ol>${predict}</ol>
        <div class="calib"><span>${U('afterCheck')}</span>${['right', 'partly', 'wrong'].map((x) => `<button type="button" class="chip c-${x}${calib === x ? ' on' : ''}" data-calib="${u.id}" data-val="${x}" aria-pressed="${calib === x}">${U(x)}</button>`).join('')}</div>
      </section>
      <section class="cornell"><h3>② ${U('cue')} · ${U('notes')}</h3>
        <div class="c-head"><span>${U('cue')}</span><span>${U('notes')}${state.cover ? ` <em class="muted">${U('coverHint')}</em>` : ''}</span></div>
        ${rows}
      </section>
      <section class="explain"><h3>③ ${U('explain')}</h3><p>${L(u.explain)}</p>
        <textarea data-store="explain" data-key="${u.id}" rows="3" placeholder="${U('explainPh')}">${esc(state.explain[u.id])}</textarea></section>
      <section class="trap"><h3>④ ${U('trap')}</h3><p>${L(u.trap)}</p></section>
      <section class="summary"><h3>⑤ ${U('summary')}</h3>
        <label class="muted" for="s-${u.id}">${U('mySummary')}</label>
        <textarea id="s-${u.id}" data-store="mysum" data-key="${u.id}" rows="3">${esc(state.mysum[u.id])}</textarea>
        <button type="button" class="btn" data-sum="${u.id}" aria-expanded="${showSum}">${U(showSum ? 'hideSummary' : 'showSummary')}</button>
        ${showSum ? `<p class="ref-sum">${L(u.summary)}</p>` : ''}
      </section>
      <footer class="u-links-out"><b>${U('connects')}:</b> ${u.links.map((id) => byId[id] ? `<a href="#${id}" class="link-chip" style="--mc:${modById[byId[id].module].color}">${byId[id].n}. ${esc(L(byId[id].title))}</a>` : '').join(' ')}</footer>
    </article>`;
  }

  function renderUnits() { $('#units').innerHTML = units.map(renderUnit).join(''); }

  function renderFact() {
    const F = FACTCHECK;
    $('#fact').innerHTML = `<h2>${U('factTitle')}</h2><p class="muted">${U('factSub')} ${F.checked}.</p>
      <ul class="facts">${F.claims.map((c) => `<li class="fact f-${c.status}"><span class="badge b-${c.status}">${U(c.status)}</span><b>${L(c.claim)}</b><p>${L(c.finding)}</p></li>`).join('')}</ul>
      <h3>${U('sources')}</h3><ul class="srcs">${F.sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>`;
  }

  function renderAll() {
    const y = window.scrollY;
    renderChrome(); renderHow(); renderToc(); renderDashboard(); renderMap(); renderUnits(); renderFact();
    window.scrollTo(0, y);
  }
  function refreshProgress() { renderDashboard(); renderToc(); }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, [data-reveal]');
    if (!t) return;
    if (t.dataset.lang) { state.lang = t.dataset.lang; save(); renderAll(); return; }
    if (t.id === 'cover-toggle') { state.cover = !state.cover; revealed.clear(); save(); renderAll(); return; }
    if (t.dataset.rate) {
      const k = t.dataset.rate; state.ratings[k] = state.ratings[k] === t.dataset.val ? undefined : t.dataset.val;
      if (!state.ratings[k]) delete state.ratings[k];
      save();
      t.parentElement.querySelectorAll('button').forEach((b) => { const on = b.dataset.val === state.ratings[k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      refreshProgress(); return;
    }
    if (t.dataset.calib) {
      const id = t.dataset.calib; state.calib[id] = state.calib[id] === t.dataset.val ? undefined : t.dataset.val;
      if (!state.calib[id]) delete state.calib[id];
      save();
      t.parentElement.querySelectorAll('button').forEach((b) => { const on = b.dataset.val === state.calib[id]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      return;
    }
    if (t.dataset.sum) {
      const id = t.dataset.sum; openSummary.has(id) ? openSummary.delete(id) : openSummary.add(id);
      const art = document.getElementById(id); art.outerHTML = renderUnit(byId[id]); return;
    }
    if (t.dataset.reveal && state.cover) { revealed.add(t.dataset.reveal); t.classList.add('revealed'); return; }
    if (t.id === 'btn-export') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cs329z-progress.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000); return;
    }
    if (t.id === 'btn-reset') {
      if (confirm(U('resetConfirm'))) { const lang = state.lang; Object.keys(state).forEach((k) => delete state[k]); Object.assign(state, { ratings: {}, predict: {}, calib: {}, explain: {}, mysum: {}, cover: false, lang }); save(); renderAll(); }
    }
  });
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.dataset && t.dataset.reveal && state.cover) { e.preventDefault(); revealed.add(t.dataset.reveal); t.classList.add('revealed'); }
  });
  let timer;
  document.addEventListener('input', (e) => {
    const t = e.target; if (!t.dataset || !t.dataset.store) return;
    state[t.dataset.store][t.dataset.key] = t.value;
    if (!t.value) delete state[t.dataset.store][t.dataset.key];
    clearTimeout(timer); timer = setTimeout(save, 300);
  });
  $('#btn-import').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then((txt) => {
      try {
        const d = JSON.parse(txt);
        ['ratings', 'predict', 'calib', 'explain', 'mysum'].forEach((k) => { if (d[k] && typeof d[k] === 'object') state[k] = d[k]; });
        save(); renderAll();
      } catch (err) { alert('Invalid file'); }
    });
    e.target.value = '';
  });

  renderAll();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
