/* Revora notifications: in-app centre, reminder engine and browser notifications. */
(function () {
  "use strict";

  const KEY = "revora_notify_v1";
  const ICON_URL = "assets/icons/icon-192.png";
  const DEFAULTS = {
    prefs: { daily: true, dailyTime: "18:30", flashcards: true, exams: true, plan: true, streak: true, system: false },
    items: [], fired: {}
  };
  let memory = null;

  function app() { return window.RevoraApp || null; }
  function ui() { return window.RevoraUI || null; }
  function state() { const a = app(); return a && a.state ? a.state : null; }

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return clone(DEFAULTS);
      const parsed = JSON.parse(raw);
      const out = clone(DEFAULTS);
      if (parsed && typeof parsed === "object") {
        out.prefs = Object.assign(out.prefs, parsed.prefs || {});
        out.items = Array.isArray(parsed.items) ? parsed.items.slice(0, 40) : [];
        out.fired = parsed.fired && typeof parsed.fired === "object" ? parsed.fired : {};
      }
      if (!/^\d{2}:\d{2}$/.test(String(out.prefs.dailyTime))) out.prefs.dailyTime = "18:30";
      out.prefs.system = !!out.prefs.system;
      ["daily", "flashcards", "exams", "plan", "streak"].forEach(function (k) { out.prefs[k] = !!out.prefs[k]; });
      return out;
    } catch (e) { return clone(DEFAULTS); }
  }
  function db() { if (!memory) memory = load(); return memory; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db())); } catch (e) { /* private mode */ } }

  /* ---------- browser notifications ---------- */
  function systemSupported() { return typeof window !== "undefined" && "Notification" in window; }
  function permission() { return systemSupported() ? Notification.permission : "unsupported"; }

  function showSystem(item) {
    if (!systemSupported() || Notification.permission !== "granted") return;
    const opts = {
      body: String(item.body || "").slice(0, 220), icon: ICON_URL, badge: ICON_URL,
      tag: item.id, renotify: false, data: { route: item.route || "home", url: location.href.split("#")[0] + "#/" + (item.route || "home") }
    };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (reg) {
          if (reg && reg.showNotification) { try { reg.showNotification(item.title, opts); return; } catch (e) { /* fall through */ } }
          legacyNotify(item.title, opts);
        }).catch(function () { legacyNotify(item.title, opts); });
      } else legacyNotify(item.title, opts);
    } catch (e) { /* notifications are optional */ }
  }
  function legacyNotify(title, opts) {
    try {
      const n = new Notification(title, opts);
      n.onclick = function () {
        try { window.focus(); const r = opts.data.route; if (window.RevoraApp && r) window.RevoraApp.go(r); } catch (e) { /* noop */ }
        n.close();
      };
    } catch (e) { /* noop */ }
  }

  /* ---------- publishing ---------- */
  function push(item) {
    if (!item || !item.title) return false;
    const d = db();
    if (item.id && d.items.some(function (x) { return x.id === item.id; })) return false;
    const entry = {
      id: item.id || "n-" + Date.now() + "-" + Math.floor(Math.random() * 1e4),
      kind: item.kind || "info", title: String(item.title).slice(0, 120), body: String(item.body || "").slice(0, 260),
      route: item.route || "home", ts: item.ts || Date.now(), read: false
    };
    d.items.unshift(entry);
    d.items = d.items.slice(0, 40);
    save();
    refreshBell();
    if (d.prefs.system) showSystem(entry);
    return true;
  }
  function unreadCount() { return db().items.filter(function (x) { return !x.read; }).length; }
  function markAllRead() {
    const d = db();
    d.items.forEach(function (x) { x.read = true; });
    save();
    refreshBell();
  }
  function markRead(id) {
    const d = db();
    let hit = false;
    d.items.forEach(function (x) { if (x.id === id) { x.read = true; hit = true; } });
    if (hit) { save(); refreshBell(); }
  }
  function clearAll() { const d = db(); d.items = []; save(); refreshBell(); }
  function setPref(key, value) {
    const d = db();
    if (!(key in d.prefs)) return;
    d.prefs[key] = key === "dailyTime" ? value : !!value;
    save();
  }

  function enableSystem() {
    if (!systemSupported()) return Promise.resolve("unsupported");
    if (Notification.permission === "granted") { setPref("system", true); return Promise.resolve("granted"); }
    if (Notification.permission === "denied") { setPref("system", false); return Promise.resolve("denied"); }
    return Notification.requestPermission().then(function (res) {
      if (res === "granted") setPref("system", true);
      return res;
    }, function () { return Notification.permission; });
  }
  function disableSystem() { setPref("system", false); }

  /* ---------- reminder engine ---------- */
  const EXAM_DAYS = [7, 3, 1, 0];
  function minutesOf(hhmm) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || ""));
    if (!m) return 18 * 60 + 30;
    return Math.min(23, Number(m[1])) * 60 + Math.min(59, Number(m[2]));
  }
  function tick(now) {
    const st = state();
    if (!st || !st.profile.onboarded) return 0;
    const d = db();
    const t = now instanceof Date ? now : new Date();
    const today = window.RevoraState.todayKey();
    const minutes = t.getHours() * 60 + t.getMinutes();
    const prefs = d.prefs;
    let changed = false;
    let added = 0;
    function once(key, item) {
      if (d.fired[key]) return;
      d.fired[key] = today;
      changed = true;
      if (push(item)) added += 1;
    }

    const goal = window.RevoraState.dailyGoal(st);
    const xpToday = goal.xp;

    if (prefs.daily && minutes >= minutesOf(prefs.dailyTime) && xpToday < goal.goal) {
      once("daily", {
        id: "daily-" + today, kind: "plan", route: "home",
        title: "Time for today's revision",
        body: "You still need " + (goal.goal - xpToday) + " XP to hit today's goal. A 10-question Sprint takes about two minutes."
      });
    }
    if (prefs.streak && st.streak.count > 0 && xpToday === 0 && t.getHours() >= 19) {
      once("streak", {
        id: "streak-" + today, kind: "streak", route: "home",
        title: "Keep your " + st.streak.count + "-day streak alive",
        body: "One quick Sprint today keeps your streak going."
      });
    }
    if (prefs.flashcards && t.getHours() >= 16 && window.RevoraFlashcards && typeof window.RevoraFlashcards.dueCount === "function") {
      const due = window.RevoraFlashcards.dueCount();
      if (due > 0) {
        once("flashcards", {
          id: "fc-due-" + today, kind: "flashcards", route: "flashcards",
          title: due + (due === 1 ? " flashcard is due" : " flashcards are due"),
          body: "A short review now keeps them in long-term memory."
        });
      }
    }
    if (prefs.exams && window.RevoraPlan && typeof window.RevoraPlan.upcomingExams === "function") {
      window.RevoraPlan.upcomingExams().forEach(function (ex) {
        if (EXAM_DAYS.indexOf(ex.daysLeft) === -1) return;
        const key = "exam:" + ex.id + ":" + ex.daysLeft + ":" + today;
        if (d.fired[key]) return;
        const title = ex.daysLeft === 0 ? "Exam today: " + ex.title : "Exam in " + ex.daysLeft + (ex.daysLeft === 1 ? " day: " : " days: ") + ex.title;
        const body = ex.daysLeft === 0
          ? "Good luck. Skim your weakest topics and breathe."
          : "Open your timetable to see the plan for " + ex.title + ".";
        once(key, { id: "exam-" + ex.id + "-" + ex.daysLeft + "-" + today, kind: "exam", route: "timetable", title: title, body: body });
      });
    }
    if (prefs.plan && t.getHours() >= 16 && window.RevoraPlan && typeof window.RevoraPlan.todayTasks === "function") {
      const tasks = window.RevoraPlan.todayTasks().filter(function (x) { return !x.done; });
      if (tasks.length > 0) {
        const mins = tasks.reduce(function (a, x) { return a + (Number(x.minutes) || 0); }, 0);
        once("plan", {
          id: "plan-" + today, kind: "plan", route: "timetable",
          title: "Today's plan is waiting",
          body: tasks.length + (tasks.length === 1 ? " session" : " sessions") + " planned today (" + mins + " min). Tick them off as you go."
        });
      }
    }
    if (t.getDay() === 0 && t.getHours() >= 17) {
      const wk = window.RevoraState.weekKey();
      if (d.fired.weekly !== "week:" + wk) {
        d.fired.weekly = "week:" + wk;
        changed = true;
        const sessions = st.sessions.filter(function (s) { return s.date >= window.RevoraState.addDays(today, -6); }).length;
        if (push({
          id: "weekly-" + wk, kind: "info", route: "progress",
          title: "Your weekly report is ready",
          body: "You earned " + window.RevoraState.weeklyXp(st) + " XP across " + sessions + (sessions === 1 ? " session" : " sessions") + " in the last 7 days."
        })) added += 1;
      }
    }
    /* Keep the fired log small. */
    const keys = Object.keys(d.fired);
    if (keys.length > 120) keys.slice(0, keys.length - 120).forEach(function (k) { delete d.fired[k]; });
    if (changed) save();
    refreshBell();
    return added;
  }

  /* ---------- bell + panel UI ---------- */
  function bellSVG(size) {
    const s = size || 19;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.7 2H4.3l1.7-2ZM10 20.5a2.2 2.2 0 0 0 4 0"/></svg>';
  }
  function bellEl() { return document.querySelector(".notif-bell"); }
  function refreshBell() {
    const btn = bellEl();
    if (!btn) return;
    const n = unreadCount();
    btn.setAttribute("aria-label", n ? "Notifications, " + n + " unread" : "Notifications");
    let badge = btn.querySelector(".notif-badge");
    btn.classList.toggle("has-unread", n > 0);
    if (n > 0) {
      if (!badge) { badge = document.createElement("span"); badge.className = "notif-badge"; btn.appendChild(badge); }
      badge.textContent = n > 9 ? "9+" : String(n);
    } else if (badge) badge.remove();
  }
  function injectBell() {
    const topbar = document.querySelector("#topbar .topbar-right");
    if (!topbar) return;
    let btn = topbar.querySelector(".notif-bell");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "icon-btn notif-bell";
      btn.setAttribute("data-action", "notif-open");
      btn.innerHTML = bellSVG(19);
      const before = topbar.querySelector(".pill-coins");
      if (before) topbar.insertBefore(btn, before); else topbar.appendChild(btn);
    }
    refreshBell();
  }

  const KIND_ICON = { achievement: "trophy", focus: "timer", exam: "flag", flashcards: "layers", plan: "calendar", streak: "flame", info: "sparkles" };
  function relTime(ts) {
    const diff = Math.max(0, Date.now() - ts);
    if (diff < 60000) return "Just now";
    if (diff < 3600000) return Math.floor(diff / 60000) + " min ago";
    if (diff < 86400000) return Math.floor(diff / 3600000) + " h ago";
    if (diff < 172800000) return "Yesterday";
    return window.RevoraState ? window.RevoraState.prettyDate(window.RevoraState.dateKey(new Date(ts))) : new Date(ts).toLocaleDateString("en-GB");
  }
  function syncDot() {
    const btn = bellEl();
    if (!btn) return;
    btn.classList.toggle("has-unread", unreadCount() > 0);
  }

  function toggleHTML(key, label, desc, on) {
    const U = ui();
    return '<div class="notif-pref"><div><strong>' + U.esc(label) + "</strong><small>" + U.esc(desc) + "</small></div>" +
      '<button type="button" class="toggle ' + (on ? "on" : "") + '" role="switch" aria-checked="' + !!on + '" aria-label="' + U.esc(label) + '" data-action="notif-toggle" data-pref="' + key + '"><span></span></button></div>';
  }

  function openPanel() {
    const U = ui();
    const ICON = U.icon;
    const esc = U.esc;
    const d = db();
    const perm = permission();
    const items = d.items;
    const canAsk = perm === "default" || perm === "granted";

    const list = items.length ? items.map(function (it) {
      return '<button type="button" class="notif-item ' + (it.read ? "" : "unread ") + "kind-" + esc(it.kind) + '" data-action="notif-item" data-id="' + esc(it.id) + '" data-go="' + esc(it.route) + '">' +
        '<span class="notif-item-ic">' + ICON(KIND_ICON[it.kind] || "sparkles", 18) + "</span>" +
        '<span class="notif-item-text"><strong>' + esc(it.title) + "</strong><small>" + esc(it.body) + "</small>" +
          '<em>' + esc(relTime(it.ts)) + (it.read ? "" : " · New") + "</em></span>" + ICON("chevron-right", 15) +
      "</button>";
    }).join("") : '<div class="notif-empty">' + ICON("bell", 26) + '<strong>You are all caught up</strong><p>Reminders about your goal, flashcards, exams and focus sessions will appear here.</p></div>';

    const browserBlock = perm === "unsupported"
      ? '<p class="notif-note">This browser does not support system notifications. In-app notifications still work.</p>'
      : (perm === "denied"
        ? '<p class="notif-note">Browser notifications are blocked for this site. Allow them in your browser site settings to turn them on.</p>'
        : (d.prefs.system && perm === "granted"
          ? '<div class="notif-browser on"><div><strong>Browser notifications are on</strong><small>Revora will show reminders while it is open in a tab or installed as an app. Background push needs a server.</small></div><button type="button" class="btn btn-ghost btn-sm" data-action="notif-disable">Turn off</button></div>'
          : '<div class="notif-browser"><div><strong>Browser notifications</strong><small>Get reminders even when Revora is in a background tab. Your browser will ask for permission.</small></div><button type="button" class="btn btn-primary btn-sm" data-action="notif-enable">Enable</button></div>'));

    U.openModal({
      className: "modal-sm notif-modal",
      label: "Notifications",
      html:
        '<div class="notif-panel">' +
          '<div class="notif-head"><div><span class="kicker">Notifications</span><h3>Stay on track</h3></div>' +
            '<div class="notif-head-actions">' + (items.some(function (x) { return !x.read; }) ? '<button type="button" class="btn btn-ghost btn-sm" data-action="notif-mark-all">Mark all read</button>' : "") +
            (items.length ? '<button type="button" class="btn btn-ghost btn-sm" data-action="notif-clear">Clear</button>' : "") + "</div></div>" +
          '<div class="notif-list">' + list + "</div>" +
          '<details class="notif-settings"><summary>' + ICON("sliders", 15) + "<span>Reminder settings</span>" + ICON("chevron-down", 15) + "</summary>" +
            '<div class="notif-prefs">' +
              toggleHTML("daily", "Daily revision reminder", "A nudge if you have not hit your XP goal.", d.prefs.daily) +
              '<div class="notif-time"><label for="notif-time">Reminder time</label><input type="time" id="notif-time" value="' + esc(d.prefs.dailyTime) + '"></div>' +
              toggleHTML("flashcards", "Flashcards due", "A reminder from 4pm when cards are waiting.", d.prefs.flashcards) +
              toggleHTML("exams", "Exam countdowns", "Alerts 7, 3 and 1 day before an exam, and on the day.", d.prefs.exams) +
              toggleHTML("plan", "Today's plan", "A reminder if today's timetable sessions are not done.", d.prefs.plan) +
              toggleHTML("streak", "Streak protection", "An evening nudge if your streak is at risk.", d.prefs.streak !== false) +
              browserBlock +
              '<p class="notif-note">Reminders are checked while Revora is open in a tab or installed app. Nothing is sent to a server, and your data stays on this device.</p>' +
            "</div>" +
          "</details>" +
        "</div>"
    });
    syncDot();
  }

  /* ---------- wiring ---------- */
  function init() {
    const Plus = window.RevoraPlus;
    if (!Plus) return;
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      try { navigator.serviceWorker.register("sw.js").catch(function () { /* offline cache + notification clicks are optional */ }); } catch (e) { /* noop */ }
    }
    Plus.onChrome(function () { injectBell(); });
    Plus.registerActions({
      "notif-open": function () { openPanel(); },
      "notif-mark-all": function () { markAllRead(); openPanel(); },
      "notif-clear": function () { clearAll(); openPanel(); },
      "notif-item": function (ds) {
        markRead(ds.id);
        ui().closeModal();
        const dest = ds.go || "home";
        if (window.RevoraApp) window.RevoraApp.go(dest);
      },
      "notif-toggle": function (ds, el) {
        const key = ds.pref;
        const cur = !!db().prefs[key];
        setPref(key, !cur);
        if (el) { el.classList.toggle("on", !cur); el.setAttribute("aria-checked", String(!cur)); }
      },
      "notif-enable": function () {
        enableSystem().then(function (res) {
          if (res === "granted") ui().toast("Browser notifications are on.", { icon: "check" });
          else if (res === "denied") ui().toast("Notifications are blocked in your browser settings.", { icon: "info" });
          openPanel();
        });
      },
      "notif-disable": function () { disableSystem(); openPanel(); }
    });
    document.addEventListener("change", function (e) {
      const el = e.target;
      if (el && el.id === "notif-time" && /^\d{2}:\d{2}$/.test(el.value)) setPref("dailyTime", el.value);
    });
    /* Reminder preferences survive "Reset all progress"; notifications themselves are cleared. */
    Plus.onReset(function () {
      const prev = db();
      memory = clone(DEFAULTS);
      memory.fired = prev.fired;
      memory.prefs = clone(prev.prefs);
      save();
      refreshBell();
    });
    Plus.onBoot(function () {
      if (bellEl()) injectBell();
    });
    setInterval(function () { try { tick(); } catch (e) { /* keep the app running */ } }, 30000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) { try { tick(); } catch (e) { /* noop */ } } });
    window.addEventListener("focus", function () { try { tick(); } catch (e) { /* noop */ } });
    setTimeout(function () { try { tick(); } catch (e) { /* noop */ } }, 2500);
  }

  window.RevoraNotify = {
    push: push, all: function () { return db().items.slice(); }, unreadCount: unreadCount,
    markAllRead: markAllRead, markRead: markRead, clearAll: clearAll,
    prefs: function () { return clone(db().prefs); }, setPref: setPref,
    enableSystem: enableSystem, disableSystem: disableSystem, permission: permission, systemSupported: systemSupported,
    tick: tick, openPanel: openPanel, init: init,
    _test: { load: load, minutesOf: minutesOf, relTime: relTime, DEFAULTS: DEFAULTS }
  };

  init();
})();
