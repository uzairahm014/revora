/* Revora PC sync: keep Revora data in a folder on this PC and sync it with other devices on the same Wi-Fi. No account needed. */
(function () {
  "use strict";

  const Plus = window.RevoraPlus;
  if (!Plus) return;

  const META_KEY = "revora_pcsync_meta";
  const DATA_KEY_RE = /^revora_[a-z0-9_]+_v1$/;
  const DEFAULT_PORT = 4174;
  const DEFAULT_URL = "http://127.0.0.1:" + DEFAULT_PORT;
  const BOOT_FLAG = "revora_pcsync_boot";
  const LOADED_FLAG = "revora_pcsync_loaded";
  const MAX_META_VALUE = 2500000;
  const MAX_META_KEYS = 80;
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
  const KNOWN_KEYS = Object.keys(LABELS);

  function UI() { return window.RevoraUI; }
  function App() { return window.RevoraApp; }
  function esc(v) { const U = UI(); return U && U.esc ? U.esc(v) : String(v == null ? "" : v); }
  function icon(n, s) { const U = UI(); return U && U.icon ? U.icon(n, s || 16, "") : ""; }
  function toast(msg, opts) { const U = UI(); if (U && U.toast) U.toast(msg, opts || { icon: "info" }); }
  function hasOwn(obj, k) { return !!obj && Object.prototype.hasOwnProperty.call(obj, k); }

  function storage() {
    try { return typeof localStorage !== "undefined" ? localStorage : null; } catch (e) { return null; }
  }
  function sessionStore() {
    try { return typeof sessionStorage !== "undefined" ? sessionStorage : null; } catch (e) { return null; }
  }
  /* A one-shot session flag: write it before a reload, read and clear it once on the next page. */
  function sessionFlag(key) {
    return function (write) {
      const ss = sessionStore();
      try {
        if (write) { if (ss) ss.setItem(key, "1"); return true; }
        const had = !!(ss && ss.getItem(key));
        if (ss && had) ss.removeItem(key);
        return had;
      } catch (e) { return false; }
    };
  }
  function keyAllowed(k) {
    return typeof k === "string" && k.length <= 60 && DATA_KEY_RE.test(k);
  }

  /* =====================================================================
     META (per-device connection settings; never synced or backed up)
     ===================================================================== */
  function defaultMeta() {
    return {
      version: 1, deviceId: "", url: "", code: "", auto: true,
      connectedAt: 0, lastSyncAt: 0, lastError: "", serverName: "", remoteReady: 0,
      serverStats: { sections: 0, bytes: 0, revision: 0, devices: 0 },
      base: {}, changed: {}
    };
  }
  function sanitizeUrl(raw) {
    let s = String(raw == null ? "" : raw).trim();
    if (!s || s.length > 200) return "";
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = "http://" + s;
    let u = null;
    try { u = new URL(s); } catch (e) { return ""; }
    if (u.protocol !== "http:" && u.protocol !== "https:") return "";
    if (!u.hostname) return "";
    const pathPart = u.pathname && u.pathname !== "/" ? u.pathname.replace(/\/+$/, "") : "";
    const out = u.origin + pathPart;
    return out.length <= 200 ? out : "";
  }
  function sanitizeMeta(raw) {
    const out = defaultMeta();
    if (!raw || typeof raw !== "object") return out;
    out.deviceId = /^dev-[a-z0-9]{6,20}$/.test(String(raw.deviceId || "")) ? String(raw.deviceId) : "";
    out.url = sanitizeUrl(raw.url);
    out.code = String(raw.code == null ? "" : raw.code).replace(/[^A-Za-z0-9]/g, "").slice(0, 20);
    out.auto = raw.auto === false ? false : true;
    out.connectedAt = Math.max(0, Math.round(Number(raw.connectedAt) || 0));
    out.lastSyncAt = Math.max(0, Math.round(Number(raw.lastSyncAt) || 0));
    out.lastError = typeof raw.lastError === "string" ? raw.lastError.slice(0, 220) : "";
    out.serverName = typeof raw.serverName === "string" ? raw.serverName.slice(0, 60) : "";
    out.remoteReady = Math.max(0, Math.round(Number(raw.remoteReady) || 0));
    const stats = raw.serverStats && typeof raw.serverStats === "object" ? raw.serverStats : {};
    out.serverStats = {
      sections: Math.max(0, Math.round(Number(stats.sections) || 0)),
      bytes: Math.max(0, Math.round(Number(stats.bytes) || 0)),
      revision: Math.max(0, Math.round(Number(stats.revision) || 0)),
      devices: Math.max(0, Math.round(Number(stats.devices) || 0))
    };
    if (raw.base && typeof raw.base === "object") {
      Object.keys(raw.base).slice(0, MAX_META_KEYS).forEach(function (k) {
        if (!keyAllowed(k)) return;
        const v = raw.base[k];
        if (v === null) out.base[k] = null;
        else if (typeof v === "string" && v.length <= MAX_META_VALUE) out.base[k] = v;
      });
    }
    if (raw.changed && typeof raw.changed === "object") {
      Object.keys(raw.changed).slice(0, MAX_META_KEYS).forEach(function (k) {
        if (!keyAllowed(k)) return;
        const n = Math.round(Number(raw.changed[k]) || 0);
        if (n > 0) out.changed[k] = n;
      });
    }
    return out;
  }

  let cachedStore = null;
  let cachedRaw;
  let cachedMeta = null;
  function loadMetaFrom(s) {
    let raw = null;
    try { raw = s ? s.getItem(META_KEY) : null; } catch (e) { raw = null; }
    if (s === cachedStore && raw === cachedRaw && cachedMeta) return cachedMeta;
    cachedStore = s;
    cachedRaw = raw;
    let parsed = null;
    if (raw) { try { parsed = JSON.parse(raw); } catch (e) { parsed = null; } }
    cachedMeta = sanitizeMeta(parsed || defaultMeta());
    return cachedMeta;
  }
  let metaSaveFailed = false;
  /* True when data from the PC is known to be waiting to load on this device. */
  function isWaiting(meta) {
    return !!(meta && meta.connectedAt > 0 && Number(meta.remoteReady) > 0);
  }
  /* Tell the page when data starts or stops waiting on the PC (the results screen shows a note). */
  function announceWaiting(before, after) {
    if (typeof document === "undefined" || typeof document.dispatchEvent !== "function") return;
    if (isWaiting(before) === isWaiting(after)) return;
    try { document.dispatchEvent(new CustomEvent("revora:pcsync-waiting")); } catch (e) { /* noop */ }
  }
  function saveMetaTo(s, meta) {
    const before = s === cachedStore && cachedMeta ? cachedMeta : null;
    const clean = sanitizeMeta(meta);
    let raw = null;
    metaSaveFailed = false;
    try {
      raw = JSON.stringify(clean);
      if (s) s.setItem(META_KEY, raw);
    } catch (e) { raw = null; metaSaveFailed = true; }
    cachedStore = s;
    cachedRaw = raw;
    cachedMeta = clean;
    if (s === storage()) announceWaiting(before, clean);
    return clean;
  }
  function loadMeta() { return loadMetaFrom(storage()); }
  function saveMeta(meta) { return saveMetaTo(storage(), meta); }
  function cloneMeta(meta) { return sanitizeMeta(meta || defaultMeta()); }

  /* =====================================================================
     CHANGE TRACKING (mark data sections this device changed, and when)
     ===================================================================== */
  let applyingRemote = false;
  let trackerInstalled = false;
  let trackerEnabled = false;
  let clockFn = null;
  function nowMs() {
    try { return clockFn ? clockFn() : Date.now(); } catch (e) { return Date.now(); }
  }

  function noteLocalChange(key) {
    try {
      const m = loadMeta();
      /* A device that never used PC sync keeps no sync settings and does no extra work. */
      if (!m.connectedAt && !pendingConnect && !Object.keys(m.base || {}).length) return;
      m.changed[key] = nowMs();
      saveMeta(m);
      scheduleAuto(3500);
    } catch (e) { /* never break the app's own saving */ }
  }
  function installTracker() {
    if (trackerInstalled) return true;
    try {
      if (typeof Storage === "undefined" || !Storage.prototype) return false;
      const origSet = Storage.prototype.setItem;
      const origRemove = Storage.prototype.removeItem;
      if (typeof origSet !== "function" || typeof origRemove !== "function") return false;
      Storage.prototype.setItem = function (k, v) {
        const res = origSet.call(this, k, v);
        try {
          if (trackerEnabled && !applyingRemote && this === storage() && keyAllowed(String(k))) noteLocalChange(String(k));
        } catch (e) { /* noop */ }
        return res;
      };
      Storage.prototype.removeItem = function (k) {
        const res = origRemove.call(this, k);
        try {
          if (trackerEnabled && !applyingRemote && this === storage() && keyAllowed(String(k))) noteLocalChange(String(k));
        } catch (e) { /* noop */ }
        return res;
      };
      trackerInstalled = true;
      return true;
    } catch (e) { return false; }
  }

  /* =====================================================================
     DATA HELPERS
     ===================================================================== */
  function dataKeys(s) {
    const found = {};
    if (!s) return [];
    try {
      if (typeof s.length === "number" && typeof s.key === "function") {
        for (let i = 0; i < s.length; i++) {
          const k = s.key(i);
          if (keyAllowed(k)) found[k] = true;
        }
      }
    } catch (e) { /* use the known list below */ }
    KNOWN_KEYS.forEach(function (k) { found[k] = true; });
    return Object.keys(found).sort();
  }
  function localMap(s) {
    const out = {};
    if (!s) return out;
    dataKeys(s).forEach(function (k) {
      let raw = null;
      try { raw = s.getItem(k); } catch (e) { raw = null; }
      if (raw != null) out[k] = String(raw);
    });
    return out;
  }
  function cleanServerKeys(keys) {
    const out = {};
    if (!keys || typeof keys !== "object") return out;
    Object.keys(keys).slice(0, MAX_META_KEYS + 20).forEach(function (k) {
      if (!keyAllowed(k)) return;
      const e = keys[k];
      if (!e || typeof e !== "object") return;
      const deleted = !!e.deleted;
      if (!deleted && typeof e.value !== "string") return;
      out[k] = {
        value: deleted ? "" : e.value,
        updatedAt: Math.max(0, Math.round(Number(e.updatedAt) || 0)),
        deleted: deleted
      };
    });
    return out;
  }
  function serverBase(keys) {
    const out = {};
    Object.keys(keys || {}).forEach(function (k) { out[k] = keys[k].deleted ? null : keys[k].value; });
    return out;
  }
  function statsFor(keys, data) {
    let sections = 0;
    let bytes = 0;
    Object.keys(keys || {}).forEach(function (k) {
      const e = keys[k];
      if (!e || e.deleted) return;
      sections += 1;
      bytes += (k.length + String(e.value || "").length) * 2;
    });
    return {
      sections: sections,
      bytes: bytes,
      revision: Math.max(0, Math.round(Number(data && data.revision) || 0)),
      devices: Math.max(0, Math.round(Number(data && data.devices) || 0))
    };
  }

  /* Changes to send: every section that differs from the last synced copy, plus tombstones for removed sections. */
  function computeChanges(local, meta, now) {
    const changes = {};
    const base = (meta && meta.base) || {};
    const changed = (meta && meta.changed) || {};
    Object.keys(local || {}).forEach(function (k) {
      if (!keyAllowed(k)) return;
      const raw = local[k];
      if (raw == null) return;
      const b = hasOwn(base, k) ? base[k] : undefined;
      if (b === raw) return;
      changes[k] = { value: String(raw), updatedAt: Math.max(1, Math.round(Number(changed[k]) || Number(now) || Date.now())) };
    });
    Object.keys(base).forEach(function (k) {
      if (!keyAllowed(k)) return;
      if (hasOwn(local, k)) return;
      if (base[k] == null) return;
      changes[k] = { deleted: true, updatedAt: Math.max(1, Math.round(Number(changed[k]) || Number(now) || Date.now())) };
    });
    return changes;
  }
  function hasPendingPush(local, meta) {
    const base = (meta && meta.base) || {};
    const keys = Object.keys(local || {});
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!hasOwn(base, k) || base[k] !== local[k]) return true;
    }
    const baseKeys = Object.keys(base);
    for (let j = 0; j < baseKeys.length; j++) {
      const k2 = baseKeys[j];
      if (base[k2] != null && !hasOwn(local, k2)) return true;
    }
    return false;
  }
  /* Sections where the PC has data that this device does not have yet. A newer local edit is not counted: it will be sent. */
  function countRemoteDiffs(keys, local, changed) {
    let n = 0;
    Object.keys(keys || {}).forEach(function (k) {
      const entry = keys[k];
      const cur = hasOwn(local, k) ? local[k] : null;
      const dirty = Math.round(Number(changed && changed[k]) || 0);
      if (dirty && dirty > entry.updatedAt) return;
      if (entry.deleted) { if (cur != null) n += 1; }
      else if (cur !== entry.value) n += 1;
    });
    return n;
  }

  /* Apply the PC's sections to this device. Snapshot first, so a failed write leaves the device unchanged. */
  function applyRemoteToStore(s, keys, changed, local, opts) {
    const ignoreDirty = !!(opts && opts.ignoreDirty);
    const snapshot = {};
    dataKeys(s).forEach(function (k) {
      try { const raw = s.getItem(k); if (raw != null) snapshot[k] = raw; } catch (e) { /* skip */ }
    });
    const kept = [];
    let applied = 0;
    try {
      applyingRemote = true;
      Object.keys(keys || {}).forEach(function (k) {
        const entry = keys[k];
        const cur = hasOwn(local, k) ? local[k] : null;
        const dirty = Math.round(Number(changed && changed[k]) || 0);
        if (!ignoreDirty && dirty && dirty > entry.updatedAt) { kept.push(k); return; }
        if (entry.deleted) {
          if (cur != null) { s.removeItem(k); applied += 1; }
        } else if (cur !== entry.value) {
          s.setItem(k, entry.value);
          applied += 1;
        }
      });
      if (ignoreDirty && opts && opts.removeMissing) {
        Object.keys(local || {}).forEach(function (k) {
          if (hasOwn(keys, k)) return;
          if (local[k] == null) return;
          try { s.removeItem(k); applied += 1; } catch (e) { /* skip */ }
        });
      }
      return { ok: true, applied: applied, kept: kept };
    } catch (e) {
      try {
        dataKeys(s).forEach(function (k) { try { s.removeItem(k); } catch (err) { /* skip */ } });
        Object.keys(snapshot).forEach(function (k) { try { s.setItem(k, snapshot[k]); } catch (err) { /* skip */ } });
      } catch (err) { /* best effort */ }
      return { ok: false, kind: "storage", error: "Could not save the data from the PC on this device. The device storage may be full. Nothing was changed." };
    } finally {
      applyingRemote = false;
    }
  }

  /* ---------- human summaries for the first-connect choice ---------- */
  function parsed(v) { try { return JSON.parse(v); } catch (e) { return v; } }
  function countOf(list) { return Array.isArray(list) ? list.length : 0; }
  function summarise(map) {
    const out = [];
    const keys = Object.keys(map || {}).sort(function (a, b) {
      const ia = KNOWN_KEYS.indexOf(a), ib = KNOWN_KEYS.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    keys.forEach(function (key) {
      const v = parsed(map[key]);
      let detail = "";
      if (key === "revora_state_v1" && v && typeof v === "object") {
        detail = (Number(v.xp) || 0) + " XP";
        if (countOf(v.sessions)) detail += " · " + countOf(v.sessions) + (countOf(v.sessions) === 1 ? " session" : " sessions");
      } else if (key === "revora_flashcards_v1" && v && typeof v === "object") {
        const decks = Array.isArray(v.decks) ? v.decks : [];
        let cards = 0;
        decks.forEach(function (dk) { if (dk && Array.isArray(dk.cards)) cards += dk.cards.length; });
        detail = decks.length + (decks.length === 1 ? " deck" : " decks") + " · " + cards + (cards === 1 ? " card" : " cards");
      } else if (key === "revora_plan_v1" && v && typeof v === "object") {
        detail = countOf(v.exams) + (countOf(v.exams) === 1 ? " exam" : " exams") + " · " + countOf(v.tasks) + (countOf(v.tasks) === 1 ? " task" : " tasks");
      } else if (key === "revora_tools_v1" && v && typeof v === "object") {
        detail = countOf(v.notes) + (countOf(v.notes) === 1 ? " note" : " notes");
      } else if (key === "revora_advanced_v1" && v && typeof v === "object") {
        detail = countOf(v.certificates) + (countOf(v.certificates) === 1 ? " certificate" : " certificates");
      } else if (key === "revora_teach_v1" && v && typeof v === "object") {
        const names = v.klass && Array.isArray(v.klass.students) ? v.klass.students.length : 0;
        detail = countOf(v.plans) + (countOf(v.plans) === 1 ? " plan" : " plans") + " · " + names + (names === 1 ? " class name" : " class names") + " · " + countOf(v.assessments) + (countOf(v.assessments) === 1 ? " assessment" : " assessments");
      }
      out.push({ key: key, label: LABELS[key] || key, detail: detail });
    });
    return out;
  }
  /* Does this device have real work saved (not just fresh default settings)? */
  function hasMeaningfulData(local) {
    const m = local || {};
    const st = parsed(m.revora_state_v1 || "null");
    if (st && typeof st === "object" && ((Number(st.xp) || 0) > 0 || countOf(st.sessions) > 0)) return true;
    const fc = parsed(m.revora_flashcards_v1 || "null");
    if (fc && typeof fc === "object" && countOf(fc.decks) > 0) return true;
    const pl = parsed(m.revora_plan_v1 || "null");
    if (pl && typeof pl === "object" && (countOf(pl.exams) > 0 || countOf(pl.tasks) > 0)) return true;
    const tl = parsed(m.revora_tools_v1 || "null");
    if (tl && typeof tl === "object" && countOf(tl.notes) > 0) return true;
    const adv = parsed(m.revora_advanced_v1 || "null");
    if (adv && typeof adv === "object" && (countOf(adv.certificates) > 0 || (adv.progress && Object.keys(adv.progress).length > 0))) return true;
    const th = parsed(m.revora_teach_v1 || "null");
    if (th && typeof th === "object" && (countOf(th.plans) > 0 || countOf(th.assessments) > 0 || countOf(th.sheets) > 0 || countOf(th.rubrics) > 0 || (th.klass && countOf(th.klass.students) > 0))) return true;
    return false;
  }
  function planConnect(keys, local) {
    const serverCount = Object.keys(keys || {}).filter(function (k) { return keys[k] && !keys[k].deleted; }).length;
    if (!serverCount) return "pushLocal";
    if (!hasMeaningfulData(local)) return "applyRemote";
    return "choose";
  }

  /* =====================================================================
     NETWORK
     ===================================================================== */
  function offlineError(url) {
    return "Cannot reach the PC sync server at " + url + ". On the PC, run npm run sync and keep the window open.";
  }
  function fetchWithTimeout(fetchFn, url, init, ms, e) {
    if (typeof fetchFn !== "function") return Promise.reject(new Error("no fetch"));
    let ctrl = null;
    try { if (typeof AbortController !== "undefined") { ctrl = new AbortController(); init = Object.assign({}, init, { signal: ctrl.signal }); } } catch (err) { ctrl = null; }
    const timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (err) { /* noop */ } }, ms || 10000) : null;
    const p = Promise.resolve().then(function () { return fetchFn(url, init); });
    return p.then(function (res) { if (timer) clearTimeout(timer); return res; }, function (err) { if (timer) clearTimeout(timer); throw err; });
  }

  function probeServer(url, e) {
    return fetchWithTimeout(e.fetchFn, url + "/api/sync/info", { method: "GET", headers: {} }, 8000, e).then(function (res) {
      if (!res || !res.ok) return { ok: false, kind: "http", error: "The address answered, but it is not a Revora sync server." };
      return Promise.resolve().then(function () { return res.json(); }).then(function (info) {
        if (!info || info.app !== "revora-sync") return { ok: false, kind: "notRevora", error: "The address answered, but it is not a Revora sync server." };
        return { ok: true, info: info };
      }, function () { return { ok: false, kind: "notRevora", error: "The address answered, but it is not a Revora sync server." }; });
    }, function () { return { ok: false, kind: "offline", error: offlineError(url) }; });
  }

  function postSync(url, code, payload, e) {
    const headers = { "content-type": "application/json" };
    if (code) headers["x-revora-code"] = String(code);
    return fetchWithTimeout(e.fetchFn, url + "/api/sync", { method: "POST", headers: headers, body: JSON.stringify(payload) }, 15000, e).then(function (res) {
      const status = Number(res && res.status) || 0;
      return Promise.resolve().then(function () { return res && res.json ? res.json() : null; }).then(function (data) { return { res: res, status: status, data: data }; }, function () { return { res: res, status: status, data: null }; });
    }, function () {
      return { status: -1, data: null };
    }).then(function (r) {
      if (r.status === -1) return { ok: false, kind: "offline", status: 0, error: offlineError(url) };
      const status = r.status;
      const data = r.data;
      if (status === 401 || status === 403) return { ok: false, kind: "code", status: status, error: "The pairing code is wrong. Check the code in the PC's sync server window. The code changes each time the server starts." };
      if (status === 413) return { ok: false, kind: "big", status: status, error: "The data is too big for PC sync." };
      if (status === 429) return { ok: false, kind: "rate", status: status, error: "Too many wrong pairing codes. Wait 5 minutes and try again." };
      if (!r.res || !r.res.ok || !data || data.ok !== true) {
        return { ok: false, kind: "server", status: status, error: (data && data.message) || "The PC could not save the data. Check that the PC has free disk space." };
      }
      return { ok: true, data: data };
    });
  }

  /* =====================================================================
     SYNC ENGINE
     ===================================================================== */
  function deviceName() {
    try {
      const ua = String((typeof navigator !== "undefined" && navigator.userAgent) || "");
      let app = "Browser";
      if (/Electron/i.test(ua)) app = "Revora desktop app";
      else if (/Edg\//i.test(ua)) app = "Edge";
      else if (/OPR\//i.test(ua)) app = "Opera";
      else if (/Chrome\//i.test(ua)) app = "Chrome";
      else if (/Firefox\//i.test(ua)) app = "Firefox";
      else if (/Safari\//i.test(ua)) app = "Safari";
      let os = "";
      if (/iPhone/i.test(ua)) os = "iPhone";
      else if (/iPad/i.test(ua)) os = "iPad";
      else if (/Android/i.test(ua)) os = "Android";
      else if (/Windows/i.test(ua)) os = "Windows";
      else if (/Mac OS X|Macintosh/i.test(ua)) os = "Mac";
      else if (/CrOS/i.test(ua)) os = "Chromebook";
      else if (/Linux/i.test(ua)) os = "Linux";
      return os ? app + " on " + os : app;
    } catch (e) { return "This device"; }
  }
  function randomHex(n) {
    let out = "";
    try {
      if (typeof crypto !== "undefined" && crypto.getRandomValues) {
        const buf = new Uint8Array(n);
        crypto.getRandomValues(buf);
        for (let i = 0; i < n; i++) out += buf[i].toString(16).padStart(2, "0");
        return out;
      }
    } catch (e) { /* fall through */ }
    for (let i = 0; i < n; i++) out += Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    return out;
  }
  function ensureDeviceId(meta) {
    if (meta && /^dev-[a-z0-9]{6,20}$/.test(meta.deviceId || "")) return meta.deviceId;
    return "dev-" + randomHex(5).slice(0, 10);
  }

  let syncSeq = 0;
  let metaSeq = 0;

  /* Send local changes and get the PC's merged sections. With apply=true, also write the PC's sections to this device. */
  function syncConnected(meta, e, opts) {
    const seq = ++syncSeq;
    const o = opts || {};
    const apply = !!o.apply;
    const s = e.s;
    const now = e.now();
    const local0 = localMap(s);
    const changes = computeChanges(local0, meta, now);
    const sentKeys = Object.keys(changes);
    const device = { id: ensureDeviceId(meta), name: deviceName() };
    const payload = { app: "revora", device: device, changes: changes };
    return postSync(meta.url, meta.code, payload, e).then(function (r) {
      if (!r.ok) return r;
      const keys = cleanServerKeys(r.data.keys);
      const local1 = localMap(s);
      const next = cloneMeta(meta);
      next.deviceId = next.deviceId || device.id;
      let applied = 0;
      let kept = [];
      /* Never change this device's data if a quiz or exam opened while the PC was answering. */
      const canApply = apply && !e.sessionOpen();
      if (canApply) {
        const res = applyRemoteToStore(s, keys, next.changed || {}, local1, { ignoreDirty: !!o.force });
        if (!res.ok) return res;
        applied = res.applied;
        kept = res.kept || [];
        next.base = {};
        Object.keys(keys).forEach(function (k) { next.base[k] = keys[k].deleted ? null : keys[k].value; });
        const remain = {};
        kept.forEach(function (k) { if (next.changed[k]) remain[k] = next.changed[k]; });
        next.changed = remain;
      } else {
        sentKeys.forEach(function (k) {
          const sent = changes[k];
          next.base[k] = sent.deleted ? null : sent.value;
          const cur = hasOwn(local1, k) ? local1[k] : null;
          const same = sent.deleted ? cur == null : cur === sent.value;
          if (same) delete next.changed[k];
        });
      }
      const after = localMap(s);
      next.serverName = String(r.data.name || next.serverName || "").slice(0, 60);
      next.lastSyncAt = Math.round(Number(r.data.time) || now);
      next.lastError = "";
      next.serverStats = statsFor(keys, r.data);
      next.connectedAt = next.connectedAt || now;
      next.remoteReady = countRemoteDiffs(keys, after, next.changed || {});
      /* A slower, older sync must not overwrite the state saved by a newer one. */
      if (seq > metaSeq) { metaSeq = seq; saveMetaTo(s, next); }
      return {
        ok: true, meta: next, applied: applied, pushed: sentKeys.length, kept: kept.length, keys: keys,
        remote: next.remoteReady, pendingPush: hasPendingPush(after, next)
      };
    });
  }

  /* Replace the PC's copy with this device's data (used after the first-connect choice). */
  function pushAllLocal(url, code, device, serverKeys, e) {
    const local = localMap(e.s);
    let maxTs = 0;
    Object.keys(serverKeys || {}).forEach(function (k) { maxTs = Math.max(maxTs, Number(serverKeys[k].updatedAt) || 0); });
    const stamp = Math.max(e.now(), maxTs + 1);
    const changes = {};
    Object.keys(local).forEach(function (k) {
      const cur = serverKeys[k];
      if (cur && !cur.deleted && cur.value === local[k]) return;
      changes[k] = { value: local[k], updatedAt: stamp };
    });
    Object.keys(serverKeys || {}).forEach(function (k) {
      if (!serverKeys[k].deleted && !hasOwn(local, k)) changes[k] = { deleted: true, updatedAt: stamp };
    });
    return postSync(url, code, { app: "revora", device: device, changes: changes }, e).then(function (r) {
      if (!r.ok) return r;
      return { ok: true, keys: cleanServerKeys(r.data.keys), data: r.data, sent: Object.keys(changes).length };
    });
  }

  function connectMeta(meta0, device, url, code, info, keys, e) {
    const now = e.now();
    const meta = cloneMeta(meta0);
    meta.deviceId = device.id;
    meta.url = url;
    meta.code = code;
    meta.serverName = String((info && info.name) || "").slice(0, 60);
    meta.connectedAt = meta.connectedAt || now;
    meta.lastSyncAt = Math.round(Number(info && info.time) || now);
    meta.lastError = "";
    meta.base = serverBase(keys);
    meta.changed = {};
    meta.serverStats = statsFor(keys, info);
    meta.remoteReady = 0;
    return saveMetaTo(e.s, meta);
  }

  function applyAllFromPc(keys, meta0, device, url, code, info, e) {
    const local = localMap(e.s);
    const res = applyRemoteToStore(e.s, keys, {}, local, { ignoreDirty: true, removeMissing: true });
    if (!res.ok) return res;
    const meta = connectMeta(meta0, device, url, code, info, keys, e);
    return { ok: true, applied: res.applied, meta: meta };
  }

  /* Connect to a PC sync server. First time: decides whether to send, load or ask the learner. */
  function connectToServer(rawUrl, rawCode, e) {
    const url = sanitizeUrl(rawUrl);
    if (!url) return Promise.resolve({ ok: false, kind: "url", error: "Type the PC sync address, for example http://127.0.0.1:4174." });
    const code = String(rawCode == null ? "" : rawCode).trim().replace(/[^A-Za-z0-9]/g, "").slice(0, 20);
    const meta0 = loadMetaFrom(e.s);
    const wasConnected = meta0.connectedAt > 0;
    /* Keep the form values when this device is not connected yet. A working connection keeps its old address if a new one fails. */
    if (!wasConnected) {
      const typed = cloneMeta(meta0);
      typed.url = url;
      typed.code = code;
      typed.lastError = "";
      saveMetaTo(e.s, typed);
    }
    function fail(r) {
      const m = loadMetaFrom(e.s);
      m.lastError = r.error || "Could not connect to the PC.";
      saveMetaTo(e.s, m);
      return Object.assign({}, r, { meta: m });
    }
    return probeServer(url, e).then(function (probe) {
      if (!probe.ok) return fail(probe);
      const info = probe.info;
      if (info.needsCode && !code) return fail({ ok: false, kind: "code", error: "Type the pairing code shown in the PC's sync server window." });
      const first = !wasConnected && !Object.keys(meta0.base || {}).length;
      const device = { id: ensureDeviceId(meta0), name: deviceName() };
      if (!first) {
        const working = cloneMeta(meta0);
        working.url = url;
        working.code = code;
        working.lastError = "";
        working.serverName = String(info.name || working.serverName || "").slice(0, 60);
        return syncConnected(working, e, { apply: !e.sessionOpen() }).then(function (r) {
          if (!r.ok) return fail(r);
          return { ok: true, mode: "reconnected", applied: r.applied, remote: r.meta.remoteReady, meta: r.meta };
        });
      }
      return postSync(url, code, { app: "revora", device: device, changes: {} }, e).then(function (peek) {
        if (!peek.ok) return fail(peek);
        const keys = cleanServerKeys(peek.data.keys);
        const local = localMap(e.s);
        const plan = planConnect(keys, local);
        if (plan === "pushLocal") {
          return pushAllLocal(url, code, device, keys, e).then(function (pushed) {
            if (!pushed.ok) return fail(pushed);
            const current = loadMetaFrom(e.s);
            const meta = connectMeta(current, device, url, code, peek.data, pushed.keys, e);
            return { ok: true, mode: "pushed", pushed: Object.keys(local).length, meta: meta };
          });
        }
        if (plan === "applyRemote") {
          const current = loadMetaFrom(e.s);
          const res = applyAllFromPc(keys, current, device, url, code, peek.data, e);
          if (!res.ok) return fail(res);
          return { ok: true, mode: "pulled", applied: res.applied, meta: res.meta };
        }
        return {
          ok: true, mode: "choose", url: url, code: code, info: peek.data, keys: keys,
          summary: { device: summarise(local), pc: summarise(serverBase(keys)) }
        };
      });
    });
  }

  /* =====================================================================
     VIEW: THE PC SYNC CARD ON THE BACKUP PAGE
     ===================================================================== */
  let pendingConnect = null;
  let sameOriginServer = "";
  let autoTimer = null;

  function whenText(ts) {
    const n = Number(ts) || 0;
    if (!n) return "Never";
    try { return new Date(n).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
    catch (e) { return new Date(n).toISOString().slice(0, 16).replace("T", " "); }
  }
  function formatBytes(n) {
    const v = Number(n) || 0;
    if (v < 1024) return v + " B";
    if (v < 1024 * 1024) return Math.max(1, Math.round(v / 1024)) + " KB";
    return (Math.round((v / (1024 * 1024)) * 10) / 10) + " MB";
  }
  function defaultUrl(meta) {
    const m = meta || loadMeta();
    return m.url || sameOriginServer || syncPageOrigin() || DEFAULT_URL;
  }
  function entriesHTML(entries) {
    if (!entries || !entries.length) return '<p class="bk-note">No Revora data yet.</p>';
    return '<ul class="bk-list pcs-list">' + entries.map(function (e) {
      return '<li><span class="bk-list-ic">' + icon("check", 13) + '</span><span class="bk-list-text"><strong>' + esc(e.label) + "</strong>" + (e.detail ? "<small>" + esc(e.detail) + "</small>" : "") + "</span></li>";
    }).join("") + "</ul>";
  }

  function renderCardHTML() {
    const meta = loadMeta();
    const connected = meta.connectedAt > 0;
    if (pendingConnect) {
      const p = pendingConnect;
      return (
        '<section class="bk-card pcs-card" aria-label="PC sync">' +
          '<div class="pcs-head"><div><span class="kicker">PC sync</span><h2>Which data should we keep?</h2></div>' +
            '<span class="pill pcs-pill">Needs a choice</span></div>' +
          "<p>This device and the PC both have Revora data. Choose which copy to keep. The other copy is replaced.</p>" +
          '<div class="pcs-compare">' +
            '<div class="pcs-compare-col"><h3>On this device</h3>' + entriesHTML(p.summary && p.summary.device) + "</div>" +
            '<div class="pcs-compare-col"><h3>On the PC (' + esc(p.url) + ")</h3>" + entriesHTML(p.summary && p.summary.pc) + "</div>" +
          "</div>" +
          '<div class="bk-actions">' +
            '<button type="button" class="btn btn-primary" data-action="pcs-use-pc">' + icon("download", 16) + " Use the PC's data on this device</button>" +
            '<button type="button" class="btn btn-outline" data-action="pcs-use-local">' + icon("monitor", 16) + " Replace the PC's data with this device</button>" +
            '<button type="button" class="btn btn-ghost" data-action="pcs-cancel">Cancel</button>' +
          "</div>" +
          '<p class="bk-note">After this first choice, changes sync both ways. If two devices change the same section before they sync, the newest change wins.</p>' +
        "</section>"
      );
    }
    if (connected) {
      const stats = meta.serverStats || {};
      const auto = meta.auto !== false;
      return (
        '<section class="bk-card pcs-card" aria-label="PC sync">' +
          '<div class="pcs-head"><div><span class="kicker">PC sync</span><h2>Saved on this PC</h2></div>' +
            '<span class="pill pcs-pill is-on">Connected</span></div>' +
          "<p>Your Revora data syncs with this PC at <strong>" + esc(meta.url) + "</strong>." + (meta.serverName ? " PC name: " + esc(meta.serverName) + "." : "") + "</p>" +
          '<ul class="pcs-stats">' +
            "<li><small>Last sync</small><strong>" + esc(whenText(meta.lastSyncAt)) + "</strong></li>" +
            "<li><small>On the PC</small><strong>" + (Number(stats.sections) || 0) + " " + ((Number(stats.sections) || 0) === 1 ? "section" : "sections") + " · " + esc(formatBytes(stats.bytes)) + "</strong></li>" +
            "<li><small>Devices</small><strong>" + (Number(stats.devices) || 1) + "</strong></li>" +
          "</ul>" +
          (meta.remoteReady > 0 ? '<p class="pcs-status">New data is on the PC. Press Sync now to load it.</p>' : "") +
          (meta.lastError ? '<p class="pcs-status is-error">' + esc(meta.lastError) + "</p>" : "") +
          (metaSaveFailed ? '<p class="pcs-status is-error">This browser could not save the sync settings. Device storage may be full.</p>' : "") +
          '<div class="bk-actions">' +
            '<button type="button" class="btn btn-primary" data-action="pcs-sync">' + icon("rotate", 16) + " Sync now</button>" +
            '<button type="button" class="btn btn-outline" data-action="pcs-disconnect">Disconnect</button>' +
          "</div>" +
          '<label class="pcs-check" for="pcs-auto"><input type="checkbox" id="pcs-auto"' + (auto ? " checked" : "") + "> Sync changes automatically while Revora is open</label>" +
          '<p class="bk-note">Automatic sync sends your changes to the PC. With automatic sync on, data from another device loads when you open Revora or close a quiz or exam, so a quiz in progress is not interrupted. You can also press Sync now. The sync file on this PC is not encrypted.</p>' +
        "</section>"
      );
    }
    const same = pageServerOrigin();
    const urlValue = defaultUrl(meta);
    return (
      '<section class="bk-card pcs-card" aria-label="PC sync">' +
        '<div class="pcs-head"><div><span class="kicker">PC sync</span><h2>Sync with this PC</h2></div>' +
          '<span class="pill pcs-pill">Not connected</span></div>' +
        "<p>Save your Revora data in a folder on this PC and load it on other devices on the same Wi-Fi. No account is needed.</p>" +
        '<ol class="pcs-steps">' +
          "<li>On the PC, open a terminal in the Revora folder and run <code>npm run sync</code>.</li>" +
          "<li>For other devices on the same Wi-Fi, run <code>npm run sync -- --lan</code> instead, open the address shown on the PC in that device's browser, and type the pairing code.</li>" +
          "<li>Press Connect below.</li>" +
        "</ol>" +
        (same ? '<p class="pcs-status">This page was opened from the PC sync server. On this PC, press Connect below. On another device, type the pairing code shown in the server window first.</p>' : "") +
        '<div class="pcs-form">' +
          '<label for="pcs-url">PC sync address</label>' +
          '<input type="url" id="pcs-url" class="pcs-input" value="' + esc(urlValue) + '" placeholder="' + esc(DEFAULT_URL) + '" autocomplete="off" spellcheck="false">' +
          '<label for="pcs-code">Pairing code <span>only needed on other devices</span></label>' +
          '<input type="text" id="pcs-code" class="pcs-input" value="' + esc(meta.code || "") + '" placeholder="Shown in the sync server window on the PC" inputmode="numeric" autocomplete="off" spellcheck="false">' +
        "</div>" +
        (meta.lastError ? '<p class="pcs-status is-error">' + esc(meta.lastError) + "</p>" : "") +
        '<div class="bk-actions">' +
          '<button type="button" class="btn btn-primary" data-action="pcs-connect">' + icon("monitor", 16) + " Connect to this PC</button>" +
        "</div>" +
        '<p class="bk-note">PC sync uses a plain local network connection that is not encrypted. Use it only on a home Wi-Fi you trust. Clearing this browser\'s data clears this device\'s copy; the file on the PC stays.</p>' +
      "</section>"
    );
  }

  function paintCard() {
    if (typeof document === "undefined") return;
    const host = document.getElementById("bk-pcsync");
    if (!host) return;
    host.innerHTML = renderCardHTML();
  }

  /* The PC sync server marks the pages it serves, so the app knows this page came from it. */
  function syncPageOrigin() {
    try {
      if (typeof document === "undefined" || !document.querySelector) return "";
      if (!document.querySelector('meta[name="revora-sync-server"]')) return "";
      if (typeof location === "undefined" || !/^https?:$/.test(location.protocol || "")) return "";
      return location.origin;
    } catch (e) { return ""; }
  }
  function pageServerOrigin() {
    const origin = sameOriginServer || syncPageOrigin();
    if (origin && !sameOriginServer) sameOriginServer = origin;
    return sameOriginServer;
  }

  /* =====================================================================
     ENVIRONMENT, ACTIONS, AUTO SYNC
     ===================================================================== */
  function realEnv(over) {
    const o = over || {};
    return {
      s: o.s || storage(),
      fetchFn: o.fetchFn || (typeof fetch !== "undefined" ? fetch.bind(window) : null),
      now: o.now || nowMs,
      sessionOpen: o.sessionOpen || function () { const S = window.RevoraSession; return !!(S && S.isOpen && S.isOpen()); },
      reload: o.reload || function () { try { window.location.reload(); } catch (e) { /* noop */ } },
      bootFlag: o.bootFlag || sessionFlag(BOOT_FLAG),
      loadedFlag: o.loadedFlag || sessionFlag(LOADED_FLAG)
    };
  }

  function refreshCardAndApp(routeOnly) {
    paintCard();
    if (routeOnly) { try { const A = App(); if (A && A.refresh) A.refresh(); } catch (e) { /* noop */ } }
  }

  function setErrorOnMeta(e, msg) {
    const m = loadMetaFrom(e.s);
    m.lastError = String(msg || "").slice(0, 220);
    saveMetaTo(e.s, m);
  }

  function scheduleAuto(ms) {
    try {
      const meta = loadMeta();
      if (!meta.auto || !meta.connectedAt || !meta.url) return;
      if (autoTimer) clearTimeout(autoTimer);
      autoTimer = setTimeout(function () {
        autoTimer = null;
        autoPush(realEnv(), 0);
      }, ms == null ? 3500 : ms);
    } catch (e) { /* noop */ }
  }

  function autoPush(e, burst) {
    const meta = loadMetaFrom(e.s);
    if (!meta.auto || !meta.connectedAt || !meta.url) return Promise.resolve({ skipped: true });
    /* Push only: never change this device's data during a quiz. */
    return syncConnected(meta, e, { apply: false }).then(afterAuto(e, burst));
  }
  function afterAuto(e, burst) {
    return function (r) {
      if (!r || r.ok === false) {
        const m = loadMetaFrom(e.s);
        m.lastError = (r && r.error) || "Could not reach the PC sync server.";
        if (r && r.kind === "code") m.connectedAt = 0;
        saveMetaTo(e.s, m);
        paintCard();
        return r;
      }
      paintCard();
      if (r.pendingPush && (burst || 0) < 3) scheduleAuto(700);
      return r;
    };
  }

  /* Reload the page to show new data from the PC, and confirm the load once the new page is ready. */
  function reloadWithNotice(e, msg) {
    try { e.loadedFlag(true); } catch (err) { /* noop */ }
    if (msg) toast(msg, { icon: "check" });
    e.reload();
  }
  function bootNotice(e) {
    if (!e.loadedFlag(false)) return false;
    toast("Loaded new data from the PC.", { icon: "check" });
    return true;
  }

  /* On app start: if connected, send changes and load newer data from the PC (then reload once). */
  function bootSync(e) {
    const meta = loadMetaFrom(e.s);
    if (!meta.auto || !meta.connectedAt || !meta.url) return Promise.resolve({ skipped: true });
    const hadFlag = e.bootFlag(false);
    const apply = !hadFlag && !e.sessionOpen();
    return syncConnected(meta, e, { apply: apply }).then(function (r) {
      if (!r.ok) {
        const m = loadMetaFrom(e.s);
        m.lastError = r.error || "Could not reach the PC sync server.";
        if (r.kind === "code") m.connectedAt = 0;
        saveMetaTo(e.s, m);
        paintCard();
        return r;
      }
      paintCard();
      if (r.applied > 0) {
        e.bootFlag(true);
        reloadWithNotice(e);
        return r;
      }
      if (r.pendingPush) scheduleAuto(700);
      return r;
    });
  }

  /* Load newer data from the PC now that no quiz or exam is open. Reload once if anything changed. */
  let loadInFlight = null;
  function loadFromPc(e) {
    if (loadInFlight) return loadInFlight;
    if (e.sessionOpen()) return Promise.resolve({ skipped: true, busy: true });
    const meta = loadMetaFrom(e.s);
    if (!meta.connectedAt || !meta.url) return Promise.resolve({ skipped: true });
    loadInFlight = syncConnected(meta, e, { apply: true }).then(function (r) {
      loadInFlight = null;
      if (!r.ok) {
        const m = loadMetaFrom(e.s);
        m.lastError = r.error || "Could not reach the PC sync server.";
        if (r.kind === "code") m.connectedAt = 0;
        saveMetaTo(e.s, m);
        paintCard();
        return r;
      }
      paintCard();
      if (r.applied > 0) {
        reloadWithNotice(e, "Synced with the PC. Reloading…");
        return r;
      }
      if (r.pendingPush) scheduleAuto(700);
      return r;
    }, function (err) {
      loadInFlight = null;
      throw err;
    });
    return loadInFlight;
  }

  /* How many sections on the PC are known to be waiting to load on this device. */
  function waitingFromPc() {
    try {
      const m = loadMeta();
      return isWaiting(m) ? Math.max(0, Math.round(Number(m.remoteReady) || 0)) : 0;
    } catch (e) { return 0; }
  }

  /* Called when a quiz or exam closes: load data from the PC that had to wait while it was open. */
  function onSessionClosed(over) {
    const e = realEnv(over);
    if (e.sessionOpen()) return Promise.resolve({ skipped: true, busy: true });
    const meta = loadMetaFrom(e.s);
    if (!meta.connectedAt || !meta.url) return Promise.resolve({ skipped: true });
    /* With automatic sync off, only finish a load that Sync now asked for during the quiz. */
    if (!meta.auto && !(meta.remoteReady > 0)) return Promise.resolve({ skipped: true });
    return loadFromPc(e);
  }

  function readInput(id) {
    try {
      const el = typeof document !== "undefined" ? document.getElementById(id) : null;
      return el && typeof el.value === "string" ? el.value : "";
    } catch (e) { return ""; }
  }

  const ACTIONS = {
    "pcs-connect": function () {
      const e = realEnv();
      const rawUrl = readInput("pcs-url") || loadMetaFrom(e.s).url || defaultUrl();
      const rawCode = readInput("pcs-code") || loadMetaFrom(e.s).code || "";
      connectFlow(rawUrl, rawCode, e);
    },
    "pcs-sync": function () {
      const e = realEnv();
      const meta = loadMetaFrom(e.s);
      if (!meta.connectedAt || !meta.url) { paintCard(); return; }
      const busy = e.sessionOpen();
      syncConnected(meta, e, { apply: !busy }).then(function (r) {
        if (!r.ok) {
          setErrorOnMeta(e, r.error);
          if (r.kind === "code") { const m = loadMetaFrom(e.s); m.connectedAt = 0; saveMetaTo(e.s, m); }
          paintCard();
          toast(r.error || "Could not sync with the PC.", { icon: "info" });
          return;
        }
        if (r.applied > 0) {
          paintCard();
          reloadWithNotice(e, "Synced with the PC. Reloading…");
          return;
        }
        paintCard();
        if (r.remote > 0) {
          if (e.sessionOpen()) {
            toast("New data is on the PC. It will load when the quiz or exam closes.", { icon: "info" });
            return;
          }
          /* The quiz closed while this sync was running: load the waiting data unless the close-load already did. */
          const m = loadMetaFrom(e.s);
          if (loadInFlight || m.remoteReady > 0 || hasPendingPush(localMap(e.s), m)) { loadFromPc(e); return; }
        }
        if (r.pendingPush) toast("Sent your changes to the PC.", { icon: "check" });
        else toast("Everything is up to date.", { icon: "check" });
      });
    },
    "pcs-disconnect": function () {
      const e = realEnv();
      const m = loadMetaFrom(e.s);
      m.connectedAt = 0;
      m.remoteReady = 0;
      m.lastError = "";
      m.serverName = "";
      saveMetaTo(e.s, m);
      pendingConnect = null;
      if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
      paintCard();
      toast("PC sync disconnected. Your data stays on this device and on the PC.", { icon: "info" });
    },
    "pcs-cancel": function () {
      pendingConnect = null;
      paintCard();
    },
    "pcs-use-pc": function () {
      const p = pendingConnect;
      if (!p) { paintCard(); return; }
      const e = realEnv();
      const m0 = loadMetaFrom(e.s);
      const device = { id: ensureDeviceId(m0), name: deviceName() };
      const res = applyAllFromPc(p.keys, m0, device, p.url, p.code, p.info, e);
      if (!res.ok) {
        setErrorOnMeta(e, res.error);
        pendingConnect = null;
        paintCard();
        toast(res.error || "Could not load the data from the PC.", { icon: "info" });
        return;
      }
      pendingConnect = null;
      paintCard();
      reloadWithNotice(e, "Loaded the data from the PC. Reloading…");
    },
    "pcs-use-local": function () {
      const p = pendingConnect;
      if (!p) { paintCard(); return; }
      const e = realEnv();
      const m0 = loadMetaFrom(e.s);
      const device = { id: ensureDeviceId(m0), name: deviceName() };
      pushAllLocal(p.url, p.code, device, p.keys, e).then(function (res) {
        if (!res.ok) {
          setErrorOnMeta(e, res.error);
          pendingConnect = null;
          paintCard();
          toast(res.error || "Could not save to the PC.", { icon: "info" });
          return;
        }
        connectMeta(loadMetaFrom(e.s), device, p.url, p.code, p.info, res.keys, e);
        pendingConnect = null;
        paintCard();
        toast("This device's data is now saved on the PC.", { icon: "check" });
      });
    }
  };

  function connectFlow(rawUrl, rawCode, e) {
    const m0 = loadMetaFrom(e.s);
    m0.lastError = "";
    saveMetaTo(e.s, m0);
    paintCard();
    return connectToServer(rawUrl, rawCode, e).then(function (r) {
      if (!r.ok) {
        paintCard();
        toast(r.error || "Could not connect to the PC.", { icon: "info" });
        return r;
      }
      if (r.mode === "choose") {
        pendingConnect = { url: r.url, code: r.code, info: r.info, keys: r.keys, summary: r.summary };
        paintCard();
        return r;
      }
      if (r.mode === "pulled") {
        paintCard();
        reloadWithNotice(e, "Connected. Loaded the data from the PC. Reloading…");
        return r;
      }
      if (r.mode === "pushed") {
        paintCard();
        toast("Connected. Your data is now saved on this PC.", { icon: "check" });
        return r;
      }
      paintCard();
      if (r.applied > 0) reloadWithNotice(e, "Connected. Loaded new data from the PC. Reloading…");
      else toast("Connected to the PC.", { icon: "check" });
      return r;
    });
  }

  /* ---------- DOM listeners (own elements only) ---------- */
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("change", function (ev) {
      const el = ev.target;
      if (!el || el.id !== "pcs-auto") return;
      try {
        const m = loadMeta();
        m.auto = !!el.checked;
        saveMeta(m);
        if (m.auto && m.connectedAt) scheduleAuto(600);
      } catch (err) { /* noop */ }
    });
  }

  /* ---------- registration ---------- */
  installTracker();
  trackerEnabled = true;
  Plus.registerActions(ACTIONS);
  Plus.onAfterRender(function (route) {
    if (route === "backup") paintCard();
  });
  Plus.onBoot(function () {
    try {
      setTimeout(function () {
        const env = realEnv();
        bootNotice(env);
        bootSync(env);
      }, 900);
    } catch (e) { /* noop */ }
  });

  /* ---------- public API + test hooks ---------- */
  window.RevoraPcSync = {
    onSessionClosed: onSessionClosed,
    waitingFromPc: waitingFromPc,
    _test: {
      META_KEY: META_KEY, DEFAULT_URL: DEFAULT_URL, DEFAULT_PORT: DEFAULT_PORT, BOOT_FLAG: BOOT_FLAG, LOADED_FLAG: LOADED_FLAG, LABELS: LABELS,
      keyAllowed: keyAllowed, dataKeys: dataKeys, localMap: localMap, defaultMeta: defaultMeta, sanitizeMeta: sanitizeMeta,
      sanitizeUrl: sanitizeUrl, loadMeta: loadMeta, saveMeta: saveMeta, loadMetaFrom: loadMetaFrom, saveMetaTo: saveMetaTo,
      computeChanges: computeChanges, cleanServerKeys: cleanServerKeys, serverBase: serverBase, countRemoteDiffs: countRemoteDiffs,
      hasPendingPush: hasPendingPush, applyRemoteToStore: applyRemoteToStore, statsFor: statsFor, summarise: summarise,
      hasMeaningfulData: hasMeaningfulData, planConnect: planConnect, deviceName: deviceName, ensureDeviceId: ensureDeviceId,
      probeServer: probeServer, postSync: postSync, syncConnected: syncConnected, pushAllLocal: pushAllLocal,
      connectToServer: connectToServer, applyAllFromPc: applyAllFromPc, connectMeta: connectMeta,
      bootSync: bootSync, autoPush: autoPush, onSessionClosed: onSessionClosed, loadFromPc: loadFromPc, bootNotice: bootNotice, waitingFromPc: waitingFromPc, connectFlow: connectFlow, realEnv: realEnv,
      renderCardHTML: renderCardHTML, paintCard: paintCard, defaultUrl: defaultUrl, entriesHTML: entriesHTML,
      ACTIONS: ACTIONS, installTracker: installTracker,
      getPending: function () { return pendingConnect; },
      setPending: function (p) { pendingConnect = p || null; },
      setSameOrigin: function (v) { sameOriginServer = v || ""; },
      syncPageOrigin: syncPageOrigin, pageServerOrigin: pageServerOrigin,
      setAutoTimer: function (fn) { autoTimer = fn; },
      getAutoTimer: function () { return autoTimer; },
      clearAuto: function () { if (autoTimer) { try { clearTimeout(autoTimer); } catch (e) { /* noop */ } autoTimer = null; } },
      setClock: function (fn) { clockFn = typeof fn === "function" ? fn : null; }
    }
  };
})();
