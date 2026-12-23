(() => {
  const { STEPS, GROUPS, PROJECTS } = window.PORTFOLIO;
  const caseUrl = (p) => `case-study.html?p=${encodeURIComponent(p.id)}`;
  const blocksOf = (value) => (value ? (Array.isArray(value) ? value : [value]) : []);
  const hasContent = (p, key) => blocksOf(p.steps[key]).length > 0;
  const isSoon = (p) => p.comingSoon || !STEPS.some((s) => hasContent(p, s.key));

  const mediaHtml = (media = []) => media.map((m) => `
    <figure class="case-media${m.wide ? " wide" : ""}">
      <button class="zoom" data-full="${m.src}" aria-label="Enlarge: ${m.alt}">
        <img src="${m.src}" alt="${m.alt}" loading="lazy">
      </button>
      ${m.caption ? `<figcaption>${m.caption}</figcaption>` : ""}
    </figure>`).join("");

  const coverHtml = (p) => p.cover
    ? `<img src="${p.cover}" alt="" loading="lazy">`
    : `<span class="cs-card-initials">${p.short || p.title}</span>`;

  // Projects hub: <div data-projects="solidworks" data-category="Portfolio project">
  document.querySelectorAll("[data-projects]").forEach((grid) => {
    const { projects: group, category } = grid.dataset;
    grid.innerHTML = PROJECTS
      .filter((p) => p.group === group && (!category || p.category === category))
      .map((p) => `
        <a class="cs-card reveal${isSoon(p) ? " is-soon" : ""}" href="${caseUrl(p)}">
          <div class="cs-card-media ${p.group}">${coverHtml(p)}${isSoon(p) ? `<span class="soon-badge">Coming soon</span>` : ""}</div>
          <div class="cs-card-body">
            <span class="work-cat">${p.category}</span>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <span class="cs-card-link">View case study <span aria-hidden="true">→</span></span>
          </div>
        </a>`).join("");
  });

  // Case-study page: <div id="case-study">
  const root = document.getElementById("case-study");
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const draft = location.protocol === "file:" || params.has("draft");
  const id = params.get("p");
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) {
    root.innerHTML = `
      <section class="cs-hero"><div class="container">
        <a class="back-link" href="projects.html"><span aria-hidden="true">←</span> Back to projects</a>
        <h1 class="page-title">Project not found</h1>
        <p class="hero-lead">This case study doesn't exist. Head back to the projects page to browse all work.</p>
      </div></section>`;
    return;
  }

  const group = GROUPS[project.group];
  const siblings = PROJECTS.filter((p) => p.group === project.group);
  const index = siblings.indexOf(project);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const visibleSteps = draft ? STEPS : STEPS.filter((s) => hasContent(project, s.key));
  document.title = `${project.title} — Minu Kumar, UX Designer`;

  const stepSection = (step, i) => {
    const blocks = blocksOf(project.steps[step.key]);
    const body = blocks.length
      ? blocks.map((b) => `<div class="cs-block">${b.html || ""}${b.media ? `<div class="cs-media-grid">${mediaHtml(b.media)}</div>` : ""}</div>`).join("")
      : `<div class="cs-placeholder"><strong>To add</strong><p>${step.hint}</p></div>`;
    return `
      <section class="cs-step reveal" id="step-${step.key}">
        <header class="cs-step-head"><span class="cs-step-num">${String(i + 1).padStart(2, "0")}</span><h2>${step.title}</h2></header>
        ${body}
      </section>`;
  };

  root.innerHTML = `
    <section class="cs-hero">
      <div class="container">
        <a class="back-link" href="projects.html#${project.group}"><span aria-hidden="true">←</span> Back to projects</a>
        <p class="eyebrow">${group.title} · ${project.category}</p>
        <h1 class="page-title cs-title">${project.title}</h1>
        <p class="hero-lead">${project.summary}</p>
        ${isSoon(project) ? `<span class="soon-badge inline">Coming soon</span>` : ""}
        <dl class="cs-meta">
          ${Object.entries(project.meta || {}).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        </dl>
      </div>
    </section>

    ${visibleSteps.length ? `
    <div class="container cs-layout">
      <aside class="cs-stepper" aria-label="Design process">
        <p class="cs-stepper-title">Design process</p>
        <ol>
          ${visibleSteps.map((s, i) => `
            <li><a href="#step-${s.key}" class="${hasContent(project, s.key) ? "is-done" : "is-todo"}">
              <span class="cs-dot">${String(i + 1).padStart(2, "0")}</span>${s.title}
            </a></li>`).join("")}
        </ol>
      </aside>
      <div class="cs-content">
        ${draft ? `<p class="cs-draft-note">Draft view — "To add" boxes are only visible locally or with <code>&amp;draft</code> in the URL. Live visitors only see steps with content.</p>` : ""}
        ${visibleSteps.map(stepSection).join("")}
      </div>
    </div>` : `
    <div class="container">
      <div class="coming-soon">
        <div class="coming-soon-art" aria-hidden="true"><span>${project.group === "delmiaworks" ? "DELMIA<em>works</em>" : "SOLIDWORKS <em>xApps</em>"}</span></div>
        <div>
          <h3>Full case study coming soon</h3>
          <p>The complete design process for this project — from identifying the problem to the final solution — will be shared here shortly.</p>
          <a href="index.html#contact" class="btn btn-ghost">Get in touch</a>
        </div>
      </div>
    </div>`}

    <nav class="container cs-pager" aria-label="More projects">
      ${prev ? `<a class="cs-pager-link prev" href="${caseUrl(prev)}"><span>← Previous</span><strong>${prev.title}</strong></a>` : "<span></span>"}
      ${next ? `<a class="cs-pager-link next" href="${caseUrl(next)}"><span>Next →</span><strong>${next.title}</strong></a>` : `<a class="cs-pager-link next" href="projects.html#${project.group}"><span>All ${group.title} projects →</span><strong>Back to projects</strong></a>`}
    </nav>`;

  const stepLinks = root.querySelectorAll(".cs-stepper a");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      stepLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  root.querySelectorAll(".cs-step").forEach((s) => observer.observe(s));
})();
