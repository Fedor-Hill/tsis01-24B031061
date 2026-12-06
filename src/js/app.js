(function () {
  "use strict";

  const I18n = window.PortfolioI18n;
  const Content = window.PortfolioContent;

  const THEME_STORAGE_KEY = "portfolio_theme";

  function resolveInitialTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (_err) {
      // Ignore storage restrictions
    }
    return "dark";
  }

  const state = {
    lang: I18n.resolveInitialLang(),
    theme: resolveInitialTheme(),
    activeView: "home",
    lastTriggerEl: null,
    portfolioData: Content.DEFAULT_PORTFOLIO_DATA || {}
  };

  const els = {
    html: document.documentElement,
    metaDesc: document.querySelector('meta[name="description"]'),
    metaThemeColor: document.querySelector('meta[name="theme-color"]'),
    avatarTrigger: document.getElementById("avatar-home-trigger"),
    backHomeBtn: document.getElementById("back-home-btn"),
    headerSectionTitle: document.getElementById("header-section-title"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    langSwitcher: document.querySelector(".lang-switcher"),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    startView: document.getElementById("start-view"),
    metroCanvas: document.getElementById("metro-canvas"),
    sectionView: document.getElementById("section-view"),
    sectionShell: document.getElementById("section-shell"),
    srAnnouncer: document.getElementById("sr-announcer"),
    liveTileEls: Array.from(document.querySelectorAll("[data-live-tile]")),
    tileTriggers: Array.from(document.querySelectorAll("button[data-section], [data-open-section]"))
  };

  const LIVE_TILE_CONFIG = {
    nextGoal: { interval: 4600, initialDelay: 1200, titleClass: "tile-title" },
    projects: { interval: 5200, initialDelay: 2200, titleClass: "tile-title tile-title--lg" },
    achievements: { interval: 4400, initialDelay: 800, titleClass: "tile-title tile-title--lg" },
    craft: { interval: 5600, initialDelay: 3000, titleClass: "tile-title tile-title--lg" }
  };

  const liveTileControllers = [];
  let sectionTimers = [];

  function clearSectionTimers() {
    sectionTimers.forEach(function (id) {
      window.clearInterval(id);
    });
    sectionTimers = [];
  }

  function applyTheme(theme) {
    const isLight = theme === "light";
    state.theme = isLight ? "light" : "dark";
    if (isLight) {
      els.html.setAttribute("data-theme", "light");
    } else {
      els.html.removeAttribute("data-theme");
    }

    if (els.metaThemeColor) {
      els.metaThemeColor.setAttribute("content", isLight ? "#eef2f7" : "#0d1117");
    }

    if (els.themeToggleBtn) {
      els.themeToggleBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
      els.themeToggleBtn.setAttribute(
        "aria-label",
        I18n.t(state.lang, isLight ? "ui.switchToDark" : "ui.switchToLight")
      );
      const labelNode = els.themeToggleBtn.querySelector(".theme-btn__label");
      if (labelNode) {
        labelNode.textContent = I18n.t(state.lang, isLight ? "ui.themeDark" : "ui.themeLight");
      }
    }
  }

  function toggleTheme() {
    const nextTheme = state.theme === "light" ? "dark" : "light";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (_err) {
      // Ignore storage restrictions
    }
    applyTheme(nextTheme);
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function announce(message) {
    if (!els.srAnnouncer) return;
    els.srAnnouncer.textContent = "";
    window.requestAnimationFrame(function () {
      els.srAnnouncer.textContent = message;
    });
  }

  function parseHashSection() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    if (!raw || raw === "home" || raw === "start") {
      return "home";
    }
    if (Content.SECTION_ORDER.includes(raw)) {
      return raw;
    }
    return null;
  }

  function updateDocumentMeta() {
    els.html.lang = state.lang;
    const baseTitle = I18n.t(state.lang, "meta.siteTitle");
    if (state.activeView === "home") {
      document.title = baseTitle;
    } else {
      const sec = getSectionData(state.activeView);
      const suffix = I18n.t(state.lang, "meta.sectionTitleSuffix");
      document.title = sec ? sec.title + " — " + suffix : baseTitle;
    }
    if (els.metaDesc) {
      els.metaDesc.setAttribute("content", I18n.t(state.lang, "meta.siteDescription"));
    }
  }

  function getSectionData(sectionId) {
    const secGroup = Content.SECTIONS[sectionId];
    if (!secGroup) return null;
    return secGroup[state.lang] || secGroup[I18n.DEFAULT_LANG];
  }

  function resolveLocalized(val) {
    if (val === undefined || val === null) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      return val[state.lang] || val[I18n.DEFAULT_LANG] || Object.values(val)[0] || "";
    }
    return String(val);
  }

  function getLiveTileItems(key) {
    const data = state.portfolioData || {};
    const sourceMap = {
      achievements: data.certificates,
      projects: data.projects,
      craft: data.papercrafts,
      nextGoal: data.nextGoals
    };
    const list = sourceMap[key];
    if (Array.isArray(list) && list.length > 0) {
      return list.map(function (item) {
        return {
          title: resolveLocalized(item.title),
          summary: resolveLocalized(item.subtitle || item.description),
          tags: Array.isArray(item.tags) ? item.tags : [],
          date: resolveLocalized(item.date),
          accentColor: item.accentColor || "",
          image: item.image || ""
        };
      });
    }
    const fallback = I18n.t(state.lang, "liveTiles." + key);
    return Array.isArray(fallback) ? fallback : [];
  }

  function buildSlideElement(slideData, titleClass, isActive) {
    const slide = el("span", isActive ? "tile-live-slide is-active" : "tile-live-slide");
    slide.setAttribute("aria-hidden", isActive ? "false" : "true");

    if (slideData.accentColor) {
      slide.style.setProperty("--slide-accent", slideData.accentColor);
      slide.classList.add("has-accent");
    }

    if (slideData.image) {
      slide.classList.add("has-bg-image");
      const bgImg = document.createElement("img");
      bgImg.className = "tile-slide-bg";
      bgImg.src = slideData.image;
      bgImg.alt = "";
      bgImg.loading = "lazy";
      bgImg.decoding = "async";
      slide.appendChild(bgImg);
      slide.appendChild(el("span", "tile-slide-scrim"));
    }

    const contentWrap = el("span", "tile-slide-content");
    const stack = el("span", "tile-body-stack");
    if (slideData.date) {
      stack.appendChild(el("span", "tile-slide-date", slideData.date));
    }
    stack.appendChild(el("span", titleClass, slideData.title));
    if (slideData.summary) {
      stack.appendChild(el("span", "tile-summary", slideData.summary));
    }
    contentWrap.appendChild(stack);

    if (Array.isArray(slideData.tags) && slideData.tags.length > 0) {
      const tagsList = el("span", "tile-tags");
      tagsList.setAttribute("aria-hidden", "true");
      slideData.tags.forEach(function (tagText) {
        tagsList.appendChild(el("span", "tile-tag", tagText));
      });
      contentWrap.appendChild(tagsList);
    }

    slide.appendChild(contentWrap);
    return slide;
  }

  function syncLiveTileHeights() {
    liveTileControllers.forEach(function (ctrl) {
      let maxHeight = 0;
      ctrl.slides.forEach(function (slide) {
        const h = slide.scrollHeight;
        if (h > maxHeight) maxHeight = h;
      });
      if (maxHeight > 0) {
        ctrl.viewport.style.height = maxHeight + "px";
      }
    });
  }

  function updateLiveTileDots(ctrl, animateChange) {
    if (!ctrl.dots || ctrl.dots.length === 0) return;
    ctrl.dots.forEach(function (dot, idx) {
      const isCurrent = idx === ctrl.index;
      dot.classList.toggle("is-active", isCurrent);
      dot.classList.remove("is-changing");
      if (isCurrent && animateChange) {
        void dot.offsetWidth;
        dot.classList.add("is-changing");
        window.setTimeout(function () {
          dot.classList.remove("is-changing");
        }, 560);
      }
    });
  }

  function populateLiveTileSlides(ctrl) {
    const items = getLiveTileItems(ctrl.key);
    if (!Array.isArray(items) || items.length === 0) return;

    if (ctrl.index >= items.length) {
      ctrl.index = 0;
    }

    ctrl.viewport.textContent = "";
    ctrl.slides = items.map(function (item, idx) {
      const slide = buildSlideElement(item, ctrl.config.titleClass, idx === ctrl.index);
      ctrl.viewport.appendChild(slide);
      return slide;
    });

    if (ctrl.indicatorsEl) {
      ctrl.indicatorsEl.textContent = "";
      ctrl.dots = items.map(function (_item, idx) {
        const dot = el("span", idx === ctrl.index ? "tile-live-dot is-active" : "tile-live-dot");
        ctrl.indicatorsEl.appendChild(dot);
        return dot;
      });
    }
  }

  function stepLiveTile(ctrl) {
    if (
      prefersReducedMotion() ||
      document.hidden ||
      ctrl.paused ||
      state.activeView !== "home" ||
      ctrl.slides.length < 2
    ) {
      return;
    }

    let nextIndex = ctrl.index + ctrl.direction;
    if (nextIndex >= ctrl.slides.length) {
      ctrl.direction = -1;
      nextIndex = ctrl.slides.length - 2;
    } else if (nextIndex < 0) {
      ctrl.direction = 1;
      nextIndex = 1;
    }

    const goingUp = ctrl.direction === 1;
    const currentSlide = ctrl.slides[ctrl.index];
    const nextSlide = ctrl.slides[nextIndex];
    if (!currentSlide || !nextSlide || currentSlide === nextSlide) return;

    ctrl.slides.forEach(function (s) {
      s.classList.remove(
        "is-animating",
        "is-leaving-up",
        "is-leaving-down",
        "is-entering-from-bottom",
        "is-entering-from-top"
      );
    });

    nextSlide.classList.add(goingUp ? "is-entering-from-bottom" : "is-entering-from-top");
    nextSlide.setAttribute("aria-hidden", "false");
    void ctrl.viewport.offsetWidth;

    currentSlide.classList.add("is-animating");
    nextSlide.classList.add("is-animating");

    currentSlide.classList.remove("is-active");
    currentSlide.classList.add(goingUp ? "is-leaving-up" : "is-leaving-down");
    currentSlide.setAttribute("aria-hidden", "true");

    nextSlide.classList.remove("is-entering-from-bottom", "is-entering-from-top");
    nextSlide.classList.add("is-active");

    ctrl.index = nextIndex;
    updateLiveTileDots(ctrl, true);

    window.setTimeout(function () {
      currentSlide.classList.remove("is-animating", "is-leaving-up", "is-leaving-down");
      nextSlide.classList.remove("is-animating");
    }, 600);
  }

  function initLiveTiles() {
    els.liveTileEls.forEach(function (tileEl) {
      const key = tileEl.getAttribute("data-live-tile");
      const viewport = tileEl.querySelector(".tile-live-viewport");
      const config = LIVE_TILE_CONFIG[key];
      if (!key || !viewport || !config) return;

      const ctrl = {
        key: key,
        tileEl: tileEl,
        viewport: viewport,
        indicatorsEl: tileEl.querySelector(".tile-live-indicators"),
        dots: [],
        config: config,
        slides: [],
        index: 0,
        direction: 1,
        paused: false
      };

      populateLiveTileSlides(ctrl);
      liveTileControllers.push(ctrl);

      tileEl.addEventListener("mouseenter", function () {
        ctrl.paused = true;
      });
      tileEl.addEventListener("mouseleave", function () {
        ctrl.paused = false;
      });
      tileEl.addEventListener("focusin", function () {
        ctrl.paused = true;
      });
      tileEl.addEventListener("focusout", function () {
        ctrl.paused = false;
      });

      window.setTimeout(function () {
        stepLiveTile(ctrl);
        window.setInterval(function () {
          stepLiveTile(ctrl);
        }, config.interval);
      }, config.initialDelay);
    });

    syncLiveTileHeights();

    let resizeRaf = null;
    window.addEventListener("resize", function () {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(syncLiveTileHeights);
    });
  }

  function applyStaticTranslations() {
    const i18nNodes = document.querySelectorAll("[data-i18n]");
    i18nNodes.forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      node.textContent = I18n.t(state.lang, key);
    });

    els.avatarTrigger.setAttribute("aria-label", I18n.t(state.lang, "ui.avatarLabel"));
    els.langSwitcher.setAttribute("aria-label", I18n.t(state.lang, "ui.langSwitcherLabel"));
    els.startView.setAttribute("aria-label", I18n.t(state.lang, "ui.startRegionLabel"));
    els.metroCanvas.setAttribute("aria-label", I18n.t(state.lang, "ui.tilesRegionLabel"));

    els.langButtons.forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-lang") === state.lang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    updateDocumentMeta();
    applyTheme(state.theme);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  let lightboxEl = null;
  const lightboxState = {
    items: [],
    index: 0
  };

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    lightboxEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-lightbox");
  }

  function syncLightboxView() {
    if (!lightboxEl || lightboxState.items.length === 0) return;
    const item = lightboxState.items[lightboxState.index];
    const imgNode = lightboxEl.querySelector(".media-lightbox__img");
    const capNode = lightboxEl.querySelector(".media-lightbox__caption");
    const prevBtn = lightboxEl.querySelector(".media-lightbox__nav--prev");
    const nextBtn = lightboxEl.querySelector(".media-lightbox__nav--next");
    const counterNode = lightboxEl.querySelector(".media-lightbox__counter");

    imgNode.src = item.src;
    imgNode.alt = item.caption || "";
    capNode.textContent = item.caption || "";
    capNode.hidden = !item.caption;

    const hasMultiple = lightboxState.items.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
    if (counterNode) {
      counterNode.hidden = !hasMultiple;
      counterNode.textContent = (lightboxState.index + 1) + " / " + lightboxState.items.length;
    }
  }

  function stepLightbox(delta) {
    if (lightboxState.items.length <= 1) return;
    const len = lightboxState.items.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    syncLightboxView();
  }

  function openLightbox(src, caption, items, startIndex) {
    if (!lightboxEl) {
      lightboxEl = el("div", "media-lightbox");
      lightboxEl.setAttribute("role", "dialog");
      lightboxEl.setAttribute("aria-modal", "true");
      lightboxEl.hidden = true;

      const backdrop = el("div", "media-lightbox__backdrop");
      backdrop.addEventListener("click", closeLightbox);

      const dialog = el("div", "media-lightbox__dialog");
      const closeBtn = el("button", "media-lightbox__close", "×");
      closeBtn.type = "button";
      closeBtn.setAttribute("aria-label", "Close image preview");
      closeBtn.addEventListener("click", closeLightbox);

      const stage = el("div", "media-lightbox__stage");
      const prevBtn = el("button", "media-lightbox__nav media-lightbox__nav--prev", "‹");
      prevBtn.type = "button";
      prevBtn.setAttribute("aria-label", "Previous image");
      prevBtn.addEventListener("click", function () {
        stepLightbox(-1);
      });

      const img = el("img", "media-lightbox__img");

      const nextBtn = el("button", "media-lightbox__nav media-lightbox__nav--next", "›");
      nextBtn.type = "button";
      nextBtn.setAttribute("aria-label", "Next image");
      nextBtn.addEventListener("click", function () {
        stepLightbox(1);
      });

      stage.appendChild(prevBtn);
      stage.appendChild(img);
      stage.appendChild(nextBtn);

      const footer = el("div", "media-lightbox__footer");
      const cap = el("p", "media-lightbox__caption");
      const counter = el("span", "media-lightbox__counter");
      footer.appendChild(cap);
      footer.appendChild(counter);

      dialog.appendChild(closeBtn);
      dialog.appendChild(stage);
      dialog.appendChild(footer);
      lightboxEl.appendChild(backdrop);
      lightboxEl.appendChild(dialog);
      document.body.appendChild(lightboxEl);
    }

    if (Array.isArray(items) && items.length > 0) {
      lightboxState.items = items;
      lightboxState.index =
        typeof startIndex === "number" && startIndex >= 0 && startIndex < items.length
          ? startIndex
          : 0;
    } else {
      lightboxState.items = [{ src: src, caption: caption || "" }];
      lightboxState.index = 0;
    }

    syncLightboxView();

    lightboxEl.hidden = false;
    lightboxEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-lightbox");
    const closeBtn = lightboxEl.querySelector(".media-lightbox__close");
    if (closeBtn) closeBtn.focus();
  }

  function buildJsonCardItem(item, defaultBadge) {
    const title = resolveLocalized(item.title);
    const text = resolveLocalized(item.description || item.subtitle);
    const badge = resolveLocalized(item.badge || item.issuer || defaultBadge || "");
    const date = resolveLocalized(item.date);
    const links = [];

    if (Array.isArray(item.links)) {
      item.links.forEach(function (l) {
        if (l && l.url) links.push({ label: resolveLocalized(l.label) || "Open", url: l.url });
      });
    } else if (item.link) {
      links.push({ label: resolveLocalized(item.linkLabel) || "Open Link", url: item.link });
    }

    return {
      full: Boolean(item.full),
      badge: badge,
      date: date,
      accentColor: item.accentColor || "",
      image: item.image || "",
      title: title,
      text: text,
      pills: Array.isArray(item.tags) ? item.tags : [],
      links: links
    };
  }

  function getCardsForSection(sectionId, sectionData) {
    const data = state.portfolioData || {};
    if (sectionId === "achievements" && Array.isArray(data.certificates) && data.certificates.length > 0) {
      return data.certificates.map(function (c) {
        return buildJsonCardItem(c, "");
      });
    }
    if (sectionId === "projects" && Array.isArray(data.projects) && data.projects.length > 0) {
      return data.projects.map(function (p) {
        return buildJsonCardItem(p, "");
      });
    }
    if (sectionId === "craft" && Array.isArray(data.papercrafts) && data.papercrafts.length > 0) {
      return data.papercrafts.map(function (c) {
        const card = buildJsonCardItem(c, "Handmade");
        card.badgeVariant = "rose";
        return card;
      });
    }
    return sectionData.cards || [];
  }

  function buildCarouselCard(card) {
    const slidesData = card.slides || [];
    const article = el("div", "info-card info-card--carousel");
    let currentIndex = 0;
    let direction = 1;
    let paused = false;

    const carousel = el("div", "card-carousel");
    const viewport = el("div", "card-carousel__viewport");

    const galleryItems = slidesData
      .filter(function (s) {
        return Boolean(s.image);
      })
      .map(function (s) {
        return { src: s.image, caption: s.title || "" };
      });

    const slideNodes = slidesData.map(function (item, idx) {
      const slide = el(
        "button",
        idx === 0 ? "card-carousel__slide is-active" : "card-carousel__slide"
      );
      slide.type = "button";
      slide.setAttribute("aria-label", item.title + " — preview image");
      slide.setAttribute("aria-hidden", idx === 0 ? "false" : "true");

      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title;
        img.loading = "lazy";
        img.decoding = "async";
        slide.appendChild(img);
      }

      slide.addEventListener("click", function () {
        if (item.image) {
          const gIdx = galleryItems.findIndex(function (g) {
            return g.src === item.image && g.caption === (item.title || "");
          });
          openLightbox(item.image, item.title, galleryItems, gIdx >= 0 ? gIdx : 0);
        }
      });

      viewport.appendChild(slide);
      return slide;
    });

    carousel.appendChild(viewport);

    const dotsWrap = el("div", "card-carousel__dots");
    const dotNodes = [];
    if (slidesData.length > 1) {
      slidesData.forEach(function (_item, idx) {
        const dot = el(
          "button",
          idx === 0 ? "card-carousel__dot is-active" : "card-carousel__dot"
        );
        dot.type = "button";
        dot.setAttribute("aria-label", "Show slide " + (idx + 1));
        dot.addEventListener("click", function () {
          goToSlide(idx);
        });
        dotsWrap.appendChild(dot);
        dotNodes.push(dot);
      });
      carousel.appendChild(dotsWrap);
    }

    article.appendChild(carousel);

    const metaRow = el("div", "info-card__meta");
    const badgeClass =
      card.badgeVariant === "rose"
        ? "info-card__badge info-card__badge--rose"
        : "info-card__badge";
    const badgeNode = el("span", badgeClass, card.badge || "");
    const dateNode = el("span", "info-card__date", "");
    metaRow.appendChild(badgeNode);
    metaRow.appendChild(dateNode);
    article.appendChild(metaRow);

    const titleNode = el("h2", "info-card__title", "");
    const textNode = el("p", "info-card__text", "");
    const pillsNode = el("ul", "pill-list");
    article.appendChild(titleNode);
    article.appendChild(textNode);
    article.appendChild(pillsNode);

    function syncCardMeta(idx) {
      const item = slidesData[idx];
      if (!item) return;
      if (item.accentColor) {
        article.classList.add("info-card--accent");
        article.style.setProperty("--card-accent", item.accentColor);
      }
      badgeNode.textContent = item.badge || card.badge || "";
      dateNode.textContent = item.date || "";
      dateNode.hidden = !item.date;
      titleNode.textContent = item.title || "";
      textNode.textContent = item.text || "";
      textNode.hidden = !item.text;

      pillsNode.textContent = "";
      if (Array.isArray(item.pills) && item.pills.length > 0) {
        pillsNode.hidden = false;
        item.pills.forEach(function (pillText) {
          pillsNode.appendChild(el("li", null, pillText));
        });
      } else {
        pillsNode.hidden = true;
      }

      dotNodes.forEach(function (d, i) {
        d.classList.toggle("is-active", i === idx);
      });
    }

    function goToSlide(nextIdx) {
      if (nextIdx === currentIndex || !slideNodes[nextIdx]) return;
      const goingUp = nextIdx > currentIndex;
      const currentSlide = slideNodes[currentIndex];
      const nextSlide = slideNodes[nextIdx];

      slideNodes.forEach(function (s) {
        s.classList.remove(
          "is-animating",
          "is-leaving-up",
          "is-leaving-down",
          "is-entering-from-bottom",
          "is-entering-from-top"
        );
      });

      if (!prefersReducedMotion()) {
        nextSlide.classList.add(goingUp ? "is-entering-from-bottom" : "is-entering-from-top");
        void viewport.offsetWidth;
        currentSlide.classList.add("is-animating");
        nextSlide.classList.add("is-animating");
      }

      currentSlide.classList.remove("is-active");
      currentSlide.classList.add(goingUp ? "is-leaving-up" : "is-leaving-down");
      currentSlide.setAttribute("aria-hidden", "true");

      nextSlide.classList.remove("is-entering-from-bottom", "is-entering-from-top");
      nextSlide.classList.add("is-active");
      nextSlide.setAttribute("aria-hidden", "false");

      currentIndex = nextIdx;
      syncCardMeta(currentIndex);

      window.setTimeout(function () {
        currentSlide.classList.remove("is-animating", "is-leaving-up", "is-leaving-down");
        nextSlide.classList.remove("is-animating");
      }, 600);
    }

    syncCardMeta(0);

    if (slidesData.length > 1) {
      article.addEventListener("mouseenter", function () {
        paused = true;
      });
      article.addEventListener("mouseleave", function () {
        paused = false;
      });
      article.addEventListener("focusin", function () {
        paused = true;
      });
      article.addEventListener("focusout", function () {
        paused = false;
      });

      const timerId = window.setInterval(function () {
        if (prefersReducedMotion() || document.hidden || paused || state.activeView !== "activities") {
          return;
        }
        let nextIdx = currentIndex + direction;
        if (nextIdx >= slidesData.length) {
          direction = -1;
          nextIdx = slidesData.length - 2;
        } else if (nextIdx < 0) {
          direction = 1;
          nextIdx = 1;
        }
        goToSlide(nextIdx);
      }, 4500);

      sectionTimers.push(timerId);
    }

    return article;
  }

  function buildCardsSection(sectionId, sectionData) {
    const grid = el("div", "section-grid");
    const cards = getCardsForSection(sectionId, sectionData);
    const sectionGallery = cards
      .filter(function (c) {
        return !c.isCarousel && Boolean(c.image);
      })
      .map(function (c) {
        return { src: c.image, caption: c.title || "" };
      });

    cards.forEach(function (card) {
      if (card.isCarousel) {
        grid.appendChild(buildCarouselCard(card));
        return;
      }

      const article = el("div", card.full ? "info-card info-card--full" : "info-card");

      if (card.accentColor) {
        article.classList.add("info-card--accent");
        article.style.setProperty("--card-accent", card.accentColor);
      }

      if (card.image) {
        const mediaBtn = el("button", "info-card__media");
        mediaBtn.type = "button";
        mediaBtn.setAttribute("aria-label", card.title + " — preview image");
        const img = document.createElement("img");
        img.src = card.image;
        img.alt = card.title;
        img.loading = "lazy";
        img.decoding = "async";
        mediaBtn.appendChild(img);
        mediaBtn.addEventListener("click", function () {
          const gIdx = sectionGallery.findIndex(function (g) {
            return g.src === card.image && g.caption === (card.title || "");
          });
          openLightbox(card.image, card.title, sectionGallery, gIdx >= 0 ? gIdx : 0);
        });
        article.appendChild(mediaBtn);
      }

      if (card.badge || card.date) {
        const metaRow = el("div", "info-card__meta");
        if (card.badge) {
          const badgeClass =
            card.badgeVariant === "rose"
              ? "info-card__badge info-card__badge--rose"
              : "info-card__badge";
          metaRow.appendChild(el("span", badgeClass, card.badge));
        }
        if (card.date) {
          metaRow.appendChild(el("span", "info-card__date", card.date));
        }
        article.appendChild(metaRow);
      }

      article.appendChild(el("h2", "info-card__title", card.title));

      if (card.text) {
        article.appendChild(el("p", "info-card__text", card.text));
      }

      if (Array.isArray(card.items) && card.items.length > 0) {
        const list = el("ul", "info-list");
        card.items.forEach(function (itemText) {
          list.appendChild(el("li", null, itemText));
        });
        article.appendChild(list);
      }

      if (Array.isArray(card.pills) && card.pills.length > 0) {
        const pills = el("ul", "pill-list");
        card.pills.forEach(function (pillText) {
          pills.appendChild(el("li", null, pillText));
        });
        article.appendChild(pills);
      }

      if (Array.isArray(card.links) && card.links.length > 0) {
        const row = el("div", "action-row");
        card.links.forEach(function (linkDef) {
          const anchor = el("a", "btn-secondary", linkDef.label + " ↗");
          anchor.href = linkDef.url;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.setAttribute(
            "aria-label",
            linkDef.label + " (" + I18n.t(state.lang, "ui.externalLink") + ")"
          );
          row.appendChild(anchor);
        });
        article.appendChild(row);
      }

      grid.appendChild(article);
    });

    return grid;
  }

  function copyEmailToClipboard(statusNode) {
    const email = Content.EMAIL;
    const onSuccess = function () {
      const msg = I18n.t(state.lang, "ui.copiedEmail");
      statusNode.textContent = msg;
      statusNode.classList.remove("form-status--error");
      announce(msg);
    };
    const onFail = function () {
      const msg = I18n.t(state.lang, "ui.copyFailed");
      statusNode.textContent = msg;
      statusNode.classList.add("form-status--error");
      announce(msg);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(email).then(onSuccess, onFail);
    } else {
      onFail();
    }
  }

  function buildContactSection(sectionData) {
    const grid = el("div", "section-grid");

    // Card 1: Direct Email + Copy to clipboard
    const emailCard = el("div", "info-card");
    emailCard.appendChild(el("h2", "info-card__title", sectionData.emailTitle));
    emailCard.appendChild(el("p", "info-card__text", sectionData.emailText));

    const emailDisplay = el("p", "email-highlight", Content.EMAIL);
    emailCard.appendChild(emailDisplay);

    const copyStatus = el("p", "form-status", "");
    copyStatus.setAttribute("role", "status");

    const actionRow = el("div", "action-row");
    const mailLink = el("a", "btn-primary", I18n.t(state.lang, "ui.directEmailBtn"));
    mailLink.href = "mailto:" + Content.EMAIL;

    const copyBtn = el("button", "btn-secondary", I18n.t(state.lang, "ui.copyEmail"));
    copyBtn.type = "button";
    copyBtn.addEventListener("click", function () {
      copyEmailToClipboard(copyStatus);
    });

    actionRow.appendChild(mailLink);
    actionRow.appendChild(copyBtn);
    emailCard.appendChild(actionRow);
    emailCard.appendChild(copyStatus);

    if (sectionData.privacyTitle && sectionData.privacyText) {
      const privacyBox = el("div", "privacy-box");
      privacyBox.setAttribute("data-section", "privacy");
      privacyBox.appendChild(el("strong", null, sectionData.privacyTitle + ": "));
      privacyBox.appendChild(document.createTextNode(sectionData.privacyText));
      emailCard.appendChild(privacyBox);
    }

    grid.appendChild(emailCard);

    // Card 2: GitHub Profile Link
    const githubCard = el("div", "info-card");
    githubCard.appendChild(el("h2", "info-card__title", sectionData.githubTitle));
    githubCard.appendChild(el("p", "info-card__text", sectionData.githubText));

    const ghRow = el("div", "action-row");
    const ghLink = el("a", "btn-primary", sectionData.githubLabel + " ↗");
    ghLink.href = sectionData.githubUrl;
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    ghLink.setAttribute(
      "aria-label",
      sectionData.githubLabel + " (" + I18n.t(state.lang, "ui.externalLink") + ")"
    );
    ghRow.appendChild(ghLink);
    githubCard.appendChild(ghRow);

    grid.appendChild(githubCard);

    return grid;
  }

  function renderSection(sectionId) {
    const sectionData = getSectionData(sectionId);
    if (!sectionData) return;

    clearSectionTimers();
    els.sectionShell.textContent = "";

    if (els.headerSectionTitle) {
      els.headerSectionTitle.textContent = sectionData.title;
    }

    if (sectionId === "contact") {
      els.sectionShell.appendChild(buildContactSection(sectionData));
    } else {
      els.sectionShell.appendChild(buildCardsSection(sectionId, sectionData));
    }

    return els.headerSectionTitle;
  }

  function updateTopBarForView(viewId) {
    const isHome = viewId === "home";
    els.avatarTrigger.hidden = !isHome;
    els.avatarTrigger.setAttribute("aria-hidden", isHome ? "false" : "true");
    els.backHomeBtn.hidden = isHome;
    els.backHomeBtn.setAttribute("aria-hidden", isHome ? "true" : "false");

    if (els.headerSectionTitle) {
      els.headerSectionTitle.hidden = isHome;
      els.headerSectionTitle.setAttribute("aria-hidden", isHome ? "true" : "false");
      if (isHome) {
        els.headerSectionTitle.textContent = "";
      } else {
        const sec = getSectionData(viewId);
        els.headerSectionTitle.textContent = sec ? sec.title : "";
      }
    }
  }

  function triggerSlideAnimation(targetEl, direction, cascadeTiles) {
    if (prefersReducedMotion()) return;
    targetEl.classList.remove("slide-from-right", "slide-from-left", "is-tile-cascade");
    void targetEl.offsetWidth;
    if (direction === "left") {
      targetEl.classList.add("slide-from-left");
    } else if (direction === "right") {
      targetEl.classList.add("slide-from-right");
    }
    if (cascadeTiles) {
      targetEl.classList.add("is-tile-cascade");
    }
  }

  function showView(targetView, options) {
    const opts = options || {};
    const validTarget =
      targetView === "home" || Content.SECTION_ORDER.includes(targetView)
        ? targetView
        : "home";

    const previousView = state.activeView;
    state.activeView = validTarget;
    updateTopBarForView(validTarget);
    updateDocumentMeta();

    if (validTarget === "home") {
      clearSectionTimers();
      els.sectionView.hidden = true;
      els.startView.hidden = false;
      syncLiveTileHeights();
      triggerSlideAnimation(
        els.startView,
        previousView !== "home" ? "left" : null,
        true
      );
      if (previousView !== "home" && opts.focusTarget !== false) {
        const focusEl =
          state.lastTriggerEl && document.body.contains(state.lastTriggerEl)
            ? state.lastTriggerEl
            : els.avatarTrigger;
        focusEl.focus();
      }
      return;
    }

    const heading = renderSection(validTarget);
    window.scrollTo(0, 0);
    els.startView.hidden = true;
    els.sectionView.hidden = false;

    let direction = "right";
    if (previousView !== "home") {
      const prevIdx = Content.SECTION_ORDER.indexOf(previousView);
      const nextIdx = Content.SECTION_ORDER.indexOf(validTarget);
      if (prevIdx !== -1 && nextIdx !== -1 && nextIdx < prevIdx) {
        direction = "left";
      }
    }

    if (opts.animate !== false) {
      triggerSlideAnimation(els.sectionView, direction, false);
    }
    if (heading) {
      heading.focus({ preventScroll: true });
    }
  }

  function navigateTo(targetView, triggerEl) {
    if (targetView !== "home" && !Content.SECTION_ORDER.includes(targetView)) {
      return;
    }
    if (triggerEl && targetView !== "home") {
      state.lastTriggerEl = triggerEl;
    }
    const targetHash = targetView === "home" ? "#home" : "#" + targetView;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      showView(targetView);
    }
  }

  function setLanguage(nextLang) {
    if (!I18n.SUPPORTED_LANGS.includes(nextLang) || nextLang === state.lang) {
      return;
    }
    state.lang = nextLang;
    I18n.saveLang(nextLang);
    applyStaticTranslations();

    liveTileControllers.forEach(function (ctrl) {
      populateLiveTileSlides(ctrl);
    });
    syncLiveTileHeights();

    if (state.activeView !== "home") {
      renderSection(state.activeView);
    }

    announce(I18n.t(state.lang, "ui.languageChanged"));
  }

  function bindEvents() {
    if (els.themeToggleBtn) {
      els.themeToggleBtn.addEventListener("click", toggleTheme);
    }

    els.langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    els.tileTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const target =
          trigger.getAttribute("data-section") || trigger.getAttribute("data-open-section");
        if (target) {
          navigateTo(target, trigger);
        }
      });
    });

    els.backHomeBtn.addEventListener("click", function () {
      navigateTo("home");
    });

    window.addEventListener("hashchange", function () {
      const parsed = parseHashSection();
      if (parsed === null) {
        window.history.replaceState(null, "", "#home");
        showView("home");
      } else {
        showView(parsed);
      }
    });

    document.addEventListener("keydown", function (event) {
      const lightboxOpen = lightboxEl && !lightboxEl.hidden;
      if (lightboxOpen) {
        if (event.key === "Escape") {
          closeLightbox();
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepLightbox(-1);
          return;
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepLightbox(1);
          return;
        }
      }
      if (event.key === "Escape" && state.activeView !== "home") {
        navigateTo("home");
      }
    });
  }

  function loadPortfolioJson() {
    if (typeof window.fetch !== "function") return;
    const sources = [
      { key: "certificates", url: "data/certificates.json" },
      { key: "projects", url: "data/featured_project.json" },
      { key: "papercrafts", url: "data/creative_craft.json" },
      { key: "nextGoals", url: "data/next_goal.json" }
    ];

    Promise.all(
      sources.map(function (src) {
        return window
          .fetch(src.url, { cache: "no-store" })
          .then(function (resp) {
            if (!resp.ok) throw new Error("HTTP " + resp.status);
            return resp.json();
          })
          .then(function (list) {
            return Array.isArray(list) ? { key: src.key, list: list } : null;
          })
          .catch(function () {
            return null;
          });
      })
    ).then(function (results) {
      let updated = false;
      results.forEach(function (res) {
        if (res) {
          state.portfolioData[res.key] = res.list;
          updated = true;
        }
      });
      if (!updated) return;
      liveTileControllers.forEach(function (ctrl) {
        populateLiveTileSlides(ctrl);
      });
      syncLiveTileHeights();
      if (state.activeView !== "home") {
        renderSection(state.activeView);
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    applyStaticTranslations();
    initLiveTiles();
    bindEvents();
    loadPortfolioJson();

    const initialSection = parseHashSection();
    if (initialSection === null) {
      window.history.replaceState(null, "", "#home");
      showView("home", { focusTarget: false });
    } else {
      showView(initialSection, { focusTarget: false, animate: false });
    }
  }

  init();
})();
