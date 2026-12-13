/**
 * ============================================================================
 * DIGITAL PORTFOLIO — RENDERING & INTERAKTIVITAS (VANILLA JS)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.CV_DATA;
  if (!data) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     Ikon SVG (gaya outline konsisten)
     -------------------------------------------------------------------------- */
  const svg = (inner) =>
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;

  const ICONS = {
    code: svg('<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>'),
    layout: svg('<rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path>'),
    layers: svg('<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"></path>'),
    terminal: svg('<polyline points="4 17 10 11 4 5"></polyline><line x1="12" x2="20" y1="19" y2="19"></line>'),
    users: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'),
    compass: svg('<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>'),
    clock: svg('<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>'),
    sparkles: svg('<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>'),
    briefcase: svg('<rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>'),
    award: svg('<circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>'),
    zoom: svg('<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path><path d="M11 8v6"></path><path d="M8 11h6"></path>'),
    mail: svg('<rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>'),
    instagram: svg('<rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>'),
    github: svg('<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path>'),
    arrowUpRight: svg('<path d="M7 7h10v10"></path><path d="M7 17 17 7"></path>'),
    arrowLeft: svg('<path d="m15 18-6-6 6-6"></path>'),
    arrowRight: svg('<path d="m9 18 6-6-6-6"></path>'),
    heart: svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>'),
    target: svg('<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>'),
    wifi: svg('<path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" x2="12.01" y1="20" y2="20"></line>'),
    signal: svg('<path d="M2 20h.01"></path><path d="M7 20v-4"></path><path d="M12 20v-8"></path><path d="M17 20V8"></path><path d="M22 4v16"></path>'),
    flag: svg('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" x2="4" y1="22" y2="15"></line>'),
    mic: svg('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" x2="12" y1="19" y2="22"></line>'),
    check: svg('<path d="M20 6 9 17l-5-5"></path>'),
    phone: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"></path>'),
    pin: svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>'),
    book: svg('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path>')
  };

  const getIcon = (name) => ICONS[name] || ICONS.sparkles;

  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Teks **tebal** → sorotan berwarna (aman: di-escape dulu)
  const rich = (str) =>
    escapeHTML(str).replace(/\*\*(.+?)\*\*/g, '<strong class="hl">$1</strong>');

  const $ = (id) => document.getElementById(id);

  /* --------------------------------------------------------------------------
     Toast
     -------------------------------------------------------------------------- */
  const toastEl = $("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  /* --------------------------------------------------------------------------
     1. HOME
     -------------------------------------------------------------------------- */
  function renderProfile() {
    const p = data.profile;
    $("nav-brand-name").textContent = p.brandName;
    $("hero-field").textContent = p.fieldOfInterest;
    $("hero-name").textContent = p.fullName;
    $("hero-description").textContent = p.shortDescription;

    if (p.badge) {
      const badge = $("hero-badge");
      badge.innerHTML = `${getIcon("book")}<span>${escapeHTML(p.badge)}</span>`;
      badge.hidden = false;
    }
    if (p.cvUrl) $("hero-cv-btn").href = p.cvUrl;

    const avatar = $("hero-avatar");
    avatar.src = p.avatarUrl || "assets/profile-placeholder.svg";
    avatar.alt = `Foto profil ${p.fullName}`;

    $("footer-owner").textContent = p.fullName;
    $("footer-copy-name").textContent = p.fullName;
    $("current-year").textContent = new Date().getFullYear();

    // Statistik otomatis dari data (tidak perlu diisi manual)
    const skillCount =
      (data.skills.hardSkills || []).length + (data.skills.softSkills || []).length;
    const stats = [
      { value: (data.experience || []).length, label: "Pengalaman" },
      { value: (data.certificates || []).slice(0, 4).length, label: "Sertifikat" },
      { value: skillCount, label: "Keahlian" }
    ];
    $("hero-stats").innerHTML = stats
      .map(
        (s) => `
        <div class="stat">
          <dt>${escapeHTML(s.label)}</dt>
          <dd><span class="count-up" data-target="${s.value}">0</span><span class="stat-plus">+</span></dd>
        </div>`
      )
      .join("");

    // Chip melayang di sekitar foto
    $("hero-chips").innerHTML = (p.floatingChips || [])
      .slice(0, 3)
      .map(
        (chip, i) => `
        <span class="float-chip float-chip-${i + 1}">
          ${getIcon(chip.icon)}
          <span>${escapeHTML(chip.label)}</span>
        </span>`
      )
      .join("");

  }

  function initCountUp() {
    const counters = document.querySelectorAll(".count-up");
    counters.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      if (reduceMotion || target === 0) {
        el.textContent = target;
        return;
      }
      const duration = 1300;
      const start = performance.now() + 700;
      function step(now) {
        const t = Math.min(Math.max((now - start) / duration, 0), 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased);
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* --------------------------------------------------------------------------
     2. ABOUT
     -------------------------------------------------------------------------- */
  function renderPillar(item, index) {
    let body = "";

    if (item.type === "tags") {
      body = `<ul class="chip-list">${(item.items || [])
        .map((t) => `<li class="chip">${escapeHTML(t)}</li>`)
        .join("")}</ul>`;
    } else if (item.type === "list") {
      body = `<ul class="pillar-list">${(item.items || [])
        .map((t) => `<li><span class="exp-check">${getIcon("check")}</span><span>${escapeHTML(typeof t === "string" ? t : t.name)}</span></li>`)
        .join("")}</ul>`;
    } else if (item.type === "roadmap") {
      body = `<ol class="roadmap">${(item.steps || [])
        .map(
          (s) => `
          <li>
            <span class="roadmap-term mono">${escapeHTML(s.term)}</span>
            <span class="roadmap-text">${escapeHTML(s.text)}</span>
          </li>`
        )
        .join("")}</ol>`;
    } else {
      body = `<p class="pillar-text">${escapeHTML(item.value || "")}</p>`;
    }

    return `
      <article class="pillar-card reveal" data-delay="${index * 90}">
        <header class="pillar-head">
          <span class="pillar-icon">${getIcon(item.icon)}</span>
          <h3>${escapeHTML(item.label)}</h3>
        </header>
        ${body}
      </article>`;
  }

  function renderAbout() {
    const a = data.about;
    $("about-statement").innerHTML = rich(a.statement);
    $("about-paragraphs").innerHTML = (a.paragraphs || []).map((p) => `<p>${rich(p)}</p>`).join("");

    $("about-facts").innerHTML = (a.facts || [])
      .map(
        (f, i) => `
        <div class="fact-card reveal" data-delay="${i * 90}">
          <span class="fact-icon">${getIcon(f.icon)}</span>
          <div>
            <strong>${escapeHTML(f.title)}</strong>
            <span>${escapeHTML(f.note)}</span>
          </div>
        </div>`
      )
      .join("");

    $("about-pillars").innerHTML = (a.pillars || []).map(renderPillar).join("");
  }

  /* --------------------------------------------------------------------------
     3. EDUCATION
     -------------------------------------------------------------------------- */
  function renderEducation() {
    $("education-list").innerHTML = data.education
      .map(
        (edu, index) => `
          <article class="edu-entry reveal" data-delay="${index * 90}">
            <div class="edu-top">
              <h3 class="edu-institution">${escapeHTML(edu.institution)}</h3>
              <span class="edu-period mono">${escapeHTML(edu.period)}</span>
            </div>
            <p class="edu-program">${escapeHTML(edu.program)}</p>
            <p class="edu-desc">${escapeHTML(edu.description)}</p>
            ${
              edu.gpa || (edu.courses && edu.courses.length)
                ? `<div class="edu-meta">
                    ${edu.gpa ? `<span class="edu-gpa"><span class="mono">IPK</span> <strong>${escapeHTML(edu.gpa)}</strong></span>` : ""}
                    ${(edu.courses || []).map((c) => `<span class="chip">${escapeHTML(c)}</span>`).join("")}
                  </div>`
                : ""
            }
          </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     4. SKILLS
     -------------------------------------------------------------------------- */
  function renderSkills() {
    $("hard-skills-list").innerHTML = (data.skills.hardSkills || [])
      .map(
        (s) => `
        <li class="hard-skill">
          <span class="hard-skill-icon">${getIcon(s.icon)}</span>
          <div class="hard-skill-body">
            <div class="hard-skill-top">
              <span class="hard-skill-name">${escapeHTML(s.name)}</span>
            </div>
            ${s.note ? `<span class="hard-skill-note">${escapeHTML(s.note)}</span>` : ""}
          </div>
        </li>`
      )
      .join("");

    $("soft-skills-list").innerHTML = (data.skills.softSkills || [])
      .map(
        (s) => `
        <li class="soft-skill">
          <span class="soft-skill-icon">${getIcon(s.icon)}</span>
          <span class="soft-skill-name">${escapeHTML(s.name)}</span>
          ${s.note ? `<span class="soft-skill-note">${escapeHTML(s.note)}</span>` : ""}
        </li>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     5. EXPERIENCE (Tab + Carousel foto 2–3 gambar)
     -------------------------------------------------------------------------- */
  function renderExperience() {
    const list = data.experience || [];

    $("exp-tabs").innerHTML = list
      .map(
        (exp, i) => `
        <button type="button" class="exp-tab ${i === 0 ? "is-active" : ""}" role="tab"
          id="exp-tab-${i}" aria-selected="${i === 0}" aria-controls="exp-panel-${i}" data-tab="${i}">
          ${getIcon(exp.icon || "briefcase")}
          <span>${escapeHTML(exp.tabLabel || exp.type)}</span>
        </button>`
      )
      .join("");

    $("experience-list").innerHTML = list
      .map((exp, i) => {
        // Panel khusus project (tanpa foto): kartu project
        if (exp.projectsLink) {
          return `
          <article class="exp-panel exp-panel-projects ${i === 0 ? "is-active" : ""}" role="tabpanel"
            id="exp-panel-${i}" aria-labelledby="exp-tab-${i}" ${i === 0 ? "" : "hidden"}>
            <div class="exp-body">
              <span class="exp-type-label">${getIcon(exp.icon || "briefcase")}<span>${escapeHTML(exp.type)}</span></span>
              <h3 class="exp-role-title">${escapeHTML(exp.role)}</h3>
              <div class="exp-org-meta">
                <span>${escapeHTML(exp.organization)}</span>
                ${exp.period ? `<span class="exp-period mono">${escapeHTML(exp.period)}</span>` : ""}
              </div>
              <p class="exp-summary">${escapeHTML(exp.summary)}</p>
              <a href="${escapeHTML(exp.projectsLink.href)}" class="btn btn-outline exp-link-btn">
                <span>${escapeHTML(exp.projectsLink.label)}</span>${getIcon("arrowRight")}
              </a>
            </div>
          </article>`;
        }

        const images = exp.images && exp.images.length ? exp.images : [];
        const slides = images
          .map(
            (img, n) => `
            <figure class="slide" aria-roledescription="slide" aria-label="${n + 1} dari ${images.length}">
              <img src="${escapeHTML(img.src)}" alt="${escapeHTML(img.alt || exp.organization)}" draggable="false" loading="lazy" decoding="async" />
              ${img.caption ? `<figcaption>${escapeHTML(img.caption)}</figcaption>` : ""}
            </figure>`
          )
          .join("");

        const controls =
          images.length > 1
            ? `
            <button type="button" class="carousel-btn prev" aria-label="Foto sebelumnya">${getIcon("arrowLeft")}</button>
            <button type="button" class="carousel-btn next" aria-label="Foto berikutnya">${getIcon("arrowRight")}</button>
            <div class="carousel-footer">
              <div class="carousel-dots">
                ${images.map((_, n) => `<button type="button" class="dot ${n === 0 ? "is-active" : ""}" data-slide="${n}" aria-label="Foto ${n + 1}"></button>`).join("")}
              </div>
              <span class="carousel-count mono"><span class="carousel-current">1</span>/${images.length}</span>
            </div>`
            : "";

        return `
        <article class="exp-panel ${i === 0 ? "is-active" : ""}" role="tabpanel"
          id="exp-panel-${i}" aria-labelledby="exp-tab-${i}" ${i === 0 ? "" : "hidden"}>
          <div class="exp-media">
            <div class="carousel" data-count="${images.length}" aria-roledescription="carousel" aria-label="Foto ${escapeHTML(exp.tabLabel || exp.type)}">
              <div class="carousel-viewport">
                <div class="carousel-track">${slides}</div>
              </div>
              ${controls}
            </div>
          </div>

          <div class="exp-body">
            <span class="exp-type-label">${getIcon(exp.icon || "briefcase")}<span>${escapeHTML(exp.type)}</span></span>
            <h3 class="exp-role-title">${escapeHTML(exp.role)}</h3>
            <div class="exp-org-meta">
              <span>${escapeHTML(exp.organization)}</span>
              ${exp.period ? `<span class="exp-period mono">${escapeHTML(exp.period)}</span>` : ""}
            </div>
            <p class="exp-summary">${escapeHTML(exp.summary)}</p>
            <ul class="exp-responsibilities">
              ${(exp.responsibilities || [])
                .map((item) => `<li><span class="exp-check">${getIcon("check")}</span><span>${escapeHTML(item)}</span></li>`)
                .join("")}
            </ul>
          </div>
        </article>`;
      })
      .join("");

    initExperienceTabs();
    document.querySelectorAll(".carousel").forEach(initCarousel);
  }

  function initExperienceTabs() {
    const tabs = [...document.querySelectorAll(".exp-tab")];
    const panels = [...document.querySelectorAll(".exp-panel")];

    function activate(index, focus) {
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        if (active && focus) tab.focus();
      });
      panels.forEach((panel, i) => {
        const active = i === index;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(i, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") activate((i + 1) % tabs.length, true);
        if (e.key === "ArrowLeft") activate((i - 1 + tabs.length) % tabs.length, true);
      });
    });
    activate(0, false);
  }

  function initCarousel(root) {
    const track = root.querySelector(".carousel-track");
    const viewport = root.querySelector(".carousel-viewport");
    const count = Number(root.dataset.count || 1);
    const dots = [...root.querySelectorAll(".dot")];
    const currentEl = root.querySelector(".carousel-current");
    const prev = root.querySelector(".carousel-btn.prev");
    const next = root.querySelector(".carousel-btn.next");
    let index = 0;
    let timer = null;

    function go(i) {
      index = (i + count) % count;
      track.style.transform = `translateX(${-index * 100}%)`;
      dots.forEach((d, n) => d.classList.toggle("is-active", n === index));
      if (currentEl) currentEl.textContent = index + 1;
    }

    if (count < 2) return;

    prev.addEventListener("click", () => { go(index - 1); restart(); });
    next.addEventListener("click", () => { go(index + 1); restart(); });
    dots.forEach((d) =>
      d.addEventListener("click", () => { go(Number(d.dataset.slide)); restart(); })
    );

    // Geser (swipe) dengan sentuhan / mouse
    let startX = 0;
    let dragging = false;
    viewport.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      stop();
    });
    window.addEventListener("pointerup", (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      restart();
    });

    root.setAttribute("tabindex", "0");
    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { go(index - 1); restart(); }
      if (e.key === "ArrowRight") { go(index + 1); restart(); }
    });

    // Putar otomatis (berhenti saat di-hover / tab tidak terlihat)
    function start() {
      if (reduceMotion) return;
      stop();
      timer = setInterval(() => {
        if (root.offsetParent !== null && !document.hidden) go(index + 1);
      }, 4500);
    }
    function stop() { clearInterval(timer); }
    function restart() { start(); }

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    start();
  }

  /* --------------------------------------------------------------------------
     6. CERTIFICATES
     -------------------------------------------------------------------------- */
  const lightbox = $("certificate-lightbox");
  const lightboxCloseBtn = $("lightbox-close");
  let lastFocusedEl = null;

  function renderProjects() {
    const grid = $("projects-grid");
    if (!grid || !data.projects) return;
    grid.innerHTML = data.projects
      .map(
        (pr, n) => `
        <article class="project-card reveal" data-delay="${n * 90}">
          <div class="project-card-top">
            <span class="project-icon">${getIcon(pr.icon || "code")}</span>
            <span class="project-num mono">0${n + 1}</span>
          </div>
          <span class="project-kind mono">${escapeHTML(pr.kind || "Project")}</span>
          <h3 class="project-title">${escapeHTML(pr.title)}</h3>
          <p class="project-desc">${escapeHTML(pr.description)}</p>
          <ul class="chip-list project-tags">
            ${(pr.tags || []).map((t) => `<li class="chip">${escapeHTML(t)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderCertificates() {
    const certs = (data.certificates || []).slice(0, 4);

    $("certificates-grid").innerHTML = certs
      .map(
        (cert, index) => `
          <article class="cert-card reveal" data-delay="${index * 80}">
            <button type="button" class="cert-card-btn" data-cert-index="${index}"
              aria-label="Perbesar ${escapeHTML(cert.title)}">
              <img src="${escapeHTML(cert.image)}" alt="Sertifikat ${escapeHTML(cert.title)}" loading="lazy" />
              <span class="cert-zoom-hint" aria-hidden="true">${getIcon("zoom")}</span>
            </button>
            <div class="cert-card-body">
              <div class="cert-card-meta">
                <span>${escapeHTML(cert.issuer)}</span>
                <span class="mono">${escapeHTML(cert.date || "")}</span>
              </div>
              <h3 class="cert-card-title">${escapeHTML(cert.title)}</h3>
            </div>
          </article>`
      )
      .join("");

    document.querySelectorAll(".cert-card-btn").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(certs[Number(btn.dataset.certIndex)]));
    });
  }

  function openLightbox(cert) {
    if (!cert || !lightbox) return;
    lastFocusedEl = document.activeElement;

    const img = $("lightbox-image");
    img.src = cert.image;
    img.alt = `Sertifikat ${cert.title}`;
    $("lightbox-issuer").textContent = cert.issuer;
    $("lightbox-title").textContent = cert.title;
    $("lightbox-date").textContent = cert.date || "";

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  if (lightbox && lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* --------------------------------------------------------------------------
     7. CONTACT (Email, Instagram, GitHub — tanpa LinkedIn)
     -------------------------------------------------------------------------- */
  function renderContact() {
    const c = data.contact;
    $("contact-intro").textContent = c.intro;
    $("contact-mailto-btn").href = `mailto:${c.email}`;

    $("copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(c.email);
        showToast("Alamat email disalin ke clipboard.");
      } catch {
        showToast(`Email: ${c.email}`);
      }
    });

    const cards = [
      { label: "Email", value: c.email, href: `mailto:${c.email}`, icon: "mail", external: false }
    ];
    if (c.phone) {
      cards.push({ label: "Telepon / WhatsApp", value: c.phone.display, href: `tel:${c.phone.tel}`, icon: "phone", external: false });
    }
    if (c.location) {
      cards.push({
        label: "Lokasi",
        value: c.location,
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.location)}`,
        icon: "pin",
        external: true
      });
    }
    if (c.instagram && c.instagram.url) {
      cards.push({ label: c.instagram.label || "Instagram", value: c.instagram.handle, href: c.instagram.url, icon: "instagram", external: true });
    }
    if (c.github && c.github.url) {
      cards.push({ label: c.github.label || "GitHub", value: c.github.handle, href: c.github.url, icon: "github", external: true });
    }


    $("contact-links-grid").innerHTML =
      cards
        .map(
          (item) => `
          <a href="${escapeHTML(item.href)}" class="contact-card"
            ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            <span class="contact-icon">${getIcon(item.icon)}</span>
            <span class="contact-text">
              <span class="contact-card-label">${escapeHTML(item.label)}</span>
              <span class="contact-card-value">${escapeHTML(item.value)}</span>
            </span>
            <span class="contact-arrow">${getIcon("arrowUpRight")}</span>
          </a>`
        )
        .join("");
  }

  /* --------------------------------------------------------------------------
     Navigasi, scroll progress, & back-to-top
     -------------------------------------------------------------------------- */
  function initNavigationAndScroll() {
    const header = $("site-header");
    const hamburgerBtn = $("hamburger-btn");
    const mobileMenu = $("mobile-menu");
    const backToTopBtn = $("back-to-top");
    const progress = $("scroll-progress");
    const navLinks = document.querySelectorAll("[data-nav]");
    const trackedSections = document.querySelectorAll("section[data-nav-target]");

    function setMobileMenu(open) {
      hamburgerBtn.setAttribute("aria-expanded", String(open));
      mobileMenu.hidden = !open;
    }

    hamburgerBtn.addEventListener("click", () => {
      setMobileMenu(hamburgerBtn.getAttribute("aria-expanded") !== "true");
    });
    document.querySelectorAll(".mobile-nav-link").forEach((link) =>
      link.addEventListener("click", () => setMobileMenu(false))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && hamburgerBtn.getAttribute("aria-expanded") === "true") {
        setMobileMenu(false);
        hamburgerBtn.focus();
      }
    });

    function updateScrollUI() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("scrolled", y > 24);
      backToTopBtn.classList.toggle("visible", y > 440);
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;

      let current = "home";
      trackedSections.forEach((sec) => {
        if (y >= sec.offsetTop - 180) current = sec.dataset.navTarget;
      });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 24) current = "contact";

      navLinks.forEach((link) => link.classList.toggle("active", link.dataset.nav === current));
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    window.addEventListener("resize", updateScrollUI);
    updateScrollUI();

    backToTopBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
    );
  }

  /* --------------------------------------------------------------------------
     Efek muncul saat scroll + animasi bar
     -------------------------------------------------------------------------- */
  function initRevealObserver() {
    const targets = document.querySelectorAll(".reveal");
    const bars = document.querySelectorAll("[data-level]");

    const fillBar = (el) => {
      el.style.width = `${el.dataset.level}%`;
    };

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      bars.forEach(fillBar);
      return;
    }

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add("is-visible"), delay);
          revealObs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    targets.forEach((el) => revealObs.observe(el));

    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          fillBar(entry.target);
          barObs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((el) => barObs.observe(el));
  }

  /* --------------------------------------------------------------------------
     Inisialisasi
     -------------------------------------------------------------------------- */
  function init() {
    renderProfile();
    renderAbout();
    renderEducation();
    renderSkills();
    renderExperience();
    renderProjects();
    renderCertificates();
    renderContact();
    initNavigationAndScroll();
    initRevealObserver();
    initCountUp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
