#!/usr/bin/env node
/* Check the Revora Backup & sync logic without a browser. Usage: node scripts/check-backup.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");

globalThis.window = globalThis;
function makeStorage() {
  const map = new Map();
  return {
    map,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(String(k), String(v)); },
    removeItem: (k) => { map.delete(k); },
    key: (i) => { const keys = Array.from(map.keys()); return i >= 0 && i < keys.length ? keys[i] : null; },
    get length() { return map.size; }
  };
}
let backing = makeStorage();
globalThis.localStorage = {
  getItem: (k) => backing.getItem(k),
  setItem: (k, v) => backing.setItem(k, v),
  removeItem: (k) => backing.removeItem(k),
  key: (i) => backing.key(i),
  get length() { return backing.length; }
};
function resetStorage() { backing = makeStorage(); return backing; }
function load(file) {
  const full = path.join(jsDir, file);
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}

/* Registry / UI stubs. */
const reg = { views: {}, actions: {}, nav: [], afterRender: [], reset: [] };
globalThis.RevoraPlus = {
  registerView(route, title, fn) { reg.views[route] = { title, fn }; },
  registerActions(map) { Object.assign(reg.actions, map); },
  registerNav(items) { items.forEach((i) => reg.nav.push(i)); },
  onBoot() {}, onApply() {},
  onAfterRender(fn) { reg.afterRender.push(fn); },
  onReset(fn) { reg.reset.push(fn); },
  onChrome() {}, safe(fn, fb) { try { return fn(); } catch (e) { return fb; } }
};
let modal = null;
const toasts = [];
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
globalThis.RevoraUI = {
  esc, icon: (n, s) => `<svg data-ic="${n}" width="${s || 18}"></svg>`, plural: (n, one, many) => (n === 1 ? one : (many || one + "s")),
  toast: (m) => toasts.push(m),
  openModal: (o) => { modal = o; }, closeModal: () => { modal = null; },
  confirmDialog: (o) => { modal = { confirm: o }; }, isModalOpen: () => !!modal, $: () => null, $$: () => []
};
let refreshCount = 0;
globalThis.RevoraApp = {
  route: { name: "backup", params: {} },
  refresh: () => { refreshCount += 1; },
  go: () => {}
};
const statusEl = { textContent: "", isError: false, classList: { toggle(cls, on) { statusEl.isError = !!on; } } };
function fakeEl(tag) { return { tagName: tag, style: {}, value: "", setAttribute() {}, select() {}, click() {}, href: "", download: "" }; }
globalThis.document = {
  addEventListener() {}, removeEventListener() {}, hidden: false,
  getElementById: (id) => (id === "bk-status" ? statusEl : null), querySelector: () => null, querySelectorAll: () => [],
  createElement: fakeEl, body: { appendChild() {}, removeChild() {} }, execCommand: () => false
};

load("backup.js");
const B = globalThis.RevoraBackup && globalThis.RevoraBackup._test;
if (!B) { console.error("RevoraBackup._test is missing"); process.exit(1); }

let passed = 0, failed = 0;
function ok(name, cond, extra) {
  if (cond) { passed += 1; console.log("ok   " + name); }
  else { failed += 1; console.log("FAIL " + name + (extra !== undefined ? " -> " + JSON.stringify(extra) : "")); }
}
function eq(name, actual, expected) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  ok(name, a === e, a === e ? undefined : { actual: a, expected: e });
}
function seedData() {
  backing.setItem("revora_state_v1", JSON.stringify({ version: 1, xp: 1240, sessions: [{ id: "s1" }, { id: "s2" }], topics: {} }));
  backing.setItem("revora_flashcards_v1", JSON.stringify({ version: 1, decks: [{ id: "d1", name: "Biology", cards: [{ front: "a", back: "b" }, { front: "c", back: "d" }] }, { id: "d2", name: "French", cards: [{ front: "e", back: "f" }] }] }));
  backing.setItem("revora_plan_v1", JSON.stringify({ exams: [{ id: "e1" }], tasks: [{ id: "t1" }, { id: "t2" }, { id: "t3" }] }));
  backing.setItem("revora_tools_v1", JSON.stringify({ notes: [{ id: "n1", title: "Cells" }], focus: {} }));
  backing.setItem("revora_advanced_v1", JSON.stringify({ progress: {}, certificates: [{ id: "c1" }] }));
  backing.setItem("revora_teach_v1", JSON.stringify({ plans: [{ id: "p1" }, { id: "p2" }], assessments: [{ id: "a1" }], klass: { name: "9B", students: ["Alex", "Sam", "Jo"] } }));
  backing.setItem("revora_prefs_v1", JSON.stringify({ theme: "dark" }));
  backing.setItem("aurora_state_v1", JSON.stringify({ xp: 999 }));
}

/* ---------- 1. keys ---------- */
ok("keyAllowed accepts Revora keys", B.keyAllowed("revora_state_v1") && B.keyAllowed("revora_teach_v1") && B.keyAllowed("revora_custom_2_v1"));
ok("keyAllowed rejects other keys", !B.keyAllowed("aurora_state_v1") && !B.keyAllowed("revora_state") && !B.keyAllowed("revora_state_v1x") && !B.keyAllowed("REVORA_STATE_V1") && !B.keyAllowed("revora__V1") && !B.keyAllowed("__proto__") && !B.keyAllowed(null) && !B.keyAllowed(5));
ok("keyAllowed rejects long keys", !B.keyAllowed("revora_" + "a".repeat(80) + "_v1"));

/* ---------- 2. scan + collect ---------- */
resetStorage();
seedData();
backing.setItem("revora_guides_v1", JSON.stringify({ tab: "guide" }));
backing.setItem("revora_custom_v1", "{\"x\":1}");
const keys = B.dataKeys();
ok("dataKeys finds known and custom Revora keys", keys.includes("revora_state_v1") && keys.includes("revora_guides_v1") && keys.includes("revora_custom_v1"), keys);
ok("dataKeys ignores unrelated keys", !keys.includes("aurora_state_v1"));
eq("dataKeys is sorted", keys, keys.slice().sort());
const collected = B.collectData();
eq("collectData parses progress", collected.revora_state_v1.xp, 1240);
eq("collectData parses custom key", collected.revora_custom_v1, { x: 1 });
ok("collectData skips missing keys", !("revora_notify_v1" in collected));
backing.setItem("revora_tools_v1", "{not json");
eq("collectData keeps raw strings for non-JSON values", B.collectData().revora_tools_v1, "{not json");
seedData();

/* ---------- 3. build + parse ---------- */
const NOW = Date.UTC(2026, 11, 21, 12, 0, 0);
const built = B.buildBackup({ revora_state_v1: { xp: 5 } }, NOW);
eq("buildBackup shape", built, { app: "revora", format: "revora-backup", version: 1, exportedAt: "2026-12-21T12:00:00.000Z", data: { revora_state_v1: { xp: 5 } } });
eq("buildBackup tolerates missing data", B.buildBackup(null, NOW).data, {});
const text = JSON.stringify(built, null, 2);
const parsed = B.parseBackup(text);
ok("parseBackup accepts its own backup", parsed.ok && parsed.keys.length === 1 && parsed.data.revora_state_v1.xp === 5, parsed.error);
eq("parseBackup keeps exportedAt", parsed.exportedAt, "2026-12-21T12:00:00.000Z");
ok("parseBackup rejects empty text", !B.parseBackup("").ok && !B.parseBackup("   ").ok && !B.parseBackup(null).ok);
ok("parseBackup rejects broken JSON", !B.parseBackup("{nope").ok);
ok("parseBackup rejects other JSON", !B.parseBackup("{\"hello\":\"world\"}").ok && !B.parseBackup("[1,2,3]").ok);
ok("parseBackup rejects wrong format", !B.parseBackup(JSON.stringify({ format: "other", data: { revora_state_v1: {} } })).ok);
ok("parseBackup rejects missing data", !B.parseBackup(JSON.stringify({ format: "revora-backup" })).ok);
ok("parseBackup rejects too few keys", !B.parseBackup(JSON.stringify({ format: "revora-backup", data: { evil: 1, "aurora_state_v1": 2 } })).ok);
ok("parseBackup rejects oversize text", !B.parseBackup("x".repeat(B.MAX_BYTES + 1)).ok);
const mixed = B.parseBackup(JSON.stringify({ format: "revora-backup", exportedAt: 42, data: { revora_state_v1: { xp: 1 }, "bad key": { a: 1 }, "__proto__": { polluted: true }, revora_plan_v1: null, revora_tools_v1: { notes: [] } } }));
ok("parseBackup skips bad keys and bad values", mixed.ok && mixed.keys.sort().join(",") === "revora_state_v1,revora_tools_v1", mixed.keys);
ok("parseBackup ignores non-string exportedAt", mixed.exportedAt === "");

/* ---------- 4. apply + round trip ---------- */
resetStorage();
seedData();
const source = B.collectData();
const exported = JSON.stringify(B.buildBackup(source, NOW));
resetStorage();
backing.setItem("revora_state_v1", JSON.stringify({ xp: 1 }));
backing.setItem("revora_guides_v1", JSON.stringify({ stale: true }));
backing.setItem("not_revora", JSON.stringify({ x: 1 }));
const fresh = B.parseBackup(exported);
const applied = B.applyBackup(fresh, null, 1234567890);
ok("applyBackup succeeds", applied.ok && applied.written === fresh.keys.length, applied.error);
ok("applyBackup replaces old data", JSON.parse(backing.getItem("revora_state_v1")).xp === 1240 && JSON.parse(backing.getItem("revora_teach_v1")).plans.length === 2);
ok("applyBackup removes keys missing from the backup", backing.getItem("revora_guides_v1") === null);
ok("applyBackup leaves unrelated keys alone", backing.getItem("not_revora") !== null);
eq("applyBackup sets lastRestoreAt", B.loadMeta().lastRestoreAt, 1234567890);
const after = B.collectData();
let same = true;
Object.keys(source).sort().forEach((k) => {
  if (k === B.KEY) return;
  if (JSON.stringify(after[k]) !== JSON.stringify(source[k])) same = false;
});
ok("round trip keeps every section", same);
ok("applyBackup rejects an invalid backup", !B.applyBackup({ ok: false, error: "bad" }, null, NOW).ok && !B.applyBackup(null, null, NOW).ok);
eq("applyBackup error text", B.applyBackup({ ok: false, error: "bad" }, null, NOW).error, "bad");
const broken = { ok: true, data: { revora_state_v1: { xp: 2 } }, keys: ["revora_state_v1"] };
const failing = { length: 0, key: () => null, getItem: () => null, removeItem() {}, setItem() { throw new Error("full"); } };
ok("applyBackup reports storage errors", B.applyBackup(broken, failing, NOW).ok === false);

/* raw string values survive a round trip */
resetStorage();
backing.setItem("revora_prefs_v1", "plain-text-value");
const rawRound = B.applyBackup(B.parseBackup(JSON.stringify(B.buildBackup(B.collectData(), NOW))), null, NOW);
ok("raw string values are restored as-is", rawRound.ok && backing.getItem("revora_prefs_v1") === "plain-text-value", backing.getItem("revora_prefs_v1"));

/* ---------- 5. summaries ---------- */
resetStorage();
seedData();
const sum = B.summariseData(B.collectData());
const byKey = {};
sum.forEach((e) => { byKey[e.key] = e; });
ok("summary lists progress", byKey.revora_state_v1.label === "Progress and XP" && byKey.revora_state_v1.detail.includes("1240 XP") && byKey.revora_state_v1.detail.includes("2 sessions"), byKey.revora_state_v1);
ok("summary lists flashcards", byKey.revora_flashcards_v1.detail === "2 decks · 3 cards", byKey.revora_flashcards_v1);
ok("summary lists timetable", byKey.revora_plan_v1.detail === "1 exam · 3 tasks", byKey.revora_plan_v1);
ok("summary lists study tools", byKey.revora_tools_v1.detail === "1 note", byKey.revora_tools_v1);
ok("summary lists advanced learning", byKey.revora_advanced_v1.detail === "1 certificate", byKey.revora_advanced_v1);
ok("summary lists Teacher Hub", byKey.revora_teach_v1.detail === "2 plans · 3 class names · 1 assessment", byKey.revora_teach_v1);
ok("summary lists preferences", byKey.revora_prefs_v1 && byKey.revora_prefs_v1.label === "Accessibility and appearance");
ok("summary handles raw JSON strings", B.summariseData({ revora_state_v1: "{\"xp\":7,\"sessions\":[]}" })[0].detail === "7 XP");
eq("summary of nothing", B.summariseData({}), []);
eq("summary tolerates null", B.summariseData(null), []);
const unknown = B.summariseData({ revora_mystery_v1: { a: 1 } });
eq("unknown Revora key is still listed", unknown[0].label, "revora_mystery_v1");

resetStorage();
seedData();
const ds = B.deviceSummary();
eq("deviceSummary section count", ds.sections, 7);
ok("deviceSummary reports bytes", ds.bytes > 100 && ds.entries.length === 7, { bytes: ds.bytes, entries: ds.entries.length });
resetStorage();
eq("deviceSummary of empty storage", B.deviceSummary().sections, 0);

/* ---------- 6. formatting ---------- */
eq("formatBytes bytes", B.formatBytes(512), "512 B");
eq("formatBytes KB", B.formatBytes(2048), "2 KB");
eq("formatBytes MB", B.formatBytes(1572864), "1.5 MB");
eq("formatBytes zero", B.formatBytes(0), "0 B");
eq("dateStamp", B.dateStamp(new Date(2026, 11, 5)), "2026-12-05");
eq("whenText never", B.whenText(0), "Never");
eq("whenText empty", B.whenText(null), "Never");
ok("whenText gives a date", /2026/.test(B.whenText(NOW)));

/* ---------- 7. meta ---------- */
resetStorage();
eq("default meta", B.defaultMeta(), { lastBackupAt: 0, lastRestoreAt: 0 });
eq("sanitize meta", B.sanitizeMeta({ lastBackupAt: -5, lastRestoreAt: "abc" }), { lastBackupAt: 0, lastRestoreAt: 0 });
eq("sanitize meta keeps numbers", B.sanitizeMeta({ lastBackupAt: 100, lastRestoreAt: 200 }), { lastBackupAt: 100, lastRestoreAt: 200 });
B.clearMeta();
B.saveMeta({ lastBackupAt: 111, lastRestoreAt: 222 });
eq("save/load meta round trip", B.loadMeta(), { lastBackupAt: 111, lastRestoreAt: 222 });

/* ---------- 8. render ---------- */
resetStorage();
let html = B.renderBackup();
ok("backup page renders root", html.includes('id="bk-root"') && html.includes("page-backup"));
ok("download section renders", html.includes("Download a backup") && html.includes('data-action="bk-download"') && html.includes('data-action="bk-copy"'));
ok("restore section renders", html.includes("Restore on this device") && html.includes('data-action="bk-choose"') && html.includes('id="bk-file"'));
ok("empty state shows for no data", html.includes("Nothing is saved on this device yet."));
ok("cloud status is honest", html.includes("Student accounts are not connected yet") && html.includes("Local only") && html.includes("Student accounts and internet cloud sync are not connected") && html.includes("use PC sync above or a backup file to move progress"));
ok("no placeholder sync button", !html.includes("data-action=\"bk-sync\"") && !/Sign in|Connect cloud/i.test(html.replace("cloud sync are not connected yet", "")));

resetStorage();
seedData();
B.clearMeta();
html = B.renderBackup();
ok("saved sections are listed", html.includes("Progress and XP") && html.includes("1240 XP") && html.includes("Flashcards") && html.includes("2 decks · 3 cards") && html.includes("Teacher Hub"));
ok("section count renders in the head", html.includes("7 sections"));
ok("last backup is shown", html.includes("Last backup:") && html.includes("Never"));

/* ---------- 9. actions ---------- */
resetStorage();
seedData();
let before = refreshCount;
B.ACTIONS["bk-download"]();
ok("bk-download saves a last-backup time", B.loadMeta().lastBackupAt > 0);
ok("bk-download refreshes the page", refreshCount === before + 1);
before = refreshCount;
B.ACTIONS["bk-choose"]();
B.ACTIONS["bk-copy"]();
ok("bk-choose and bk-copy are safe without a DOM", refreshCount >= before);
B.handleFile(null);
B.handleFile({ files: [] });
ok("handleFile ignores empty input", true);

/* confirm flow: invalid parsed backup never opens confirm; valid one opens confirm and restores */
resetStorage();
B.saveMeta({ lastBackupAt: 0, lastRestoreAt: 0 });
const good = JSON.stringify(B.buildBackup({ revora_state_v1: { xp: 77, sessions: [] } }, NOW));
const gp = B.parseBackup(good);
ok("prepared restore payload parses", gp.ok);
const result = B.applyBackup(gp, null, NOW + 5);
ok("prepared restore applies", result.ok && JSON.parse(backing.getItem("revora_state_v1")).xp === 77);
eq("prepared restore updates meta", B.loadMeta().lastRestoreAt, NOW + 5);

/* ---------- 9b. file restore and confirm flow ---------- */
globalThis.FileReader = function () {
  this.readAsText = (file) => { this.result = file._text; if (typeof this.onload === "function") this.onload(); };
};
resetStorage();
seedData();
B.clearMeta();
modal = null;
let input = { id: "bk-file", value: "old", files: [{ size: 20, _text: "not a backup" }] };
B.handleFile(input);
ok("invalid file shows an error and resets the picker", input.value === "" && statusEl.isError === true && /not valid JSON/.test(statusEl.textContent) && modal === null, statusEl.textContent);
input = { id: "bk-file", value: "old", files: [{ size: 99 * 1024 * 1024, _text: good }] };
B.handleFile(input);
ok("oversize file is rejected before reading", /too big/.test(statusEl.textContent) && input.value === "" && modal === null, statusEl.textContent);
resetStorage();
backing.setItem("revora_state_v1", JSON.stringify({ xp: 1 }));
backing.setItem("revora_stale_v1", JSON.stringify({ old: true }));
statusEl.textContent = ""; statusEl.isError = false;
modal = null;
input = { id: "bk-file", value: "old", files: [{ size: good.length, _text: good }] };
B.handleFile(input);
ok("valid file opens the restore confirm with a summary", !!(modal && modal.confirm) && modal.confirm.title === "Restore this backup?" && /Progress and XP/.test(modal.confirm.text) && /77 XP/.test(modal.confirm.text), modal && modal.confirm ? modal.confirm.text : null);
const beforeRefresh = refreshCount;
if (modal && modal.confirm) modal.confirm.onConfirm();
ok("confirming restores the backup and clears the stale key", JSON.parse(backing.getItem("revora_state_v1")).xp === 77 && backing.getItem("revora_stale_v1") === null);
ok("confirming sets status and refreshes when reload is unavailable", /Backup restored/.test(statusEl.textContent) && refreshCount > beforeRefresh, statusEl.textContent);

/* ---------- 9c. rollback when a restore fails part-way ---------- */
(function () {
  const target = new Map();
  target.set("revora_state_v1", JSON.stringify({ xp: 1 }));
  target.set("revora_guides_v1", JSON.stringify({ old: true }));
  let calls = 0;
  const flaky = {
    get length() { return target.size; },
    key: (i) => Array.from(target.keys())[i] ?? null,
    getItem: (k) => (target.has(k) ? target.get(k) : null),
    removeItem: (k) => { target.delete(k); },
    setItem: (k, v) => { calls += 1; if (calls === 3) throw new Error("quota"); target.set(k, String(v)); }
  };
  const payload = {
    ok: true,
    keys: ["revora_state_v1", "revora_plan_v1", "revora_tools_v1", "revora_flashcards_v1"],
    data: { revora_state_v1: { xp: 9 }, revora_plan_v1: { exams: [] }, revora_tools_v1: { notes: [] }, revora_flashcards_v1: { decks: [] } }
  };
  const res = B.applyBackup(payload, flaky, NOW);
  ok("failed restore reports an error and keeps old data", res.ok === false && /old data was kept/.test(res.error), res.error);
  ok("failed restore rolls back the snapshot", JSON.parse(target.get("revora_state_v1")).xp === 1 && JSON.parse(target.get("revora_guides_v1")).old === true, Array.from(target.keys()));
  ok("failed restore removes half-written keys", !target.has("revora_plan_v1") && !target.has("revora_tools_v1") && !target.has("revora_flashcards_v1"), Array.from(target.keys()));
})();

/* ---------- 9d. iPhone share bridge and copy fallback ---------- */
resetStorage();
seedData();
B.clearMeta();
let sent = null;
window.webkit = { messageHandlers: { revoraSave: { postMessage: (m) => { sent = m; } } } };
B.ACTIONS["bk-download"]();
ok("iPhone bridge receives the backup file", !!(sent && sent.filename === "revora-backup-" + B.dateStamp(new Date()) + ".json" && B.parseBackup(sent.text).ok), sent ? sent.filename : null);
ok("iPhone backup records the time with share wording", B.loadMeta().lastBackupAt > 0 && toasts.some((t) => /share sheet/.test(t)));
delete window.webkit;
ok("nativeSaver is null without the bridge", B.nativeSaver() === null);
resetStorage();
seedData();
B.clearMeta();
let execUsed = 0;
document.execCommand = () => { execUsed += 1; return true; };
Object.defineProperty(globalThis, "navigator", { value: { clipboard: { writeText: () => Promise.reject(new Error("denied")) } }, configurable: true });
B.ACTIONS["bk-copy"]();
await new Promise((r) => setTimeout(r, 20));
ok("copy falls back to execCommand when the clipboard API is denied", execUsed === 1 && B.loadMeta().lastBackupAt > 0 && toasts.some((t) => /Backup text copied/.test(t)), { execUsed });
document.execCommand = () => false;
B.ACTIONS["bk-copy"]();
await new Promise((r) => setTimeout(r, 20));
ok("copy failure is reported honestly", toasts.some((t) => /Could not copy automatically/.test(t)));

/* ---------- 10. reset + registration ---------- */
reg.reset.forEach((fn) => fn({}));
eq("reset clears backup meta", B.loadMeta(), B.defaultMeta());
ok("view registered", !!reg.views.backup && reg.views.backup.title === "Backup & sync");
ok("nav item registered", reg.nav.some((n) => n.route === "backup" && n.label === "Backup & sync" && n.icon === "download"));
ok("actions registered", ["bk-download", "bk-copy", "bk-choose"].every((k) => typeof reg.actions[k] === "function"));

console.log("");
if (failed) { console.log(`${failed} check(s) FAILED, ${passed} passed.`); process.exit(1); }
console.log(`All ${passed} Backup & sync checks passed.`);
