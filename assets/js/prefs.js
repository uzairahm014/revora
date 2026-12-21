/* Revora preferences: theme, accent colour and accessibility / reading support. */
(function () {
  "use strict";

  const KEY = "revora_prefs_v1";
  const DEFAULTS = Object.freeze({
    theme: "system",
    accent: "lime",
    fontScale: 100,
    easyRead: false,
    dyslexia: false,
    lineSpacing: 1.5,
    letterSpacing: 0,
    ruler: false,
    overlay: "none",
    highContrast: false,
    reduceClutter: false,
    extraTime: 0,
    simplify: false,
    tts: false,
    stt: false,
    focusMode: false,
    breakReminders: true,
    readingSpeed: 1
  });
  const THEMES = ["system", "light", "dark"];
  const ACCENTS = ["lime", "sky", "coral", "amber", "lilac", "mint", "rose"];
  const OVERLAYS = ["none", "cream", "blue", "rose", "mint"];
  const EXTRA_TIMES = [0, 25, 50];
  const BOOL_KEYS = ["easyRead", "dyslexia", "ruler", "highContrast", "reduceClutter", "simplify", "tts", "stt", "focusMode", "breakReminders"];

  const listeners = [];
  let current = load();
  let rulerReady = false;

  function clampNumber(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function sanitize(patch, base) {
    const out = Object.assign({}, base);
    if (!patch || typeof patch !== "object") return out;
    if ("theme" in patch) out.theme = THEMES.includes(patch.theme) ? patch.theme : out.theme;
    if ("accent" in patch) out.accent = ACCENTS.includes(patch.accent) ? patch.accent : out.accent;
    if ("overlay" in patch) out.overlay = OVERLAYS.includes(patch.overlay) ? patch.overlay : out.overlay;
    if ("fontScale" in patch) out.fontScale = Math.round(clampNumber(patch.fontScale, 90, 150, out.fontScale) / 5) * 5;
    if ("lineSpacing" in patch) out.lineSpacing = Math.round(clampNumber(patch.lineSpacing, 1.3, 2.2, out.lineSpacing) * 10) / 10;
    if ("letterSpacing" in patch) out.letterSpacing = Math.round(clampNumber(patch.letterSpacing, 0, 0.12, out.letterSpacing) * 100) / 100;
    if ("readingSpeed" in patch) out.readingSpeed = Math.round(clampNumber(patch.readingSpeed, 0.6, 1.6, out.readingSpeed) * 10) / 10;
    if ("extraTime" in patch) {
      const n = Number(patch.extraTime);
      out.extraTime = EXTRA_TIMES.includes(n) ? n : out.extraTime;
    }
    BOOL_KEYS.forEach(function (k) { if (k in patch) out[k] = !!patch[k]; });
    return out;
  }

  function load() {
    try {
      const raw = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
      if (raw) return sanitize(JSON.parse(raw), Object.assign({}, DEFAULTS));
    } catch (e) { /* storage can be blocked: use defaults */ }
    return Object.assign({}, DEFAULTS);
  }

  function save(p) {
    try {
      if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(p));
    } catch (e) { /* storage full or blocked: keep the in-memory copy */ }
  }

  function get() { return Object.assign({}, current); }

  function resolveTheme(theme, prefersDark) {
    if (theme === "dark") return "dark";
    if (theme === "light") return "light";
    return prefersDark ? "dark" : "light";
  }

  function extraTimeFactor(extra) {
    const pct = extra === undefined ? current.extraTime : Number(extra);
    return 1 + (EXTRA_TIMES.includes(pct) ? pct : 0) / 100;
  }

  function systemPrefersDark() {
    try {
      return !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    } catch (e) { return false; }
  }

  function setupRuler() {
    if (rulerReady || typeof document === "undefined" || !document.body) return;
    rulerReady = true;
    try {
      let el = document.getElementById ? document.getElementById("a11y-ruler") : null;
      if (!el && document.createElement) {
        el = document.createElement("div");
        el.id = "a11y-ruler";
        el.setAttribute("aria-hidden", "true");
        document.body.appendChild(el);
      }
      const move = function (e) {
        if (!current.ruler) return;
        const target = document.getElementById ? document.getElementById("a11y-ruler") : null;
        if (target && target.style && target.style.setProperty) {
          const y = Math.max(0, Math.round((e.clientY || 0) - 24));
          target.style.setProperty("--ruler-y", y + "px");
        }
      };
      if (document.addEventListener) {
        document.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("mousemove", move, { passive: true });
      }
    } catch (e) { /* ruler is optional */ }
  }

  function apply() {
    const doc = typeof document !== "undefined" ? document : null;
    if (!doc || !doc.documentElement) return get();
    const root = doc.documentElement;
    const resolved = resolveTheme(current.theme, systemPrefersDark());
    try {
      root.dataset.theme = resolved;
      root.dataset.accent = current.accent;
      root.dataset.overlay = current.overlay;
      root.dataset.extraTime = String(current.extraTime);
      if (root.style && root.style.setProperty) {
        root.style.setProperty("--fs-scale", String(current.fontScale / 100));
        root.style.setProperty("--a11y-line", String(current.lineSpacing));
        root.style.setProperty("--a11y-letter", current.letterSpacing + "em");
        root.style.setProperty("--read-speed", String(current.readingSpeed));
      }
      if (root.classList) {
        root.classList.toggle("a11y-easyread", !!current.easyRead);
        root.classList.toggle("a11y-dyslexia", !!current.dyslexia);
        root.classList.toggle("a11y-ruler", !!current.ruler);
        root.classList.toggle("a11y-contrast", !!current.highContrast);
        root.classList.toggle("a11y-clutter", !!current.reduceClutter);
        root.classList.toggle("a11y-simplify", !!current.simplify);
        root.classList.toggle("a11y-focus", !!current.focusMode);
        root.classList.toggle("a11y-spacing", current.lineSpacing !== DEFAULTS.lineSpacing || current.letterSpacing !== DEFAULTS.letterSpacing);
      }
      const meta = doc.querySelector ? doc.querySelector('meta[name="theme-color"]') : null;
      if (meta) meta.setAttribute("content", resolved === "dark" ? "#0f1411" : "#f5f2e9");
    } catch (e) { /* apply what we can */ }
    if (current.ruler) setupRuler();
    return get();
  }

  function notify() {
    const snapshot = get();
    listeners.slice().forEach(function (fn) {
      try { fn(snapshot); } catch (e) { if (typeof console !== "undefined") console.error("RevoraPrefs listener:", e); }
    });
  }

  function set(patch) {
    current = sanitize(patch, current);
    save(current);
    apply();
    notify();
    return get();
  }

  function reset() { return set(Object.assign({}, DEFAULTS)); }

  function subscribe(fn) {
    if (typeof fn !== "function") return function () {};
    listeners.push(fn);
    return function () {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  function speechSupported() {
    return typeof window !== "undefined" && !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function";
  }

  function sttSupported() {
    return typeof window !== "undefined" && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function speak(text) {
    try {
      if (!speechSupported()) return false;
      const clean = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
      if (!clean) return false;
      window.speechSynthesis.cancel();
      const u = new window.SpeechSynthesisUtterance(clean.slice(0, 4000));
      u.lang = "en-GB";
      u.rate = clampNumber(current.readingSpeed, 0.6, 1.6, 1);
      u.pitch = 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function stopSpeaking() {
    try { if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
  }

  /* Follow the device theme while the learner keeps "Device" selected. */
  try {
    if (typeof window !== "undefined" && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = function () { if (current.theme === "system") apply(); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  } catch (e) { /* optional */ }

  apply();
  if (typeof window !== "undefined" && window.RevoraPlus && typeof window.RevoraPlus.onApply === "function") {
    window.RevoraPlus.onApply(function () { apply(); });
  }

  window.RevoraPrefs = {
    KEY, DEFAULTS, THEMES, ACCENTS, OVERLAYS, EXTRA_TIMES,
    get, set, reset, apply, subscribe, extraTimeFactor,
    speak, stopSpeaking, speechSupported, sttSupported, resolveTheme,
    _test: { DEFAULTS, sanitize, resolveTheme, extraTimeFactor, clampNumber }
  };
})();
