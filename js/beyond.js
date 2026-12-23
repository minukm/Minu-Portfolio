(() => {
  const { CATEGORIES } = window.BEYOND;
  const galleryUrl = (c) => `gallery.html?c=${encodeURIComponent(c.id)}`;
  const itemsOf = (c) => c.albums.flatMap((a) => a.items);
  const coverOf = (c) => c.cover || (itemsOf(c)[0] || {}).src || "";
  const countLabel = (c) => {
    const n = itemsOf(c).length;
    return n ? `${n} ${n === 1 ? "piece" : "pieces"}` : "";
  };

  const tileMedia = (c) => coverOf(c)
    ? `<img src="${coverOf(c)}" alt="" loading="lazy">`
    : `<span class="beyond-tile-icon" aria-hidden="true">${c.icon}</span>`;

  // Category cards: <div data-beyond></div>  (home page and beyond.html)
  document.querySelectorAll("[data-beyond]").forEach((grid) => {
    grid.innerHTML = CATEGORIES.map((c) => `
      <a class="beyond-tile reveal tint-${c.tint}" href="${galleryUrl(c)}">
        <div class="beyond-tile-media">${tileMedia(c)}${countLabel(c) ? `<span class="soon-badge count-badge">${countLabel(c)}</span>` : `<span class="soon-badge">Coming soon</span>`}</div>
        <div class="beyond-tile-body">
          <h3>${c.title}</h3>
          <p>${c.summary}</p>
          <span class="cs-card-link">View gallery <span aria-hidden="true">→</span></span>
        </div>
      </a>`).join("");
  });

  // Gallery page: <div id="gallery"></div>
  const root = document.getElementById("gallery");
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const draft = location.protocol === "file:" || params.has("draft");
  const category = CATEGORIES.find((c) => c.id === params.get("c"));
  if (!category) {
    root.innerHTML = `
      <section class="cs-hero"><div class="container">
        <a class="back-link" href="beyond.html"><span aria-hidden="true">←</span> Back to Beyond Work</a>
        <h1 class="page-title">Gallery not found</h1>
        <p class="hero-lead">This gallery doesn't exist. Head back to browse all of my work beyond the screen.</p>
      </div></section>`;
    return;
  }

  const index = CATEGORIES.indexOf(category);
  const prev = CATEGORIES[index - 1];
  const next = CATEGORIES[index + 1];
  const albums = category.albums.filter((a) => a.items.length);
  document.title = `${category.title} — Minu Kumar`;

  const itemHtml = (item) => `
    <figure class="gallery-item${item.tall ? " tall" : ""}${item.wide ? " wide" : ""}">
      <button class="zoom" data-full="${item.src}" aria-label="Enlarge: ${item.alt || item.caption || category.title}">
        <img src="${item.src}" alt="${item.alt || item.caption || ""}" loading="lazy">
      </button>
      ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ""}
    </figure>`;

  const albumHtml = (album) => `
    <section class="gallery-album reveal">
      ${album.title ? `<header class="gallery-album-head"><h2>${album.title}</h2>${album.text ? `<p>${album.text}</p>` : ""}</header>` : ""}
      <div class="gallery-grid" data-gallery>${album.items.map(itemHtml).join("")}</div>
    </section>`;

  const emptyHtml = draft
    ? `<div class="cs-placeholder"><strong>To add</strong><p>Drop images into <code>assets/images/beyond/${category.id}/</code> and list them in <code>js/beyond-data.js</code> under “${category.title}”. Use albums to group work (for example, one per trip or series).</p></div>`
    : `<div class="coming-soon">
        <div class="coming-soon-art beyond-art tint-${category.tint}" aria-hidden="true"><span>${category.icon}</span></div>
        <div>
          <h3>Gallery coming soon</h3>
          <p>I'm gathering my favourite ${category.title.toLowerCase()} pieces to share here shortly.</p>
          <a href="beyond.html" class="btn btn-ghost">See other galleries</a>
        </div>
      </div>`;

  root.innerHTML = `
    <section class="cs-hero">
      <div class="container">
        <a class="back-link" href="beyond.html"><span aria-hidden="true">←</span> Back to Beyond Work</a>
        <p class="eyebrow">Beyond Work · ${category.title}</p>
        <h1 class="page-title cs-title"><span class="gallery-title-icon" aria-hidden="true">${category.icon}</span>${category.title}</h1>
        <p class="hero-lead">${category.intro}</p>
        ${countLabel(category) ? `<p class="gallery-count">${countLabel(category)}</p>` : ""}
      </div>
    </section>

    <div class="container gallery-body">
      ${albums.length ? albums.map(albumHtml).join("") : emptyHtml}
    </div>

    <nav class="container cs-pager" aria-label="More galleries">
      ${prev ? `<a class="cs-pager-link prev" href="${galleryUrl(prev)}"><span>← Previous</span><strong>${prev.title}</strong></a>` : `<a class="cs-pager-link prev" href="beyond.html"><span>← All galleries</span><strong>Beyond Work</strong></a>`}
      ${next ? `<a class="cs-pager-link next" href="${galleryUrl(next)}"><span>Next →</span><strong>${next.title}</strong></a>` : `<a class="cs-pager-link next" href="index.html"><span>Done browsing? →</span><strong>Back to home</strong></a>`}
    </nav>`;
})();
