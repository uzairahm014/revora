#!/usr/bin/env node
/* Node checks for Revora preferences + accessibility centre logic (no browser). */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");

let failures = 0;
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) {
    failures += 1;
    console.error(`FAIL ${name}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
  } else {
    console.log(`ok   ${name}`);
  }
}

/* ---------- minimal browser stubs ---------- */
const store = new Map();
const classes = new Map();
const styles = new Map();
const dataset = {};
let prefersDark = false;
globalThis.window = globalThis;
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => { store.set(k, String(v)); },
  removeItem: (k) => { store.delete(k); }
};
globalThis.matchMedia = (query) => ({
  get matches() { return query.includes("dark") ? prefersDark : false; },
  addEventListener() {},
  addListener() {}
});
globalThis.document = {
  documentElement: {
    dataset,
    style: { setProperty(k, v) { styles.set(k, String(v)); } },
    classList: {
      toggle(n, on) { const next = on === undefined ? !classes.get(n) : !!on; classes.set(n, next); return next; },
      contains(n) { return !!classes.get(n); }
    }
  },
  body: { appendChild() {} },
  createElement() { return { id: "", style: { setProperty() {} }, setAttribute() {}, classList: { add() {}, remove() {}, toggle() {} } }; },
  getElementById() { return null; },
  querySelector() { return null; },
  querySelectorAll() { return []; },
  addEventListener() {}
};

/* Plus registry stub so prefs.js and access.js can register themselves. */
const registered = { views: {}, actions: {}, nav: [], afterRender: [], apply: [] };
globalThis.RevoraPlus = {
  registerView(route, title, fn) { registered.views[route] = { title, fn }; },
  registerActions(map) { Object.assign(registered.actions, map); },
  registerNav(items) { registered.nav.push(...items); },
  onAfterRender(fn) { registered.afterRender.push(fn); },
  onApply(fn) { registered.apply.push(fn); }
};
globalThis.RevoraUI = {
  icon: () => "",
  esc: (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"),
  $: () => null,
  $$: () => [],
  isModalOpen: () => false,
  closeModal() {},
  confirmDialog() {},
  toast() {}
};

function load(file) {
  const full = path.join(jsDir, file);
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}

let loadError = null;
try { load("prefs.js"); } catch (err) { loadError = err; }
check("prefs.js loads without a DOM", loadError, null);
const P = globalThis.RevoraPrefs;
check("RevoraPrefs global exists", !!P, true);
check("prefs registers an apply hook", registered.apply.length >= 1, true);

/* ---------- defaults ---------- */
const d = P.get();
check("default theme is system", d.theme, "system");
check("default accent is lime", d.accent, "lime");
check("default font scale is 100", d.fontScale, 100);
check("default extra time is 0", [d.extraTime, P.extraTimeFactor()], [0, 1]);
check("default break reminders on", d.breakReminders, true);
check("get returns a copy", (() => { const a = P.get(); a.theme = "dark"; return P.get().theme; })(), "system");

/* ---------- theme resolution ---------- */
check("resolveTheme system + dark device", P.resolveTheme("system", true), "dark");
check("resolveTheme system + light device", P.resolveTheme("system", false), "light");
check("resolveTheme light overrides dark device", P.resolveTheme("light", true), "light");
check("resolveTheme dark overrides light device", P.resolveTheme("dark", false), "dark");
check("apply follows device when system (dark)", (() => { prefersDark = true; P.apply(); return dataset.theme; })(), "dark");
check("apply follows device when system (light)", (() => { prefersDark = false; P.apply(); return dataset.theme; })(), "light");

/* ---------- set + sanitising + persistence ---------- */
P.set({ theme: "dark", accent: "sky", overlay: "blue", fontScale: 999, lineSpacing: 5, letterSpacing: -1, readingSpeed: 0.1, extraTime: 33, easyRead: true, dyslexia: true, ruler: true, highContrast: true, reduceClutter: true, simplify: true, focusMode: true, tts: 1 });
let c = P.get();
check("theme applied to dataset", dataset.theme, "dark");
check("accent applied to dataset", dataset.accent, "sky");
check("overlay applied to dataset", dataset.overlay, "blue");
check("fontScale clamped to 150", c.fontScale, 150);
check("lineSpacing clamped to 2.2", c.lineSpacing, 2.2);
check("letterSpacing clamped to 0", c.letterSpacing, 0);
check("readingSpeed clamped to 0.6", c.readingSpeed, 0.6);
check("invalid extraTime keeps previous value (0)", c.extraTime, 0);
check("booleans coerced", [c.easyRead, c.tts], [true, true]);
check("invalid theme/accent ignored", (() => { P.set({ theme: "neon", accent: "gold" }); const x = P.get(); return [x.theme, x.accent]; })(), ["dark", "sky"]);
check("fontScale rounds to nearest 5", (() => { P.set({ fontScale: 112 }); return P.get().fontScale; })(), 110);
check("css var --fs-scale set", styles.get("--fs-scale"), "1.1");
check("css var --a11y-line set", styles.get("--a11y-line"), "2.2");
check("css var --a11y-letter set", styles.get("--a11y-letter"), "0em");
check("classes toggled on", ["a11y-easyread", "a11y-dyslexia", "a11y-ruler", "a11y-contrast", "a11y-clutter", "a11y-simplify", "a11y-focus", "a11y-spacing"].map((k) => !!classes.get(k)), [true, true, true, true, true, true, true, true]);
check("prefs saved to localStorage", (() => { const saved = JSON.parse(store.get(P.KEY)); return [saved.theme, saved.accent, saved.fontScale]; })(), ["dark", "sky", 110]);

/* ---------- extra time ---------- */
check("extraTimeFactor 0 / 25 / 50", [P._test.extraTimeFactor(0), P._test.extraTimeFactor(25), P._test.extraTimeFactor(50)], [1, 1.25, 1.5]);
P.set({ extraTime: 25 });
check("extraTime 25 gives 1.25", P.extraTimeFactor(), 1.25);
P.set({ extraTime: 50 });
check("extraTime 50 gives 1.5", [P.extraTimeFactor(), dataset.extraTime], [1.5, "50"]);
P.set({ extraTime: 12 });
check("invalid extra time ignored (stays 50)", P.get().extraTime, 50);

/* ---------- subscribe ---------- */
let calls = 0;
let lastSnapshot = null;
const unsub = P.subscribe((snap) => { calls += 1; lastSnapshot = snap; });
P.set({ readingSpeed: 1.4 });
check("subscriber called once", calls, 1);
check("subscriber gets snapshot", lastSnapshot && lastSnapshot.readingSpeed, 1.4);
unsub();
P.set({ readingSpeed: 1 });
check("unsubscribe stops calls", calls, 1);

/* ---------- speech guards ---------- */
check("speak returns false without speechSynthesis", P.speak("hello"), false);
check("stopSpeaking is safe without speechSynthesis", (() => { try { P.stopSpeaking(); return "ok"; } catch (e) { return "threw"; } })(), "ok");
check("speechSupported false in Node", P.speechSupported(), false);
check("sttSupported false in Node", P.sttSupported(), false);

/* ---------- reset ---------- */
check("spacing class off at defaults", (() => { P.set({ lineSpacing: 1.5, letterSpacing: 0 }); return !!classes.get("a11y-spacing"); })(), false);
P.set({ theme: "light", accent: "coral", easyRead: true, extraTime: 25 });
P.reset();
c = P.get();
check("reset restores defaults", [c.theme, c.accent, c.easyRead, c.extraTime, c.fontScale], ["system", "lime", false, 0, 100]);
check("reset re-applies dataset", [dataset.theme, dataset.accent, dataset.overlay], ["light", "lime", "none"]);

/* ---------- access.js: registrations, render output, pure helpers ---------- */
loadError = null;
try { load("access.js"); } catch (err) { loadError = err; }
check("access.js loads", loadError, null);
check("access view registered", Object.keys(registered.views), ["access"]);
check("access nav registered once", registered.nav.length === 1 && registered.nav[0].route === "access", true);
check("access actions registered", ["open-access", "pk-toggle", "pk-theme", "pk-accent", "pk-overlay", "pk-extra", "pk-voice-test", "pk-reset", "pk-core-motion"].every((k) => typeof registered.actions[k] === "function"), true);

const A = globalThis.RevoraAccess;
check("activeCount at defaults is 0", A._test.activeCount(P.get()), 0);
check("formatRange output", [A._test.formatRange("fontScale", 125), A._test.formatRange("lineSpacing", 1.8), A._test.formatRange("letterSpacing", 0.04), A._test.formatRange("readingSpeed", 1.2)], ["125%", "1.8×", "0.04em", "1.2×"]);
P.set({ easyRead: true, fontScale: 120, theme: "dark", extraTime: 25 });
check("activeCount counts changes", A._test.activeCount(P.get()), 4);
P.reset();

const html = registered.views.access.fn({});
check("view root present", html.includes('id="pk-root"'), true);
check("all toggle keys in view", ["easyRead", "dyslexia", "ruler", "highContrast", "reduceClutter", "simplify", "tts", "stt", "focusMode"].every((k) => html.includes('data-pk-toggle="' + k + '"')), true);
check("all sliders in view", ["fontScale", "lineSpacing", "letterSpacing", "readingSpeed"].every((k) => html.includes('data-pk-range="' + k + '"') && html.includes('id="pk-out-' + k + '"')), true);
check("theme, accent, overlay, extra choices in view", ["pk-theme", "pk-accent", "pk-overlay", "pk-extra"].every((a) => html.includes('data-action="' + a + '"')), true);
check("core reduce-motion toggle in view", html.includes("data-pk-core-motion"), true);
check("reset and voice buttons in view", html.includes('data-action="pk-reset"') && html.includes('data-action="pk-voice-test"'), true);
check("honest unsupported state for voice in Node", html.includes("Not supported in this browser."), true);
check("free-for-everyone statement present", html.includes("never locked behind a paid plan"), true);
check("escaped output has no raw script tags", /<script/i.test(html), false);

/* toggle action flips a pref and syncControls tolerates a missing root */
registered.actions["pk-toggle"]({ key: "dyslexia" }, null, null);
check("pk-toggle flips dyslexia on", P.get().dyslexia, true);
registered.actions["pk-toggle"]({ key: "notAKey" }, null, null);
check("pk-toggle ignores unknown keys", P.get().dyslexia, true);
registered.actions["pk-theme"]({ value: "dark" }, null, null);
check("pk-theme action applies", [P.get().theme, dataset.theme], ["dark", "dark"]);
registered.actions["pk-accent"]({ value: "mint" }, null, null);
check("pk-accent action applies", [P.get().accent, dataset.accent], ["mint", "mint"]);
registered.actions["pk-extra"]({ value: "25" }, null, null);
check("pk-extra action applies", [P.get().extraTime, P.extraTimeFactor()], [25, 1.25]);
check("syncControls safe without root", (() => { try { A.syncControls(); return "ok"; } catch (e) { return "threw"; } })(), "ok");
registered.actions["open-access"]({}, null, null);
check("open-access without app does not throw", true, true);

if (failures) {
  console.error(`\n${failures} access check(s) failed.`);
  process.exit(1);
}
console.log("\nAll access checks passed.");
