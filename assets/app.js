/* ==========================================================================
   NeuraLearn AI — Motion Engine & Live Multi-Agent MongoDB Client
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  // API Base Resolution: same-origin on neuralearn.eldian-network.tech or localhost,
  // fallback to https://neuralearn.eldian-network.tech if opened standalone.
  const params = new URLSearchParams(window.location.search);
  const DEFAULT_SERVER_API = 'https://neuralearn.eldian-network.tech';
  const API_BASE = (
    params.get('api') ||
    ((window.location.protocol === 'http:' || window.location.protocol === 'https:') &&
    !window.location.hostname.endsWith('github.io')
      ? window.location.origin
      : DEFAULT_SERVER_API)
  ).replace(/\/$/, '');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ========================================================================
  // 1. Interactive 60fps Neural Constellation Canvas
  // ========================================================================
  let pulseBurst = 0;
  function initNeuralCanvas() {
    const canvas = $('#neuralBg');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(62, Math.max(26, Math.floor((width * height) / 24000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: 1.3 + Math.random() * 1.6,
        hue: idx % 3 === 0 ? '56, 232, 255' : idx % 3 === 1 ? '139, 92, 246' : '255, 216, 77',
      }));
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
    window.addEventListener('pointerleave', () => { pointer.active = false; });

    function frame() {
      if (document.hidden) {
        requestAnimationFrame(frame);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      if (pulseBurst > 0) pulseBurst = Math.max(0, pulseBurst - 0.025);

      const linkDist = 148 + pulseBurst * 45;
      const mouseDist = 180;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * (1 + pulseBurst * 1.8);
        n.y += n.vy * (1 + pulseBurst * 1.8);

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseDist && d > 1) {
            const force = (1 - d / mouseDist) * 0.014;
            n.x += dx * force;
            n.y += dy * force;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (0.17 + pulseBurst * 0.16);
            ctx.strokeStyle = `rgba(${n.hue}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pd = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (pd < mouseDist) {
            const alpha = (1 - pd / mouseDist) * 0.34;
            ctx.strokeStyle = `rgba(56, 232, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${n.hue}, ${(0.55 + pulseBurst * 0.35).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + pulseBurst * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ========================================================================
  // 2. Kinetic Typography, Scroll Choreography, 3D Tilt & Magnetic Physics
  // ========================================================================
  function initMotionSystem() {
    // Word-mask split while preserving gradient spans
    $$('.mk').forEach((el) => {
      let idx = 0;
      const wrapTextNodes = (node) => {
        [...node.childNodes].forEach((child) => {
          if (child.nodeType === 3) {
            const parts = child.textContent.split(/(\s+)/);
            const frag = document.createDocumentFragment();
            parts.forEach((part) => {
              if (!part.trim()) {
                frag.appendChild(document.createTextNode(part));
              } else {
                const outer = document.createElement('span');
                outer.className = 'w';
                const inner = document.createElement('span');
                inner.style.setProperty('--i', idx++);
                inner.textContent = part;
                outer.appendChild(inner);
                frag.appendChild(outer);
              }
            });
            child.replaceWith(frag);
          } else if (child.nodeType === 1) {
            const outer = document.createElement('span');
            outer.className = 'w';
            const inner = document.createElement('span');
            inner.style.setProperty('--i', idx++);
            inner.className = child.className;
            inner.textContent = child.textContent;
            outer.appendChild(inner);
            child.replaceWith(outer);
          }
        });
      };
      wrapTextNodes(el);
    });

    // Reveal Observer
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$('.rv, .mk').forEach((el) => io.observe(el));

    // Count-up Metrics
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countObserver.unobserve(entry.target);
          const el = entry.target;
          const target = Number(el.dataset.count || 0);
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / 1400);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );
    $$('[data-count]').forEach((el) => countObserver.observe(el));

    // 3D Perspective Tilt + Specular Cursor Spotlight
    if (!prefersReduced) {
      $$('.tilt').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          const rx = ((y / r.height) - 0.5) * -7;
          const ry = ((x / r.width) - 0.5) * 7;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });

      // Magnetic Buttons
      $$('.mag').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const tx = (e.clientX - r.left - r.width / 2) * 0.18;
          const ty = (e.clientY - r.top - r.height / 2) * 0.24;
          btn.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // Marquee Seamless Loop
    const mq = $('#marqueeTrack');
    if (mq) mq.innerHTML += mq.innerHTML;

    // Architecture Card -> SVG Node Link Hover
    $$('.agent-card').forEach((card) => {
      const idx = card.dataset.linkArch;
      const svgNode = $(`.arch-box[data-arch="${idx}"]`);
      if (!svgNode) return;
      card.addEventListener('pointerenter', () => svgNode.classList.add('hot'));
      card.addEventListener('pointerleave', () => svgNode.classList.remove('hot'));
    });

    // Scroll Progress + Sticky Nav Morph + Flow Spine + Active Section Highlight
    const scrollFill = $('#scrollFill');
    const topNav = $('#topNav');
    const flowGrid = $('#flowGrid');
    const flowSteps = $$('.flow-step');
    const navLinks = $$('.nav__links a');
    const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

    function onScroll() {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      scrollFill.style.transform = `scaleX(${Math.min(1, window.scrollY / maxScroll)})`;
      topNav.classList.toggle('scrolled', window.scrollY > 36);

      if (flowGrid) {
        const r = flowGrid.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.78 - r.top) / (r.height + window.innerHeight * 0.12)));
        flowGrid.style.setProperty('--p', p.toFixed(3));
        flowSteps.forEach((st, i) => st.classList.toggle('on', p > i / 4 + 0.04));
      }

      let currentId = '';
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 160) currentId = sec.id;
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ========================================================================
  // 3. Toast Helper
  // ========================================================================
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ========================================================================
  // 4. Interactive NeuraLearn AI Studio + Live MongoDB Integration
  // ========================================================================
  const state = {
    level: 'intermediate',
    interactive: false,
    runId: 0,
    topics: [],
    selectedSubject: 'all',
    lastSummaryText: '',
  };

  const els = {
    studioShell: $('#studioShell'),
    askForm: $('#askForm'),
    qInput: $('#qInput'),
    qBtn: $('#qBtn'),
    depthSeg: $('#depthSeg'),
    depthThumb: $('#depthThumb'),
    typed: $('#typed'),
    caret: $('#caret'),
    telemetryStrip: $('#telemetryStrip'),
    agentNodes: $$('.agent-node'),
    outCards: [$('#outVideo'), $('#outSummary'), $('#outExplain')],
    vList: $('#vList'),
    vidCount: $('#vidCount'),
    sList: $('#sList'),
    examTip: $('#examTip'),
    eList: $('#eList'),
    exampleBox: $('#exampleBox'),
    depthBadge: $('#depthBadge'),
    copySummaryBtn: $('#copySummaryBtn'),
    navStatus: $('#navStatus'),
    navStatusText: $('#navStatusText'),
    apiBadge: $('#apiBadge'),
    apiBadgeText: $('#apiBadgeText'),
    topicSuggestions: $('#topicSuggestions'),
    subjectFilters: $('#subjectFilters'),
    topicGrid: $('#topicGrid'),
    dbCountLabel: $('#dbCountLabel'),
    historyList: $('#historyList'),
  };

  // Segmented Depth Control
  const depthBtns = $$('#depthSeg button');
  function setDepth(level) {
    state.level = level;
    const idx = depthBtns.findIndex((b) => b.dataset.level === level);
    depthBtns.forEach((b, i) => b.classList.toggle('on', i === idx));
    if (els.depthThumb && idx >= 0) {
      els.depthThumb.style.transform = `translateX(${idx * 100}%)`;
    }
  }
  depthBtns.forEach((btn) => btn.addEventListener('click', () => setDepth(btn.dataset.level)));
  setDepth('intermediate');

  // Render Unified Learning Response from API
  function renderUnifiedResponse(data) {
    const videos = data.videos || [];
    els.vidCount.textContent = `${videos.length} curated`;
    els.vList.innerHTML = videos.length
      ? videos
          .map(
            (v) => `
        <a class="vid-item" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
          <span class="vid-play" aria-hidden="true"></span>
          <div class="vid-meta">
            <strong>${esc(v.title)}</strong>
            <span class="mono">${esc(v.channel)} &bull; ${esc(v.duration)}</span>
            <div class="vid-bar"><i></i></div>
          </div>
        </a>`
          )
          .join('')
      : `<div style="color:var(--muted);font-size:13px">No videos found.</div>`;

    const bullets = data.summary?.bullets || [];
    els.sList.innerHTML = bullets.map((b) => `<li>${esc(b)}</li>`).join('');
    state.lastSummaryText = [data.summary?.headline || '', ...bullets.map((b) => `• ${b}`)].filter(Boolean).join('\n');

    if (data.summary?.examTip) {
      els.examTip.hidden = false;
      els.examTip.innerHTML = `<strong>Exam Tip:</strong> ${esc(data.summary.examTip)}`;
    } else {
      els.examTip.hidden = true;
    }

    const steps = data.explanation?.steps || [];
    els.depthBadge.textContent = data.topic?.complexity || state.level;
    els.eList.innerHTML = steps
      .map(
        (st, idx) => `
      <li>
        <span class="step-num mono">${st.stepNumber || idx + 1}</span>
        <div>
          <strong>${esc(st.title)}</strong>
          <span>${esc(st.detail)}</span>
        </div>
      </li>`
      )
      .join('');

    if (data.explanation?.example) {
      els.exampleBox.hidden = false;
      els.exampleBox.innerHTML = `<strong>Worked Example:</strong> ${esc(data.explanation.example)}`;
    } else {
      els.exampleBox.hidden = true;
    }

    // Update Telemetry Tags
    const t = data.topic || {};
    const m = data.meta || {};
    els.telemetryStrip.innerHTML = `
      <span class="tele-tag tele-tag--cyan">${esc(t.subject || 'General')}</span>
      <span class="tele-tag tele-tag--violet">match: ${esc(t.matchType || 'demo')} (${Math.round((t.confidence || 0.8) * 100)}%)</span>
      <span class="tele-tag tele-tag--gold">${esc(m.totalLatencyMs || 0)}ms &bull; MongoDB logged</span>
    `;

    // Update Per-Agent Timings
    (data.agents || []).forEach((ag, idx) => {
      const node = els.agentNodes[idx];
      if (!node) return;
      const msEl = $('[data-ms]', node);
      if (msEl) msEl.textContent = `${ag.durationMs}ms`;
    });
  }

  // Highlight SVG architecture nodes while processing
  function setArchActive(idx) {
    $$('.arch-box').forEach((b) => b.classList.remove('hot'));
    if (idx !== null) {
      const target = $(`.arch-box[data-arch="${idx}"]`);
      if (target) target.classList.add('hot');
    }
  }

  async function askBackend(queryText, scrollToStudio = false) {
    const q = String(queryText || '').trim();
    if (!q) return;

    if (scrollToStudio) {
      $('#studio').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    state.interactive = true;
    const myRun = ++state.runId;
    pulseBurst = 1;

    els.qInput.value = q;
    els.qBtn.disabled = true;
    els.qBtn.innerHTML = '<span>Running...</span>';
    els.studioShell.classList.add('processing');
    els.outCards.forEach((c) => c.classList.remove('show'));
    els.agentNodes.forEach((n) => {
      n.className = 'agent-node';
      const msEl = $('[data-ms]', n);
      if (msEl) msEl.textContent = '...';
    });

    els.typed.textContent = q;
    els.telemetryStrip.innerHTML = `<span class="tele-tag tele-tag--cyan">Dispatching to Orchestrator Agent...</span>`;

    const fetchPromise = fetch(`${API_BASE}/api/topics/process`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q, level: state.level }),
    });

    // Sequential agent activation choreography while request resolves
    for (let i = 0; i < els.agentNodes.length; i++) {
      if (myRun !== state.runId) return;
      els.agentNodes[i].classList.add('on');
      setArchActive(i);
      await sleep(170);
      if (i < els.agentNodes.length - 1) {
        els.agentNodes[i].classList.remove('on');
        els.agentNodes[i].classList.add('done');
      }
    }

    try {
      const res = await fetchPromise;
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      if (myRun !== state.runId) return;

      els.agentNodes.forEach((n) => {
        n.classList.remove('on');
        n.classList.add('done');
      });
      setArchActive('out');
      pulseBurst = 0.85;

      renderUnifiedResponse(data);
      for (const card of els.outCards) {
        card.classList.add('show');
        await sleep(120);
      }

      // Refresh live MongoDB counters & history feed
      refreshBackendData();
      setTimeout(() => setArchActive(null), 1600);
    } catch (err) {
      if (myRun !== state.runId) return;
      els.agentNodes.forEach((n) => (n.className = 'agent-node'));
      setArchActive(null);
      els.telemetryStrip.innerHTML = `<span class="tele-tag" style="color:#fda4af;border-color:rgba(251,113,133,.4)">Backend unreachable (${esc(err.message)})</span>`;
      showToast(`Could not reach backend at ${API_BASE}`);
    } finally {
      if (myRun === state.runId) {
        els.studioShell.classList.remove('processing');
        els.qBtn.disabled = false;
        els.qBtn.innerHTML = '<span>Run Agents</span><span aria-hidden="true">&#9889;</span>';
      }
    }
  }

  // Copy summary button
  els.copySummaryBtn?.addEventListener('click', async () => {
    if (!state.lastSummaryText) return;
    try {
      await navigator.clipboard.writeText(state.lastSummaryText);
      showToast('Summary copied to clipboard');
    } catch {
      showToast('Clipboard unavailable');
    }
  });

  // Form submit + quick chips + marquee clicks + surprise me
  els.askForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    askBackend(els.qInput.value);
  });

  $$('#chips [data-q]').forEach((btn) =>
    btn.addEventListener('click', () => askBackend(btn.dataset.q))
  );

  $('#shuffleBtn')?.addEventListener('click', () => {
    const pool = state.topics.length
      ? state.topics.map((t) => `Explain ${t.title}`)
      : [
          'Explain deadlock in operating systems',
          'What is normalization in DBMS?',
          'Explain graph traversal BFS and DFS',
          'Explain TCP 3-way handshake',
          'Explain eigenvalues and eigenvectors',
        ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    askBackend(pick);
  });

  document.addEventListener('click', (e) => {
    const mqBtn = e.target.closest('.marquee__item');
    if (mqBtn?.dataset.q) {
      askBackend(mqBtn.dataset.q, true);
    }
  });

  // Keyboard shortcut `/` or `Cmd+K` focuses studio prompt
  document.addEventListener('keydown', (e) => {
    if ((e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      els.qInput?.focus();
      $('#studio')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (e.key === 'Escape') closeModal();
  });

  // ========================================================================
  // 5. Live MongoDB Health, Topics Browser & History Feed
  // ========================================================================
  function setOnlineBadge(isOk, text) {
    [els.navStatus, els.apiBadge].forEach((el) => {
      if (!el) return;
      el.classList.remove('ok', 'err');
      el.classList.add(isOk ? 'ok' : 'err');
    });
    if (els.navStatusText) els.navStatusText.textContent = text;
    if (els.apiBadgeText) els.apiBadgeText.textContent = text;
  }

  function renderTopicGrid() {
    const filtered =
      state.selectedSubject === 'all'
        ? state.topics
        : state.topics.filter((t) => t.subject === state.selectedSubject);

    els.dbCountLabel.textContent = `Showing ${filtered.length} of ${state.topics.length} MongoDB records`;

    if (!filtered.length) {
      els.topicGrid.innerHTML = `<div style="color:var(--muted);padding:16px">No topics found for this subject yet.</div>`;
      return;
    }

    els.topicGrid.innerHTML = filtered
      .map(
        (t) => `
      <button type="button" class="topic-card" data-run-topic="${esc(t.title)}">
        <div class="topic-card__top mono">
          <span class="topic-card__subj">${esc(t.subject)}</span>
          <span class="topic-card__hits">${esc(t.source || 'seeded')} &bull; ${t.hitCount || 0} hits</span>
        </div>
        <h4>${esc(t.title)}</h4>
        <p>${esc(t.summary?.headline || 'Click to run through multi-agent pipeline')}</p>
      </button>`
      )
      .join('');

    $$('.topic-card', els.topicGrid).forEach((btn) =>
      btn.addEventListener('click', () => askBackend(`Explain ${btn.dataset.runTopic}`, true))
    );
  }

  function renderSubjectFilters() {
    const subjects = ['all', ...new Set(state.topics.map((t) => t.subject).filter(Boolean))];
    els.subjectFilters.innerHTML = subjects
      .map(
        (s) =>
          `<button type="button" class="filter-pill ${state.selectedSubject === s ? 'on' : ''}" data-subj="${esc(s)}">${
            s === 'all' ? 'All Subjects' : esc(s)
          }</button>`
      )
      .join('');

    $$('.filter-pill', els.subjectFilters).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSubject = btn.dataset.subj;
        renderSubjectFilters();
        renderTopicGrid();
      });
    });
  }

  function renderHistory(history) {
    if (!history.length) {
      els.historyList.innerHTML = `<div style="font-size:13px;color:var(--muted)">No queries processed yet. Ask a topic above to see live MongoDB logs!</div>`;
      return;
    }
    els.historyList.innerHTML = history
      .map((item) => {
        const ago = new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `
        <div class="history-item" data-replay="${esc(item.query)}">
          <div class="history-item__q">${esc(item.query)}</div>
          <div class="history-item__meta mono">
            <span style="color:var(--cyan)">${esc(item.detectedSubject)}</span>
            <span>&bull; ${esc(item.matchType)}</span>
            <span>&bull; ${esc(item.totalLatencyMs)}ms</span>
            <span>&bull; ${ago}</span>
          </div>
        </div>`;
      })
      .join('');

    $$('.history-item', els.historyList).forEach((item) =>
      item.addEventListener('click', () => askBackend(item.dataset.replay, true))
    );
  }

  async function refreshBackendData() {
    try {
      const [healthRes, topicsRes, historyRes] = await Promise.all([
        fetch(`${API_BASE}/api/health`),
        fetch(`${API_BASE}/api/topics?limit=50`),
        fetch(`${API_BASE}/api/history?limit=12`),
      ]);
      if (!healthRes.ok) throw new Error('Health failed');

      const health = await healthRes.json();
      const topicsData = topicsRes.ok ? await topicsRes.json() : { topics: [] };
      const historyData = historyRes.ok ? await historyRes.json() : { history: [] };

      const count = health.stats?.topicsInDb ?? topicsData.count ?? 0;
      setOnlineBadge(true, `MongoDB Online (${count} topics)`);

      state.topics = topicsData.topics || [];
      if (els.topicSuggestions) {
        els.topicSuggestions.innerHTML = state.topics.map((t) => `<option value="${esc(t.title)}"></option>`).join('');
      }
      renderSubjectFilters();
      renderTopicGrid();
      renderHistory(historyData.history || []);
    } catch {
      setOnlineBadge(false, `API Offline (${API_BASE.replace(/^https?:\/\//, '')})`);
      els.dbCountLabel.textContent = 'Connect backend + local MongoDB to browse live records';
    }
  }

  $('#refreshDbBtn')?.addEventListener('click', () => {
    refreshBackendData();
    showToast('Refreshed MongoDB telemetry');
  });

  // ========================================================================
  // 6. Add Custom Topic Modal (Live MongoDB POST /api/topics)
  // ========================================================================
  const addModal = $('#addModal');
  function openModal() {
    addModal?.classList.add('open');
    addModal?.setAttribute('aria-hidden', 'false');
    $('#fTitle')?.focus();
  }
  function closeModal() {
    addModal?.classList.remove('open');
    addModal?.setAttribute('aria-hidden', 'true');
  }

  $('#openAddModal')?.addEventListener('click', openModal);
  $('#closeAddModal')?.addEventListener('click', closeModal);
  $('#cancelAddModal')?.addEventListener('click', closeModal);
  addModal?.addEventListener('click', (e) => {
    if (e.target === addModal) closeModal();
  });

  $('#addTopicForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = $('#saveTopicBtn');
    const title = $('#fTitle').value.trim();
    const subject = $('#fSubject').value.trim();
    const keywords = $('#fKeywords')
      .value.split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    const bullets = $('#fBullets')
      .value.split('\n')
      .map((b) => b.trim())
      .filter(Boolean);
    const overview = $('#fOverview').value.trim();

    saveBtn.disabled = true;
    saveBtn.textContent = 'Saving...';
    try {
      const res = await fetch(`${API_BASE}/api/topics`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          subject,
          keywords,
          videos: [
            {
              title: `${title} — Curated Video Lecture`,
              channel: 'NeuraLearn Custom Feed',
              duration: '11:30',
              url: `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' ' + subject)}`,
            },
          ],
          summary: {
            headline: `${title} — Exam Summary`,
            bullets,
            examTip: `State the core principle of ${title} and illustrate with a concise diagram.`,
          },
          explanation: {
            overview,
            steps: [
              { stepNumber: 1, title: 'Core Concept', detail: overview },
              { stepNumber: 2, title: 'Key Mechanism', detail: bullets[0] || `Break down how ${title} operates.` },
              { stepNumber: 3, title: 'Practical Application', detail: bullets[1] || `Apply ${title} to an engineering scenario.` },
            ],
            example: `Custom topic added directly into local MongoDB during live demonstration.`,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save topic');

      e.target.reset();
      closeModal();
      showToast(`Saved "${data.title}" to MongoDB!`);
      await refreshBackendData();
      askBackend(`Explain ${data.title}`, true);
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = 'Save to MongoDB';
    }
  });

  // ========================================================================
  // 7. Ambient Auto-Showcase (Runs smoothly until the user interacts)
  // ========================================================================
  const SHOWCASE = [
    {
      query: 'Explain deadlock in operating systems',
      topic: { subject: 'Operating Systems', complexity: 'intermediate', matchType: 'exact', confidence: 0.99 },
      videos: [
        { title: 'Deadlock Explained with a Real-World Example', channel: 'Gate Smashers', duration: '11:42', url: 'https://www.youtube.com/results?search_query=deadlock+operating+system' },
        { title: "Banker's Algorithm & Deadlock Avoidance", channel: 'Neso Academy', duration: '14:20', url: 'https://www.youtube.com/results?search_query=bankers+algorithm' },
      ],
      summary: {
        headline: 'Deadlock in 3 Key Points',
        bullets: [
          'Processes block forever because each holds a resource another process is waiting for.',
          'Requires all four Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
          'Break any one condition to prevent deadlock or apply Banker’s Algorithm for safe avoidance.',
        ],
        examTip: 'Draw a Resource Allocation Graph (RAG) cycle alongside the 4 Coffman conditions.',
      },
      explanation: {
        steps: [
          { stepNumber: 1, title: 'Resource Ownership', detail: 'P1 holds R1 and requests R2 while P2 holds R2 and requests R1.' },
          { stepNumber: 2, title: 'Wait-For Cycle', detail: 'A cycle in a single-instance RAG confirms a permanent deadlock state.' },
          { stepNumber: 3, title: 'Prevent or Avoid', detail: 'Enforce resource ordering to eliminate circular wait completely.' },
        ],
        example: 'Four-way traffic gridlock where every car occupies one lane and waits on the car ahead.',
      },
      agents: [{ durationMs: 9 }, { durationMs: 14 }, { durationMs: 11 }, { durationMs: 18 }],
      meta: { totalLatencyMs: 24 },
    },
    {
      query: 'What is normalization in DBMS?',
      topic: { subject: 'DBMS', complexity: 'intermediate', matchType: 'exact', confidence: 0.98 },
      videos: [
        { title: '1NF, 2NF, 3NF and BCNF in One Sitting', channel: 'Gate Smashers', duration: '14:05', url: 'https://www.youtube.com/results?search_query=normalization+dbms' },
      ],
      summary: {
        headline: 'Normalization in 3 Lines',
        bullets: [
          'Organizes relational schemas to remove redundancy and insertion/update/deletion anomalies.',
          '1NF = atomic values; 2NF = no partial dependency; 3NF = no transitive dependency; BCNF = every determinant is a super key.',
          'Production designs typically target 3NF or BCNF with lossless-join decomposition.',
        ],
        examTip: 'Show a concrete table decomposition from 1NF -> 3NF for full exam credit.',
      },
      explanation: {
        steps: [
          { stepNumber: 1, title: 'Eliminate Repeating Groups (1NF)', detail: 'Store single atomic values in every cell.' },
          { stepNumber: 2, title: 'Remove Partial Dependencies (2NF)', detail: 'Non-key attributes must depend on the whole composite key.' },
          { stepNumber: 3, title: 'Remove Transitive Dependencies (3NF)', detail: 'Split non-key -> non-key chains into separate tables.' },
        ],
        example: 'Splitting StudentCourse into Students, Courses, and Enrollments eliminates duplicated student names.',
      },
      agents: [{ durationMs: 8 }, { durationMs: 12 }, { durationMs: 10 }, { durationMs: 16 }],
      meta: { totalLatencyMs: 21 },
    },
  ];

  async function runAutoShowcase() {
    if (prefersReduced) {
      els.typed.textContent = SHOWCASE[0].query;
      renderUnifiedResponse(SHOWCASE[0]);
      els.agentNodes.forEach((n) => n.classList.add('done'));
      els.outCards.forEach((c) => c.classList.add('show'));
      return;
    }

    await sleep(600);
    for (let k = 0; !state.interactive; k++) {
      const sample = SHOWCASE[k % SHOWCASE.length];
      els.outCards.forEach((c) => c.classList.remove('show'));
      els.agentNodes.forEach((n) => {
        n.className = 'agent-node';
        const msEl = $('[data-ms]', n);
        if (msEl) msEl.textContent = '--';
      });
      els.typed.textContent = '';

      for (const ch of sample.query) {
        if (state.interactive) return;
        els.typed.textContent += ch;
        await sleep(24);
      }
      await sleep(220);

      for (let i = 0; i < els.agentNodes.length; i++) {
        if (state.interactive) return;
        els.agentNodes[i].classList.add('on');
        await sleep(240);
        els.agentNodes[i].classList.remove('on');
        els.agentNodes[i].classList.add('done');
      }
      if (state.interactive) return;

      renderUnifiedResponse(sample);
      for (const card of els.outCards) {
        if (state.interactive) return;
        card.classList.add('show');
        await sleep(160);
      }
      await sleep(5200);
    }
  }

  // Boot everything
  initNeuralCanvas();
  initMotionSystem();
  refreshBackendData();
  runAutoShowcase();
})();
