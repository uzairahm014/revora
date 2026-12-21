/* Revora Plus: registry for extra study modules and the shared shell (More nav, study hub, app downloads). */
(function () {
  "use strict";

  const REPO_URL = "https://github.com/uzairahm014/revora";
  const RELEASE_URL = REPO_URL + "/releases/download/app-latest/";

  function safe(fn, fallback) {
    try { return fn(); } catch (err) {
      if (window.console) console.error("RevoraPlus error:", err);
      return fallback;
    }
  }

  const Plus = {
    views: {},
    titles: {},
    actions: {},
    nav: [],
    _boot: [],
    _apply: [],
    _afterRender: [],
    _reset: [],
    _chrome: [],
    repoUrl: REPO_URL,
    downloads: [
      { id: "windows", label: "Windows app", detail: ".exe installer · 64-bit", href: RELEASE_URL + "Revora-Setup.exe", icon: "monitor" },
      { id: "macos", label: "macOS app", detail: ".dmg disk image", href: RELEASE_URL + "Revora.dmg", icon: "monitor" },
      { id: "ios", label: "iPhone & iPad", detail: ".ipa build · needs sideloading", href: RELEASE_URL + "Revora.ipa", icon: "download" }
    ],
    safe: safe,

    registerView(route, title, renderFn) {
      if (!route || typeof renderFn !== "function") return;
      this.views[route] = renderFn;
      this.titles[route] = title || route;
    },
    registerActions(map) {
      if (!map) return;
      Object.keys(map).forEach(function (k) { if (typeof map[k] === "function") Plus.actions[k] = map[k]; });
    },
    registerNav(items) {
      (items || []).forEach(function (item) {
        if (!item || !item.route) return;
        if (!Plus.nav.some(function (n) { return n.route === item.route; })) Plus.nav.push(item);
      });
    },
    onBoot(fn) { if (typeof fn === "function") this._boot.push(fn); },
    onApply(fn) { if (typeof fn === "function") this._apply.push(fn); },
    onAfterRender(fn) { if (typeof fn === "function") this._afterRender.push(fn); },
    onReset(fn) { if (typeof fn === "function") this._reset.push(fn); },
    onChrome(fn) { if (typeof fn === "function") this._chrome.push(fn); },

    bootAll(app) {
      this._boot.forEach(function (fn) { safe(function () { fn(app); }); });
    },
    applyAll(state, app) {
      this._apply.forEach(function (fn) { safe(function () { fn(state, app); }); });
    },
    resetAll(app) {
      this._reset.forEach(function (fn) { safe(function () { fn(app); }); });
    },
    decorateChrome(routeName, app) {
      safe(function () { decorateChrome(routeName, app); });
      this._chrome.forEach(function (fn) { safe(function () { fn(routeName, app); }); });
    },
    runAfterRender(routeName, app) {
      safe(function () { afterRender(routeName, app); });
      this._afterRender.forEach(function (fn) { safe(function () { fn(routeName, app); }); });
    },
    runAction(action, ds, el, e) {
      const fn = this.actions[action];
      if (typeof fn !== "function") return false;
      safe(function () { fn(ds || {}, el, e); });
      return true;
    }
  };
  window.RevoraPlus = Plus;

  /* ---------- action handlers owned by the shell ---------- */
  Plus.registerActions({
    "plus-go": function (ds) {
      window.RevoraUI.closeModal();
      var dest = ds.go || ds.route;
      if (dest) window.RevoraApp.go(dest);
    },
    "plus-more": function () {
      const U = window.RevoraUI;
      const ICON = U.icon;
      const esc = U.esc;
      U.openModal({
        className: "modal-sm plus-more-modal",
        label: "More study areas",
        html:
          '<div class="plus-more-head"><span class="kicker">Explore</span><h3>More ways to learn</h3><p>Everything here is included and saved on this device.</p></div>' +
          '<div class="plus-more-list">' +
            Plus.nav.map(function (n) {
              return '<button type="button" class="plus-more-item" data-action="plus-go" data-go="' + esc(n.route) + '">' +
                '<span class="plus-more-ic">' + ICON(n.icon || "grid", 20) + "</span>" +
                '<span class="plus-more-text"><strong>' + esc(n.label) + "</strong><small>" + esc(n.desc || "") + "</small></span>" +
                ICON("chevron-right", 16) +
              "</button>";
            }).join("") +
          "</div>" +
          '<a class="plus-more-dl" href="' + esc(REPO_URL) + '/releases" target="_blank" rel="noopener">' + ICON("download", 16) + " Get the Revora app for Windows, macOS or iPhone</a>"
      });
    }
  });

  /* ---------- chrome decoration ---------- */
  function decorateChrome(routeName, app) {
    const U = window.RevoraUI;
    const ICON = U.icon;
    const esc = U.esc;
    if (!Plus.nav.length) return;

    /* Breadcrumb title for Plus routes (core views.js only knows its own four). */
    const crumb = document.querySelector("#topbar .top-crumbs strong");
    if (crumb && Plus.titles[routeName]) crumb.textContent = Plus.titles[routeName];

    /* Sidebar: a second group of study links under the main four. */
    const sidebar = document.getElementById("sidebar");
    const mainNav = sidebar ? sidebar.querySelector(".side-nav") : null;
    if (mainNav) {
      let extra = sidebar.querySelector(".side-plus");
      if (!extra) {
        extra = document.createElement("nav");
        extra.className = "side-nav side-plus";
        extra.setAttribute("aria-label", "Study tools");
        mainNav.insertAdjacentElement("afterend", extra);
      }
      extra.innerHTML =
        '<span class="side-plus-label">Study hub</span>' +
        Plus.nav.map(function (n) {
          const active = routeName === n.route;
          return '<button type="button" class="side-link side-link-compact ' + (active ? "active" : "") + '" data-route="' + esc(n.route) + '"' + (active ? ' aria-current="page"' : "") + ">" +
            ICON(n.icon || "grid", 19) + "<span>" + esc(n.label) + "</span></button>";
        }).join("");
    }

    /* Bottom nav (mobile): a "More" button that opens the study areas sheet. */
    const bottom = document.getElementById("bottom-nav");
    if (bottom) {
      let more = bottom.querySelector(".bn-more");
      const onMore = !!Plus.views[routeName];
      if (!more) {
        more = document.createElement("button");
        more.type = "button";
        more.className = "bn-link bn-more";
        more.setAttribute("data-action", "plus-more");
        more.setAttribute("aria-label", "More study areas");
        more.innerHTML = ICON("grid", 21) + "<span>More</span>";
        bottom.appendChild(more);
      }
      more.classList.toggle("active", onMore);
      if (onMore) more.setAttribute("aria-current", "page"); else more.removeAttribute("aria-current");
    }
  }

  /* ---------- home "Study hub" strip + app downloads ---------- */
  function afterRender(routeName) {
    if (routeName !== "home") return;
    const view = document.getElementById("view");
    const page = view ? view.querySelector(".page") : null;
    if (!page || page.querySelector(".plus-hub")) return;
    const U = window.RevoraUI;
    const ICON = U.icon;
    const esc = U.esc;

    const tiles = Plus.nav.map(function (n) {
      return '<button type="button" class="plus-tile" data-route="' + esc(n.route) + '">' +
        '<span class="plus-tile-ic">' + ICON(n.icon || "grid", 21) + "</span>" +
        '<span class="plus-tile-text"><strong>' + esc(n.label) + "</strong><small>" + esc(n.desc || "") + "</small></span>" +
        '<span class="plus-tile-arrow">' + ICON("arrow-up-right", 15) + "</span>" +
      "</button>";
    }).join("");

    const downloads = Plus.downloads.map(function (d) {
      return '<a class="plus-dl-link" href="' + esc(d.href) + '" target="_blank" rel="noopener">' +
        '<span class="plus-dl-ic">' + ICON(d.icon || "download", 17) + "</span>" +
        "<span><strong>" + esc(d.label) + "</strong><small>" + esc(d.detail) + "</small></span>" +
      "</a>";
    }).join("");

    const html =
      '<section class="plus-hub" aria-label="Study hub">' +
        '<div class="plus-hub-head"><div><span class="kicker">More ways to learn</span><h2>Your study hub</h2></div>' +
          '<span class="plus-hub-note">Flashcards, timetables, mock-exam reports, revision guides, tools, advanced challenges and accessibility — all included.</span></div>' +
        '<div class="plus-hub-grid">' + tiles + "</div>" +
        '<div class="plus-dl">' +
          '<div class="plus-dl-copy"><span class="kicker kicker-on-dark">Revora app</span><strong>Take Revora with you</strong>' +
            "<p>Install the same app on Windows, macOS or iPhone. Your progress stays on each device.</p></div>" +
          '<div class="plus-dl-links">' + downloads + "</div>" +
          '<small class="plus-dl-note">Builds come from GitHub Actions and are unsigned. Windows may show a SmartScreen prompt. On iPhone, the .ipa needs a signing tool such as AltStore or Sideloadly.</small>' +
        "</div>" +
      "</section>";
    page.insertAdjacentHTML("beforeend", html);
  }
})();
