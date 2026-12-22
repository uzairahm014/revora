/* Revora Backup & sync: download or restore all Revora data on this device, and show honest cloud-sync status. */
(function () {
  "use strict";

  const Plus = window.RevoraPlus;
  if (!Plus) return;

  const KEY = "revora_backup_v1";
  const FORMAT = "revora-backup";
  const MAX_BYTES = 4 * 1024 * 1024;
  const KNOWN_KEYS = [
    "revora_state_v1", "revora_prefs_v1", "revora_notify_v1", "revora_flashcards_v1",
    "revora_plan_v1", "revora_tools_v1", "revora_advanced_v1", "revora_teach_v1",
    "revora_guides_v1", "revora_backup_v1"
  ];
  const LABELS = {
    revora_state_v1: "Progress and XP",
    revora_prefs_v1: "Accessibility and appearance",
    revora_notify_v1: "Notifications and reminders",
    revora_flashcards_v1: "Flashcards",
    revora_plan_v1: "Revision timetable",
    revora_tools_v1: "Study tools",
    revora_advanced_v1: "Advanced Learning",
    revora_teach_v1: "Teacher Hub",
    revora_guides_v1: "Revision guide settings",
    revora_backup_v1: "Backup history"
  };

  function UI() { return window.RevoraUI; }
  function App() { return window.RevoraApp; }
  function esc(v) { const U = UI(); return U && U.esc ? U.esc(v) : String(v == null ? "" : v); }
  function icon(n, s) { const U = UI(); return U && U.icon ? U.icon(n, s || 18, "") : ""; }
  function toast(msg, opts) { const U = UI(); if (U && U.toast) U.toast(msg, opts || { icon: "info" }); }

  function storage() {
    try { return typeof localStorage !== "undefined" ? localStorage : null; } catch (e) { return null; }
  }
  /* The iPhone app adds a native share handler; use it when it exists. */
  function nativeSaver() {
    try {
      const w = window;
      if (w && w.webkit && w.webkit.messageHandlers && w.webkit.messageHandlers.revoraSave && typeof w.webkit.messageHandlers.revoraSave.postMessage === "function") return w.webkit.messageHandlers.revoraSave;
    } catch (e) { /* not in the iPhone app */ }
    return null;
  }

  /* =====================================================================
     DATA KEYS, META AND BACKUP FORMAT
     ===================================================================== */
  function keyAllowed(k) {
    return typeof k === "string" && k.length <= 60 && /^revora_[a-z0-9_]+_v1$/.test(k);
  }
  function dataKeys(store) {
    const s = store || storage();
    const found = {};
    if (!s) return [];
    KNOWN_KEYS.forEach(function (k) { if (keyAllowed(k)) found[k] = true; });
    try {
      if (typeof s.length === "number" && typeof s.key === "function") {
        for (let i = 0; i < s.length; i++) {
          const k = s.key(i);
          if (keyAllowed(k)) found[k] = true;
        }
      }
    } catch (e) { /* fall back to the known list */ }
    return Object.keys(found).sort();
  }
  function collectData(store) {
    const s = store || storage();
    const data = {};
    if (!s) return data;
    dataKeys(s).forEach(function (k) {
      let raw = null;
      try { raw = s.getItem(k); } catch (e) { raw = null; }
      if (raw == null) return;
      try { data[k] = JSON.parse(raw); } catch (e) { data[k] = String(raw); }
    });
    return data;
  }

  let memory = null;
  function defaultMeta() { return { lastBackupAt: 0, lastRestoreAt: 0 }; }
  function sanitizeMeta(raw) {
    const out = defaultMeta();
    if (!raw || typeof raw !== "object") return out;
    out.lastBackupAt = Math.max(0, Math.round(Number(raw.lastBackupAt) || 0));
    out.lastRestoreAt = Math.max(0, Math.round(Number(raw.lastRestoreAt) || 0));
    return out;
  }
  function loadMeta() {
    let raw = null;
    try {
      const s = storage();
      const v = s ? s.getItem(KEY) : null;
      if (v) raw = JSON.parse(v);
    } catch (e) { raw = null; }
    if (raw) memory = sanitizeMeta(raw);
    else if (!memory) memory = defaultMeta();
    return memory;
  }
  function saveMeta(meta) {
    memory = sanitizeMeta(meta);
    try { const s = storage(); if (s) s.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* in-memory only */ }
    return memory;
  }
  function clearMeta() {
    memory = defaultMeta();
    try { const s = storage(); if (s) s.removeItem(KEY); } catch (e) { /* noop */ }
  }

  function buildBackup(data, now) {
    const d = data && typeof data === "object" ? data : {};
    const stamp = Number(now) || Date.now();
    return { app: "revora", format: FORMAT, version: 1, exportedAt: new Date(stamp).toISOString(), data: d };
  }
  function parseBackup(text) {
    if (typeof text !== "string" || !text.trim()) return { ok: false, error: "The file is empty." };
    if (text.length > MAX_BYTES) return { ok: false, error: "That file is too big to be a Revora backup." };
    let obj = null;
    try { obj = JSON.parse(text); } catch (e) { return { ok: false, error: "This file is not valid JSON, so it is not a Revora backup." }; }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { ok: false, error: "This file is not a Revora backup." };
    if (obj.format !== FORMAT || !obj.data || typeof obj.data !== "object" || Array.isArray(obj.data)) {
      return { ok: false, error: "This file is not a Revora backup. Choose a file made by Revora's Download backup button." };
    }
    const clean = {};
    Object.keys(obj.data).forEach(function (k) {
      if (!keyAllowed(k)) return;
      const v = obj.data[k];
      const t = typeof v;
      if (v === null || (t !== "object" && t !== "string" && t !== "number" && t !== "boolean")) return;
      let s = null;
      try { s = typeof v === "string" ? v : JSON.stringify(v); } catch (e) { s = null; }
      if (s == null || s.length > MAX_BYTES) return;
      clean[k] = v;
    });
    const keys = Object.keys(clean);
    if (!keys.length) return { ok: false, error: "This backup has no Revora data in it." };
    const exportedAt = typeof obj.exportedAt === "string" ? obj.exportedAt.slice(0, 40) : "";
    return { ok: true, data: clean, keys: keys, exportedAt: exportedAt };
  }
  function applyBackup(parsed, store, now) {
    if (!parsed || !parsed.ok) return { ok: false, error: (parsed && parsed.error) || "That is not a valid Revora backup." };
    const s = store || storage();
    if (!s) return { ok: false, error: "Storage is not available in this browser." };
    /* Snapshot first so a failed restore never leaves the device empty. */
    const snapshot = {};
    try {
      dataKeys(s).forEach(function (k) {
        const raw = s.getItem(k);
        if (raw != null) snapshot[k] = raw;
      });
    } catch (e) {
      return { ok: false, error: "Could not read the data on this device, so nothing was changed." };
    }
    try {
      dataKeys(s).forEach(function (k) { try { s.removeItem(k); } catch (e) { /* skip */ } });
      Object.keys(parsed.data).forEach(function (k) {
        if (!keyAllowed(k)) return;
        const v = parsed.data[k];
        s.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
      });
      const stamp = Number(now) || Date.now();
      let meta = defaultMeta();
      try {
        const raw = s.getItem(KEY);
        if (raw) meta = sanitizeMeta(JSON.parse(raw));
      } catch (e) { meta = defaultMeta(); }
      meta.lastRestoreAt = stamp;
      s.setItem(KEY, JSON.stringify(meta));
      memory = meta;
      return { ok: true, written: Object.keys(parsed.data).length };
    } catch (e) {
      /* Roll back to the snapshot so old data is kept. */
      try {
        dataKeys(s).forEach(function (k) { try { s.removeItem(k); } catch (err) { /* skip */ } });
        Object.keys(snapshot).forEach(function (k) { try { s.setItem(k, snapshot[k]); } catch (err) { /* skip */ } });
      } catch (err) { /* best effort */ }
      return { ok: false, error: "Could not save the backup in this browser. Storage may be full. Your old data was kept." };
    }
  }

  /* ---------- human summary ---------- */
  function parsedValue(v) {
    if (typeof v === "string") {
      try { return JSON.parse(v); } catch (e) { return v; }
    }
    return v;
  }
  function count(list) { return Array.isArray(list) ? list.length : 0; }
  function summariseData(data) {
    const d = data || {};
    const out = [];
    function push(key, detail) {
      out.push({ key: key, label: LABELS[key] || key, detail: detail || "" });
    }
    Object.keys(d).sort(function (a, b) {
      const ia = KNOWN_KEYS.indexOf(a), ib = KNOWN_KEYS.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    }).forEach(function (key) {
      const v = parsedValue(d[key]);
      let detail = "";
      if (key === "revora_state_v1" && v && typeof v === "object") {
        detail = (Number(v.xp) || 0) + " XP";
        if (count(v.sessions)) detail += " · " + count(v.sessions) + " " + (count(v.sessions) === 1 ? "session" : "sessions");
      } else if (key === "revora_flashcards_v1" && v && typeof v === "object") {
        const decks = Array.isArray(v.decks) ? v.decks : [];
        let cards = 0;
        decks.forEach(function (dk) { if (dk && Array.isArray(dk.cards)) cards += dk.cards.length; });
        detail = decks.length + " " + (decks.length === 1 ? "deck" : "decks") + " · " + cards + " " + (cards === 1 ? "card" : "cards");
      } else if (key === "revora_plan_v1" && v && typeof v === "object") {
        detail = count(v.exams) + " " + (count(v.exams) === 1 ? "exam" : "exams") + " · " + count(v.tasks) + " " + (count(v.tasks) === 1 ? "task" : "tasks");
      } else if (key === "revora_tools_v1" && v && typeof v === "object") {
        detail = count(v.notes) + " " + (count(v.notes) === 1 ? "note" : "notes");
      } else if (key === "revora_advanced_v1" && v && typeof v === "object") {
        detail = count(v.certificates) + " " + (count(v.certificates) === 1 ? "certificate" : "certificates");
      } else if (key === "revora_teach_v1" && v && typeof v === "object") {
        const names = v.klass && Array.isArray(v.klass.students) ? v.klass.students.length : 0;
        detail = count(v.plans) + " " + (count(v.plans) === 1 ? "plan" : "plans") + " · " + names + " class " + (names === 1 ? "name" : "names") + " · " + count(v.assessments) + " " + (count(v.assessments) === 1 ? "assessment" : "assessments");
      }
      push(key, detail);
    });
    return out;
  }
  function deviceSummary(store) {
    const s = store || storage();
    const data = collectData(s);
    let bytes = 0;
    try {
      Object.keys(data).forEach(function (k) {
        const raw = s ? s.getItem(k) : null;
        bytes += (k.length + (raw == null ? 0 : raw.length)) * 2;
      });
    } catch (e) { /* keep bytes */ }
    return { sections: Object.keys(data).length, bytes: bytes, entries: summariseData(data) };
  }
  function formatBytes(n) {
    const v = Number(n) || 0;
    if (v < 1024) return v + " B";
    if (v < 1024 * 1024) return Math.max(1, Math.round(v / 1024)) + " KB";
    return (Math.round((v / (1024 * 1024)) * 10) / 10) + " MB";
  }
  function whenText(ts) {
    const n = Number(ts) || 0;
    if (!n) return "Never";
    try { return new Date(n).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
    catch (e) { return new Date(n).toISOString().slice(0, 16).replace("T", " "); }
  }
  function dateStamp(d) {
    const dt = d || new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    return dt.getFullYear() + "-" + p(dt.getMonth() + 1) + "-" + p(dt.getDate());
  }

  /* =====================================================================
     VIEW: BACKUP & SYNC
     ===================================================================== */
  function listHTML(entries) {
    if (!entries.length) return '<p class="bk-note">Nothing is saved on this device yet.</p>';
    return '<ul class="bk-list">' + entries.map(function (e) {
      return '<li><span class="bk-list-ic">' + icon("check", 13) + '</span><span class="bk-list-text"><strong>' + esc(e.label) + "</strong>" + (e.detail ? "<small>" + esc(e.detail) + "</small>" : "") + "</span></li>";
    }).join("") + "</ul>";
  }
  function renderBackup() {
    const meta = loadMeta();
    const summary = deviceSummary();
    const entries = summary.entries;
    return (
      '<div class="page page-backup" id="bk-root">' +
        '<div class="page-head">' +
          '<div><span class="kicker">Backup &amp; sync</span><h1>Your data, in your hands.</h1>' +
            "<p>Download everything Revora saves here, restore it on another device, or sync with this PC below. Student accounts and cloud sync are not connected yet.</p></div>" +
          '<div class="head-stat"><span class="head-stat-ic">' + icon("download", 22) + '</span><div><strong>Local only</strong><small>' + summary.sections + " " + (summary.sections === 1 ? "section" : "sections") + " · " + formatBytes(summary.bytes) + "</small></div></div>" +
        "</div>" +
        '<div class="bk-grid">' +
          '<section class="bk-card" aria-label="Download a backup">' +
            '<span class="kicker">Step 1</span><h2>Download a backup</h2>' +
            "<p>One file holds all the Revora data in this browser. Use it as a safe copy, or move your data to another device.</p>" +
            listHTML(entries) +
            '<p class="bk-meta">Last backup: <strong>' + esc(whenText(meta.lastBackupAt)) + "</strong></p>" +
            '<div class="bk-actions">' +
              '<button type="button" class="btn btn-primary" data-action="bk-download">' + icon("download", 16) + " Download backup file</button>" +
              '<button type="button" class="btn btn-outline" data-action="bk-copy">' + icon("copy", 16) + " Copy backup text</button>" +
            "</div>" +
            '<p class="bk-note">A backup is not encrypted, so keep the file private. It can include your notes, progress and Teacher Hub class lists and marks.</p>' +
          "</section>" +
          '<section class="bk-card" aria-label="Restore a backup">' +
            '<span class="kicker">Step 2</span><h2>Restore on this device</h2>' +
            "<p>Choose a Revora backup file. Revora shows what is inside before anything changes, then asks you to confirm.</p>" +
            '<input type="file" id="bk-file" class="bk-file" accept=".json,application/json" tabindex="-1" aria-hidden="true">' +
            '<div class="bk-actions">' +
              '<button type="button" class="btn btn-primary" data-action="bk-choose">' + icon("rotate", 16) + " Choose backup file</button>" +
            "</div>" +
            '<p class="bk-meta">Last restore: <strong>' + esc(whenText(meta.lastRestoreAt)) + "</strong></p>" +
            '<p class="bk-status" id="bk-status" role="status" aria-live="polite"></p>' +
            '<p class="bk-note">Restoring replaces all Revora data on this device with the data in the file. Keep the file from the device that has the newest progress.</p>' +
          "</section>" +
        "</div>" +
        '<div id="bk-pcsync"></div>' +
        '<section class="bk-card bk-cloud" aria-label="Cloud sync status">' +
          '<div class="bk-cloud-copy">' +
            '<span class="kicker kicker-on-dark">Cloud sync</span><h2>Student accounts are not connected yet</h2>' +
            "<p>Student accounts and internet cloud sync are not connected. Revora saves on this device: use PC sync above or a backup file to move progress, flashcards and Teacher Hub data to your other devices.</p>" +
            '<ul class="bk-cloud-list"><li>Progress, XP and streaks</li><li>Flashcards and decks</li><li>Revision timetable</li><li>Study notes and tools</li><li>Teacher Hub plans, classes and markbook</li></ul>' +
          "</div>" +
          '<div class="bk-cloud-side">' +
            '<span class="pill">Local only</span>' +
            "<p>Use PC sync above to keep your data on this PC, or download a backup on one device and restore it on another.</p>" +
            '<button type="button" class="btn btn-outline btn-sm" data-action="bk-copy">' + icon("copy", 14) + " Copy backup text</button>" +
          "</div>" +
        "</section>" +
      "</div>"
    );
  }

  /* =====================================================================
     ACTIONS + FILE RESTORE
     ===================================================================== */
  function setStatus(msg, isError) {
    if (typeof document === "undefined") return;
    const el = document.getElementById("bk-status");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("is-error", !!isError);
  }

  function showRestoreConfirm(parsed) {
    const U = UI();
    const entries = summariseData(parsed.data);
    let when = "an unknown date";
    if (parsed.exportedAt) {
      const t = Date.parse(parsed.exportedAt);
      if (!isNaN(t)) when = whenText(t);
    }
    const parts = entries.map(function (e) { return e.label + (e.detail ? " (" + e.detail + ")" : ""); });
    const text = "This backup was made on " + when + ". It includes: " + parts.join("; ") + ". Restoring replaces all Revora data on this device, then reloads the app.";
    U.confirmDialog({
      title: "Restore this backup?",
      text: text,
      confirmLabel: "Replace my data",
      cancelLabel: "Cancel",
      icon: "rotate",
      onConfirm: function () {
        const res = applyBackup(parsed, storage(), Date.now());
        if (!res.ok) {
          setStatus(res.error || "Could not restore that backup.", true);
          toast(res.error || "Could not restore that backup.", { icon: "info" });
          return;
        }
        setStatus("Backup restored. Reloading…", false);
        toast("Backup restored. Reloading…", { icon: "check" });
        try {
          if (typeof window.location !== "undefined" && typeof window.location.reload === "function") { window.location.reload(); return; }
        } catch (e) { /* fall through */ }
        App().refresh();
      }
    });
  }

  function handleFile(input) {
    if (!input || !input.files || !input.files[0]) return;
    const file = input.files[0];
    function reset() { try { input.value = ""; } catch (e) { /* noop */ } }
    if (typeof FileReader === "undefined") {
      setStatus("Reading files is not available in this browser.", true);
      toast("Reading files is not available in this browser.", { icon: "info" });
      reset();
      return;
    }
    if (Number(file.size) > MAX_BYTES) {
      setStatus("That file is too big to be a Revora backup.", true);
      toast("That file is too big to be a Revora backup.", { icon: "info" });
      reset();
      return;
    }
    const reader = new FileReader();
    reader.onload = function () {
      reset();
      const parsed = parseBackup(String(reader.result == null ? "" : reader.result));
      if (!parsed.ok) {
        setStatus(parsed.error, true);
        toast(parsed.error, { icon: "info" });
        return;
      }
      setStatus("", false);
      showRestoreConfirm(parsed);
    };
    reader.onerror = function () {
      reset();
      setStatus("Could not read that file.", true);
      toast("Could not read that file.", { icon: "info" });
    };
    reader.readAsText(file);
  }

  function backupText() {
    return JSON.stringify(buildBackup(collectData(), Date.now()), null, 2);
  }

  const ACTIONS = {
    "bk-download": function () {
      const payload = buildBackup(collectData(), Date.now());
      const text = JSON.stringify(payload, null, 2);
      const filename = "revora-backup-" + dateStamp(new Date()) + ".json";
      function markBackup() {
        const meta = loadMeta();
        meta.lastBackupAt = Date.now();
        saveMeta(meta);
      }
      const native = nativeSaver();
      if (native) {
        /* iPhone app: hand the file to the iOS share sheet (Save to Files, AirDrop, and so on). */
        try {
          native.postMessage({ filename: filename, text: text });
          markBackup();
          toast("Backup opened in the share sheet. Choose Save to Files to keep it.", { icon: "download" });
          App().refresh();
          return;
        } catch (e) { /* fall back to the browser download below */ }
      }
      let ok = false;
      try {
        const blob = new Blob([text], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) { /* noop */ } }, 2000);
        ok = true;
      } catch (e) { ok = false; }
      if (ok) {
        markBackup();
        toast("Backup file downloaded. Keep it private.", { icon: "download" });
      } else {
        toast("Could not download here. Use Copy backup text instead.", { icon: "info" });
      }
      App().refresh();
    },
    "bk-copy": function () {
      const text = backupText();
      function done(ok) {
        if (ok) {
          const meta = loadMeta();
          meta.lastBackupAt = Date.now();
          saveMeta(meta);
          toast("Backup text copied. Keep it private.", { icon: "copy" });
          App().refresh();
        } else {
          toast("Could not copy automatically. Download the backup file or select the text by hand.", { icon: "info" });
        }
      }
      function fallbackCopy() {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          const ok = !!(document.execCommand && document.execCommand("copy"));
          document.body.removeChild(ta);
          return ok;
        } catch (e) { return false; }
      }
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy()); });
          return;
        }
      } catch (e) { /* fall through */ }
      done(fallbackCopy());
    },
    "bk-choose": function () {
      const input = typeof document !== "undefined" ? document.getElementById("bk-file") : null;
      if (!input) return;
      try { input.value = ""; input.click(); } catch (e) { toast("Could not open the file picker.", { icon: "info" }); }
    }
  };

  /* ---------- DOM listeners (own elements only) ---------- */
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("change", function (e) {
      const el = e.target;
      if (!el || el.id !== "bk-file") return;
      handleFile(el);
    });
  }

  /* ---------- registration ---------- */
  if (window.RevoraPlus) {
    Plus.registerView("backup", "Backup & sync", renderBackup);
    Plus.registerNav([{ route: "backup", label: "Backup & sync", icon: "download", desc: "Save, restore or move all your Revora data." }]);
    Plus.registerActions(ACTIONS);
    Plus.onReset(function () { clearMeta(); });
  }

  /* ---------- public API + test hooks ---------- */
  window.RevoraBackup = {
    _test: {
      KEY: KEY, FORMAT: FORMAT, MAX_BYTES: MAX_BYTES, KNOWN_KEYS: KNOWN_KEYS, LABELS: LABELS,
      keyAllowed: keyAllowed, dataKeys: dataKeys, collectData: collectData,
      defaultMeta: defaultMeta, sanitizeMeta: sanitizeMeta, loadMeta: loadMeta, saveMeta: saveMeta, clearMeta: clearMeta,
      buildBackup: buildBackup, parseBackup: parseBackup, applyBackup: applyBackup,
      summariseData: summariseData, deviceSummary: deviceSummary, formatBytes: formatBytes,
      whenText: whenText, dateStamp: dateStamp, backupText: backupText, nativeSaver: nativeSaver,
      renderBackup: renderBackup, ACTIONS: ACTIONS, handleFile: handleFile
    }
  };
})();
