/* ==========================================================================
   NeuraLearn AI — Multi-Page Motion Engine, Page Transitions & MongoDB Client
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
  const currentPage = document.body.dataset.page || 'home';

  // Admin Session Helpers (Bearer Token stored in localStorage)
  const TOKEN_KEY = 'neuralearn_admin_token';
  const getAdminToken = () => localStorage.getItem(TOKEN_KEY) || '';
  const setAdminToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));
  const authHeaders = (extra = {}) => {
    const t = getAdminToken();
    return t ? { ...extra, Authorization: `Bearer ${t}` } : { ...extra };
  };

  async function checkAdminSession() {
    const t = getAdminToken();
    if (!t) return { authenticated: false, username: null };
    try {
      const r = await fetch(`${API_BASE}/api/auth/me`, { headers: authHeaders() });
      const d = await r.json();
      if (!d.authenticated) setAdminToken('');
      return d;
    } catch {
      return { authenticated: false, username: null };
    }
  }

  function performLogout() {
    setAdminToken('');
    fetch(`${API_BASE}/api/auth/logout`, { method: 'POST' }).catch(() => {});
    const bar = $('#adminGlobalBar');
    if (bar) bar.remove();
    showToast('Logged out of Admin Mode');
    setTimeout(() => {
      if (currentPage === 'admin') {
        window.location.reload();
      } else {
        window.location.reload();
      }
    }, 350);
  }

  function renderGlobalAdminBar(session) {
    const existing = $('#adminGlobalBar');
    if (!session?.authenticated) {
      if (existing) existing.remove();
      return;
    }
    const navWrap = $('.nav-wrap');
    if (!navWrap) return;

    // Update Admin nav link label across desktop & mobile drawers
    $$('a[href="admin.html"]').forEach((a) => {
      if (a.closest('.nav__links') || a.closest('.mobile-drawer')) {
        a.textContent = `Admin (${session.username})`;
      }
    });

    if (existing) return;
    const bar = document.createElement('div');
    bar.id = 'adminGlobalBar';
    bar.className = 'admin-global-bar mono';
    bar.innerHTML = `
      <div class="admin-global-bar__left">
        <span class="admin-global-bar__dot" aria-hidden="true"></span>
        <span><strong>Admin Logged In:</strong> ${esc(session.username)} &bull; Moderation controls unlocked across all pages</span>
      </div>
      <div class="admin-global-bar__actions">
        <a class="icon-btn mono" href="admin.html" data-nav>Admin Panel</a>
        <a class="icon-btn mono" href="history.html" data-nav>Manage Logs</a>
        <button type="button" class="admin-logout-btn mono" id="globalLogoutBtn">Log Out</button>
      </div>
    `;
    navWrap.appendChild(bar);
    $('#globalLogoutBtn', bar)?.addEventListener('click', performLogout);
  }

  // ========================================================================
  // 1. Cinematic Animated Page Transitions
  // ========================================================================
  function navigateWithTransition(href) {
    if (!href) return;
    if (prefersReduced) {
      window.location.href = href;
      return;
    }
    const curtain = $('#pageCurtain');
    document.body.classList.add('page-leaving');
    curtain?.classList.add('active');
    setTimeout(() => {
      window.location.href = href;
    }, 240);
  }

  function initPageTransitions() {
    // Clean up transition classes if user hits browser Back button (bfcache)
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-leaving');
      $('#pageCurtain')?.classList.remove('active');
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-nav]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http')) return;
      const targetUrl = new URL(href, window.location.href);
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
        return;
      }
      e.preventDefault();
      navigateWithTransition(href);
    });

    // Mobile drawer toggle
    const toggle = $('#menuToggle');
    const drawer = $('#mobileDrawer');
    toggle?.addEventListener('click', () => drawer?.classList.toggle('open'));
  }

  // ========================================================================
  // 2. Interactive 60fps Neural Constellation Canvas
  // ========================================================================
  let pulseBurst = 0;
  function initNeuralCanvas() {
    const canvas = $('#neuralBg');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };
    let nodes = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 28000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.3 + Math.random() * 1.4,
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

      const linkDist = 144 + pulseBurst * 40;
      const mouseDist = 170;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * (1 + pulseBurst * 1.6);
        n.y += n.vy * (1 + pulseBurst * 1.6);
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (0.15 + pulseBurst * 0.14);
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
            const alpha = (1 - pd / mouseDist) * 0.3;
            ctx.strokeStyle = `rgba(56, 232, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${n.hue}, ${(0.5 + pulseBurst * 0.35).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + pulseBurst * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ========================================================================
  // 3. Shared Micro-Interactions, Reveals, Toast & Global Health Check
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

  function initSharedMotion() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    $$('.rv').forEach((el) => io.observe(el));

    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countObs.unobserve(entry.target);
          const el = entry.target;
          const target = Number(el.dataset.count || 0);
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / 1300);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 4))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );
    $$('[data-count]').forEach((el) => countObs.observe(el));

    if (!prefersReduced) {
      $$('.tilt').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
          card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
      });

      $$('.mag').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const tx = (e.clientX - r.left - r.width / 2) * 0.16;
          const ty = (e.clientY - r.top - r.height / 2) * 0.22;
          btn.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
      });
    }

    const mq = $('#marqueeTrack');
    if (mq) mq.innerHTML += mq.innerHTML;

    const scrollFill = $('#scrollFill');
    const topNav = $('#topNav');
    function onScroll() {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      if (scrollFill) scrollFill.style.transform = `scaleX(${Math.min(1, window.scrollY / maxScroll)})`;
      topNav?.classList.toggle('scrolled', window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  async function refreshGlobalHealth() {
    const navStatus = $('#navStatus');
    const navText = $('#navStatusText');
    try {
      const r = await fetch(`${API_BASE}/api/health`);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      navStatus?.classList.remove('err');
      navStatus?.classList.add('ok');
      if (navText) navText.textContent = `MongoDB Online (${d.stats?.topicsInDb ?? 0} topics)`;
      return d;
    } catch {
      navStatus?.classList.remove('ok');
      navStatus?.classList.add('err');
      if (navText) navText.textContent = 'API Offline';
      return null;
    }
  }

  // ========================================================================
  // 4. Page Module: AI Study Studio (/studio.html)
  // ========================================================================
  function initStudioPage() {
    const state = { level: 'intermediate', runId: 0, topics: [], lastSummaryText: '' };
    const studioShell = $('#studioShell');
    const askForm = $('#askForm');
    const qInput = $('#qInput');
    const qBtn = $('#qBtn');
    const depthBtns = $$('#depthSeg button');
    const depthThumb = $('#depthThumb');
    const typed = $('#typed');
    const telemetryStrip = $('#telemetryStrip');
    const agentNodes = $$('.agent-node');
    const outCards = [$('#outVideo'), $('#outSummary'), $('#outExplain')];
    const vList = $('#vList');
    const vidCount = $('#vidCount');
    const sList = $('#sList');
    const examTip = $('#examTip');
    const eOverview = $('#eOverview');
    const eList = $('#eList');
    const exampleBox = $('#exampleBox');
    const depthBadge = $('#depthBadge');

    function setDepth(level) {
      state.level = level;
      const idx = depthBtns.findIndex((b) => b.dataset.level === level);
      depthBtns.forEach((b, i) => b.classList.toggle('on', i === idx));
      if (depthThumb && idx >= 0) depthThumb.style.transform = `translateX(${idx * 100}%)`;
    }
    depthBtns.forEach((b) => b.addEventListener('click', () => setDepth(b.dataset.level)));
    setDepth('intermediate');

    function renderResponse(data) {
      const videos = data.videos || [];
      vidCount.textContent = `${videos.length} curated video${videos.length === 1 ? '' : 's'}`;
      vList.innerHTML = videos.length
        ? videos
            .map(
              (v) => `
          <a class="vid-item" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
            <span class="vid-play" aria-hidden="true"></span>
            <div class="vid-meta">
              <strong>${esc(v.title)}</strong>
              <span class="mono">${esc(v.channel)} &bull; ${esc(v.duration)}</span>
            </div>
          </a>`
            )
            .join('')
        : `<p style="color:var(--muted)">No videos found.</p>`;

      const bullets = data.summary?.bullets || [];
      sList.innerHTML = bullets.map((b) => `<li>${esc(b)}</li>`).join('');
      state.lastSummaryText = [data.summary?.headline || '', ...bullets.map((b) => `• ${b}`)].filter(Boolean).join('\n');

      if (data.summary?.examTip) {
        examTip.hidden = false;
        examTip.innerHTML = `<strong>Exam Tip:</strong> ${esc(data.summary.examTip)}`;
      } else {
        examTip.hidden = true;
      }

      depthBadge.textContent = data.topic?.complexity || state.level;
      eOverview.textContent = data.explanation?.overview || '';
      const steps = data.explanation?.steps || [];
      eList.innerHTML = steps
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

      if (data.explanation?.sourceUrl) {
        exampleBox.hidden = false;
        exampleBox.innerHTML = `<strong>Verified Web Source (${esc(data.explanation.sourceName || 'Web')}):</strong> <a href="${esc(data.explanation.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);text-decoration:underline">Read Full Reference Article &nearr;</a>`;
      } else if (data.explanation?.example) {
        exampleBox.hidden = false;
        exampleBox.innerHTML = `<strong>Worked Example:</strong> ${esc(data.explanation.example)}`;
      } else {
        exampleBox.hidden = true;
      }

      const t = data.topic || {};
      const m = data.meta || {};
      const matchBadge = t.matchType === 'web'
        ? `live web (${esc(t.sourceName || 'Wikipedia')})`
        : `match: ${esc(t.matchType || 'demo')} (${Math.round((t.confidence || 0.8) * 100)}%)`;
      telemetryStrip.innerHTML = `
        <span class="tele-tag tele-tag--cyan">${esc(t.subject || 'General')}</span>
        <span class="tele-tag tele-tag--violet">${matchBadge}</span>
        <span class="tele-tag tele-tag--gold">${esc(m.totalLatencyMs || 0)}ms &bull; MongoDB logged</span>
      `;

      (data.agents || []).forEach((ag, idx) => {
        const msEl = agentNodes[idx] && $('[data-ms]', agentNodes[idx]);
        if (msEl) msEl.textContent = `${ag.durationMs}ms`;
      });
    }

    async function runQuery(queryText) {
      const q = String(queryText || '').trim();
      if (!q) return;
      const myRun = ++state.runId;
      pulseBurst = 1;

      qInput.value = q;
      qBtn.disabled = true;
      qBtn.innerHTML = '<span>Running...</span>';
      studioShell?.classList.add('processing');
      outCards.forEach((c) => c?.classList.remove('show'));
      agentNodes.forEach((n) => {
        n.className = 'agent-node';
        const msEl = $('[data-ms]', n);
        if (msEl) msEl.textContent = '...';
      });
      typed.textContent = q;
      telemetryStrip.innerHTML = `<span class="tele-tag tele-tag--cyan">Dispatching to Orchestrator Agent...</span>`;

      const req = fetch(`${API_BASE}/api/topics/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, level: state.level }),
      });

      for (let i = 0; i < agentNodes.length; i++) {
        if (myRun !== state.runId) return;
        agentNodes[i].classList.add('on');
        await sleep(150);
        if (i < agentNodes.length - 1) {
          agentNodes[i].classList.remove('on');
          agentNodes[i].classList.add('done');
        }
      }

      try {
        const res = await req;
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
        if (myRun !== state.runId) return;

        agentNodes.forEach((n) => {
          n.classList.remove('on');
          n.classList.add('done');
        });
        renderResponse(data);
        for (const card of outCards) {
          card?.classList.add('show');
          await sleep(110);
        }
        refreshGlobalHealth();
      } catch (err) {
        if (myRun !== state.runId) return;
        agentNodes.forEach((n) => (n.className = 'agent-node'));
        telemetryStrip.innerHTML = `<span class="tele-tag" style="color:#fda4af">Backend unreachable (${esc(err.message)})</span>`;
        showToast('Could not reach backend API');
      } finally {
        if (myRun === state.runId) {
          studioShell?.classList.remove('processing');
          qBtn.disabled = false;
          qBtn.innerHTML = '<span>Run Agents</span><span aria-hidden="true">&#9889;</span>';
        }
      }
    }

    askForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      runQuery(qInput.value);
    });
    $$('#chips [data-q]').forEach((btn) => btn.addEventListener('click', () => runQuery(btn.dataset.q)));
    $('#copySummaryBtn')?.addEventListener('click', async () => {
      if (!state.lastSummaryText) return;
      try {
        await navigator.clipboard.writeText(state.lastSummaryText);
        showToast('Summary copied to clipboard');
      } catch {
        showToast('Clipboard unavailable');
      }
    });

    // Load topic suggestions for autocomplete & randomizer
    fetch(`${API_BASE}/api/topics?limit=300`)
      .then((r) => (r.ok ? r.json() : { topics: [] }))
      .then((d) => {
        state.topics = d.topics || [];
        const dl = $('#topicSuggestions');
        if (dl) dl.innerHTML = state.topics.map((t) => `<option value="${esc(t.title)}"></option>`).join('');
      })
      .catch(() => {});

    $('#shuffleBtn')?.addEventListener('click', () => {
      const pool = state.topics.length
        ? state.topics.map((t) => `Explain ${t.title}`)
        : ['Explain deadlock in operating systems', 'What is normalization in DBMS?', 'Explain gradient descent in machine learning'];
      runQuery(pool[Math.floor(Math.random() * pool.length)]);
    });

    // Auto-run query from URL `?q=...` or default starter query so Studio feels immediately alive
    const initialQ = params.get('q') || 'Explain deadlock in operating systems';
    runQuery(initialQ);
  }

  // ========================================================================
  // 5. Page Module: Architecture (/architecture.html)
  // ========================================================================
  function initArchitecturePage() {
    $$('.agent-card').forEach((card) => {
      const idx = card.dataset.linkArch;
      const svgNode = $(`.arch-box[data-arch="${idx}"]`);
      if (!svgNode) return;
      card.addEventListener('pointerenter', () => svgNode.classList.add('hot'));
      card.addEventListener('pointerleave', () => svgNode.classList.remove('hot'));
    });
  }

  // ========================================================================
  // 6. Page Module: MongoDB Knowledge Base (/knowledge.html)
  // ========================================================================
  function initKnowledgePage() {
    let topics = [];
    let selectedSubject = 'all';
    let searchTerm = '';
    let isAdmin = false;

    const topicGrid = $('#topicGrid');
    const subjectFilters = $('#subjectFilters');
    const dbCountLabel = $('#dbCountLabel');
    const kbSearch = $('#kbSearch');

    function renderFilters() {
      const subjects = ['all', ...new Set(topics.map((t) => t.subject).filter(Boolean))];
      subjectFilters.innerHTML = subjects
        .map(
          (s) =>
            `<button type="button" class="filter-pill ${selectedSubject === s ? 'on' : ''}" data-subj="${esc(s)}">${
              s === 'all' ? 'All Subjects' : esc(s)
            }</button>`
        )
        .join('');

      $$('.filter-pill', subjectFilters).forEach((btn) =>
        btn.addEventListener('click', () => {
          selectedSubject = btn.dataset.subj;
          renderFilters();
          renderGrid();
        })
      );
    }

    function renderGrid() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = topics.filter((t) => {
        const matchSubj = selectedSubject === 'all' || t.subject === selectedSubject;
        const matchSearch =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          (t.summary?.headline || '').toLowerCase().includes(q);
        return matchSubj && matchSearch;
      });

      dbCountLabel.textContent = `Showing ${filtered.length} of ${topics.length} MongoDB records`;

      if (!filtered.length) {
        topicGrid.innerHTML = `<div class="card"><p>No matching topics found. Try adding a custom topic!</p></div>`;
        return;
      }

      topicGrid.innerHTML = filtered
        .map(
          (t) => `
        <article class="topic-card">
          <div class="topic-card__top mono">
            <span class="topic-card__subj">${esc(t.subject)}</span>
            <span style="color:var(--muted)">${esc(t.source || 'seeded')} &bull; ${t.hitCount || 0} hits</span>
          </div>
          <h4>${esc(t.title)}</h4>
          <p>${esc(t.summary?.headline || 'Curated multi-agent topic stored in MongoDB.')}</p>
          <div class="topic-card__actions">
            <a class="btn btn--primary btn--sm" href="studio.html?q=${encodeURIComponent('Explain ' + t.title)}" data-nav>Run in Studio &rarr;</a>
            ${isAdmin && t.source !== 'seeded' ? `<button class="btn btn--danger btn--sm mono" type="button" data-del="${esc(t.slug)}">Delete</button>` : `<span class="mono" style="font-size:11.5px;color:var(--muted)">${esc(t.difficulty || 'intermediate')}</span>`}
          </div>
        </article>`
        )
        .join('');

      $$('[data-del]', topicGrid).forEach((btn) =>
        btn.addEventListener('click', async () => {
          const slug = btn.dataset.del;
          try {
            const res = await fetch(`${API_BASE}/api/topics/${encodeURIComponent(slug)}`, {
              method: 'DELETE',
              headers: authHeaders(),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Delete failed');
            showToast(`Removed topic "${slug}" from MongoDB`);
            loadTopics();
            refreshGlobalHealth();
          } catch (err) {
            showToast(err.message);
          }
        })
      );
    }

    async function loadTopics() {
      try {
        const [session, res] = await Promise.all([
          checkAdminSession(),
          fetch(`${API_BASE}/api/topics?limit=300`),
        ]);
        isAdmin = Boolean(session.authenticated);
        const d = await res.json();
        topics = d.topics || [];
        renderFilters();
        renderGrid();
      } catch {
        dbCountLabel.textContent = 'Unable to load MongoDB topics.';
      }
    }

    kbSearch?.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderGrid();
    });

    // Modal handlers
    const modal = $('#addModal');
    const openModal = () => { modal?.classList.add('open'); $('#fTitle')?.focus(); };
    const closeModal = () => modal?.classList.remove('open');
    $('#openAddModal')?.addEventListener('click', openModal);
    $('#closeAddModal')?.addEventListener('click', closeModal);
    $('#cancelAddModal')?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    $('#addTopicForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const saveBtn = $('#saveTopicBtn');
      const title = $('#fTitle').value.trim();
      const subject = $('#fSubject').value.trim();
      const keywords = $('#fKeywords').value.split(',').map((k) => k.trim()).filter(Boolean);
      const bullets = $('#fBullets').value.split('\n').map((b) => b.trim()).filter(Boolean);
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
            videos: [{ title: `${title} — Curated Lecture`, channel: 'NeuraLearn Custom Feed', duration: '11:30', url: `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' ' + subject)}` }],
            summary: { headline: `${title} — Exam Summary`, bullets, examTip: `State the core principle of ${title} with an example.` },
            explanation: {
              overview,
              steps: [
                { stepNumber: 1, title: 'Core Concept', detail: overview },
                { stepNumber: 2, title: 'Key Mechanism', detail: bullets[0] || `Break down how ${title} operates.` },
                { stepNumber: 3, title: 'Application', detail: bullets[1] || `Apply ${title} to an engineering problem.` },
              ],
              example: `Custom syllabus topic persisted into local MongoDB.`,
            },
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to save');
        e.target.reset();
        closeModal();
        showToast(`Saved "${data.title}" to MongoDB!`);
        await loadTopics();
        refreshGlobalHealth();
      } catch (err) {
        showToast(`Error: ${err.message}`);
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Save to MongoDB';
      }
    });

    loadTopics();
  }

  // ========================================================================
  // 7. Page Module: Live Query Telemetry (/history.html)
  // ========================================================================
  function initHistoryPage() {
    const cardsEl = $('#historyCards');
    const clearAllBtn = $('#historyClearAllBtn');
    const adminBtn = $('#historyAdminBtn');
    let isAdmin = false;

    async function loadHistory() {
      const [session, health] = await Promise.all([checkAdminSession(), refreshGlobalHealth()]);
      isAdmin = Boolean(session.authenticated);
      if (clearAllBtn) clearAllBtn.hidden = !isAdmin;
      if (adminBtn) {
        adminBtn.textContent = isAdmin ? `Admin (${session.username})` : 'Admin Login to Manage';
      }

      if (health) {
        $('#kpiTopics').textContent = String(health.stats?.topicsInDb ?? 0);
        $('#kpiQueries').textContent = String(health.stats?.queriesProcessed ?? 0);
        $('#kpiState').textContent = health.database?.connected ? 'Connected' : 'Offline';
      }

      try {
        const res = await fetch(`${API_BASE}/api/history?limit=60`);
        const data = await res.json();
        const items = data.history || [];

        if (items.length) {
          const avg = Math.round(items.reduce((acc, x) => acc + (x.totalLatencyMs || 0), 0) / items.length);
          $('#kpiLatency').textContent = `${avg}ms`;
        } else {
          $('#kpiLatency').textContent = '--';
        }

        if (!items.length) {
          cardsEl.innerHTML = `<div class="card"><p>No queries recorded yet. Head to the AI Studio to run your first topic!</p></div>`;
          return;
        }

        cardsEl.innerHTML = items
          .map((item) => {
            const when = new Date(item.createdAt).toLocaleString();
            const traces = (item.agentTrace || [])
              .map((a) => `<span class="tele-tag mono">${esc(a.agent)}: ${esc(a.durationMs)}ms</span>`)
              .join('');
            return `
            <article class="hcard">
              <div style="flex:1;min-width:260px">
                <div class="hcard__q">${esc(item.query)}</div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px" class="mono">
                  <span class="tele-tag tele-tag--cyan">${esc(item.detectedSubject)}</span>
                  <span class="tele-tag tele-tag--violet">match: ${esc(item.matchType)} (${Math.round((item.confidence || 0.75) * 100)}%)</span>
                  <span class="tele-tag tele-tag--gold">${esc(item.totalLatencyMs)}ms</span>
                  <span style="color:var(--muted);align-self:center">${esc(when)}</span>
                </div>
                <div class="hcard__traces">${traces}</div>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
                <a class="btn btn--primary btn--sm" href="studio.html?q=${encodeURIComponent(item.query)}" data-nav>Replay in Studio &rarr;</a>
                ${isAdmin ? `<button class="btn btn--danger btn--sm mono" type="button" data-del-log="${esc(item._id)}">Delete</button>` : ''}
              </div>
            </article>`;
          })
          .join('');

        $$('[data-del-log]', cardsEl).forEach((btn) =>
          btn.addEventListener('click', async () => {
            try {
              const r = await fetch(`${API_BASE}/api/history/${encodeURIComponent(btn.dataset.delLog)}`, {
                method: 'DELETE',
                headers: authHeaders(),
              });
              const d = await r.json();
              if (!r.ok) throw new Error(d.error || 'Delete failed');
              showToast('Deleted unwanted query log');
              loadHistory();
            } catch (err) {
              showToast(err.message);
            }
          })
        );
      } catch {
        cardsEl.innerHTML = `<div class="card"><p>Could not load MongoDB query history.</p></div>`;
      }
    }

    clearAllBtn?.addEventListener('click', async () => {
      if (!window.confirm('Clear ALL query logs from MongoDB?')) return;
      try {
        const r = await fetch(`${API_BASE}/api/history`, { method: 'DELETE', headers: authHeaders() });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Failed to clear logs');
        showToast(`Cleared ${d.deletedCount} query logs`);
        loadHistory();
      } catch (err) {
        showToast(err.message);
      }
    });

    $('#refreshHistoryBtn')?.addEventListener('click', () => {
      loadHistory();
      showToast('Refreshed live MongoDB logs');
    });
    loadHistory();
  }

  // ========================================================================
  // 8. Page Module: Admin Login & Moderation Panel (/admin.html)
  // ========================================================================
  function initAdminPage() {
    const loginView = $('#loginView');
    const dashView = $('#adminDashboard');
    const loginForm = $('#loginForm');
    const loginErr = $('#loginErr');
    const loginBtn = $('#loginBtn');
    const admLogList = $('#admLogList');
    const admTopicList = $('#admTopicList');
    const admLogSearch = $('#admLogSearch');

    let allLogs = [];

    function renderLogs() {
      const q = (admLogSearch?.value || '').trim().toLowerCase();
      const list = q ? allLogs.filter((l) => l.query.toLowerCase().includes(q) || (l.detectedSubject || '').toLowerCase().includes(q)) : allLogs;

      if (!list.length) {
        admLogList.innerHTML = `<div class="card"><p style="color:var(--muted)">No query logs found. Clean slate!</p></div>`;
        return;
      }

      admLogList.innerHTML = list
        .map((item) => {
          const when = new Date(item.createdAt).toLocaleString();
          return `
          <article class="hcard">
            <div style="flex:1;min-width:240px">
              <div class="hcard__q">${esc(item.query)}</div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:12px" class="mono">
                <span class="tele-tag tele-tag--cyan">${esc(item.detectedSubject)}</span>
                <span class="tele-tag tele-tag--violet">${esc(item.matchType)}</span>
                <span class="tele-tag tele-tag--gold">${esc(item.totalLatencyMs)}ms</span>
                <span style="color:var(--muted);align-self:center">${esc(when)}</span>
              </div>
            </div>
            <button class="btn btn--danger btn--sm mono" type="button" data-adm-del-log="${esc(item._id)}">Delete Log</button>
          </article>`;
        })
        .join('');

      $$('[data-adm-del-log]', admLogList).forEach((btn) =>
        btn.addEventListener('click', async () => {
          try {
            const r = await fetch(`${API_BASE}/api/history/${encodeURIComponent(btn.dataset.admDelLog)}`, {
              method: 'DELETE',
              headers: authHeaders(),
            });
            const d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Failed');
            showToast(`Removed log: "${d.query}"`);
            loadAdminData();
          } catch (err) {
            showToast(err.message);
          }
        })
      );
    }

    async function loadAdminData() {
      try {
        const [histRes, topRes] = await Promise.all([
          fetch(`${API_BASE}/api/history?limit=150`),
          fetch(`${API_BASE}/api/topics?limit=300`),
        ]);
        const histData = await histRes.json();
        const topData = await topRes.json();

        allLogs = histData.history || [];
        const allTopics = topData.topics || [];
        const seeded = allTopics.filter((t) => t.source === 'seeded');
        const extra = allTopics.filter((t) => t.source !== 'seeded');

        $('#admLogCount').textContent = String(allLogs.length);
        $('#admExtraCount').textContent = String(extra.length);
        $('#admSeededCount').textContent = String(seeded.length);

        renderLogs();

        if (!extra.length) {
          admTopicList.innerHTML = `<div class="card"><p style="color:var(--muted)">No extra web/custom topics cached. Only your ${seeded.length} curated topics are in MongoDB.</p></div>`;
        } else {
          admTopicList.innerHTML = extra
            .map(
              (t) => `
            <article class="topic-card">
              <div class="topic-card__top mono">
                <span class="topic-card__subj">${esc(t.subject)}</span>
                <span style="color:var(--muted)">${esc(t.source)} &bull; ${t.hitCount || 0} hits</span>
              </div>
              <h4>${esc(t.title)}</h4>
              <p>${esc(t.summary?.headline || '')}</p>
              <div class="topic-card__actions">
                <a class="icon-btn mono" href="studio.html?q=${encodeURIComponent('Explain ' + t.title)}" data-nav>Inspect</a>
                <button class="btn btn--danger btn--sm mono" type="button" data-adm-del-topic="${esc(t.slug)}">Delete Topic</button>
              </div>
            </article>`
            )
            .join('');

          $$('[data-adm-del-topic]', admTopicList).forEach((btn) =>
            btn.addEventListener('click', async () => {
              try {
                const r = await fetch(`${API_BASE}/api/topics/${encodeURIComponent(btn.dataset.admDelTopic)}`, {
                  method: 'DELETE',
                  headers: authHeaders(),
                });
                const d = await r.json();
                if (!r.ok) throw new Error(d.error || 'Failed');
                showToast(`Deleted cached topic "${d.slug}"`);
                loadAdminData();
                refreshGlobalHealth();
              } catch (err) {
                showToast(err.message);
              }
            })
          );
        }
      } catch {
        showToast('Failed to load admin data');
      }
    }

    function showView(authenticated, username) {
      loginView.hidden = authenticated;
      dashView.hidden = !authenticated;
      if (authenticated) {
        $('#adminUserLabel').textContent = username || 'osculative';
        loadAdminData();
      }
    }

    loginForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      loginErr.hidden = true;
      loginBtn.disabled = true;
      loginBtn.textContent = 'Signing in...';
      try {
        const r = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: $('#loginUser').value.trim(),
            password: $('#loginPass').value,
          }),
        });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Invalid credentials');
        setAdminToken(d.token);
        showToast(`Welcome back, ${d.username}`);
        renderGlobalAdminBar({ authenticated: true, username: d.username });
        showView(true, d.username);
      } catch (err) {
        loginErr.textContent = err.message;
        loginErr.hidden = false;
      } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Sign In to Admin Panel →';
      }
    });

    $('#logoutBtn')?.addEventListener('click', performLogout);

    $('#clearAllLogsBtn')?.addEventListener('click', async () => {
      if (!window.confirm('Delete ALL query logs from MongoDB?')) return;
      try {
        const r = await fetch(`${API_BASE}/api/history`, { method: 'DELETE', headers: authHeaders() });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Failed');
        showToast(`Cleared ${d.deletedCount} query logs`);
        loadAdminData();
      } catch (err) {
        showToast(err.message);
      }
    });

    $('#resetDemoBtn')?.addEventListener('click', async () => {
      if (!window.confirm('Remove ALL non-seeded cached/custom topics AND clear ALL query logs? (Your 18 curated engineering topics will stay safe.)')) return;
      try {
        const r = await fetch(`${API_BASE}/api/admin/reset-demo`, { method: 'POST', headers: authHeaders() });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Failed');
        showToast(`Reset complete: removed ${d.removedTopics} topics & ${d.removedLogs} logs`);
        loadAdminData();
        refreshGlobalHealth();
      } catch (err) {
        showToast(err.message);
      }
    });

    admLogSearch?.addEventListener('input', renderLogs);
    $('#admRefreshBtn')?.addEventListener('click', () => {
      loadAdminData();
      showToast('Refreshed admin telemetry');
    });

    checkAdminSession().then((s) => showView(Boolean(s.authenticated), s.username));
  }

  // Boot shared systems + current page controller
  initPageTransitions();
  initNeuralCanvas();
  initSharedMotion();
  refreshGlobalHealth();
  checkAdminSession().then(renderGlobalAdminBar);

  if (currentPage === 'studio') initStudioPage();
  if (currentPage === 'architecture') initArchitecturePage();
  if (currentPage === 'knowledge') initKnowledgePage();
  if (currentPage === 'history') initHistoryPage();
  if (currentPage === 'admin') initAdminPage();
})();
