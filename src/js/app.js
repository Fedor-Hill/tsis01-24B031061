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
    lastTriggerEl: null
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
    tileTriggers: Array.from(document.querySelectorAll("[data-section], [data-open-section]"))
  };

  const LIVE_TILE_CONFIG = {
    nextGoal: { interval: 4600, initialDelay: 1200, titleClass: "tile-title" },
    projects: { interval: 5200, initialDelay: 2200, titleClass: "tile-title tile-title--lg" },
    achievements: { interval: 4400, initialDelay: 800, titleClass: "tile-title tile-title--lg" },
    craft: { interval: 5600, initialDelay: 3000, titleClass: "tile-title tile-title--lg" }
  };

  const liveTileControllers = [];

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

  function buildSlideElement(slideData, titleClass, isActive) {
    const slide = el("span", isActive ? "tile-live-slide is-active" : "tile-live-slide");
    slide.setAttribute("aria-hidden", isActive ? "false" : "true");

    const stack = el("span", "tile-body-stack");
    stack.appendChild(el("span", titleClass, slideData.title));
    stack.appendChild(el("span", "tile-summary", slideData.summary));
    slide.appendChild(stack);

    if (Array.isArray(slideData.tags) && slideData.tags.length > 0) {
      const tagsList = el("span", "tile-tags");
      tagsList.setAttribute("aria-hidden", "true");
      slideData.tags.forEach(function (tagText) {
        tagsList.appendChild(el("span", "tile-tag", tagText));
      });
      slide.appendChild(tagsList);
    }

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
    const items = I18n.t(state.lang, "liveTiles." + ctrl.key);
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

  function buildCardsSection(sectionData) {
    const grid = el("div", "section-grid");

    sectionData.cards.forEach(function (card) {
      const article = el("div", card.full ? "info-card info-card--full" : "info-card");

      if (card.badge) {
        const badgeClass =
          card.badgeVariant === "rose"
            ? "info-card__badge info-card__badge--rose"
            : "info-card__badge";
        article.appendChild(el("span", badgeClass, card.badge));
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

    els.sectionShell.textContent = "";

    if (els.headerSectionTitle) {
      els.headerSectionTitle.textContent = sectionData.title;
    }

    if (sectionId === "contact") {
      els.sectionShell.appendChild(buildContactSection(sectionData));
    } else {
      els.sectionShell.appendChild(buildCardsSection(sectionData));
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
      if (event.key === "Escape" && state.activeView !== "home") {
        navigateTo("home");
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    applyStaticTranslations();
    initLiveTiles();
    bindEvents();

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
