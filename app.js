/* Interactive portfolio logic (vanilla JS) */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const toastEl = $("#toast");
  let toastTimer;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  const safeText = (s) => String(s ?? "").replace(/[<>]/g, "");

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    const icon = $("#themeToggle i");
    if (icon) icon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
  }

  function initTheme() {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return setTheme(stored);
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    setTheme(prefersDark ? "dark" : "light");
  }

  function animateCounts() {
    const nums = $$("[data-count]");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    nums.forEach(el => {
      const target = Number(el.getAttribute("data-count") || "0");
      if (reduce) { el.textContent = String(target); return; }
      const start = performance.now();
      const dur = 700;
      const tick = (t) => {
        const p = Math.min(1, (t - start) / dur);
        el.textContent = String(Math.round(target * (p * (2 - p))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function initNav() {
    const btn = $("#navToggle");
    const menu = $("#navMenu");
    if (!btn || !menu) return;

    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    $$(".nav__link", menu).forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (window.innerWidth > 980) return;
      const inside = menu.contains(e.target) || btn.contains(e.target);
      if (!inside) { menu.classList.remove("open"); btn.setAttribute("aria-expanded","false"); }
    });
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied ✔");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("Copied ✔");
    }
  }

  function initCopyChips() {
    const email = $("#copyEmail");
    const phone = $("#copyPhone");
    [email, phone].forEach(el => {
      if (!el) return;
      el.addEventListener("click", (e) => {
        e.preventDefault();
        copyToClipboard(el.getAttribute("data-copy") || "");
      });
    });
  }

  function buildFilters(container, items, activeId, onChange) {
    container.innerHTML = "";
    items.forEach(it => {
      const b = document.createElement("button");
      b.className = "pill-btn";
      b.type = "button";
      b.dataset.id = it.id;
      b.setAttribute("aria-pressed", it.id === activeId ? "true" : "false");
      b.innerHTML = `<i class="${it.icon}" aria-hidden="true"></i><span>${safeText(it.label)}</span>`;
      b.addEventListener("click", () => onChange(it.id));
      container.appendChild(b);
    });
  }

  const matches = (text, q) => !q || text.toLowerCase().includes(q.toLowerCase());

  function labelForSkillCat(cat) {
    const m = window.PORTFOLIO.skillCategories.find(x => x.id === cat);
    return m ? m.label : "Skill";
  }
  function labelForProjectCat(cat) {
    const m = window.PORTFOLIO.projectCategories.find(x => x.id === cat);
    return m ? m.label : "Project";
  }

  function renderSkills(state) {
    const grid = $("#skillGrid");
    if (!grid) return;
    const filtered = window.PORTFOLIO.skills.filter(s => {
      const catOk = state.skillCat === "all" || s.cat === state.skillCat;
      const qOk = matches(`${s.name} ${s.desc} ${(s.chips||[]).join(" ")}`, state.query);
      return catOk && qOk;
    });

    grid.innerHTML = "";
    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><h3 class="card__title"><i class="fa-regular fa-face-smile"></i> No matches</h3>
        <p class="card__text">Try a different filter or a shorter search term.</p></div>`;
      return;
    }

    filtered.forEach(s => {
      const chips = (s.chips || []).map(c => `<span class="tag"><i class="fa-solid fa-hashtag" aria-hidden="true"></i>${safeText(c)}</span>`).join("");
      const el = document.createElement("article");
      el.className = "card skill";
      el.innerHTML = `
        <div class="skill__top">
          <div>
            <h3 class="skill__name">${safeText(s.name)}</h3>
            <div class="skill__cat">${labelForSkillCat(s.cat)}</div>
          </div>
          <div class="skill__icon" aria-hidden="true"><i class="${s.icon}"></i></div>
        </div>
        <p class="skill__desc">${safeText(s.desc)}</p>
        <div class="skill__meter" aria-label="${safeText(s.name)} proficiency"><div class="skill__bar" style="width:${Number(s.level||0)}%"></div></div>
        <div class="skill__chips">${chips}</div>
      `;
      grid.appendChild(el);
    });
  }

  function openProjectModal(p) {
    const modal = $("#projectModal");
    if (!modal) return;

    $("#modalTitle").textContent = p.name;
    $("#modalMeta").innerHTML = `
      <span><i class="fa-regular fa-calendar" aria-hidden="true"></i>${safeText(p.year || "")}</span>
      <span><i class="fa-solid fa-tag" aria-hidden="true"></i>${labelForProjectCat(p.cat)}</span>
      ${(p.stack||[]).length ? `<span><i class="fa-solid fa-cubes" aria-hidden="true"></i>${safeText(p.stack.join(" • "))}</span>` : ""}
    `;

    const img = $("#modalImg");
    if (p.image) { img.src = p.image; img.alt = `${p.name} preview`; img.style.display="block"; }
    else { img.src=""; img.alt=""; img.style.display="none"; }

    $("#modalDesc").textContent = p.note ? `${p.desc} (${p.note})` : p.desc;
    $("#modalTags").innerHTML = (p.tags||[]).map(t => `<span class="tag"><i class="fa-solid fa-hashtag" aria-hidden="true"></i>${safeText(t)}</span>`).join("");
    $("#modalGithub").href = p.github;
    $("#modalCopy").onclick = () => copyToClipboard(p.github);

    if (modal.showModal) modal.showModal();
    else modal.setAttribute("open","true");
  }

  function closeProjectModal() {
    const modal = $("#projectModal");
    if (!modal) return;
    if (modal.close) modal.close();
    else modal.removeAttribute("open");
  }

  function initModal() {
    $("#modalClose")?.addEventListener("click", closeProjectModal);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProjectModal(); });
    $("#projectModal")?.addEventListener("click", (e) => {
      if (e.target?.id === "projectModal") closeProjectModal();
    });
  }

  function renderProjects(state) {
    const grid = $("#projectGrid");
    if (!grid) return;

    const filtered = window.PORTFOLIO.projects.filter(p => {
      const catOk = state.projectCat === "all" || p.cat === state.projectCat;
      const qOk = matches(`${p.name} ${p.desc} ${(p.stack||[]).join(" ")} ${(p.tags||[]).join(" ")}`, state.query);
      return catOk && qOk;
    });

    grid.innerHTML = "";
    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><h3 class="card__title"><i class="fa-regular fa-face-smile"></i> No matches</h3>
        <p class="card__text">Try a different filter or a shorter search term.</p></div>`;
      return;
    }

    filtered.forEach(p => {
      const el = document.createElement("article");
      el.className = "card project";
      el.tabIndex = 0;
      el.setAttribute("role","button");
      const tags = (p.tags||[]).slice(0,6).map(t => `<span class="tag"><i class="fa-solid fa-hashtag" aria-hidden="true"></i>${safeText(t)}</span>`).join("");
      const stack = (p.stack||[]).slice(0,3).join(" • ");

      el.innerHTML = `
        ${p.image ? `<div class="project__img"><img src="${p.image}" alt="${safeText(p.name)} preview" loading="lazy" onerror="this.style.display='none'; this.parentElement.classList.add('img-fail');" /></div>` : ""}
        <div class="project__top">
          <div>
            <h3 class="project__title">${safeText(p.name)}</h3>
            <div class="project__meta">
              <span><i class="fa-regular fa-calendar" aria-hidden="true"></i>${safeText(p.year||"")}</span>
              <span><i class="fa-solid fa-tag" aria-hidden="true"></i>${labelForProjectCat(p.cat)}</span>
            </div>
          </div>
          <div class="skill__icon" aria-hidden="true"><i class="fa-brands fa-github"></i></div>
        </div>
        <p class="project__desc">${safeText(p.desc)}</p>
        <div class="project__meta"><span><i class="fa-solid fa-cubes" aria-hidden="true"></i>${safeText(stack)}</span></div>
        <div class="project__tags">${tags}</div>
        <div class="project__action">
          <span class="project__link"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>View details</span>
          <span class="tag"><i class="fa-brands fa-github" aria-hidden="true"></i>GitHub</span>
        </div>
      `;
      el.addEventListener("click", () => openProjectModal(p));
      el.addEventListener("keydown", (e) => { if (e.key==="Enter"||e.key===" ") { e.preventDefault(); openProjectModal(p); }});
      grid.appendChild(el);
    });
  }

  function renderAbout() {
    $("#profileText").textContent = window.PORTFOLIO.profile;
    $("#aboutText").textContent = window.PORTFOLIO.about;

    $("#interestTags").innerHTML = window.PORTFOLIO.interests.map(i =>
      `<span class="tag"><i class="fa-regular fa-star" aria-hidden="true"></i>${safeText(i)}</span>`
    ).join("");

    $("#educationList").innerHTML = window.PORTFOLIO.education.map(e => `
      <div class="mini__item">
        <div class="mini__k">${safeText(e.k)}</div>
        <div class="mini__v">${safeText(e.v)}</div>
      </div>
    `).join("");
  }

  function renderAchievements() {
    const grid = $("#achievementGrid");
    if (!grid) return;
    grid.innerHTML = window.PORTFOLIO.achievements.map(a => `
      <article class="card">
        <h3 class="card__title"><i class="${a.icon}" aria-hidden="true"></i>${safeText(a.title)}</h3>
        <p class="card__text">${safeText(a.desc)}</p>
        <div class="card__tags">${(a.tags||[]).map(t => `<span class="tag"><i class="fa-solid fa-hashtag" aria-hidden="true"></i>${safeText(t)}</span>`).join("")}</div>
      </article>
    `).join("");
  }

  function renderCerts() {
    const el = $("#certGrid");
    if (!el) return;
    el.innerHTML = window.PORTFOLIO.certifications.map(c =>
      `<div class="tag"><i class="${c.icon}" aria-hidden="true"></i><span>${safeText(c.name)}</span></div>`
    ).join(" ");
  }

  function renderQuickLinks() {
    const el = $("#quickLinks");
    if (!el) return;
    const p = window.PORTFOLIO.person;
    el.innerHTML = `
      <a class="q" href="mailto:${encodeURIComponent(p.email)}">
        <div class="q__left"><div class="q__icon" aria-hidden="true"><i class="fa-regular fa-envelope"></i></div>
          <div><div class="q__title">Email</div><div class="q__sub">${safeText(p.email)}</div></div></div>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </a>
      <a class="q" href="tel:${encodeURIComponent(p.phone)}">
        <div class="q__left"><div class="q__icon" aria-hidden="true"><i class="fa-solid fa-phone"></i></div>
          <div><div class="q__title">Phone</div><div class="q__sub">${safeText(p.phone)}</div></div></div>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </a>
      <a class="q" href="${p.linkedin}" target="_blank" rel="noreferrer">
        <div class="q__left"><div class="q__icon" aria-hidden="true"><i class="fa-brands fa-linkedin-in"></i></div>
          <div><div class="q__title">LinkedIn</div><div class="q__sub">View profile</div></div></div>
        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
      </a>
      <a class="q" href="${p.github}" target="_blank" rel="noreferrer">
        <div class="q__left"><div class="q__icon" aria-hidden="true"><i class="fa-brands fa-github"></i></div>
          <div><div class="q__title">GitHub</div><div class="q__sub">Browse repositories</div></div></div>
        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
      </a>`;
  }

  function initSearchAndFilters() {
    const state = { query: "", skillCat: "all", projectCat: "all" };
    const skillFilters = $("#skillFilters");
    const projectFilters = $("#projectFilters");

    buildFilters(skillFilters, window.PORTFOLIO.skillCategories, state.skillCat, (id) => {
      state.skillCat = id;
      $$("[data-id]", skillFilters).forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false"));
      renderSkills(state);
    });

    buildFilters(projectFilters, window.PORTFOLIO.projectCategories, state.projectCat, (id) => {
      state.projectCat = id;
      $$("[data-id]", projectFilters).forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false"));
      renderProjects(state);
    });

    const search = $("#globalSearch");
    const clear = $("#clearSearch");

    function update() {
      state.query = search.value || "";
      renderSkills(state);
      renderProjects(state);
    }

    search.addEventListener("input", update);
    clear.addEventListener("click", () => { search.value=""; search.focus(); update(); });

    window.__setSearchQuery__ = (q) => { search.value = q || ""; update(); };

    renderSkills(state);
    renderProjects(state);
  }

  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name")||"").trim();
      const email = String(fd.get("email")||"").trim();
      const msg = String(fd.get("message")||"").trim();
      const target = window.PORTFOLIO.person.email;
      const subject = encodeURIComponent(`Portfolio enquiry — ${name || "Hello"}`);
      const body = encodeURIComponent(`Hi Phila,\n\n${msg}\n\nFrom: ${name}\nEmail: ${email}\n`);
      window.location.href = `mailto:${encodeURIComponent(target)}?subject=${subject}&body=${body}`;
      toast("Email draft opened ✉️");
      form.reset();
    });
  }

  function initThemeToggle() {
    $("#themeToggle")?.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme || "dark";
      setTheme(current === "dark" ? "light" : "dark");
      toast(document.documentElement.dataset.theme === "light" ? "Light mode" : "Dark mode");
      window.__drawConstellation__?.();
    });
  }

  function initYear() { const y = $("#year"); if (y) y.textContent = String(new Date().getFullYear()); }

  function hydrateLinks() {
    const p = window.PORTFOLIO.person;

    const ce = $("#copyEmail");
    const cp = $("#copyPhone");
    if (ce) ce.dataset.copy = p.email;
    if (cp) cp.dataset.copy = p.phone;

    $("#githubLink") && ($("#githubLink").href = p.github);
    $("#linkedinLink") && ($("#linkedinLink").href = p.linkedin);
    $("#footerGithub") && ($("#footerGithub").href = p.github);
    $("#footerLinkedin") && ($("#footerLinkedin").href = p.linkedin);

    // Hero buttons
    const hg = $("#heroGithub");
    const hl = $("#heroLinkedin");
    if (hg) hg.href = p.github;
    if (hl) hl.href = p.linkedin;

    const heroCopy = $("#heroCopyEmail");
    if (heroCopy) heroCopy.addEventListener("click", () => copyToClipboard(p.email));
  }

  // --- Capability constellation (canvas) ---
  function initConstellation() {
    const cfg = window.PORTFOLIO.constellation;
    const canvas = $("#constellationCanvas");
    const legend = $("#constellationLegend");
    const focusTitle = $("#focusTitle");
    const focusMeta = $("#focusMeta");
    const focusTags = $("#focusTags");
    const btnJump = $("#focusJump");
    const btnShuffle = $("#constellationShuffle");
    const btnReset = $("#constellationReset");
    if (!cfg || !canvas) return;

    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const W = 1100, H = 520;
    const center = { x: W * 0.52, y: H * 0.50 };
    let nodes = [];
    let links = [];
    let hover = null;
    let selected = null;

    function buildLegend() {
      legend.innerHTML = "";
      cfg.clusters.forEach(c => {
        const pill = document.createElement("div");
        pill.className = "legend-pill";
        pill.innerHTML = `<span class="legend-dot" style="background:${c.color}"></span>${safeText(c.label)}`;
        legend.appendChild(pill);
      });
    }

    function layout(seed = 0) {
      const ring = Math.min(W, H) * 0.34;
      const angle0 = -Math.PI / 2;
      const clusterPos = {};
      cfg.clusters.forEach((c, i) => {
        const a = angle0 + i * (2 * Math.PI / cfg.clusters.length);
        clusterPos[c.id] = { x: center.x + Math.cos(a) * ring, y: center.y + Math.sin(a) * ring };
      });

      nodes = cfg.nodes.map((n, i) => {
        const cp = clusterPos[n.cluster] || center;
        const a = angle0 + i * 0.85 + (seed * 0.001);
        const r = 70 + (1 - n.weight) * 40;
        return { ...n, x: cp.x + Math.cos(a) * r, y: cp.y + Math.sin(a) * r, vx: 0, vy: 0, r: 12 + n.weight * 10 };
      });

      links = cfg.links.map(([a, b]) => {
        const na = nodes.find(n => n.id === a);
        const nb = nodes.find(n => n.id === b);
        return na && nb ? { a: na, b: nb } : null;
      }).filter(Boolean);
    }

    const isLight = () => (document.documentElement.dataset.theme || "dark") === "light";
    const nodeColor = (n) => (cfg.clusters.find(c => c.id === n.cluster)?.color) || "#ff4fa6";

    function drawNodeIcon(n, x, y, r) {
      // Minimal line-icons drawn with canvas paths (no external fonts).
      ctx.save();
      ctx.translate(x, y);
      ctx.lineWidth = 2;
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#1f2937";
      ctx.globalAlpha = 0.9;

      const k = (cfg.clusters.find(c => c.id === n.cluster)?.icon) || n.cluster;

      if (k === "analytics" || k === "bi") {
        // bar chart
        const w = r * 0.9;
        const h = r * 0.75;
        const left = -w/2;
        const base = h/2;
        const bars = [
          {x:left + w*0.15, hh:h*0.35},
          {x:left + w*0.4,  hh:h*0.55},
          {x:left + w*0.65, hh:h*0.8},
        ];
        // axes
        ctx.beginPath();
        ctx.moveTo(left, base);
        ctx.lineTo(left, -base);
        ctx.moveTo(left, base);
        ctx.lineTo(left + w, base);
        ctx.stroke();
        // bars
        bars.forEach(b => {
          ctx.beginPath();
          ctx.moveTo(b.x, base);
          ctx.lineTo(b.x, base - b.hh);
          ctx.stroke();
        });
      } else if (k === "databases" || k === "db") {
        // database cylinder
        const w = r * 1.0;
        const h = r * 0.95;
        ctx.beginPath();
        ctx.ellipse(0, -h*0.25, w*0.35, h*0.18, 0, 0, Math.PI*2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-w*0.35, -h*0.25);
        ctx.lineTo(-w*0.35, h*0.25);
        ctx.moveTo(w*0.35, -h*0.25);
        ctx.lineTo(w*0.35, h*0.25);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, h*0.25, w*0.35, h*0.18, 0, 0, Math.PI);
        ctx.stroke();
      } else if (k === "software" || k === "dev") {
        // code brackets <>
        const s = r * 0.45;
        ctx.beginPath();
        ctx.moveTo(-s, -s);
        ctx.lineTo(-s*1.35, 0);
        ctx.lineTo(-s, s);
        ctx.moveTo(s, -s);
        ctx.lineTo(s*1.35, 0);
        ctx.lineTo(s, s);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-s*0.2, -s*1.1);
        ctx.lineTo(s*0.2, s*1.1);
        ctx.stroke();
      } else {
        // tools / general: spark
        const s = r * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(0, s);
        ctx.moveTo(-s, 0);
        ctx.lineTo(s, 0);
        ctx.moveTo(-s*0.7, -s*0.7);
        ctx.lineTo(s*0.7, s*0.7);
        ctx.moveTo(s*0.7, -s*0.7);
        ctx.lineTo(-s*0.7, s*0.7);
        ctx.stroke();
      }

      ctx.restore();
    }
    const near = (n, x, y) => Math.hypot(n.x - x, n.y - y) <= n.r + 6;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isLight() ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.02)";
      ctx.fillRect(0, 0, W, H);

      const g = ctx.createRadialGradient(center.x, center.y, 20, center.x, center.y, 260);
      g.addColorStop(0, "rgba(255,79,166,0.18)");
      g.addColorStop(0.55, "rgba(168,85,247,0.14)");
      g.addColorStop(1, "rgba(34,197,94,0.00)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(center.x, center.y, 260, 0, Math.PI * 2); ctx.fill();

      links.forEach(l => {
        const active = (hover && (l.a === hover || l.b === hover)) || (selected && (l.a === selected || l.b === selected));
        ctx.strokeStyle = active ? "rgba(255,79,166,0.45)" : (isLight() ? "rgba(18,12,30,0.10)" : "rgba(255,255,255,0.10)");
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); ctx.stroke();
      });

      ctx.fillStyle = isLight() ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.10)";
      ctx.strokeStyle = "rgba(255,79,166,0.35)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(center.x, center.y, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = isLight() ? "rgba(18,12,30,0.85)" : "rgba(255,255,255,0.90)";
      ctx.font = "800 14px Inter, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(cfg.centerLabel, center.x, center.y + 5);

      nodes.forEach(n => {
        const active = (hover && n === hover) || (selected && n === selected);
        const glow = ctx.createRadialGradient(n.x, n.y, 2, n.x, n.y, n.r * 2.6);
        glow.addColorStop(0, active ? "rgba(255,79,166,0.25)" : "rgba(255,255,255,0.06)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 2.6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = isLight() ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.12)";
        ctx.strokeStyle = (active ? "rgba(255,79,166,0.65)" : nodeColor(n) + "55");
        ctx.lineWidth = active ? 3 : 2;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = isLight() ? "rgba(18,12,30,0.78)" : "rgba(255,255,255,0.78)";
        ctx.font = (active ? "800" : "700") + " 12px Inter, Arial, sans-serif";
        ctx.fillText(n.id, n.x, n.y - n.r - 10);
      });
    }

    function setFocus(n) {
      if (!n) {
        focusTitle.textContent = cfg.centerLabel;
        focusMeta.textContent = "Software • Data • Business Solutions";
        focusTags.innerHTML = `<span class="tag"><i class="fa-solid fa-sparkles" aria-hidden="true"></i>Hover nodes to explore</span>`;
        btnJump.dataset.query = "";
        return;
      }
      focusTitle.textContent = n.id;
      focusMeta.textContent = n.blurb || "Skill";

      const related = window.PORTFOLIO.projects.filter(p =>
        `${p.name} ${p.desc} ${(p.tags||[]).join(" ")} ${(p.stack||[]).join(" ")}`.toLowerCase().includes(n.id.toLowerCase())
      );
      const pills = [
        `<span class="tag"><i class="fa-solid fa-bolt" aria-hidden="true"></i>Strength ${Math.round((n.weight||0.6)*100)}%</span>`,
        related.length
          ? `<span class="tag"><i class="fa-solid fa-diagram-project" aria-hidden="true"></i>${related.length} related</span>`
          : `<span class="tag"><i class="fa-regular fa-face-smile" aria-hidden="true"></i>Explore projects</span>`
      ];
      focusTags.innerHTML = pills.join("");
      btnJump.dataset.query = n.id;
    }

    function tick() {
      if (!reduce) {
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x, dy = a.y - b.y;
            const d = Math.max(0.001, Math.hypot(dx, dy));
            const min = a.r + b.r + 26;
            if (d < min) {
              const push = (min - d) * 0.02;
              const ux = dx / d, uy = dy / d;
              a.vx += ux * push; a.vy += uy * push;
              b.vx -= ux * push; b.vy -= uy * push;
            }
          }
          a.x += a.vx; a.y += a.vy;
          a.vx *= 0.88; a.vy *= 0.88;
          a.x = Math.max(40, Math.min(W - 40, a.x));
          a.y = Math.max(50, Math.min(H - 50, a.y));
        }
      }
      draw();
      requestAnimationFrame(tick);
    }

    function move(e) {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const y = ((e.clientY - rect.top) / rect.height) * H;
      hover = null;
      for (const n of nodes) { if (near(n, x, y)) { hover = n; break; } }
      canvas.style.cursor = hover ? "pointer" : "default";
      if (hover) setFocus(hover);
      else if (!selected) setFocus(null);
    }

    function click() {
      if (!hover) return;
      selected = hover;
      setFocus(selected);
      toast(`Filter: ${selected.id}`);
      window.__setSearchQuery__?.(selected.id);
      document.querySelector("#projects")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }

    btnJump?.addEventListener("click", () => {
      const q = btnJump.dataset.query || "";
      if (q) window.__setSearchQuery__?.(q);
      document.querySelector("#projects")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });

    btnShuffle?.addEventListener("click", () => {
      layout(Math.floor(Math.random() * 100000));
      selected = null; hover = null;
      setFocus(null);
      toast("Shuffled ✨");
    });

    btnReset?.addEventListener("click", () => {
      layout(0);
      selected = null; hover = null;
      setFocus(null);
      window.__setSearchQuery__?.("");
      toast("Reset");
    });

    canvas.addEventListener("mousemove", move);
    canvas.addEventListener("mouseleave", () => { hover = null; if (!selected) setFocus(null); canvas.style.cursor = "default"; });
    canvas.addEventListener("click", click);

    layout(0);
    buildLegend();
    setFocus(null);
    window.__drawConstellation__ = draw;
    requestAnimationFrame(tick);
  }

  function init() {
    if (!window.PORTFOLIO) return;
    initTheme();
    initThemeToggle();
    initNav();
    hydrateLinks();
    initCopyChips();
    renderAbout();
    renderAchievements();
    renderCerts();
    renderQuickLinks();
    initSearchAndFilters();
    initContactForm();
    initModal();
    initYear();
    animateCounts();
    initConstellation();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
