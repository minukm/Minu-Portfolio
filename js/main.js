(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("year").textContent = new Date().getFullYear();

  // Header shadow on scroll
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Back to top: #top is the sticky header, which never scrolls out of view, so scroll the window instead
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    });
  });

  // Mobile menu
  const setMenu = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navLinks.classList.toggle("open", open);
  };
  navToggle.addEventListener("click", () => setMenu(navToggle.getAttribute("aria-expanded") !== "true"));
  navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  // Projects submenu
  document.querySelectorAll(".has-menu").forEach((item) => {
    const toggle = item.querySelector(".submenu-toggle");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      item.classList.toggle("open", open);
    };
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    item.querySelectorAll(".submenu a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) setOpen(false); });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && item.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  });

  // Active nav link
  const sections = [...document.querySelectorAll("main section[id]")];
  const linkFor = (id) => navLinks.querySelector(`#nav-links > li > a[href="#${id}"]:not(.btn)`);
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = linkFor(entry.target.id);
      if (link && entry.isIntersecting) {
        navLinks.querySelectorAll("a.active").forEach((a) => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => sectionObserver.observe(s));

  // Reveal on scroll
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Count-up stats
  const counters = document.querySelectorAll("[data-count]");
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      obs.unobserve(el);
      if (reducedMotion) { el.textContent = target; return; }
      const start = performance.now();
      const duration = 1200;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  counters.forEach((c) => countObserver.observe(c));

  // Tabs (WAI-ARIA pattern)
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const selectTab = (tab) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!dir) return;
      const next = tabs[(i + dir + tabs.length) % tabs.length];
      next.focus();
      selectTab(next);
    });
  });
  const linkedTab = tabs.find((t) => `#${t.getAttribute("aria-controls")}` === location.hash);
  if (linkedTab) {
    selectTab(linkedTab);
    linkedTab.closest("section").scrollIntoView({ behavior: "instant" });
  }

  // Work filters
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".work-card");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      const cat = btn.dataset.filter;
      cards.forEach((card) => card.classList.toggle("is-hidden", cat !== "all" && card.dataset.cat !== cat));
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector("img");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  lightbox.insertAdjacentHTML("beforeend", `
    <p class="lightbox-caption" hidden></p>
    <button class="lightbox-nav prev" aria-label="Previous image" hidden>‹</button>
    <button class="lightbox-nav next" aria-label="Next image" hidden>›</button>`);
  const caption = lightbox.querySelector(".lightbox-caption");
  const prevBtn = lightbox.querySelector(".lightbox-nav.prev");
  const nextBtn = lightbox.querySelector(".lightbox-nav.next");
  let lastFocus = null;
  let set = [];
  let current = 0;

  const show = (i) => {
    current = (i + set.length) % set.length;
    const btn = set[current];
    const img = btn.querySelector("img");
    const text = btn.dataset.caption || btn.closest("figure")?.querySelector("figcaption")?.textContent || "";
    lightboxImg.src = btn.dataset.full;
    lightboxImg.alt = img.alt;
    caption.textContent = text;
    caption.hidden = !text;
    prevBtn.hidden = nextBtn.hidden = set.length < 2;
  };
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  document.querySelectorAll(".zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastFocus = btn;
      const gallery = btn.closest("[data-gallery]");
      set = gallery ? [...gallery.querySelectorAll(".zoom")] : [btn];
      show(set.indexOf(btn));
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });
  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (set.length > 1 && e.key === "ArrowLeft") show(current - 1);
    if (set.length > 1 && e.key === "ArrowRight") show(current + 1);
  });
})();
