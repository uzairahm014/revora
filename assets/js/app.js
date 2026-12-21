/* Revora boot, router, delegated actions and global keyboard shortcuts. */
(function () {
  "use strict";

  const BANK = window.RevoraBank;
  const S = window.RevoraState;
  const U = window.RevoraUI;
  const V = window.RevoraViews;
  const Session = window.RevoraSession;
  const Plus = window.RevoraPlus;

  BANK.build();
  if (BANK.errors.length && window.console) console.warn("Revora bank issues:", BANK.errors.slice(0, 5));

  const ROUTES = ["home", "learn", "rewards", "progress"];
  const TITLES = {
    home: "Revora — Revision that rewards you",
    learn: "Study planner · Revora",
    rewards: "Rewards · Revora",
    progress: "Progress · Revora"
  };

  function parseHash() {
    const raw = String(location.hash || "").replace(/^#\/?/, "");
    const parts = raw.split("?");
    const name = (parts[0] || "home").split("/")[0] || "home";
    const params = {};
    if (parts[1]) {
      try {
        const sp = new URLSearchParams(parts[1]);
        sp.forEach(function (v, k) { params[k] = v; });
      } catch (e) { /* noop */ }
    }
    return { name: ROUTES.includes(name) || !!Plus.views[name] ? name : "home", params: params };
  }

  function setHashSilent(hash) {
    try { history.replaceState(null, "", hash); } catch (e) { /* file:// fallback: keep going */ }
  }

  const App = {
    state: S.loadState(),
    route: { name: "home", params: {} },
    ui: { learnQuery: "", learnStatus: "all", rewardsCategory: "all", highlightTopic: null },

    go(route) {
      const clean = String(route || "home").replace(/^#?\/?/, "");
      const target = "#/" + clean;
      if (location.hash === target) {
        handleRoute();
      } else {
        location.hash = target;
      }
    },

    refresh() {
      renderCurrent(true);
    },

    onSessionFinished() {
      V.renderChrome(App.route.name);
    },

    applySettings() {
      document.documentElement.classList.toggle("reduce-motion", !!App.state.settings.reduceMotion);
      U.setSoundEnabled(function () { return !!App.state.settings.sound; });
      Plus.applyAll(App.state, App);
    },

    resetProgress() {
      Session.close();
      App.state = S.defaultState();
      S.saveState(App.state);
      App.ui = { learnQuery: "", learnStatus: "all", rewardsCategory: "all", highlightTopic: null };
      App.route = { name: "home", params: {} };
      setHashSilent("#/home");
      App.applySettings();
      Plus.resetAll(App);
      renderCurrent(false);
      V.openOnboarding();
    },

    setYear(year) {
      if (!S.YEARS.includes(year)) return;
      App.state.profile.year = year;
      App.ui.learnQuery = "";
      App.ui.learnStatus = "all";
      S.saveState(App.state);
      if (App.route.name === "learn") {
        App.route.params.year = year;
        setHashSilent("#/learn?year=" + year + "&subject=" + App.state.learn.subject);
      }
      renderCurrent(true);
    },

    setLearn(year, subjectId) {
      if (S.YEARS.includes(year)) App.state.profile.year = year;
      if (BANK.subjects[subjectId]) App.state.learn.subject = subjectId;
      App.ui.learnQuery = "";
      App.ui.learnStatus = "all";
      App.ui.highlightTopic = null;
      S.saveState(App.state);
      App.route = { name: "learn", params: { year: App.state.profile.year, subject: App.state.learn.subject } };
      setHashSilent("#/learn?year=" + App.state.profile.year + "&subject=" + App.state.learn.subject);
      renderCurrent(true);
    },

    startSession(opts) {
      Session.start(opts);
    },

    copyCode(text) {
      function fallback() {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand("copy");
          ta.remove();
          return ok;
        } catch (e) { return false; }
      }
      function done(ok) {
        if (ok) U.toast("Code copied to clipboard.", { icon: "check" });
        else U.toast("Could not copy automatically. Select the code and copy it.", { icon: "info" });
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback()); });
      } else done(fallback());
    }
  };
  window.RevoraApp = App;

  function viewHTML(route) {
    if (Plus.views[route.name]) return Plus.views[route.name](route.params);
    if (route.name === "learn") {
      return V.renderLearn({ year: route.params.year, subject: route.params.subject });
    }
    if (route.name === "rewards") return V.renderRewards();
    if (route.name === "progress") return V.renderProgress();
    return V.renderHome();
  }

  function renderCurrent(preserveScroll) {
    const route = App.route;
    const scroller = U.$("#view-scroll");
    const previousTop = scroller ? scroller.scrollTop : 0;
    V.renderChrome(route.name);
    bindChrome();
    Plus.decorateChrome(route.name, App);
    const view = U.$("#view");
    if (view) {
      view.innerHTML = viewHTML(route);
      view.classList.remove("view-enter");
      void view.offsetWidth;
      view.classList.add("view-enter");
    }
    document.title = TITLES[route.name] || Plus.titles[route.name] || TITLES.home;
    if (preserveScroll) {
      if (scroller) scroller.scrollTop = previousTop;
    } else {
      U.scrollTop();
    }
    if (route.name === "learn" && App.ui.highlightTopic) {
      const card = U.$('.topic-card[data-topic="' + cssEscape(App.ui.highlightTopic) + '"]');
      if (card) {
        card.classList.add("is-highlight");
        setTimeout(function () { card.scrollIntoView({ block: "center", behavior: U.reducedMotion() ? "auto" : "smooth" }); }, 80);
      }
    }
    Plus.runAfterRender(route.name, App);
  }

  function cssEscape(value) {
    return String(value).replace(/["\\]/g, "\\$&");
  }

  function handleRoute() {
    if (Session.isOpen()) Session.close();
    let r = parseHash();
    if (r.name === "learn") {
      const y = Number(r.params.year);
      if (S.YEARS.includes(y)) App.state.profile.year = y;
      if (BANK.subjects[r.params.subject]) App.state.learn.subject = r.params.subject;
      App.route = { name: "learn", params: { year: App.state.profile.year, subject: App.state.learn.subject } };
      if (r.params.topic) App.ui.highlightTopic = r.params.topic;
      if (r.params.topic || r.params.year || r.params.subject) {
        App.ui.learnQuery = r.params.topic ? "" : App.ui.learnQuery;
        if (r.params.topic) App.ui.learnStatus = "all";
      }
      S.saveState(App.state);
    } else {
      App.route = r;
    }
    App.ui.rewardsCategory = App.ui.rewardsCategory || "all";
    renderCurrent(false);
  }

  /* ---------- chrome bindings (search lives in the re-rendered topbar) ---------- */
  function hideSearch() {
    const results = U.$("#search-results");
    const input = U.$("#topic-search");
    if (results) { results.hidden = true; results.innerHTML = ""; }
    if (input) input.setAttribute("aria-expanded", "false");
  }

  function bindChrome() {
    const input = U.$("#topic-search");
    const results = U.$("#search-results");
    if (!input || !results) return;
    function update() {
      const q = input.value;
      if (!q.trim()) { results.hidden = true; results.innerHTML = ""; input.setAttribute("aria-expanded", "false"); return; }
      results.innerHTML = V.searchResultsHTML(q);
      results.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }
    input.addEventListener("input", update);
    input.addEventListener("focus", function () { if (input.value.trim()) update(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.stopPropagation(); hideSearch(); input.blur(); }
      if (e.key === "ArrowDown") {
        const first = U.$(".sr-item", results);
        if (first) { e.preventDefault(); first.focus(); }
      }
    });
    results.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.stopPropagation(); hideSearch(); input.focus(); }
    });
  }

  /* ---------- delegated clicks ---------- */
  document.addEventListener("click", function (e) {
    const target = e.target.closest ? e.target.closest("[data-route], [data-action]") : null;
    if (!target) {
      if (!e.target.closest || !e.target.closest(".top-search")) hideSearch();
      return;
    }
    if (target.hasAttribute("data-route")) {
      e.preventDefault();
      if (!e.target.closest(".modal-backdrop")) hideSearch();
      App.go(target.getAttribute("data-route"));
      return;
    }
    const action = target.getAttribute("data-action");
    const ds = target.dataset;
    switch (action) {
      case "go-learn":
        App.go("learn");
        break;
      case "open-settings":
        V.openSettings();
        break;
      case "set-year":
        App.setYear(Number(ds.year));
        break;
      case "open-subject":
        if (App.route.name === "learn") App.setLearn(App.state.profile.year, ds.subject);
        else App.go("learn?year=" + App.state.profile.year + "&subject=" + ds.subject);
        break;
      case "learn-year":
        App.setLearn(Number(ds.year), App.route.params.subject || App.state.learn.subject);
        break;
      case "learn-subject":
        App.setLearn(Number(App.route.params.year) || App.state.profile.year, ds.subject);
        break;
      case "learn-filter":
        App.ui.learnStatus = ds.filter || "all";
        renderCurrent(true);
        break;
      case "clear-topic-filters":
        App.ui.learnQuery = "";
        App.ui.learnStatus = "all";
        renderCurrent(true);
        break;
      case "smart":
        App.startSession({
          mode: "sprint", smart: true, year: Number(ds.year),
          subject: ds.subject && ds.subject !== "all" ? ds.subject : null
        });
        break;
      case "start":
        App.startSession({
          mode: ds.mode || "sprint", smart: false, year: Number(ds.year),
          subject: ds.subject, topicId: ds.topic
        });
        break;
      case "claim-quest": {
        const quest = S.claimQuest(App.state, ds.quest);
        if (quest) {
          U.sound("coin");
          U.toast("Quest complete! +" + quest.coins + " points added.", { type: "coin", icon: "sparkles" });
          App.refresh();
        }
        break;
      }
      case "filter-rewards":
        App.ui.rewardsCategory = ds.category || "all";
        App.refresh();
        break;
      case "redeem":
        V.openRedeem(ds.reward);
        break;
      case "copy-code":
        App.copyCode(ds.code || "");
        break;
      case "open-topic":
        App.ui.learnQuery = "";
        App.ui.learnStatus = "all";
        hideSearch();
        App.go("learn?year=" + Number(ds.year) + "&subject=" + encodeURIComponent(ds.subject) + "&topic=" + encodeURIComponent(ds.topic));
        break;
      default:
        if (Plus.actions[action]) Plus.runAction(action, ds, target, e);
        break;
    }
  });

  /* ---------- delegated input for the topic search box ---------- */
  document.addEventListener("input", function (e) {
    const el = e.target;
    if (el && el.id === "topic-filter-search") {
      App.ui.learnQuery = el.value;
      const wrap = U.$("#topic-grid-wrap");
      if (wrap && App.route.name === "learn") {
        wrap.innerHTML = V.topicsHTML(App.state, App.route.params.year, App.route.params.subject);
      }
    }
  });

  /* ---------- keyboard shortcuts ---------- */
  document.addEventListener("keydown", function (e) {
    if (U.isModalOpen()) {
      if (e.key === "Escape") { e.preventDefault(); U.handleModalEscape(); }
      return;
    }
    if (Session.isOpen()) { Session.handleKey(e); return; }
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
      e.preventDefault();
      const input = U.$("#topic-search");
      if (input) { input.focus(); input.select(); }
    }
  });

  window.addEventListener("hashchange", handleRoute);

  /* ---------- boot ---------- */
  App.applySettings();
  Plus.bootAll(App);
  if (!location.hash) setHashSilent("#/home");
  if (location.hash === "#/home" && parseHash().name === "home") {
    App.route = { name: "home", params: {} };
    renderCurrent(false);
  } else {
    handleRoute();
  }
  if (!App.state.profile.onboarded && !U.isModalOpen()) {
    V.openOnboarding();
  }
})();
