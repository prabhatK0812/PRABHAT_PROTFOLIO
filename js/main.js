/**
 * Portfolio Interactivity — Pure Vanilla JavaScript
 * Features: Scroll progress bar, animated counters, terminal/heatmap switcher,
 * tech marquee, 4 distinct SaaS project mockups, border spotlight tracking,
 * filterable projects, native <dialog> Case Study & Ctrl+K palette, Web3Forms contact.
 */
(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Toast Utility ----------
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  // ---------- Scroll Progress Bar ----------
  function initScrollProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // ---------- Copy Email ----------
  async function copyEmail() {
    const email = data.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  // ---------- Theme Toggle ----------
  const THEME_KEY = "pk_portfolio_theme";
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    }
    $("#theme-toggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(`Switched to ${next} theme`);
    });
  }

  // ---------- Live Local Clock (IST) ----------
  function initClock() {
    const el = $("#live-clock");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const tick = () => {
      el.textContent = fmt.format(new Date());
    };
    tick();
    setInterval(tick, 1000);
  }

  // ---------- Populate Profile, Code Bio & Animated Counters ----------
  function animateCounter(el, rawValue) {
    const match = String(rawValue).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      el.textContent = rawValue;
      return;
    }
    const target = Number(match[1]);
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const suffix = match[2] || "";
    const duration = 700;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = `${decimals ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function renderProfile() {
    const { profile } = data;
    $("#hero-author-name").textContent = profile.name;
    $("#hero-author-role").textContent = profile.role;
    $("#hero-badge").textContent = profile.badge;
    if ($("#hero-tag") && profile.tag) {
      $("#hero-tag").textContent = profile.tag;
    }
    $("#hero-headline").textContent = profile.headline;
    $("#hero-subheadline").textContent = profile.subheadline;
    $("#profile-location").textContent = profile.location;
    $("#contact-email-text").textContent = profile.email || "Copy Email";
    const bindOptionalLink = (id, url) => {
      const el = $(id);
      if (!el) return;
      if (url) {
        el.href = url;
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    };
    bindOptionalLink("#contact-linkedin", profile.linkedin);
    bindOptionalLink("#contact-github", profile.github);
    bindOptionalLink("#hero-github", profile.github);
    bindOptionalLink("#hero-linkedin", profile.linkedin);

    const metricsEl = $("#hero-metrics");
    metricsEl.innerHTML = profile.metrics
      .map(
        (m) => `
      <div class="metric-item">
        <strong data-target="${m.value}">${m.value}</strong>
        <span>${m.label}</span>
      </div>`
      )
      .join("");

    $$(".metric-item strong", metricsEl).forEach((el) => {
      animateCounter(el, el.dataset.target);
    });

    $("#code-filename").textContent = profile.codeBio.file;
    const codeHtml = [
      `<span class="tok-kw">export const</span> engineer = {`,
      ...profile.codeBio.lines.map(
        (line) => `  <span class="tok-key">${line.key}</span>: <span class="tok-val">${line.val}</span>,`
      ),
      `};`
    ].join("\n");
    $("#code-bio").innerHTML = codeHtml;

    const codingPillsEl = $("#hero-coding-pills");
    if (codingPillsEl && Array.isArray(data.achievements)) {
      const cp = data.achievements.slice(0, 4);
      codingPillsEl.innerHTML = cp
        .map((item) => {
          const label = `${item.platform.replace(" Knight", "")} · ${item.badge}`;
          return item.url
            ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="coding-pill">${label} ↗</a>`
            : `<span class="coding-pill">${label}</span>`;
        })
        .join("");
    }
  }

  // ---------- Terminal / Activity Heatmap Switcher ----------
  function initTerminalWidget() {
    const grid = $("#heatmap-grid");
    if (grid) {
      // Deterministic sleek cadence grid (14 cols x 5 rows = 70 cells)
      const pattern = [1,2,3,2,4,1,0,2,3,4,3,2,1,3,2,4,3,2,1,2,3,4,2,3,4,4,2,1,0,2,3,4,2,3,4,1,2,3,2,4,3,4,2,3,1,4,3,2,4,3,2,1,3,4,2,4,3,2,4,3,1,2,4,3,4,2,3,4,4,3];
      grid.innerHTML = pattern
        .map((lvl, idx) => `<span class="heat-cell" data-lvl="${lvl}" title="Day ${idx + 1}: ${lvl * 2} commits"></span>`)
        .join("");
    }

    const tabs = $$(".term-tab");
    const codeBio = $("#code-bio");
    const activityPanel = $("#activity-panel");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.termTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        if (mode === "activity") {
          codeBio.hidden = true;
          activityPanel.hidden = false;
        } else {
          codeBio.hidden = false;
          activityPanel.hidden = true;
        }
      });
    });
  }

  // ---------- Infinite Tech Marquee ----------
  function renderMarquee() {
    const track = $("#marquee-track");
    if (!track) return;
    const allSkills = data.skills.flatMap((g) => g.items);
    const items = [...allSkills, ...allSkills];
    track.innerHTML = items
      .map(
        (item) => `
      <span class="marquee-item">
        <span class="marquee-dot" aria-hidden="true"></span>
        <span>${item}</span>
      </span>`
      )
      .join("");
  }

  // ---------- Distinct SaaS / Product UI Mockups ----------
  function buildMockupHtml(project) {
    const type = project.mockupType;
    if (type === "civicfix") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">101 Tests Passing · pgvector</span>
          </div>
          <div class="mock-civic">
            <div class="mock-map">
              <span class="map-pin"></span>
              <span class="mock-chip-mini">Leaflet Heatmap · EXIF Guard</span>
            </div>
            <div class="mock-triage-list">
              <div class="triage-row"><strong>Gemini Triage</strong>Severity 9/10 · Road</div>
              <div class="triage-row"><strong>HNSW 768-d</strong>0.94 Match Flagged</div>
              <div class="triage-row"><strong>Field Proof</strong>Before / After Verified</div>
            </div>
          </div>
        </div>`;
    }

    if (type === "lendwise") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">4-Role RBAC · Live PDF</span>
          </div>
          <div class="mock-lendwise">
            <div class="stage-bar">
              <span class="stage-step done">APPLIED</span>
              <span class="stage-step done">SANCTIONED</span>
              <span class="stage-step done">DISBURSED</span>
              <span class="stage-step">CLOSED</span>
            </div>
            <div class="mock-rag-box" style="flex:1;">
              <span class="mock-chip-mini">Underwriter Review Modal</span>
              <div class="mock-line accent"></div>
              <div class="mock-line w-70"></div>
            </div>
          </div>
        </div>`;
    }

    if (type === "spr") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">37 Tests · FastAPI + TMM</span>
          </div>
          <div class="mock-spr">
            <div class="mock-kpis">
              <span>θ_res <strong>75.95°</strong></span>
              <span>Coupling <strong>99.63%</strong></span>
            </div>
            <svg viewBox="0 0 220 72" width="100%" height="72" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 14 L85 16 C 110 18, 122 66, 134 66 C 146 66, 158 18, 182 15 L220 14" fill="none" stroke="${project.accent}" stroke-width="2.4" stroke-linecap="round"/>
            </svg>
          </div>
        </div>`;
    }

    if (type === "weather") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">OpenWeather API</span>
          </div>
          <div class="mock-ai-grid">
            <div class="mock-rag-box">
              <span class="mock-chip-mini">Ranchi · Clear Sky</span>
              <strong style="font-size:1.5rem;font-family:var(--font-display);line-height:1.1;">26°C</strong>
              <span style="font-size:0.65rem;color:var(--text-muted);">Humidity 48% · Wind 9 km/h</span>
            </div>
            <div class="mock-gen-box">
              <span class="mock-chip-mini">3-Day</span>
              <div class="mock-line accent"></div>
              <div class="mock-line w-70"></div>
            </div>
          </div>
        </div>`;
    }

    if (type === "currency") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">Live FX Converter</span>
          </div>
          <div class="mock-lendwise">
            <div class="triage-row"><strong>USD → INR</strong>$100.00 = ₹8,450.00</div>
            <div class="stage-bar" style="grid-template-columns:repeat(3,1fr);">
              <span class="stage-step done">USD</span>
              <span class="stage-step">⇄ Swap</span>
              <span class="stage-step done">INR</span>
            </div>
          </div>
        </div>`;
    }

    if (type === "ai-saas") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">RAG + Gemini API</span>
          </div>
          <div class="mock-ai-grid">
            <div class="mock-rag-box">
              <span class="mock-chip-mini">Vector Search · Top-K</span>
              <div class="mock-line accent"></div>
              <div class="mock-line w-70"></div>
              <div class="mock-line w-45"></div>
            </div>
            <div class="mock-gen-box">
              <span class="mock-chip-mini">Image &amp; BG Studio</span>
              <div class="mock-product-thumb" style="height:44px;"></div>
            </div>
          </div>
        </div>`;
    }

    if (type === "chat") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">Socket.io · JWT Auth</span>
          </div>
          <div class="mock-chat-feed">
            <div class="chat-bubble in">Hey! Socket room connected cleanly.</div>
            <div class="chat-bubble out">Nice—media synced via Cloudinary &amp; MongoDB!</div>
            <div class="chat-typing">● Real-time bidirectional sync active</div>
          </div>
        </div>`;
    }

    if (type === "terminal") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">AI Review · 0 Critical</span>
          </div>
          <div class="mock-diff">
            <span class="diff-del">- const ok = token === secret;</span>
            <span class="diff-add">+ const ok = await verifyJWT(token, env.SECRET);</span>
            <span class="diff-ai">✓ Timing-safe verification &amp; expiry check added</span>
          </div>
        </div>`;
    }

    if (type === "commerce") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">0.00 CLS · Fast</span>
          </div>
          <div class="mock-commerce">
            <div class="mock-product-card">
              <div class="mock-product-thumb"></div>
              <div class="mock-product-row">
                <span>Aero Runner</span>
                <strong>$149</strong>
              </div>
            </div>
            <div class="mock-cwv-box">
              <div class="cwv-ring" data-score="99"></div>
              <span style="font-size:0.64rem;color:var(--text-muted);margin-top:4px;">Lighthouse</span>
            </div>
          </div>
        </div>`;
    }

    if (type === "editor") {
      return `
        <div class="ui-mock">
          <div class="mock-topbar">
            <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
            <span class="mock-pill">CRDT Synced ●</span>
          </div>
          <div class="mock-editor">
            <span class="cursor-tag c1">Prabhat editing</span>
            <div class="mock-line accent"></div>
            <div class="mock-line w-70"></div>
            <div class="mock-line w-45"></div>
            <span class="cursor-tag c2">Reviewer viewing</span>
          </div>
        </div>`;
    }

    // Default: "dashboard"
    return `
      <div class="ui-mock">
        <div class="mock-topbar">
          <div class="mock-dots"><span class="mock-dot"></span><span class="mock-dot"></span><span class="mock-dot"></span></div>
          <span class="mock-pill">Live Telemetry</span>
        </div>
        <div class="mock-dash-body">
          <div class="mock-sidebar">
            <div class="mock-nav-bar active"></div>
            <div class="mock-nav-bar"></div>
            <div class="mock-nav-bar"></div>
            <div class="mock-nav-bar"></div>
          </div>
          <div class="mock-chart-area">
            <div class="mock-kpis">
              <span>P95 <strong>38ms</strong></span>
              <span>Throughput <strong>5.2k/s</strong></span>
            </div>
            <svg viewBox="0 0 220 68" width="100%" height="68" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="grad-${project.id}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${project.accent}" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="${project.accent}" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 54 C 30 50, 48 28, 76 34 C 105 40, 125 14, 156 20 C 180 24, 198 8, 220 12 L220 68 L0 68 Z" fill="url(#grad-${project.id})"/>
              <path d="M0 54 C 30 50, 48 28, 76 34 C 105 40, 125 14, 156 20 C 180 24, 198 8, 220 12" fill="none" stroke="${project.accent}" stroke-width="2.4" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      </div>`;
  }

  function renderProjects(filter = "all") {
    const grid = $("#projects-grid");
    const items =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) =>
            Array.isArray(p.categories) ? p.categories.includes(filter) : p.category === filter
          );

    grid.innerHTML = items
      .map((p) => {
        const isFeatured = filter === "all" && p.featured;
        const liveBtn = p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Live Demo ↗</a>`
          : "";
        return `
      <article class="bento-card project-card spotlight-card${isFeatured ? " is-featured" : ""}" style="--card-accent:${p.accent}">
        <div class="project-preview">
          ${buildMockupHtml(p)}
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-cat">${p.categoryLabel}</span>
            <span class="project-year-inline">${p.year}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-tagline">${p.tagline}</p>
          <div class="project-impact">${p.impact}</div>
          <div class="tag-row">
            ${p.stack.map((s) => `<span class="tech-pill">${s}</span>`).join("")}
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary open-case-study" data-id="${p.id}">
              Case Study →
            </button>
            ${liveBtn}
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
              GitHub ↗
            </a>
          </div>
        </div>
      </article>`;
      })
      .join("");

    attachSpotlightListeners();
  }

  // ---------- Project Filters ----------
  function initFilters() {
    const buttons = $$(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderProjects(btn.dataset.filter);
      });
    });
  }

  // ---------- Render Experience ----------
  function renderExperience() {
    const el = $("#experience-timeline");
    el.innerHTML = data.experience
      .map(
        (item) => `
      <article class="bento-card timeline-item spotlight-card reveal">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-top">
          <div>
            <h3 class="timeline-role">${item.role}</h3>
            <span class="timeline-org">${item.org}</span>
          </div>
          <span class="timeline-period">${item.period}</span>
        </div>
        <ul class="timeline-bullets">
          ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  // ---------- Render Skills Bento ----------
  function getSkillIcon(iconName) {
    if (iconName === "server") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>`;
    }
    if (iconName === "cpu") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`;
    }
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`;
  }

  function renderSkills() {
    const el = $("#skills-bento");
    el.innerHTML = data.skills
      .map(
        (group) => `
      <article class="bento-card skill-group spotlight-card reveal">
        <div class="skill-group-head">
          <h3>${group.group}</h3>
          <span class="skill-icon-badge">${getSkillIcon(group.icon)}</span>
        </div>
        <div class="skill-chips">
          ${group.items.map((skill) => `<span class="skill-chip">${skill}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderAchievements() {
    const el = $("#achievements-bento");
    if (!el || !data.achievements) return;
    el.innerHTML = data.achievements
      .map(
        (item) => `
      <article class="bento-card ach-card spotlight-card reveal">
        <div class="ach-top">
          <span class="ach-platform">${item.platform}</span>
          <span class="ach-badge">${item.badge}</span>
        </div>
        <h3 class="ach-metric">${item.metric}</h3>
        <p class="ach-detail">${item.detail}</p>
        ${
          item.url
            ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="ach-link">View Profile ↗</a>`
            : ""
        }
      </article>`
      )
      .join("");
  }

  // ---------- Spotlight Hover Effect ----------
  function attachSpotlightListeners() {
    $$(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // ---------- Native <dialog> Case Study Modal ----------
  const projectModal = $("#project-modal");
  function openProjectModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p || !projectModal) return;

    $("#modal-category").textContent = `${p.categoryLabel} · ${p.year}`;
    $("#modal-title").textContent = p.title;
    $("#modal-tagline").textContent = p.tagline;
    $("#modal-problem").textContent = p.caseStudy.problem;
    $("#modal-solution").textContent = p.caseStudy.solution;
    $("#modal-highlights").innerHTML = p.caseStudy.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");
    $("#modal-stack").innerHTML = p.stack
      .map((s) => `<span class="tech-pill">${s}</span>`)
      .join("");
    const liveEl = $("#modal-live");
    if (p.liveUrl) {
      liveEl.href = p.liveUrl;
      liveEl.hidden = false;
    } else {
      liveEl.hidden = true;
    }
    $("#modal-github").href = p.githubUrl;

    projectModal.showModal();
  }

  function initProjectModal() {
    $("#projects-grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".open-case-study");
      if (btn) openProjectModal(btn.dataset.id);
    });
    $("#close-project-modal")?.addEventListener("click", () => projectModal.close());
    projectModal?.addEventListener("click", (e) => {
      if (e.target === projectModal) projectModal.close();
    });
  }

  // ---------- Native <dialog> Command Palette (Ctrl+K) ----------
  const cmdDialog = $("#cmd-dialog");
  const cmdInput = $("#cmd-input");
  const cmdList = $("#cmd-list");
  let activeCmdIndex = 0;

  function getCommands() {
    const base = [
      { label: "Go to Overview", type: "Section", run: () => location.assign("#overview") },
      { label: "Go to Featured Projects", type: "Section", run: () => location.assign("#projects") },
      { label: "Go to Experience & Education", type: "Section", run: () => location.assign("#experience") },
      { label: "Go to Tech Stack", type: "Section", run: () => location.assign("#stack") },
      { label: "Go to Achievements", type: "Section", run: () => location.assign("#achievements") },
      { label: "Go to Contact", type: "Section", run: () => location.assign("#contact") },
      { label: "Copy Email Address", type: "Action", run: copyEmail },
      {
        label: "Toggle Dark / Light Theme",
        type: "Action",
        run: () => $("#theme-toggle")?.click()
      }
    ];
    const projectCmds = data.projects.map((p) => ({
      label: `Case Study: ${p.title}`,
      type: "Project",
      run: () => openProjectModal(p.id)
    }));
    return [...base, ...projectCmds];
  }

  function renderCommands(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q)
    );
    activeCmdIndex = 0;

    if (!filtered.length) {
      cmdList.innerHTML = `<li class="cmd-item">No matching commands</li>`;
      return [];
    }

    cmdList.innerHTML = filtered
      .map(
        (cmd, i) => `
      <li class="cmd-item" role="option" data-idx="${i}" aria-selected="${i === 0}">
        <span>${cmd.label}</span>
        <span class="cmd-item-type">${cmd.type}</span>
      </li>`
      )
      .join("");

    $$(".cmd-item", cmdList).forEach((li, idx) => {
      li.addEventListener("click", () => {
        cmdDialog.close();
        filtered[idx].run();
      });
    });

    return filtered;
  }

  function initCommandPalette() {
    let currentFiltered = [];

    const openPalette = () => {
      cmdInput.value = "";
      currentFiltered = renderCommands("");
      cmdDialog.showModal();
      cmdInput.focus();
    };

    $("#open-cmd-btn")?.addEventListener("click", openPalette);

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdDialog.open) cmdDialog.close();
        else openPalette();
      }
    });

    cmdInput?.addEventListener("input", () => {
      currentFiltered = renderCommands(cmdInput.value);
    });

    cmdInput?.addEventListener("keydown", (e) => {
      const items = $$(".cmd-item", cmdList);
      if (!currentFiltered.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeCmdIndex = (activeCmdIndex + 1) % currentFiltered.length;
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeCmdIndex = (activeCmdIndex - 1 + currentFiltered.length) % currentFiltered.length;
      } else if (e.key === "Enter") {
        e.preventDefault();
        cmdDialog.close();
        currentFiltered[activeCmdIndex]?.run();
        return;
      }

      items.forEach((el, idx) => el.setAttribute("aria-selected", String(idx === activeCmdIndex)));
      items[activeCmdIndex]?.scrollIntoView({ block: "nearest" });
    });

    cmdDialog?.addEventListener("click", (e) => {
      if (e.target === cmdDialog) cmdDialog.close();
    });
  }

  // ---------- Scroll Reveal & Active Nav Observer ----------
  function initObservers() {
    const reveals = $$(".reveal");
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const navLinks = $$(".nav-link");
    const sections = $$("main .section");
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  // ---------- Mobile Menu & Contact Form ----------
  function initMisc() {
    const mobileBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");
    mobileBtn?.addEventListener("click", () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileBtn.setAttribute("aria-expanded", String(isHidden));
    });
    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn?.setAttribute("aria-expanded", "false");
      });
    });

    $$(".copy-email-btn").forEach((btn) => btn.addEventListener("click", copyEmail));

    $("#resume-btn")?.addEventListener("click", (e) => {
      if (data.profile.resumeUrl === "#contact") {
        e.preventDefault();
        showToast("Tip: Add assets/resume.pdf to enable direct download!");
      }
    });

    $("#contact-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const submitBtn = $("#contact-submit-btn");
      const statusEl = $("#contact-status");
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const botcheck = Boolean(formData.get("botcheck"));

      if (botcheck) return;

      const cfg = data.profile.contactForm || {};
      const web3Key = (cfg.web3formsAccessKey || "").trim();
      const formspreeUrl = (cfg.formspreeEndpoint || "").trim();

      const setStatus = (text, variant = "") => {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.className = `form-status${variant ? ` ${variant}` : ""}`;
        statusEl.hidden = false;
      };

      if (!web3Key && !formspreeUrl) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        setStatus("Opened your email app! (Add a free Web3Forms key in js/data.js for instant direct inbox delivery without opening an email app.)");
        showToast("Draft opened in email app");
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        let ok = false;
        if (web3Key) {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: web3Key,
              subject: `New Portfolio Message from ${name}`,
              from_name: "Prabhat Portfolio",
              name,
              email,
              message
            })
          });
          const result = await res.json();
          ok = res.ok && result.success;
        } else {
          const res = await fetch(formspreeUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message })
          });
          ok = res.ok;
        }

        if (ok) {
          form.reset();
          setStatus("Message sent successfully! Prabhat will reply shortly.", "is-success");
          showToast("Message delivered!");
        } else {
          setStatus("Could not send right now. Please try Copy Email or LinkedIn.", "is-error");
          showToast("Failed to send message");
        }
      } catch {
        setStatus("Network error while sending. Please use Copy Email instead.", "is-error");
        showToast("Network error");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
    });

    $("#footer-year").textContent = new Date().getFullYear();
  }

  // ---------- Boot ----------
  renderProfile();
  renderProjects();
  renderExperience();
  renderSkills();
  renderAchievements();
  renderMarquee();
  initTerminalWidget();
  initScrollProgress();
  initTheme();
  initClock();
  initFilters();
  initProjectModal();
  initCommandPalette();
  initObservers();
  attachSpotlightListeners();
  initMisc();
})();
