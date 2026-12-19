/* =========================================================
   YZ Atölyesi — Uygulama motoru (Vanilla JS, build gerektirmez)
   İçerik: assets/js/content/*.js dosyalarından window.COURSE'a yüklenir.
   ========================================================= */
(function () {
  'use strict';

  const COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };
  COURSE.modules.sort((a, b) => a.n - b.n);
  const STORE_KEY = 'yz-atolye-v1';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PARTS = [
    { id: 1, label: 'Bölüm 01', title: 'Prompt & LLM', desc: 'Günlük hayatta etkili yapay zekâ ve LLM kullanımı.', mods: [1, 2, 3, 4] },
    { id: 2, label: 'Bölüm 02', title: 'Agentic Development', desc: 'Google Antigravity ve yapay zekâ ajanlarıyla proje geliştirme.', mods: [5, 6, 7, 8] }
  ];

  /* ---------- Durum (localStorage) ---------- */
  const defaults = { theme: 'dark', navCollapsed: false, done: {}, quiz: {}, checks: {}, sorters: {}, project: 'budget', last: null };
  let state = load();
  function load() {
    try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
    catch (e) { return Object.assign({}, defaults); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* özel modda yazılamayabilir */ }
  }

  /* ---------- Küçük yardımcılar ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const getModule = (n) => COURSE.modules.find((m) => m.n === n);
  const doneCount = () => COURSE.modules.filter((m) => state.done[m.n]).length;

  const ICONS = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    bot: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7V5z"/></svg>',
    reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    quote: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><path d="M16 22h6v8h-6zM26 22h6v8h-6zM16 22c0-4 2-6 6-7M26 22c0-4 2-6 6-7"/></svg>'
  };

  /* ---------- İçerik bileşenleri (modül dosyalarında H.x(...) olarak kullanılır) ---------- */
  const H = {
    esc,
    icon: (name) => ICONS[name] || '',

    callout(type, label, html) {
      return `<aside class="callout callout--${type}"><b>${esc(label)}</b>${html}</aside>`;
    },

    analogy(quote, cite) {
      return `<figure class="analogy">${ICONS.quote}<blockquote>${quote}<cite>${cite || ''}</cite></blockquote></figure>`;
    },

    term(word, def) {
      return `<span class="term">${word}</span><span class="term-def">${def}</span>`;
    },

    compare(o) {
      return `<div class="compare">
        <div class="compare-col bad"><h4>${esc(o.badTitle || 'Zayıf örnek')}</h4>
          <p class="quote">${o.bad}</p>${o.badWhy ? `<p class="why">${o.badWhy}</p>` : ''}</div>
        <div class="compare-col good"><h4>${esc(o.goodTitle || 'Güçlü örnek')}</h4>
          <p class="quote">${o.good}</p>${o.goodWhy ? `<p class="why">${o.goodWhy}</p>` : ''}</div>
      </div>`;
    },

    details(summary, body, open) {
      return `<details class="acc"${open ? ' open' : ''}><summary>${summary}</summary><div class="acc-body">${body}</div></details>`;
    },

    tabs(id, items) {
      const tabs = items.map((t, i) => `<button class="tab" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-action="tab">${esc(t.label)}</button>`).join('');
      const panels = items.map((t, i) => `<div class="tab-panel" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" ${i === 0 ? '' : 'hidden'}>${t.html}</div>`).join('');
      return `<div class="tabs"><div class="tab-list" role="tablist">${tabs}</div>${panels}</div>`;
    },

    table(head, rows) {
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="Tablo"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },

    duo(you, agent) {
      const list = (arr) => `<ul>${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
      return `<div class="duo"><div class="you"><h5>${ICONS.user} Sizin göreviniz</h5>${list(you)}</div><div class="agent"><h5>${ICONS.bot} Ajanın görevi</h5>${list(agent)}</div></div>`;
    },

    mock(title, body, opts = {}) {
      return `<figure class="mock ${opts.cls || ''}" aria-label="${esc(opts.aria || title + ' — temsili çizim')}">
        <div class="mock-bar"><span class="pc-dots" aria-hidden="true"><i></i><i></i><i></i></span>${opts.bar || `<span>${esc(title)}</span>`}<span class="mock-badge">Temsili çizim</span></div>
        ${body}
      </figure>${opts.caption ? `<p class="mock-caption">${opts.caption}</p>` : ''}`;
    },

    checklist(id, items) {
      const saved = state.checks[id] || [];
      const lis = items.map((it, i) => `<li><label><input type="checkbox" data-check="${id}" data-i="${i}" ${saved[i] ? 'checked' : ''}><span><b>${it.t}</b>${it.s ? `<small>${it.s}</small>` : ''}</span></label></li>`).join('');
      const n = saved.filter(Boolean).length;
      return `<div class="checklist-wrap"><ul class="checklist">${lis}<li class="checklist-foot"><span data-check-count="${id}">${n}/${items.length} tamamlandı</span><span>İlerleme kaydedilir</span></li></ul></div>`;
    },

    prompt(id, opts = {}) {
      const p = COURSE.prompts[id];
      if (!p) return `<p class="muted">[Prompt bulunamadı: ${esc(id)}]</p>`;
      const lines = p.text.split('\n').map((line) => {
        let cls = '';
        const m = line.match(/^\[\[(role|context|task|constraint|format)\]\]/);
        if (m) { cls = ` hl-${m[1]}`; line = line.slice(m[0].length); }
        const html = esc(line).replace(/\[([^\]\n]{2,80})\]/g, '<span class="ph">[$1]</span>');
        return `<span class="ln${cls}">${html || ' '}</span>`;
      }).join('');
      const meta = [];
      if (p.purpose) meta.push(`<div><b>Kullanım amacı</b>${p.purpose}</div>`);
      if (p.how && opts.showHow !== false) meta.push(`<div><b>Nasıl çalışır?</b>${p.how}</div>`);
      if (p.tip) meta.push(`<div><b>İpucu</b>${p.tip}</div>`);
      return `<article class="prompt-card" data-prompt-id="${id}">
        <div class="pc-head"><span class="pc-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="pc-title"><b>${esc(p.title)}</b>${p.file ? ' · ' + esc(p.file) : ''}</span>
          <button class="copy-btn" type="button" data-copy="${id}" aria-label="${esc(p.title)} promptunu kopyala">${ICONS.copy}<span>Kopyala</span></button>
        </div>
        <pre class="pc-code" tabindex="0" aria-label="Prompt metni">${lines}</pre>
        ${opts.meta === false || !meta.length ? '' : `<div class="pc-meta">${meta.join('')}</div>`}
        ${p.expected && opts.expected !== false ? `<details class="pc-expected"><summary>Beklenen çıktı örneğini gör</summary><div class="exp-body"><pre>${esc(p.expected)}</pre></div></details>` : ''}
      </article>`;
    },

    quiz(id, label) {
      return `<div class="quiz" data-quiz="${id}" data-label="${esc(label || 'Hızlı kontrol')}"></div>`;
    },

    sorter(id) { return `<div class="sorter" data-sorter="${id}"></div>`; },

    lab(opts = {}) {
      return `<div class="lab" data-lab data-ids="${(opts.ids || []).join(',')}" data-group="${opts.group || 'cat'}"></div>`;
    }
  };
  window.H = H;

  const rawPromptText = (id) => (COURSE.prompts[id] ? COURSE.prompts[id].text.replace(/^\[\[(role|context|task|constraint|format)\]\]/gm, '') : '');

  /* ---------- Kabuk: navigasyon, ilerleme ---------- */
  function renderShell(route) {
    const total = COURSE.modules.length;
    const done = doneCount();
    const pct = total ? Math.round((done / total) * 100) : 0;
    $('[data-bind="overall-bar"]').style.width = pct + '%';
    $('[data-bind="overall-text"]').textContent = `${done}/${total}`;

    const activeN = route.name === 'module' ? route.n : null;
    const parts = PARTS.map((p) => {
      const pDone = p.mods.filter((n) => state.done[n]).length;
      const mods = p.mods.map((n) => {
        const m = getModule(n);
        if (!m) return '';
        const cls = [state.done[n] ? 'is-done' : '', activeN === n ? 'is-active' : ''].join(' ');
        return `<li><a class="nav-mod ${cls}" href="#/modul/${n}" ${activeN === n ? 'aria-current="page"' : ''}>
          <span class="st" aria-hidden="true">${state.done[n] ? ICONS.check : pad(n)}</span>
          <span class="t"><small>MODÜL ${pad(n)}</small>${esc(m.short || m.title)}${state.done[n] ? '<span class="sr-only"> (tamamlandı)</span>' : ''}</span></a></li>`;
      }).join('');
      return `<div class="nav-part"><div class="nav-part-head">
          <div class="nav-part-label">${p.label}</div>
          <div class="nav-part-title">${p.title}</div>
          <div class="nav-part-meta"><span>${pDone}/${p.mods.length} modül</span><span>%${Math.round((pDone / p.mods.length) * 100)}</span></div>
          <div class="progress" role="progressbar" aria-label="${p.label} ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round((pDone / p.mods.length) * 100)}"><span style="width:${(pDone / p.mods.length) * 100}%"></span></div>
        </div><ul class="nav-mods">${mods}</ul></div>`;
    }).join('');

    $('[data-bind="sidebar"]').innerHTML = `
      <div class="nav-overall">
        <div class="row"><span>Genel ilerleme</span><span class="mono">${done}/${total}</span></div>
        <div class="big">%${pct}</div>
        <div class="progress" role="progressbar" aria-label="Genel eğitim ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
      </div>
      <div>
        <a class="nav-link" href="#/" ${route.name === 'home' ? 'aria-current="page"' : ''}>Başlangıç</a>
        <a class="nav-link" href="#/prompt-lab" ${route.name === 'lab' ? 'aria-current="page"' : ''}>Prompt Lab</a>
      </div>
      ${parts}
      <div class="nav-foot"><button class="text-btn" type="button" data-action="reset-progress">İlerlemeyi sıfırla</button></div>`;

    const strip = $('[data-bind="strip"]');
    strip.hidden = route.name !== 'module';
    strip.innerHTML = COURSE.modules.map((m) => `<a href="#/modul/${m.n}" class="${state.done[m.n] ? 'is-done' : ''} ${activeN === m.n ? 'is-active' : ''}" ${activeN === m.n ? 'aria-current="page"' : ''}>${state.done[m.n] ? '✓' : ''} M${pad(m.n)}</a>`).join('');
    const act = $('.is-active', strip);
    if (act) strip.scrollLeft = act.offsetLeft - 16;

    $$('.top-link').forEach((a) => a.toggleAttribute('aria-current', route.name === 'lab'));
  }

  /* ---------- Sayfalar ---------- */
  function heroVisual() {
    // Soyut "ajan ağı" görseli: merkezde model, çevresinde süreç düğümleri
    const nodes = [
      { a: -90, l: 'PROMPT', c: 'a' }, { a: -30, l: 'BAĞLAM', c: '' }, { a: 30, l: 'PLAN', c: 'c' },
      { a: 90, l: 'ARAÇLAR', c: '' }, { a: 150, l: 'TEST', c: 'c' }, { a: 210, l: 'SONUÇ', c: 'a' }
    ];
    const cx = 260, cy = 260, R = 180;
    const pts = nodes.map((n) => ({ ...n, x: cx + R * Math.cos((n.a * Math.PI) / 180), y: cy + R * Math.sin((n.a * Math.PI) / 180) }));
    const edges = pts.map((p, i) => {
      const q = pts[(i + 1) % pts.length];
      return `<path id="hve${i}" class="hv-edge" d="M${p.x},${p.y} L${q.x},${q.y}"/><path id="hvs${i}" class="hv-edge hot" d="M${cx},${cy} L${p.x},${p.y}"/>`;
    }).join('');
    const packets = reduceMotion ? '' : pts.map((p, i) => `<circle r="3.5" class="hv-packet ${i % 2 ? 'p' : ''}"><animateMotion dur="${3 + (i % 3)}s" begin="${i * 0.6}s" repeatCount="indefinite"><mpath href="#hvs${i}"/></animateMotion></circle><circle r="2.5" class="hv-packet p"><animateMotion dur="5s" begin="${i * 0.8}s" repeatCount="indefinite"><mpath href="#hve${i}"/></animateMotion></circle>`).join('');
    const nodeEls = pts.map((p) => {
      const lx = p.x + (p.x > cx + 5 ? 22 : p.x < cx - 5 ? -22 : 0);
      const anchor = p.x > cx + 5 ? 'start' : p.x < cx - 5 ? 'end' : 'middle';
      const ly = p.y + (Math.abs(p.x - cx) < 5 ? (p.y < cy ? -22 : 30) : 4);
      return `<circle class="hv-node ${p.c}" cx="${p.x}" cy="${p.y}" r="12"/><text class="hv-label" x="${lx}" y="${ly}" text-anchor="${anchor}">${p.l}</text>`;
    }).join('');
    return `<svg viewBox="0 0 520 520" role="img" aria-label="Soyut yapay zekâ ajanı ağı: merkezdeki modele prompt, bağlam, plan, araçlar, test ve sonuç düğümleri bağlanıyor">
      <defs><linearGradient id="hvGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs>
      <g class="hv-orbit"><circle class="hv-ring" cx="260" cy="260" r="240"/><circle class="hv-ring" cx="260" cy="260" r="120"/></g>
      ${reduceMotion ? '' : '<circle class="hv-pulse" cx="260" cy="260" r="60"/>'}
      ${edges}${packets}${nodeEls}
      <circle class="hv-core" cx="260" cy="260" r="54"/>
      <text class="hv-core-label" x="260" y="257" text-anchor="middle">LLM</text>
      <text class="hv-label" x="260" y="276" text-anchor="middle">+ AJAN</text>
    </svg>`;
  }

  function renderHome() {
    const done = doneCount();
    const next = COURSE.modules.find((m) => !state.done[m.n]);
    const cta = !done ? { t: 'Eğitime Başla', n: 1 } : next ? { t: `Kaldığın yerden devam et — Modül ${pad(next.n)}`, n: next.n } : { t: 'Eğitime yeniden göz at', n: 1 };
    const totalMin = COURSE.modules.reduce((s, m) => s + (m.minutes || 0), 0);
    const fillPct = Math.max(0, (done / COURSE.modules.length) * 88);

    const path = COURSE.modules.map((m) => `<a class="path-stop ${state.done[m.n] ? 'is-done' : ''} ${next && next.n === m.n ? 'is-next' : ''}" href="#/modul/${m.n}"><span class="dot">${state.done[m.n] ? '✓' : pad(m.n)}</span><span class="lbl">${esc(m.short)}</span></a>`).join('');

    const partCols = PARTS.map((p) => `<div class="part-col"><span class="eyebrow">${p.label}</span><h3 class="mt-2">${p.title}</h3><p>${p.desc}</p>
      <ul class="mod-list">${p.mods.map((n) => { const m = getModule(n); return m ? `<li class="${state.done[n] ? 'is-done' : ''}"><a href="#/modul/${n}"><span class="n">${pad(n)}</span><span class="tt">${esc(m.title)}<small>${esc(m.tagline || '')}</small></span><span class="s">${state.done[n] ? 'TAMAM ✓' : m.minutes + ' dk'}</span></a></li>` : ''; }).join('')}</ul></div>`).join('');

    return `<div class="page page-enter">
      <section class="hero" aria-labelledby="hero-title">
        <div>
          <span class="eyebrow">Interactive AI Learning</span>
          <h1 id="hero-title" tabindex="-1">Yapay Zekâyı Kullan. <span class="grad">Ajanlarla Üret.</span></h1>
          <p class="hero-lead">ChatGPT, Gemini ve Claude'dan gerçekten işe yarar sonuçlar almayı öğrenin; ardından Google Antigravity'de bir yapay zekâ ajanıyla ilk web uygulamanızı geliştirin. Kod bilgisi gerekmez.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/modul/${cta.n}">${cta.t} ${ICONS.arrow}</a>
            <a class="btn btn-ghost" href="#/prompt-lab">Prompt Lab'e göz at</a>
          </div>
          <div class="hero-stats">
            <div><b>8</b><span>modül</span></div>
            <div><b>2</b><span>ana bölüm</span></div>
            <div><b>~${Math.round(totalMin / 60 * 10) / 10}</b><span>saat</span></div>
            <div><b>${Object.keys(COURSE.prompts).length}</b><span>hazır prompt</span></div>
          </div>
        </div>
        <div class="hero-visual">${heroVisual()}</div>
      </section>

      <section class="home-section" aria-labelledby="path-title">
        <header><span class="eyebrow">Öğrenme yolu</span><div><h2 id="path-title">${done ? `${done} modül tamamlandı. Yolculuk sürüyor.` : 'Sekiz durak, tek bir yolculuk.'}</h2><p class="muted mt-2">İlerlemeniz bu tarayıcıda otomatik olarak kaydedilir. İstediğiniz durağa tıklayarak doğrudan geçebilirsiniz.</p></div></header>
        <div class="path"><span class="path-fill" style="width:${fillPct}%"></span>${path}</div>
        <div class="path-parts"><span>Bölüm 01 — Prompt &amp; LLM</span><span>Bölüm 02 — Agentic Development</span></div>
      </section>

      <section class="home-section" aria-labelledby="parts-title">
        <header><span class="eyebrow">Müfredat</span><h2 id="parts-title">Önce doğru soruyu sormayı, sonra ajanla üretmeyi öğrenin.</h2></header>
        <div class="part-overview">${partCols}</div>
      </section>

      <section class="home-section" aria-labelledby="method-title">
        <header><span class="eyebrow">Yöntem</span><h2 id="method-title">Her konu aynı dört adımla ilerler.</h2></header>
        <div class="method">
          <div><h3>Basitçe anlat</h3><p>Kavramı gündelik bir benzetmeyle, teknik jargona boğmadan açıklarız.</p></div>
          <div><h3>Örnekle göster</h3><p>Zayıf ve güçlü örnekleri yan yana koyar, farkı görünür kılarız.</p></div>
          <div><h3>Uygulat</h3><p>Kopyalanabilir promptlar ve etkileşimli alıştırmalarla hemen denersiniz.</p></div>
          <div><h3>Kontrol et</h3><p>Her modülün sonundaki kısa sorularla öğrendiğinizi pekiştirirsiniz.</p></div>
        </div>
      </section>
    </div>`;
  }

  function renderModule(n) {
    const m = getModule(n);
    if (!m) return renderHome();
    const part = PARTS.find((p) => p.id === m.part);
    const sections = m.sections(H);
    const prev = getModule(n - 1);
    const next = getModule(n + 1);
    const quizIds = m.quizzes || [];

    const secHtml = sections.map((s, i) => `<section class="sec" id="${s.id}" aria-labelledby="${s.id}-h">
        <div class="sec-head"><span class="sec-num" aria-hidden="true">${pad(i + 1)}</span><div><h2 id="${s.id}-h">${s.title}</h2>${s.lead ? `<p>${s.lead}</p>` : ''}</div></div>
        <div class="sec-body">${s.body}</div>
      </section>`).join('');

    const autoQuiz = m.autoQuiz === false ? '' : `<section class="sec" id="kontrol" aria-labelledby="kontrol-h">
        <div class="sec-head"><span class="sec-num" aria-hidden="true">${pad(sections.length + 1)}</span><div><h2 id="kontrol-h">Hızlı kontrol</h2><p>Modülü tamamlamadan önce kısa bir değerlendirme. Cevap vermeden doğru seçenek gösterilmez.</p></div></div>
        ${quizIds.map((q) => H.quiz(q, 'Modül ' + pad(n) + ' · Hızlı kontrol')).join('')}
      </section>`;

    const toc = sections.map((s) => `<a href="#${s.id}" data-action="scroll-to" data-target="${s.id}">${s.tocLabel || s.title}</a>`).join('') + (m.autoQuiz === false ? '' : '<a href="#kontrol" data-action="scroll-to" data-target="kontrol">Hızlı kontrol</a>');

    const sources = m.sources && m.sources.length ? `<aside class="sources" aria-labelledby="src-h"><h2 id="src-h">Kaynaklar ve ileri okuma</h2><ul>${m.sources.map((s) => `<li><a href="${s.u}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>${s.d ? `<small>${esc(s.d)}</small>` : ''}</li>`).join('')}</ul>${m.verified ? `<p class="verified">${m.verified}</p>` : ''}</aside>` : '';

    return `<div class="page page-enter">
      <header class="mod-hero">
        <span class="mod-num-bg" aria-hidden="true">${pad(n)}</span>
        <div class="mod-kicker"><span class="tag-part">${part.label} — ${part.title}</span><span class="sep"></span><span>Modül ${pad(n)} / ${pad(COURSE.modules.length)}</span></div>
        <h1 class="mod-title" tabindex="-1">${m.title}</h1>
        <p class="mod-intro">${m.intro}</p>
        <div class="mod-meta">
          <span>${ICONS.clock} Tahmini süre: ${m.minutes} dakika</span>
          <span>${ICONS.layers} ${sections.length} bölüm${quizIds.length ? ' + değerlendirme' : ''}</span>
          ${state.done[n] ? `<span class="done-badge">${ICONS.check} Tamamlandı</span>` : ''}
        </div>
        <nav class="toc" aria-label="Bu modülde">${toc}</nav>
      </header>
      <section class="goals" aria-labelledby="goals-h"><h2 id="goals-h">Bu modülün sonunda</h2><ol>${m.goals.map((g) => `<li>${g}</li>`).join('')}</ol></section>
      ${secHtml}
      ${autoQuiz}
      ${sources}
      <div class="complete-box" data-complete-box="${n}"></div>
      <nav class="pager" aria-label="Modüller arası geçiş">
        ${prev ? `<a class="prev" href="#/modul/${prev.n}"><small>← Önceki · Modül ${pad(prev.n)}</small><b>${esc(prev.short)}</b></a>` : '<a class="prev" href="#/"><small>← Başlangıç</small><b>Ana sayfa</b></a>'}
        ${next ? `<a class="next" href="#/modul/${next.n}"><small>Sonraki · Modül ${pad(next.n)} →</small><b>${esc(next.short)}</b></a>` : '<a class="next" href="#/prompt-lab"><small>Bonus →</small><b>Prompt Lab</b></a>'}
      </nav>
    </div>`;
  }

  function updateCompleteBox(n) {
    const box = $(`[data-complete-box="${n}"]`);
    if (!box) return;
    const m = getModule(n);
    const quizIds = m.quizzes || [];
    const ready = quizIds.every((q) => state.quiz[q]);
    const isDone = !!state.done[n];
    box.classList.toggle('is-done', isDone);
    if (isDone) {
      const next = getModule(n + 1);
      box.innerHTML = `<div><h3>Modül ${pad(n)} tamamlandı</h3><p>${next ? 'Harika gidiyorsunuz. Sıradaki modülde yeni bir beceri sizi bekliyor.' : 'Tebrikler! Eğitimin tamamını bitirdiniz. Prompt Lab her zaman elinizin altında.'}</p></div>
        ${next ? `<a class="btn btn-primary" href="#/modul/${next.n}">Modül ${pad(next.n)}'e geç ${ICONS.arrow}</a>` : `<a class="btn btn-primary" href="#/">Ana sayfaya dön ${ICONS.arrow}</a>`}`;
    } else {
      box.innerHTML = `<div><h3>Bu modülü bitirdiniz mi?</h3><p>${ready ? 'Değerlendirmeyi tamamladınız. Modülü tamamlandı olarak işaretleyebilirsiniz.' : 'Modülü tamamlamak için önce yukarıdaki değerlendirme sorularını cevaplayın.'}</p></div>
        <button class="btn btn-primary" type="button" data-action="complete" data-mod="${n}" ${ready ? '' : 'disabled'}>Modülü tamamla ${ICONS.check}</button>`;
    }
  }

  function renderLabPage() {
    return `<div class="page page-enter">
      <header class="mod-hero">
        <div class="mod-kicker"><span class="tag-part">Kütüphane</span><span class="sep"></span><span>Tüm modüllerdeki promptlar</span></div>
        <h1 class="mod-title" tabindex="-1">Prompt Lab</h1>
        <p class="mod-intro">Eğitim boyunca kullandığımız tüm promptlar tek yerde. Kategoriye göre filtreleyin, arayın, tek tıkla kopyalayın. Köşeli parantez içindeki <span class="mono hl">[ALANLARI]</span> kendi bilgilerinizle doldurmayı unutmayın.</p>
      </header>
      ${H.lab({ group: 'cat' })}
    </div>`;
  }

  /* ---------- Hidrasyon: etkileşimli bileşenleri canlandır ---------- */
  function hydrate(root) {
    $$('[data-quiz]', root).forEach(renderQuiz);
    $$('[data-sorter]', root).forEach(renderSorter);
    $$('[data-lab]', root).forEach(initLab);
    $$('[data-widget="predict"]', root).forEach(initPredict);
    $$('[data-widget="builder"]', root).forEach(initBuilder);
    $$('[data-proj-root]', root).forEach((el) => applyProject(el));
  }

  /* --- Quiz motoru --- */
  const quizRuntime = {};
  function renderQuiz(box) {
    const id = box.dataset.quiz;
    const quiz = COURSE.quizzes[id];
    if (!quiz) { box.innerHTML = '<p class="quiz-body">Sorular yüklenemedi.</p>'; return; }
    const qs = quiz.questions;
    let rt = quizRuntime[id];
    if (!rt) rt = quizRuntime[id] = state.quiz[id] ? { i: qs.length, answers: [], stored: state.quiz[id] } : { i: 0, answers: [] };
    const dots = qs.map((q, k) => {
      const a = rt.answers[k];
      const cls = a === undefined ? (k === rt.i ? 'cur' : '') : (a === q.answer ? 'ok' : 'no');
      return `<i class="${cls}"></i>`;
    }).join('');
    const head = `<div class="quiz-head"><b>${esc(box.dataset.label)}</b><span class="quiz-dots" aria-hidden="true">${dots}</span></div>`;

    if (rt.i >= qs.length) {
      const score = rt.stored ? rt.stored.score : rt.answers.filter((a, k) => a === qs[k].answer).length;
      const total = qs.length;
      const ratio = score / total;
      const C = 2 * Math.PI * 60;
      const msg = ratio === 1 ? ['Kusursuz!', 'Tüm soruları doğru cevapladınız. Bu konuya hâkimsiniz.']
        : ratio >= 0.5 ? ['İyi iş çıkardınız', 'Temel fikirleri kavradınız. Yanlış yaptığınız soruların açıklamalarına bir kez daha göz atın.']
          : ['Tekrar etmekte fayda var', 'Endişelenmeyin; öğrenmenin en iyi yolu tekrar. İlgili bölümlere dönüp yeniden deneyin.'];
      const review = rt.answers.length ? `<ul class="quiz-review">${qs.map((q, k) => {
        const ok = rt.answers[k] === q.answer;
        return `<li class="${ok ? 'ok' : 'no'}"><span class="i">${ok ? '✓' : '✗'}</span><span>${esc(q.q)}${!ok && q.mod ? ` <a href="#/modul/${q.mod}">Modül ${pad(q.mod)}'e dön →</a>` : ''}</span></li>`;
      }).join('')}</ul>` : `<p class="small">Bu değerlendirmeyi daha önce tamamladınız.</p>`;
      box.innerHTML = `${head}<div class="quiz-result" aria-live="polite">
          <div class="quiz-ring"><svg viewBox="0 0 140 140" aria-hidden="true"><defs><linearGradient id="qg-${id}"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs>
            <circle class="bg" cx="70" cy="70" r="60"/><circle class="fg" cx="70" cy="70" r="60" stroke="url(#qg-${id})" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-target="${C * (1 - ratio)}"/></svg>
            <span class="v">${score}/${total}</span></div>
          <h4>${msg[0]} — %${Math.round(ratio * 100)}</h4><p>${msg[1]}</p>${review}
          <button class="btn" type="button" data-action="quiz-retry" data-quiz-id="${id}">${ICONS.reset} Yeniden dene</button>
        </div>`;
      const fg = $('.fg', box);
      requestAnimationFrame(() => requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.target; }));
      return;
    }

    const q = qs[rt.i];
    const answered = rt.answers[rt.i];
    const letters = ['A', 'B', 'C', 'D'];
    const opts = q.options.map((o, k) => {
      let cls = '';
      let mk = '';
      if (answered !== undefined) {
        if (k === q.answer) { cls = 'correct'; mk = ICONS.check; }
        else if (k === answered) { cls = 'wrong'; mk = ICONS.x; }
        else cls = 'dim';
      }
      return `<button class="quiz-opt ${cls}" type="button" data-action="quiz-answer" data-quiz-id="${id}" data-o="${k}" ${answered !== undefined ? 'disabled' : ''}><span class="l">${letters[k]}</span><span>${esc(o)}</span><span class="mk" aria-hidden="true">${mk}</span></button>`;
    }).join('');
    const ok = answered === q.answer;
    const fb = answered === undefined ? '' : `<div class="quiz-fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru!' : 'Yanlış cevap.'} ${ok ? '' : `Doğru cevap: ${letters[q.answer]}`}</b><p>${q.explain}</p></div>
      <div class="quiz-nav"><button class="btn btn-primary" type="button" data-action="quiz-next" data-quiz-id="${id}">${rt.i === qs.length - 1 ? 'Sonucu gör' : 'Sonraki soru'} ${ICONS.arrow}</button></div>`;
    box.innerHTML = `${head}<div class="quiz-body"><p class="small muted mono">Soru ${rt.i + 1} / ${qs.length}</p><p class="quiz-q" id="qq-${id}">${esc(q.q)}</p>
      <div class="quiz-opts" role="group" aria-labelledby="qq-${id}">${opts}</div><div aria-live="polite">${fb}</div></div>`;
  }

  /* --- Sınıflandırma oyunu --- */
  function renderSorter(box) {
    const id = box.dataset.sorter;
    const s = COURSE.sorters[id];
    if (!s) return;
    const picks = state.sorters[id] || {};
    const correct = s.items.filter((it, i) => picks[i] === it.a).length;
    const answered = Object.keys(picks).length;
    const items = s.items.map((it, i) => {
      const p = picks[i];
      const st = p === undefined ? '' : p === it.a ? 'ok' : 'no';
      const catLabel = (k) => s.cats.find((c) => c.key === k).label;
      const btns = s.cats.map((c) => `<button class="btn btn-sm ${p === c.key ? 'picked' : ''}" type="button" data-action="sort-pick" data-sorter-id="${id}" data-i="${i}" data-v="${c.key}" ${p !== undefined ? 'disabled' : ''}>${esc(c.label)}</button>`).join('');
      const fb = p === undefined ? '' : `<p class="fb">${p === it.a ? '<b>Doğru.</b> ' : `<b>Aslında: ${esc(catLabel(it.a))}.</b> `}${it.why}</p>`;
      return `<div class="sort-item ${st}"><span class="txt">${it.t}</span><div class="sort-btns">${btns}</div>${fb}</div>`;
    }).join('');
    box.innerHTML = `<div class="sorter-head"><h4>${s.title}</h4><span class="score" aria-live="polite">${answered}/${s.items.length} cevaplandı · ${correct} doğru ${answered ? `<button class="text-btn" type="button" data-action="sort-reset" data-sorter-id="${id}">Sıfırla</button>` : ''}</span></div>${items}`;
  }

  /* --- Prompt Lab --- */
  function initLab(box) {
    const ids = box.dataset.ids ? box.dataset.ids.split(',').filter(Boolean) : Object.keys(COURSE.prompts);
    const list = ids.map((id) => COURSE.prompts[id]).filter(Boolean);
    const cats = ['Tümü', ...Array.from(new Set(list.map((p) => p.cat)))];
    box.innerHTML = `<div class="lab-tools">
        <div class="chips" role="group" aria-label="Kategori filtresi">${cats.map((c, i) => `<button class="chip" type="button" data-action="lab-filter" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}<span class="c">${c === 'Tümü' ? list.length : list.filter((p) => p.cat === c).length}</span></button>`).join('')}</div>
        <label class="lab-search">${ICONS.search}<span class="sr-only">Promptlarda ara</span><input type="search" placeholder="Prompt ara… (ör. e-posta)" data-action="lab-search" autocomplete="off"></label>
      </div>
      <p class="lab-count" aria-live="polite"></p>
      <div class="lab-grid"></div>`;
    box._labList = list;
    box._labCat = 'Tümü';
    box._labQuery = '';
    drawLab(box);
  }
  function normalize(s) { return s.toLocaleLowerCase('tr-TR'); }
  function drawLab(box) {
    const q = normalize(box._labQuery.trim());
    const items = box._labList.filter((p) => (box._labCat === 'Tümü' || p.cat === box._labCat) && (!q || normalize([p.title, p.purpose, p.text, p.cat].join(' ')).includes(q)));
    $('.lab-count', box).textContent = `${items.length} prompt gösteriliyor`;
    $('.lab-grid', box).innerHTML = items.length ? items.map((p) => H.prompt(p.id)).join('') : '<p class="lab-empty">Bu aramayla eşleşen prompt bulunamadı. Farklı bir kelime deneyin.</p>';
  }

  /* --- Kelime tahmini demosu (Modül 1) --- */
  function initPredict(box) {
    const data = COURSE.widgets.predict;
    if (!data) return;
    box._step = 0;
    drawPredict(box);
  }
  function drawPredict(box) {
    const data = COURSE.widgets.predict;
    const step = box._step;
    const words = data.steps.slice(0, step).map((s) => s.cands[0][0]);
    const sentence = `${esc(data.start)} ${words.map((w, i) => `<span class="${i === words.length - 1 ? 'new' : ''}">${esc(w)}</span>`).join(' ')}<span class="caret"></span>`;
    const cur = data.steps[step];
    const bars = cur ? cur.cands.map((c, i) => `<div class="pbar ${i === 0 ? 'top' : ''}"><span class="w">${esc(c[0])}</span><span class="track"><span class="fill" style="width:${c[1]}%"></span></span><span class="pct">%${c[1]}</span></div>`).join('') : `<p class="muted">${data.done}</p>`;
    box.innerHTML = `<p class="ab-label">Model bir sonraki kelimeyi tahmin ediyor</p>
      <p class="predict-sentence" aria-live="polite">${sentence}</p>
      <div class="predict-bars">${bars}</div>
      <div class="predict-actions">
        ${cur ? `<button class="btn btn-primary btn-sm" type="button" data-action="predict-next">${ICONS.play} En olası kelimeyi seç</button>` : ''}
        <button class="btn btn-sm" type="button" data-action="predict-reset">${ICONS.reset} Baştan başlat</button>
      </div>
      <p class="predict-note">Temsili bir gösterimdir: yüzdeler eğitim amaçlı olarak elle yazılmıştır, gerçek bir modelden alınmamıştır.</p>`;
  }

  /* --- Prompt Builder (Modül 2) --- */
  function initBuilder(box) {
    box._on = {};
    drawBuilder(box);
  }
  function drawBuilder(box) {
    const d = COURSE.widgets.builder;
    const count = d.elements.filter((e) => box._on[e.key]).length;
    const toggles = d.elements.map((e) => `<button class="b-toggle" type="button" style="--el:var(--c-${e.key})" aria-pressed="${!!box._on[e.key]}" data-action="builder-toggle" data-key="${e.key}"><span class="sw" aria-hidden="true"></span><span>${esc(e.label)}</span><small>${esc(e.en)}</small></button>`).join('');
    const lines = d.elements.filter((e) => box._on[e.key]).map((e) => `<span style="color:var(--c-${e.key})">${esc(e.line)}</span>`).join('');
    const promptHtml = count ? lines : `<span>${esc(d.base)}</span>`;
    const r = d.results[count];
    box.innerHTML = `<div class="builder-controls"><h4>Unsur ekleyin</h4>${toggles}
        <button class="btn btn-sm btn-ghost" type="button" data-action="builder-all">${count === d.elements.length ? 'Hepsini kaldır' : 'Hepsini ekle'}</button></div>
      <div class="builder-out">
        <div><h4>Prompt</h4><div class="b-prompt" aria-live="polite">${promptHtml}</div></div>
        <div><div class="b-score"><span>Prompt gücü</span><span class="mono">${count}/5</span></div><div class="b-meter" aria-hidden="true">${d.elements.map((e, i) => `<i class="${i < count ? 'on' : ''}"></i>`).join('')}</div></div>
        <div class="b-result"><b>Muhtemel sonuç</b>${r}</div>
        ${count ? `<button class="copy-btn" type="button" data-copy-builder>${ICONS.copy}<span>Bu promptu kopyala</span></button>` : ''}
      </div>`;
  }

  /* --- Proje seçici (Modül 7) --- */
  function applyProject(root) {
    root.setAttribute('data-proj-root', state.project);
    $$('[data-action="set-project"]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === state.project)));
  }

  /* --- Sıralı animasyon yardımcıları --- */
  function playSequence(elements, cls, delay, done) {
    elements.forEach((el) => el.classList.remove(cls));
    if (reduceMotion) { elements.forEach((el) => el.classList.add(cls)); if (done) done(); return; }
    elements.forEach((el, i) => setTimeout(() => { el.classList.add(cls); if (i === elements.length - 1 && done) done(); }, delay * (i + 1)));
  }

  /* ---------- Kopyalama ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('[data-bind="toast"]');
    t.innerHTML = `${ICONS.check}<span>${esc(msg)}</span>`;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    return fallbackCopy(text);
  }
  function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy')); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  function markCopied(btn, text) {
    copyText(text).then(() => {
      const label = $('span', btn);
      const old = label ? label.textContent : '';
      btn.classList.add('is-copied');
      if (label) label.textContent = 'Kopyalandı';
      toast('Prompt panoya kopyalandı');
      setTimeout(() => { btn.classList.remove('is-copied'); if (label) label.textContent = old; }, 1800);
    }).catch(() => toast('Kopyalanamadı — metni seçip Ctrl+C ile kopyalayın'));
  }

  /* ---------- Olaylar (tek merkezden yönetim) ---------- */
  const isMobile = () => window.matchMedia('(max-width: 960px)').matches;
  function setNavOpen(open) {
    document.body.classList.toggle('nav-open', open);
    $('.scrim').hidden = !open;
    $('.nav-toggle').setAttribute('aria-expanded', String(open));
  }

  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) { markCopied(copyBtn, rawPromptText(copyBtn.dataset.copy)); return; }
    const copyTarget = e.target.closest('[data-copy-target]');
    if (copyTarget) {
      const el = $(copyTarget.dataset.copyTarget);
      const text = el ? (el.value !== undefined && el.tagName === 'TEXTAREA' ? el.value : el.innerText) : '';
      if (!text.trim()) { toast('Önce alanları doldurun'); return; }
      markCopied(copyTarget, text);
      return;
    }
    const copyBuilder = e.target.closest('[data-copy-builder]');
    if (copyBuilder) { markCopied(copyBuilder, $('.b-prompt', copyBuilder.closest('[data-widget]')).innerText); return; }

    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const a = btn.dataset.action;

    switch (a) {
      case 'toggle-theme': {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        applyTheme(); save(); break;
      }
      case 'toggle-nav': {
        if (isMobile()) setNavOpen(!document.body.classList.contains('nav-open'));
        else { state.navCollapsed = !state.navCollapsed; document.documentElement.classList.toggle('nav-collapsed', state.navCollapsed); btn.setAttribute('aria-expanded', String(!state.navCollapsed)); save(); }
        break;
      }
      case 'close-nav': setNavOpen(false); break;
      case 'scroll-to': {
        e.preventDefault();
        const t = document.getElementById(btn.dataset.target);
        if (t) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        break;
      }
      case 'tab': {
        const list = btn.parentElement;
        $$('.tab', list).forEach((t) => { const sel = t === btn; t.setAttribute('aria-selected', String(sel)); t.tabIndex = sel ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !sel; });
        break;
      }
      case 'complete': {
        const n = Number(btn.dataset.mod);
        state.done[n] = true; save();
        renderShell(currentRoute); updateCompleteBox(n);
        const badgeWrap = $('.mod-meta');
        if (badgeWrap && !$('.done-badge', badgeWrap)) badgeWrap.insertAdjacentHTML('beforeend', `<span class="done-badge">${ICONS.check} Tamamlandı</span>`);
        toast(`Modül ${pad(n)} tamamlandı`);
        break;
      }
      case 'reset-progress': {
        if (window.confirm('Tüm ilerlemeniz, quiz sonuçlarınız ve kontrol listeleriniz silinecek. Emin misiniz?')) {
          state = Object.assign({}, defaults, { theme: state.theme, navCollapsed: state.navCollapsed });
          Object.keys(quizRuntime).forEach((k) => delete quizRuntime[k]);
          save(); route(); toast('İlerleme sıfırlandı');
        }
        break;
      }
      case 'quiz-answer': {
        const id = btn.dataset.quizId; const rt = quizRuntime[id];
        if (rt.answers[rt.i] !== undefined) break;
        rt.answers[rt.i] = Number(btn.dataset.o);
        const box = btn.closest('[data-quiz]'); renderQuiz(box);
        const next = $('[data-action="quiz-next"]', box); if (next) next.focus({ preventScroll: true });
        break;
      }
      case 'quiz-next': {
        const id = btn.dataset.quizId; const rt = quizRuntime[id]; const qs = COURSE.quizzes[id].questions;
        rt.i += 1;
        if (rt.i >= qs.length) {
          const score = rt.answers.filter((x, k) => x === qs[k].answer).length;
          state.quiz[id] = { score, total: qs.length }; save();
          if (currentRoute.name === 'module') updateCompleteBox(currentRoute.n);
        }
        const box = btn.closest('[data-quiz]'); renderQuiz(box);
        const f = $('.quiz-opt, .quiz-result button', box); if (f) f.focus({ preventScroll: true });
        break;
      }
      case 'quiz-retry': {
        const id = btn.dataset.quizId;
        quizRuntime[id] = { i: 0, answers: [] };
        renderQuiz(btn.closest('[data-quiz]'));
        break;
      }
      case 'sort-pick': {
        const id = btn.dataset.sorterId;
        state.sorters[id] = state.sorters[id] || {};
        state.sorters[id][btn.dataset.i] = btn.dataset.v; save();
        renderSorter(btn.closest('[data-sorter]'));
        break;
      }
      case 'sort-reset': {
        delete state.sorters[btn.dataset.sorterId]; save();
        renderSorter(btn.closest('[data-sorter]'));
        break;
      }
      case 'lab-filter': {
        const box = btn.closest('[data-lab]');
        $$('.chip', box).forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
        box._labCat = btn.dataset.cat; drawLab(box);
        break;
      }
      case 'predict-next': { const box = btn.closest('[data-widget]'); box._step += 1; drawPredict(box); const nb = $('[data-action="predict-next"]', box) || $('[data-action="predict-reset"]', box); nb.focus({ preventScroll: true }); break; }
      case 'predict-reset': { const box = btn.closest('[data-widget]'); box._step = 0; drawPredict(box); break; }
      case 'builder-toggle': {
        const box = btn.closest('[data-widget]'); const k = btn.dataset.key;
        box._on[k] = !box._on[k]; drawBuilder(box);
        $(`[data-key="${k}"]`, box).focus({ preventScroll: true });
        break;
      }
      case 'builder-all': {
        const box = btn.closest('[data-widget]'); const d = COURSE.widgets.builder;
        const all = d.elements.every((x) => box._on[x.key]);
        d.elements.forEach((x) => { box._on[x.key] = !all; }); drawBuilder(box);
        $('[data-action="builder-all"]', box).focus({ preventScroll: true });
        break;
      }
      case 'flow-play': {
        const root = btn.closest('[data-flow]');
        btn.disabled = true;
        const chat = $$('.flow-lane.chat .flow-step', root);
        const agent = $$('.flow-lane.agent .flow-step', root);
        playSequence(chat, 'lit', 450);
        playSequence(agent, 'lit', 450, () => { btn.disabled = false; });
        break;
      }
      case 'plan-comment': {
        const line = btn.closest('.plan-line');
        const existing = $('.plan-comment', line);
        if (existing) { existing.remove(); line.classList.remove('has-comment'); btn.textContent = '+ Yorum'; }
        else { line.insertAdjacentHTML('beforeend', `<div class="plan-comment"><small>Sizin yorumunuz</small>${esc(btn.dataset.text)}</div>`); line.classList.add('has-comment'); btn.textContent = 'Yorumu kaldır'; }
        break;
      }
      case 'plan-proceed': {
        const sim = btn.closest('.plan-sim');
        const n = $$('.plan-comment', sim).length;
        $('.plan-sim-foot p', sim).innerHTML = n ? `<b>${n} yorum</b> ajana iletildi. Ajan planı yorumlarınıza göre güncelleyip size yeniden sunar; değişiklikleri kontrol ettikten sonra uygulamaya geçersiniz.` : '<b>Dikkat:</b> Hiç yorum eklemeden onayladınız. Plandaki eksik adımlar uygulamaya da eksik yansır. İşaretli satırları tekrar okumayı deneyin.';
        break;
      }
      case 'build-play': {
        const root = btn.closest('[data-build]');
        btn.disabled = true;
        playSequence($$('.build-files div', root), 'on', 500);
        playSequence($$('.build-log p', root), 'on', 500, () => { btn.disabled = false; });
        break;
      }
      case 'set-project': {
        state.project = btn.dataset.value; save();
        $$('[data-proj-root]').forEach(applyProject);
        break;
      }
      default: break;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-action="lab-search"]')) {
      const box = e.target.closest('[data-lab]');
      box._labQuery = e.target.value; drawLab(box);
    }
    if (e.target.matches('[data-compose]')) {
      const form = e.target.closest('[data-composer]');
      const out = $('[data-compose-out]', form);
      const parts = $$('[data-compose]', form).map((t) => t.value.trim()).filter(Boolean);
      out.textContent = parts.length ? parts.join('\n') : 'Alanları doldurdukça promptunuz burada birleşecek…';
    }
  });

  document.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-check]');
    if (!cb) return;
    const id = cb.dataset.check;
    state.checks[id] = state.checks[id] || [];
    state.checks[id][Number(cb.dataset.i)] = cb.checked;
    save();
    const list = cb.closest('.checklist');
    const total = $$('input', list).length;
    const n = $$('input:checked', list).length;
    $(`[data-check-count="${id}"]`).textContent = `${n}/${total} tamamlandı`;
    if (n === total) toast('Kontrol listesi tamamlandı');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) setNavOpen(false);
    // Sekmelerde ok tuşlarıyla gezinme
    if (e.target.matches('.tab') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const tabs = $$('.tab', e.target.parentElement);
      const i = tabs.indexOf(e.target);
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      n.focus(); n.click();
    }
  });

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('.theme-toggle').setAttribute('aria-label', state.theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç');
  }

  /* ---------- Yönlendirici (hash tabanlı, GitHub Pages ve file:// uyumlu) ---------- */
  let currentRoute = { name: 'home' };
  function parseRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    const mm = h.match(/^modul\/(\d+)/);
    if (mm && getModule(Number(mm[1]))) return { name: 'module', n: Number(mm[1]) };
    if (h.startsWith('prompt-lab')) return { name: 'lab' };
    return { name: 'home' };
  }
  function route() {
    const r = parseRoute();
    const app = $('#app');
    currentRoute = r;
    let title = 'YZ Atölyesi — Yapay Zekâyı Kullan. Ajanlarla Üret.';
    if (r.name === 'module') {
      app.innerHTML = renderModule(r.n);
      const m = getModule(r.n);
      title = `Modül ${pad(r.n)}: ${m.short} — YZ Atölyesi`;
      state.last = r.n; save();
    } else if (r.name === 'lab') {
      app.innerHTML = renderLabPage();
      title = 'Prompt Lab — YZ Atölyesi';
    } else {
      app.innerHTML = renderHome();
    }
    document.title = title;
    renderShell(r);
    hydrate(app);
    if (r.name === 'module') updateCompleteBox(r.n);
    if (isMobile()) setNavOpen(false);
    window.scrollTo(0, 0);
    const h1 = $('h1', app);
    if (h1 && routedOnce) h1.focus({ preventScroll: true });
    routedOnce = true;
  }
  let routedOnce = false;

  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => { if (!isMobile() && document.body.classList.contains('nav-open')) setNavOpen(false); });

  applyTheme();
  $('.nav-toggle').setAttribute('aria-expanded', String(!isMobile() && !state.navCollapsed));
  route();
})();
