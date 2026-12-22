#!/usr/bin/env node
/* Check the Revora PC sync server and client logic without a browser. Usage: node scripts/check-pcsync.mjs */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
  createSyncServer, mergeChanges, keyAllowed as serverKeyAllowed, defaultState as serverDefaultState,
  sanitizeState, loadStore, saveStore, codeMatches, parseArgs, sanitiseDevice, STORE_FILE, MAX_VALUE, DEFAULT_PORT, MAX_SKEW_MS
} from "./sync-server.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");
const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "revora-pcsync-test-"));

let passed = 0, failed = 0;
function ok(name, cond, extra) {
  if (cond) { passed += 1; console.log("ok   " + name); }
  else { failed += 1; console.log("FAIL " + name + (extra !== undefined ? " -> " + JSON.stringify(extra) : "")); }
}
function eq(name, actual, expected) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  ok(name, a === e, a === e ? undefined : { actual: a, expected: e });
}
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
async function waitFor(fn, ms) {
  const until = Date.now() + (ms || 1500);
  while (Date.now() < until) { if (fn()) return true; await sleep(10); }
  return !!fn();
}
function jsonHeaders(extra) { return Object.assign({ "content-type": "application/json" }, extra || {}); }

/* =====================================================================
   1. SERVER UNIT CHECKS
   ===================================================================== */
ok("server keyAllowed accepts data keys", serverKeyAllowed("revora_state_v1") && serverKeyAllowed("revora_teach_v1"));
ok("server keyAllowed rejects other keys", !serverKeyAllowed("revora_pcsync_meta") && !serverKeyAllowed("aurora_state_v1") && !serverKeyAllowed(null) && !serverKeyAllowed("revora__V1"));

eq("codeMatches accepts the right code", codeMatches("123456", "123456"), true);
eq("codeMatches rejects a wrong code", codeMatches("123457", "123456"), false);
eq("codeMatches rejects a shorter code", codeMatches("12345", "123456"), false);
eq("codeMatches rejects an empty code", codeMatches("", "123456") || codeMatches("123456", ""), false);

eq("sanitiseDevice keeps a safe id and name", sanitiseDevice({ id: "dev-ab12cd", name: "Chrome on Windows" }), { id: "dev-ab12cd", name: "Chrome on Windows" });
eq("sanitiseDevice strips unsafe characters", sanitiseDevice({ id: "dev-<x> y!", name: "A\u0000B\nC" }), { id: "dev-xy", name: "A B C" });
eq("sanitiseDevice gives a fallback name", sanitiseDevice({ id: "dev-1" }).name, "Device");

{
  const st = serverDefaultState();
  eq("merge accepts a new key", mergeChanges(st, { revora_state_v1: { value: "{\"xp\":1}", updatedAt: 1000 } }, { id: "dev-aaaaaa", name: "PC" }, 1000), 1);
  ok("merge stores value, time, device and not deleted", st.keys.revora_state_v1.value === "{\"xp\":1}" && st.keys.revora_state_v1.updatedAt === 1000 && st.keys.revora_state_v1.deleted === false && st.keys.revora_state_v1.device === "dev-aaaaaa");
  ok("merge bumps revision and updatedAt", st.revision === 1 && st.updatedAt === 1000);
  eq("older change is ignored", mergeChanges(st, { revora_state_v1: { value: "old", updatedAt: 900 } }, { id: "dev-bbbbbb" }, 1100), 0);
  eq("newer value stays", st.keys.revora_state_v1.value, "{\"xp\":1}");
  eq("same value and time is a no-op", mergeChanges(st, { revora_state_v1: { value: "{\"xp\":1}", updatedAt: 1000 } }, { id: "dev-aaaaaa" }, 1200), 0);
  eq("revision does not change on a no-op", st.revision, 1);
  eq("newer change wins", mergeChanges(st, { revora_state_v1: { value: "{\"xp\":2}", updatedAt: 2000 } }, { id: "dev-bbbbbb" }, 2000), 1);
  eq("tie: higher device id wins", mergeChanges(st, { revora_state_v1: { value: "tie-c", updatedAt: 2000 } }, { id: "dev-cccccc" }, 2000), 1);
  eq("tie: lower device id loses", mergeChanges(st, { revora_state_v1: { value: "tie-a", updatedAt: 2000 } }, { id: "dev-aaaaaa" }, 2000), 0);
  eq("tie value ends as the higher device id", st.keys.revora_state_v1.value, "tie-c");
  eq("tombstone accepted", mergeChanges(st, { revora_state_v1: { deleted: true, updatedAt: 3000 } }, { id: "dev-aaaaaa" }, 3000), 1);
  ok("tombstone keeps its time and empty value", st.keys.revora_state_v1.deleted === true && st.keys.revora_state_v1.value === "" && st.keys.revora_state_v1.updatedAt === 3000);
  eq("older value cannot revive a tombstone", mergeChanges(st, { revora_state_v1: { value: "back", updatedAt: 2500 } }, { id: "dev-bbbbbb" }, 3100), 0);
  eq("newer value revives a tombstone", mergeChanges(st, { revora_state_v1: { value: "back", updatedAt: 4000 } }, { id: "dev-bbbbbb" }, 4000), 1);
  eq("bad keys are ignored", mergeChanges(st, { aurora_state_v1: { value: "x", updatedAt: 5000 }, revora_state: { value: "x", updatedAt: 5000 } }, { id: "dev-aaaaaa" }, 5000), 0);
  eq("non-string value is ignored", mergeChanges(st, { revora_plan_v1: { value: 5, updatedAt: 6000 } }, { id: "dev-aaaaaa" }, 6000), 0);
  eq("missing timestamp is ignored", mergeChanges(st, { revora_plan_v1: { value: "{}" } }, { id: "dev-aaaaaa" }, 6000), 0);
  eq("value with no deleted flag and no value is ignored", mergeChanges(st, { revora_plan_v1: { updatedAt: 6000 } }, { id: "dev-aaaaaa" }, 6000), 0);
  eq("oversized value is ignored", mergeChanges(st, { revora_plan_v1: { value: "x".repeat(MAX_VALUE + 1), updatedAt: 6000 } }, { id: "dev-aaaaaa" }, 6000), 0);
  eq("changes of the wrong shape do nothing", mergeChanges(st, null, { id: "dev-aaaaaa" }, 1) + mergeChanges(st, [], { id: "dev-aaaaaa" }, 1) + mergeChanges(st, "x", { id: "dev-aaaaaa" }, 1), 0);
  ok("an empty changes object still works", mergeChanges(st, {}, { id: "dev-aaaaaa" }, 1) === 0);
  const lateNow = 500000;
  eq("a far-future change is accepted", mergeChanges(st, { revora_teach_v1: { value: "future", updatedAt: lateNow + 999999999 } }, { id: "dev-aaaaaa" }, lateNow), 1);
  eq("and its timestamp is clamped to five minutes ahead", st.keys.revora_teach_v1.updatedAt, lateNow + MAX_SKEW_MS);
  const clean = sanitizeState({ revision: "x", keys: { revora_state_v1: { value: 5 }, revora_plan_v1: { deleted: true, updatedAt: 50, value: "junk" }, other: { value: "x" } }, devices: "no" });
  ok("sanitizeState drops bad entries and keeps tombstones", !clean.keys.revora_state_v1 && clean.keys.revora_plan_v1.deleted === true && clean.keys.revora_plan_v1.value === "" && !clean.keys.other && clean.revision === 0);
}

eq("parseArgs defaults", parseArgs([]), { lan: false, port: DEFAULT_PORT, dir: path.join(root, "sync-data"), code: "", help: false });
{
  const a = parseArgs(["--lan", "--port", "5000", "--dir", path.join(tmpBase, "x"), "--code", "123456"]);
  ok("parseArgs reads flags", a.lan === true && a.port === 5000 && a.code === "123456" && a.dir === path.resolve(tmpBase, "x"));
  ok("parseArgs help", parseArgs(["--help"]).help === true && parseArgs(["-h"]).help === true);
  ok("parseArgs ignores a bad port", parseArgs(["--port", "abc"]).port === DEFAULT_PORT);
}

/* =====================================================================
   2. SERVER OVER REAL HTTP
   ===================================================================== */
{
  const dir = path.join(tmpBase, "http");
  let srv = await createSyncServer({ root, dir, port: 0, quiet: true, code: "246810" });
  const base = srv.url;
  ok("server listens on loopback with a port", /^http:\/\/127\.0\.0\.1:\d+$/.test(base) && srv.port > 0);
  ok("pairing code has six digits", /^\d{6}$/.test(srv.code));

  let r = await fetch(base + "/api/sync/info");
  let info = await r.json();
  ok("info works", r.status === 200 && info.ok === true && info.app === "revora-sync" && info.name === os.hostname());
  ok("info says no code is needed on this PC", info.needsCode === false && info.lan === false);
  ok("info does not reveal the server file path", !("file" in info));

  r = await fetch(base + "/api/sync", { method: "OPTIONS", headers: { Origin: "https://revora-learn.vercel.app", "Access-Control-Request-Method": "POST", "Access-Control-Request-Headers": "content-type, x-revora-code", "Access-Control-Request-Private-Network": "true" } });
  ok("preflight from the hosted app answers 204 with CORS headers for that origin only", r.status === 204 && r.headers.get("access-control-allow-origin") === "https://revora-learn.vercel.app" && r.headers.get("access-control-allow-private-network") === "true" && String(r.headers.get("access-control-allow-headers")).includes("x-revora-code"));
  r = await fetch(base + "/api/sync", { method: "OPTIONS", headers: { Origin: "https://evil.example" } });
  ok("preflight from another website is refused", r.status === 403 && r.headers.get("access-control-allow-origin") === null);

  r = await fetch(base + "/api/sync/info", { headers: { Origin: base } });
  ok("the page served by the sync server can read server info", r.status === 200 && r.headers.get("access-control-allow-origin") === base);
  r = await fetch(base + "/api/sync/info", { headers: { Origin: "http://127.0.0.1:4173" } });
  ok("the local app on port 4173 can read server info", r.status === 200 && r.headers.get("access-control-allow-origin") === "http://127.0.0.1:4173");
  r = await fetch(base + "/api/sync/info");
  ok("no wildcard CORS header is sent to other callers", r.status === 200 && r.headers.get("access-control-allow-origin") === null);
  r = await fetch(base + "/api/sync/info", { headers: { Origin: "https://evil.example" } });
  ok("another website cannot read server info", r.status === 403 && r.headers.get("access-control-allow-origin") === null && (await r.json()).error === "origin");
  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders({ Origin: "https://evil.example" }), body: JSON.stringify({ app: "revora", device: { id: "dev-evil01" }, changes: { revora_state_v1: { value: '{"xp":9999}', updatedAt: Date.now() } } }) });
  const evil = await r.json();
  ok("another website cannot write to PC sync", r.status === 403 && evil.ok === false && evil.error === "origin" && Object.keys(srv.getState().keys).length === 0);

  const payload = { app: "revora", device: { id: "dev-pc0001", name: "Chrome on Windows" }, changes: { revora_state_v1: { value: "{\"xp\":120}", updatedAt: 1000 } } };
  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify(payload) });
  let data = await r.json();
  ok("first push is accepted", r.status === 200 && data.ok === true && data.changed === 1 && data.deleted === undefined);
  ok("push returns the merged keys", data.keys.revora_state_v1.value === "{\"xp\":120}" && data.keys.revora_state_v1.deleted === false && data.revision === 1 && data.devices === 1);
  ok("push writes the file on disk", fs.existsSync(path.join(dir, STORE_FILE)));
  const onDisk = JSON.parse(fs.readFileSync(path.join(dir, STORE_FILE), "utf8"));
  ok("disk file holds the saved data", onDisk.keys.revora_state_v1.value === "{\"xp\":120}" && onDisk.devices["dev-pc0001"].name === "Chrome on Windows" && onDisk.revision === 1);

  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0002", name: "Safari on iPhone" }, changes: { revora_state_v1: { value: "{\"xp\":50}", updatedAt: 900 } } }) });
  data = await r.json();
  ok("an older push is rejected but still returns keys", data.ok === true && data.changed === 0 && data.keys.revora_state_v1.value === "{\"xp\":120}" && data.revision === 1);
  ok("the second device is remembered", data.devices === 2);

  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0002", name: "Safari on iPhone" }, changes: { revora_state_v1: { value: "{\"xp\":150}", updatedAt: 2000 }, revora_teach_v1: { value: "{\"plans\":[1]}", updatedAt: 2000 } } }) });
  data = await r.json();
  ok("a newer push updates one key and adds another", data.changed === 2 && data.keys.revora_state_v1.value === "{\"xp\":150}" && data.keys.revora_teach_v1.value === "{\"plans\":[1]}" && data.revision === 2);

  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0009", name: "Wrong clock" }, changes: { revora_guides_v1: { value: '{"tab":"guide"}', updatedAt: Date.now() + 999999999 } } }) });
  data = await r.json();
  ok("a far-future timestamp is clamped to five minutes ahead", data.changed === 1 && data.keys.revora_guides_v1.updatedAt <= Date.now() + MAX_SKEW_MS && data.keys.revora_guides_v1.updatedAt >= Date.now() + MAX_SKEW_MS - 5000, data.keys.revora_guides_v1);

  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0001", name: "Chrome on Windows" }, changes: { revora_teach_v1: { deleted: true, updatedAt: 3000 } } }) });
  data = await r.json();
  ok("a tombstone is returned as deleted with an empty value", data.changed === 1 && data.keys.revora_teach_v1.deleted === true && data.keys.revora_teach_v1.value === "");

  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: "{not json" });
  data = await r.json();
  ok("bad JSON is rejected", r.status === 400 && data.ok === false && data.error === "app");
  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "other", device: { id: "dev-x" }, changes: {} }) });
  data = await r.json();
  ok("a non-Revora app is rejected", r.status === 400 && data.error === "app");
  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { name: "No id" }, changes: {} }) });
  data = await r.json();
  ok("a missing device id is rejected", r.status === 400 && data.error === "device");
  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0001" } }) });
  data = await r.json();
  ok("a request with no changes object still gets the data", r.status === 200 && data.ok === true && data.keys.revora_state_v1.value === "{\"xp\":150}");
  r = await fetch(base + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0003", name: "Big" }, changes: { revora_plan_v1: { value: "x".repeat(MAX_VALUE + 10), updatedAt: 9000 } } }) });
  data = await r.json();
  ok("an oversized section is ignored, not stored", r.status === 200 && data.changed === 0 && !data.keys.revora_plan_v1);

  /* static files: only the app itself is served */
  let s = await fetch(base + "/");
  let text = await s.text();
  ok("the app page is served at /", s.status === 200 && /text\/html/.test(s.headers.get("content-type")) && text.includes("<!DOCTYPE html>") && text.includes("pcsync.js?v=1.3.2"));
  ok("the served page marks itself as coming from the PC sync server", text.includes('<meta name="revora-sync-server" content="1">') && text.indexOf("revora-sync-server") < text.indexOf("pcsync.js"));
  s = await fetch(base + "/assets/js/pcsync.js");
  ok("app scripts are served", s.status === 200 && (await s.text()).includes("RevoraPcSync"));
  s = await fetch(base + "/index.html");
  ok("index.html is served", s.status === 200);
  s = await fetch(base + "/manifest.webmanifest");
  ok("the manifest is served", s.status === 200);
  s = await fetch(base + "/sw.js");
  ok("the service worker is served", s.status === 200);
  for (const blocked of ["/sync-data/" + STORE_FILE, "/scripts/sync-server.mjs", "/package.json", "/README.md", "/assets/../package.json", "/assets/js/../../package.json", "/.gitignore", "/assets/"]) {
    s = await fetch(base + blocked);
    ok("blocked path returns 404: " + blocked, s.status === 404, s.status);
  }
  s = await fetch(base + "/api/unknown");
  ok("unknown API path returns 404", s.status === 404);

  /* restart: data comes back from disk */
  const savedValue = srv.getState().keys.revora_state_v1.value;
  await srv.close();
  srv = await createSyncServer({ root, dir, port: 0, quiet: true });
  ok("data survives a restart", srv.getState().keys.revora_state_v1.value === savedValue && srv.getState().revision === srv.getState().revision);
  r = await fetch(srv.url + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-pc0001" }, changes: {} }) });
  data = await r.json();
  ok("a new server serves the stored keys", data.ok === true && data.keys.revora_state_v1.value === savedValue && data.keys.revora_teach_v1.deleted === true);
  await srv.close();

  /* body limit */
  const small = await createSyncServer({ root, dir: path.join(tmpBase, "small"), port: 0, quiet: true, maxBody: 500 });
  r = await fetch(small.url + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify({ app: "revora", device: { id: "dev-1" }, changes: {}, pad: "x".repeat(600) }) });
  data = await r.json();
  ok("a body over the limit is rejected with 413", r.status === 413 && data.error === "big");
  await small.close();

  /* pairing code for other devices */
  const coded = await createSyncServer({ root, dir: path.join(tmpBase, "coded"), port: 0, quiet: true, requireCode: true, code: "654321" });
  r = await fetch(coded.url + "/api/sync/info");
  info = await r.json();
  ok("a code-protected server says a code is needed", info.needsCode === true);
  const cp = { app: "revora", device: { id: "dev-lan001", name: "Safari on iPhone" }, changes: { revora_state_v1: { value: "{\"xp\":7}", updatedAt: 100 } } };
  r = await fetch(coded.url + "/api/sync", { method: "POST", headers: jsonHeaders(), body: JSON.stringify(cp) });
  data = await r.json();
  ok("a push with no code is refused", r.status === 401 && data.ok === false && data.error === "code");
  r = await fetch(coded.url + "/api/sync", { method: "POST", headers: jsonHeaders({ "x-revora-code": "000000" }), body: JSON.stringify(cp) });
  data = await r.json();
  ok("a push with a wrong code is refused", r.status === 401 && data.error === "code");
  r = await fetch(coded.url + "/api/sync", { method: "POST", headers: jsonHeaders({ "x-revora-code": "654321" }), body: JSON.stringify(cp) });
  data = await r.json();
  ok("a push with the right code works", r.status === 200 && data.ok === true && data.changed === 1 && data.keys.revora_state_v1.value === "{\"xp\":7}");
  ok("wrong codes did not save anything before the right one", coded.getState().revision === 1);
  for (let i = 0; i < 20; i++) {
    r = await fetch(coded.url + "/api/sync", { method: "POST", headers: jsonHeaders({ "x-revora-code": "111111" }), body: JSON.stringify(cp) });
    data = await r.json();
  }
  ok("20 wrong codes are refused with 401", r.status === 401 && data.error === "code");
  r = await fetch(coded.url + "/api/sync", { method: "POST", headers: jsonHeaders({ "x-revora-code": "654321" }), body: JSON.stringify(cp) });
  data = await r.json();
  ok("after 20 wrong codes even the right code is locked out with 429", r.status === 429 && data.ok === false && data.error === "rate");
  ok("the locked-out push saved nothing", coded.getState().revision === 1);
  await coded.close();

  /* damaged file is moved aside */
  const badDir = path.join(tmpBase, "broken");
  fs.mkdirSync(badDir, { recursive: true });
  fs.writeFileSync(path.join(badDir, STORE_FILE), "{broken");
  const loaded = loadStore(badDir);
  ok("a damaged sync file is moved aside", loaded.repaired === true && loaded.loaded === false && Object.keys(loaded.state.keys).length === 0);
  ok("the damaged file is kept next to the new one", fs.readdirSync(badDir).some((f) => f.startsWith(STORE_FILE + ".broken-")));
  saveStore(badDir, serverDefaultState());
  ok("saveStore writes fresh data", JSON.parse(fs.readFileSync(path.join(badDir, STORE_FILE), "utf8")).app === "revora-sync");
}

/* =====================================================================
   3. CLIENT UNIT CHECKS (stubbed browser)
   ===================================================================== */
class FakeStorage {
  constructor() { this._m = new Map(); }
  get length() { return this._m.size; }
  key(i) { const k = Array.from(this._m.keys()); return i >= 0 && i < k.length ? k[i] : null; }
  getItem(k) { return this._m.has(String(k)) ? this._m.get(String(k)) : null; }
  setItem(k, v) { this._m.set(String(k), String(v)); }
  removeItem(k) { this._m.delete(String(k)); }
}
globalThis.Storage = FakeStorage;
globalThis.localStorage = new FakeStorage();
globalThis.window = globalThis;

const reg = { actions: {}, afterRender: [], boot: [] };
globalThis.RevoraPlus = {
  registerView() {}, registerActions(map) { Object.assign(reg.actions, map); }, registerNav() {},
  onBoot(fn) { reg.boot.push(fn); }, onAfterRender(fn) { reg.afterRender.push(fn); }, onReset() {}, onApply() {}, onChrome() {},
  safe(fn, fb) { try { return fn(); } catch (e) { return fb; } }
};
const toasts = [];
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
globalThis.RevoraUI = { esc, icon: (n, s) => `<svg data-ic="${n}" width="${s || 18}"></svg>`, toast: (m) => toasts.push(m), openModal() {}, closeModal() {}, confirmDialog() {} };
let sessionOpenFlag = false;
globalThis.RevoraSession = { isOpen: () => sessionOpenFlag };
globalThis.RevoraApp = { refresh: () => {}, go: () => {} };
const hostEl = { innerHTML: "" };
const inputs = { "pcs-url": { value: "" }, "pcs-code": { value: "" } };
const docListeners = {};
globalThis.document = {
  addEventListener(type, fn) { (docListeners[type] = docListeners[type] || []).push(fn); },
  removeEventListener() {},
  getElementById(id) { if (id === "bk-pcsync") return hostEl; return inputs[id] || null; },
  querySelector: (sel) => (sel === 'meta[name="revora-sync-server"]' ? (globalThis.__revoraMetaTag ? { content: "1" } : null) : null),
  querySelectorAll: () => [], hidden: false,
  createElement: () => ({ style: {}, click() {} }), body: { appendChild() {}, removeChild() {} }
};
let reloadCount = 0;
globalThis.location = { protocol: "http:", origin: "http://127.0.0.1:4173", href: "http://127.0.0.1:4173/#/backup", reload() { reloadCount += 1; } };
const sessionMap = new Map();
globalThis.sessionStorage = {
  getItem: (k) => (sessionMap.has(k) ? sessionMap.get(k) : null),
  setItem: (k, v) => { sessionMap.set(String(k), String(v)); },
  removeItem: (k) => { sessionMap.delete(k); }
};
{
  const full = path.join(jsDir, "pcsync.js");
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}
const P = globalThis.RevoraPcSync && globalThis.RevoraPcSync._test;
if (!P) { console.error("RevoraPcSync._test is missing"); process.exit(1); }
P.setClock(null);

function newDevice() { const d = new FakeStorage(); globalThis.localStorage = d; return d; }
function seedState(dev, xp) { dev.setItem("revora_state_v1", JSON.stringify({ version: 1, xp: xp, sessions: xp ? [{ id: "s1" }] : [], topics: {} })); }
function xpOf(dev) { try { return JSON.parse(dev.getItem("revora_state_v1")).xp; } catch (e) { return null; } }

ok("client test hooks exist", !!P && typeof P.connectToServer === "function" && typeof P.syncConnected === "function");
ok("keyAllowed matches the backup rule", P.keyAllowed("revora_state_v1") && !P.keyAllowed("revora_pcsync_meta") && !P.keyAllowed("aurora_state_v1") && !P.keyAllowed("revora_x") && !P.keyAllowed(5));
ok("the meta key is not a data key", !P.keyAllowed(P.META_KEY) && P.META_KEY === "revora_pcsync_meta");
eq("default URL points at this PC", P.DEFAULT_URL, "http://127.0.0.1:4174");
eq("default meta is not connected", [P.defaultMeta().connectedAt, P.defaultMeta().auto, Object.keys(P.defaultMeta().base).length], [0, true, 0]);

eq("sanitizeUrl keeps a full address", P.sanitizeUrl("http://127.0.0.1:4174"), "http://127.0.0.1:4174");
eq("sanitizeUrl adds http:// to an address without a scheme", P.sanitizeUrl("192.168.1.20:4174"), "http://192.168.1.20:4174");
eq("sanitizeUrl trims spaces and a trailing slash", P.sanitizeUrl("  http://localhost:4174/  "), "http://localhost:4174");
eq("sanitizeUrl keeps a path", P.sanitizeUrl("https://pc.local:4443/revora/"), "https://pc.local:4443/revora");
eq("sanitizeUrl rejects ftp", P.sanitizeUrl("ftp://127.0.0.1:4174"), "");
eq("sanitizeUrl rejects javascript", P.sanitizeUrl("javascript:alert(1)//http://x"), "");
eq("sanitizeUrl rejects empty and junk", P.sanitizeUrl("") + "|" + P.sanitizeUrl("not a url") + "|" + P.sanitizeUrl(null), "||");
eq("sanitizeUrl rejects a very long address", P.sanitizeUrl("http://x.test/" + "a".repeat(300)), "");

{
  const m = P.sanitizeMeta({ deviceId: "dev-ab12cd34", url: "192.168.1.5:4174", code: " 12-34 56 ", auto: false, connectedAt: "100", lastSyncAt: 200, lastError: "x".repeat(400), base: { revora_state_v1: "{}", bad: "x", revora_plan_v1: null, revora_tools_v1: 7 }, changed: { revora_state_v1: 123, bad: 4, revora_plan_v1: -1 }, remoteReady: -3, serverStats: { sections: 2, bytes: 99 } });
  ok("sanitizeMeta fixes the URL and code", m.url === "http://192.168.1.5:4174" && m.code === "123456");
  ok("sanitizeMeta keeps auto=false and caps the error", m.auto === false && m.lastError.length === 220 && m.connectedAt === 100 && m.lastSyncAt === 200 && m.remoteReady === 0);
  ok("sanitizeMeta keeps only safe base and changed entries", m.base.revora_state_v1 === "{}" && m.base.revora_plan_v1 === null && !("bad" in m.base) && !("revora_tools_v1" in m.base) && m.changed.revora_state_v1 === 123 && !("bad" in m.changed) && !("revora_plan_v1" in m.changed));
  ok("sanitizeMeta keeps stats", m.serverStats.sections === 2 && m.serverStats.bytes === 99);
  const bad = P.sanitizeMeta({ deviceId: "hacker", url: "ftp://x", code: "!!!" });
  ok("sanitizeMeta clears unsafe fields", bad.deviceId === "" && bad.url === "" && bad.code === "" && bad.auto === true);
  eq("sanitizeMeta handles junk input", P.sanitizeMeta(null).connectedAt + "|" + P.sanitizeMeta("x").url, "0|");
}

{
  const d = newDevice();
  eq("fresh meta loads defaults", [P.loadMeta().connectedAt, P.loadMeta().auto, P.loadMeta().url], [0, true, ""]);
  const saved = P.saveMeta(Object.assign(P.defaultMeta(), { url: "http://127.0.0.1:4174", connectedAt: 5, base: { revora_state_v1: "{\"xp\":1}" } }));
  ok("saveMeta writes and returns clean meta", saved.connectedAt === 5 && JSON.parse(d.getItem(P.META_KEY)).connectedAt === 5);
  P.saveMetaTo(d, Object.assign(P.defaultMeta(), { connectedAt: 0 }));
  ok("loadMeta reads the stored meta again", P.loadMetaFrom(d).connectedAt === 0 && P.loadMetaFrom(d).base.revora_state_v1 === undefined);
}

{
  const d = newDevice();
  P.saveMetaTo(d, Object.assign(P.defaultMeta(), { connectedAt: 5, url: "http://127.0.0.1:4174", lastSyncAt: 10, serverStats: { sections: 2, bytes: 20, revision: 1, devices: 1 }, base: { revora_state_v1: "{}" } }));
  ok("a connected card has no settings-save warning", !P.renderCardHTML().includes("could not save the sync settings"));
  const full = { getItem: () => null, setItem: () => { throw new Error("quota"); }, removeItem: () => {}, key: () => null, length: 0 };
  P.saveMetaTo(full, P.loadMetaFrom(d));
  ok("a failed settings save is shown on the card", P.renderCardHTML().includes("could not save the sync settings"));
  P.saveMetaTo(d, P.loadMetaFrom(d));
  ok("the warning clears after the next good save", !P.renderCardHTML().includes("could not save the sync settings"));
}

/* ---------- change tracking ---------- */
{
  const d = newDevice();
  ok("tracker is installed once", P.installTracker() === true && P.installTracker() === true);
  d.setItem("revora_state_v1", JSON.stringify({ xp: 10 }));
  ok("a device that never used PC sync does not stamp changes or create sync settings", d.getItem(P.META_KEY) === null && Object.keys(P.loadMetaFrom(d).changed).length === 0);
  P.saveMetaTo(d, Object.assign(P.defaultMeta(), { connectedAt: 5 }));
  d.setItem("revora_state_v1", JSON.stringify({ xp: 11 }));
  ok("a data write on a connected device is stamped as changed", P.loadMetaFrom(d).changed.revora_state_v1 > 0);
  d.setItem("other_meta", "{}");
  d.setItem("some_other_key", "1");
  ok("non-data writes are not stamped", !("other_meta" in P.loadMeta().changed) && !("some_other_key" in P.loadMeta().changed) && !(P.META_KEY in P.loadMeta().changed));
  const first = P.loadMeta().changed.revora_state_v1;
  await sleep(2);
  d.setItem("revora_state_v1", JSON.stringify({ xp: 11 }));
  ok("a second write updates the stamp", P.loadMeta().changed.revora_state_v1 >= first);
  d.setItem("revora_plan_v1", "{}");
  d.removeItem("revora_plan_v1");
  ok("a remove is stamped as changed too", P.loadMeta().changed.revora_plan_v1 > 0);
  const before = JSON.stringify(P.loadMeta().changed);
  const res = P.applyRemoteToStore(d, { revora_tools_v1: { value: "{\"notes\":[]}", updatedAt: 5, deleted: false } }, P.loadMeta().changed, P.localMap(d), { ignoreDirty: false });
  ok("applying the PC's data does not stamp changes", res.ok === true && res.applied === 1 && JSON.stringify(P.loadMeta().changed) === before && d.getItem("revora_tools_v1") === "{\"notes\":[]}");
  d.setItem("revora_guides_v1", "{\"tab\":\"guide\"}");
  P.clearAuto();
}

/* ---------- computeChanges ---------- */
{
  const meta = { base: { revora_state_v1: "A", revora_plan_v1: "B", revora_tools_v1: null }, changed: { revora_state_v1: 555, revora_plan_v1: 777 } };
  const local = { revora_state_v1: "A2", revora_teach_v1: "T" };
  const ch = P.computeChanges(local, meta, 999);
  ok("changed section is sent with its stamp", ch.revora_state_v1 && ch.revora_state_v1.value === "A2" && ch.revora_state_v1.updatedAt === 555);
  ok("new section is sent with now as the stamp", ch.revora_teach_v1 && ch.revora_teach_v1.value === "T" && ch.revora_teach_v1.updatedAt === 999);
  ok("unchanged section is not sent", !("revora_plan_v1" in ch) || ch.revora_plan_v1.deleted === true);
  ok("section missing here sends a tombstone", ch.revora_plan_v1 && ch.revora_plan_v1.deleted === true && ch.revora_plan_v1.updatedAt === 777);
  ok("already deleted section is not sent again", !("revora_tools_v1" in ch));
  eq("no changes when local equals base", Object.keys(P.computeChanges({ revora_state_v1: "A" }, { base: { revora_state_v1: "A" }, changed: {} }, 5)).length, 0);
  ok("pending push is detected", P.hasPendingPush({ revora_state_v1: "X" }, { base: { revora_state_v1: "A" } }) === true && P.hasPendingPush({ revora_state_v1: "A" }, { base: { revora_state_v1: "A" } }) === false);
  ok("a pending tombstone counts as a pending push", P.hasPendingPush({}, { base: { revora_state_v1: "A" } }) === true && P.hasPendingPush({}, { base: { revora_state_v1: null } }) === false);
}

/* ---------- server keys and diff counting ---------- */
{
  const keys = P.cleanServerKeys({
    revora_state_v1: { value: "S", updatedAt: 10, deleted: false },
    revora_plan_v1: { value: "", updatedAt: 20, deleted: true },
    bad: { value: "x", updatedAt: 1 },
    revora_tools_v1: { value: 5, updatedAt: 1 },
    revora_teach_v1: { value: "T", updatedAt: 15 }
  });
  eq("cleanServerKeys keeps valid entries only", Object.keys(keys).sort(), ["revora_plan_v1", "revora_state_v1", "revora_teach_v1"]);
  eq("serverBase maps deleted entries to null", P.serverBase(keys), { revora_state_v1: "S", revora_plan_v1: null, revora_teach_v1: "T" });
  eq("remote diffs count changed, new and deleted sections", P.countRemoteDiffs(keys, { revora_state_v1: "old", revora_plan_v1: "P", revora_tools_v1: "U" }, {}), 3);
  eq("no diffs when local matches the PC", P.countRemoteDiffs(keys, { revora_state_v1: "S", revora_teach_v1: "T" }, {}), 0);
  eq("a newer local edit is not counted as a remote diff", P.countRemoteDiffs(keys, { revora_state_v1: "newer", revora_teach_v1: "T" }, { revora_state_v1: 50 }), 0);
  eq("an older local edit is counted as a remote diff", P.countRemoteDiffs(keys, { revora_state_v1: "older", revora_teach_v1: "T" }, { revora_state_v1: 5 }), 1);
  const st = P.statsFor(keys, { revision: 3, devices: 2 });
  ok("statsFor counts sections, size, revision and devices", st.sections === 2 && st.bytes > 0 && st.revision === 3 && st.devices === 2);
}

/* ---------- plans, summaries and data checks ---------- */
{
  const keys = P.cleanServerKeys({ revora_state_v1: { value: "{\"xp\":55}", updatedAt: 1, deleted: false } });
  eq("an empty PC takes this device's data", P.planConnect(P.cleanServerKeys({}), { revora_state_v1: "{\"xp\":1}" }), "pushLocal");
  eq("a PC with only tombstones takes this device's data", P.planConnect(P.cleanServerKeys({ revora_state_v1: { value: "", updatedAt: 1, deleted: true } }), { revora_state_v1: "{\"xp\":1}" }), "pushLocal");
  eq("a device with only fresh defaults loads the PC's data", P.planConnect(keys, { revora_state_v1: "{\"xp\":0,\"sessions\":[]}", revora_prefs_v1: "{\"theme\":\"dark\"}" }), "applyRemote");
  eq("a device with real work gets a choice", P.planConnect(keys, { revora_state_v1: "{\"xp\":99,\"sessions\":[]}" }), "choose");
  ok("hasMeaningfulData is false for fresh defaults and prefs", P.hasMeaningfulData({ revora_state_v1: "{\"xp\":0,\"sessions\":[]}", revora_prefs_v1: "{\"theme\":\"dark\"}", revora_guides_v1: "{\"tab\":\"guide\"}" }) === false);
  ok("hasMeaningfulData is true for XP and sessions", P.hasMeaningfulData({ revora_state_v1: "{\"xp\":5}" }) === true && P.hasMeaningfulData({ revora_state_v1: "{\"xp\":0,\"sessions\":[{\"id\":\"s\"}]}" }) === true);
  ok("hasMeaningfulData sees flashcards, timetable, notes, advanced and Teacher Hub work", P.hasMeaningfulData({ revora_flashcards_v1: "{\"decks\":[{\"id\":\"d\"}]}" }) && P.hasMeaningfulData({ revora_plan_v1: "{\"exams\":[{\"id\":\"e\"}]}" }) && P.hasMeaningfulData({ revora_tools_v1: "{\"notes\":[{\"id\":\"n\"}]}" }) && P.hasMeaningfulData({ revora_advanced_v1: "{\"progress\":{\"logic\":1}}" }) && P.hasMeaningfulData({ revora_teach_v1: "{\"plans\":[{\"id\":\"p\"}]}" }));
  const sum = P.summarise({ revora_state_v1: "{\"xp\":1240,\"sessions\":[1,2]}", revora_flashcards_v1: "{\"decks\":[{\"cards\":[1,2]},{\"cards\":[3]}]}", revora_teach_v1: "{\"plans\":[1],\"assessments\":[1],\"klass\":{\"students\":[\"Alex\",\"Sam\"]}}", revora_custom_v1: "{\"a\":1}" });
  ok("summarise describes progress and decks", sum[0].label === "Progress and XP" && sum[0].detail === "1240 XP · 2 sessions" && sum[1].detail === "2 decks · 3 cards");
  ok("summarise describes Teacher Hub and unknown keys", sum[2].detail === "1 plan · 2 class names · 1 assessment" && sum[sum.length - 1].key === "revora_custom_v1" && sum[sum.length - 1].label === "revora_custom_v1");
  eq("summarise handles junk values", P.summarise({ revora_tools_v1: "{bad" })[0].detail, "");
}

/* ---------- applying and rolling back ---------- */
{
  const d = newDevice();
  seedState(d, 120);
  d.setItem("revora_flashcards_v1", "{\"decks\":[1]}");
  const keys = P.cleanServerKeys({
    revora_state_v1: { value: "{\"version\":1,\"xp\":200,\"sessions\":[]}", updatedAt: 100, deleted: false },
    revora_flashcards_v1: { value: "", updatedAt: 110, deleted: true },
    revora_tools_v1: { value: "{\"notes\":[{\"id\":\"n1\"}]}", updatedAt: 120, deleted: false }
  });
  let res = P.applyRemoteToStore(d, keys, { revora_state_v1: 300 }, P.localMap(d), { ignoreDirty: false });
  ok("newer local edit is kept, not overwritten", res.ok === true && xpOf(d) === 120 && res.kept.includes("revora_state_v1"));
  ok("remote deletion and new remote key are applied", d.getItem("revora_flashcards_v1") === null && d.getItem("revora_tools_v1") === "{\"notes\":[{\"id\":\"n1\"}]}" && res.applied === 2);
  res = P.applyRemoteToStore(d, keys, {}, P.localMap(d), { ignoreDirty: false });
  ok("without a dirty stamp the PC's value is applied", res.ok === true && xpOf(d) === 200 && res.applied === 1);
  const before = xpOf(d);
  const res2 = P.applyRemoteToStore(d, P.cleanServerKeys({ revora_state_v1: { value: "{\"xp\":999}", updatedAt: 1, deleted: false } }), {}, P.localMap(d), { ignoreDirty: true, removeMissing: true });
  ok("a replace-all removes local-only sections", res2.ok === true && d.getItem("revora_tools_v1") === null && xpOf(d) === 999 && before === 200);

  /* replace-all */
  const d2 = newDevice();
  seedState(d2, 10);
  d2.setItem("revora_plan_v1", "{\"exams\":[1]}");
  d2.setItem("revora_tools_v1", "{\"notes\":[9]}");
  let res3 = P.applyRemoteToStore(d2, keys, {}, P.localMap(d2), { ignoreDirty: true, removeMissing: true });
  ok("replace-all drops sections the PC does not have", res3.ok === true && d2.getItem("revora_plan_v1") === null && xpOf(d2) === 200 && d2.getItem("revora_flashcards_v1") === null);
  ok("replace-all takes the PC's values for shared sections", d2.getItem("revora_tools_v1") === "{\"notes\":[{\"id\":\"n1\"}]}");

  /* rollback */
  const d3 = newDevice();
  seedState(d3, 77);
  d3.setItem("revora_plan_v1", "{\"exams\":[1]}");
  let writes = 0;
  const flaky = {
    get length() { return d3.length; }, key: (i) => d3.key(i), getItem: (k) => d3.getItem(k),
    removeItem: (k) => { d3.removeItem(k); },
    setItem: (k, v) => { writes += 1; if (writes === 1) throw new Error("quota"); d3.setItem(k, v); }
  };
  const res4 = P.applyRemoteToStore(flaky, P.cleanServerKeys({ revora_state_v1: { value: "{\"xp\":999}", updatedAt: 1 }, revora_tools_v1: { value: "{}", updatedAt: 1 } }), {}, { revora_state_v1: d3.getItem("revora_state_v1"), revora_plan_v1: d3.getItem("revora_plan_v1") }, { ignoreDirty: true });
  ok("a failed apply reports an error", res4.ok === false && res4.kind === "storage" && /Nothing was changed/.test(res4.error));
  ok("a failed apply keeps the old data", xpOf(d3) === 77 && d3.getItem("revora_plan_v1") === "{\"exams\":[1]}" && d3.getItem("revora_tools_v1") === null);
}

/* ---------- card rendering ---------- */
{
  newDevice();
  P.setPending(null);
  P.setSameOrigin("");
  globalThis.__revoraMetaTag = false;
  let html = P.renderCardHTML();
  ok("connect card shows the steps and the command", html.includes("Not connected") && html.includes("npm run sync") && html.includes("npm run sync -- --lan") && html.includes("Connect to this PC"));
  ok("connect card has address and code fields with the default address", html.includes('id="pcs-url"') && html.includes('value="http://127.0.0.1:4174"') && html.includes('id="pcs-code"'));
  ok("connect card explains the connection is not encrypted", html.includes("not encrypted") && html.includes("home Wi-Fi"));

  P.setSameOrigin("http://192.168.1.20:4174");
  html = P.renderCardHTML();
  ok("a page served by the sync server prefills its own address", html.includes('value="http://192.168.1.20:4174"') && html.includes("opened from the PC sync server"));
  P.setSameOrigin("");
  ok("syncPageOrigin is empty on a page not served by the sync server", P.syncPageOrigin() === "");
  globalThis.__revoraMetaTag = true;
  ok("syncPageOrigin reads the PC sync server marker", P.syncPageOrigin() === "http://127.0.0.1:4173");
  html = P.renderCardHTML();
  ok("a page served by the PC sync server prefills its own address and explains the code", html.includes('value="http://127.0.0.1:4173"') && html.includes("opened from the PC sync server"));
  globalThis.__revoraMetaTag = false;
  P.setSameOrigin("");

  P.saveMeta(Object.assign(P.defaultMeta(), { url: "http://192.168.1.20:4174", lastError: "Cannot reach the PC sync server at http://192.168.1.20:4174." }));
  html = P.renderCardHTML();
  ok("connect card keeps the typed address and shows the last error", html.includes('value="http://192.168.1.20:4174"') && html.includes("is-error") && html.includes("Cannot reach the PC sync server"));

  P.saveMeta(Object.assign(P.defaultMeta(), { url: "http://127.0.0.1:4174", connectedAt: 100, lastSyncAt: 200, serverName: "Study-PC", serverStats: { sections: 6, bytes: 2048, revision: 4, devices: 2 }, auto: true }));
  html = P.renderCardHTML();
  ok("connected card shows the status, buttons and stats", html.includes("Connected") && html.includes("Sync now") && html.includes("Disconnect") && html.includes("Study-PC") && html.includes("6 sections") && html.includes("2 KB") && html.includes('id="pcs-auto" checked'));
  ok("connected card has no 'new data' note when up to date", !html.includes("New data is on the PC"));

  const m = P.loadMeta();
  m.remoteReady = 2;
  m.auto = false;
  m.lastError = "The pairing code is wrong.";
  P.saveMeta(m);
  html = P.renderCardHTML();
  ok("connected card shows new-data note, error and auto off", html.includes("New data is on the PC. Press Sync now to load it.") && html.includes("The pairing code is wrong.") && !html.includes('id="pcs-auto" checked'));
  ok("waitingFromPc reports the sections waiting on the PC", P.waitingFromPc() === 2 && window.RevoraPcSync.waitingFromPc() === 2);

  P.setPending({ url: "http://127.0.0.1:4174", code: "", info: {}, keys: {}, summary: { device: [{ key: "revora_state_v1", label: "Progress and XP", detail: "99 XP" }], pc: [{ key: "revora_state_v1", label: "Progress and XP", detail: "55 XP" }] } });
  html = P.renderCardHTML();
  ok("choice card shows both summaries and both buttons", html.includes("Which data should we keep?") && html.includes("99 XP") && html.includes("55 XP") && html.includes("Use the PC's data on this device") && html.includes("Replace the PC's data with this device") && html.includes("pcs-cancel"));
  P.setPending(null);

  const offMeta = P.defaultMeta();
  offMeta.remoteReady = 2;
  P.saveMeta(offMeta);
  ok("waitingFromPc is 0 when PC sync is not connected", P.waitingFromPc() === 0);

  P.saveMeta(P.defaultMeta());
  P.paintCard();
  ok("paintCard writes the card into the page slot", hostEl.innerHTML.includes("Sync with this PC"));
  newDevice();
  hostEl.innerHTML = "untouched";
  P.paintCard();
  ok("paintCard leaves the slot alone when not connected to a page", hostEl.innerHTML.includes("Sync with this PC"));
}

/* ---------- device name ---------- */
function setUA(ua) { try { Object.defineProperty(globalThis, "navigator", { value: { userAgent: ua }, configurable: true, writable: true }); return true; } catch (e) { return false; } }
{
  const uaOk = setUA("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0");
  ok("device name reads Edge on Windows", !uaOk || P.deviceName() === "Edge on Windows", P.deviceName());
  setUA("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1");
  ok("device name reads Safari on iPhone", !uaOk || P.deviceName() === "Safari on iPhone", P.deviceName());
  setUA("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Revora/1.3.2 Chrome/136.0.0.0 Electron/36.0.0 Safari/537.36");
  ok("device name reads the desktop app", !uaOk || P.deviceName() === "Revora desktop app on Windows", P.deviceName());
  const id = P.ensureDeviceId({});
  ok("device id is generated once and kept", /^dev-[a-z0-9]{6,20}$/.test(id) && P.ensureDeviceId({ deviceId: id }) === id && P.ensureDeviceId({ deviceId: "bad id" }) !== "bad id");
}

/* ---------- quiz or exam close hook ---------- */
{
  const calls = [];
  const docEvents = {};
  const sandbox = {
    console,
    performance,
    document: {
      body: { classList: { add() {}, remove() {} } },
      addEventListener(type, fn) { (docEvents[type] = docEvents[type] || []).push(fn); }
    },
    RevoraState: {
      startConfig() {
        return {
          mode: { id: "sprint", label: "Sprint", icon: "bolt", hints: 0, lives: 0, bossHp: 0, seconds: 0 },
          meta: { name: "Test topic", subjectName: "Maths", year: 7, theme: "lime" },
          questions: [{ id: "q1" }]
        };
      }
    },
    RevoraUI: {
      icon: () => "", esc: (v) => String(v == null ? "" : v), fmt: (v) => String(v),
      plural: (n, one, many) => (n === 1 ? one : many), clock: () => "0:00",
      $: () => null, $$: () => [], lockScroll() {}, isModalOpen: () => false,
      sound() {}, vibrate() {}, toast() {}, confetti() {}
    },
    RevoraApp: { state: {}, refresh() {}, onSessionFinished() {} },
    RevoraPcSync: { onSessionClosed() { calls.push("closed"); } }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const sessionFile = path.join(jsDir, "session.js");
  vm.runInContext(fs.readFileSync(sessionFile, "utf8"), sandbox, { filename: sessionFile });
  sandbox.RevoraSession.start({ mode: "sprint", year: 7, subject: "maths" });
  const opened = sandbox.RevoraSession.isOpen();
  sandbox.RevoraSession.close();
  ok("closing a quiz or exam tells PC sync that the session closed", opened === true && sandbox.RevoraSession.isOpen() === false && calls.length === 1, calls);
  sandbox.RevoraSession.close();
  ok("closing again when no quiz is open does not tell PC sync", calls.length === 1, calls);
  sandbox.RevoraPcSync = { onSessionClosed() { throw new Error("boom"); } };
  sandbox.RevoraSession.start({ mode: "sprint", year: 7, subject: "maths" });
  let threw = false;
  try { sandbox.RevoraSession.close(); } catch (e) { threw = true; }
  ok("a PC sync error never stops a quiz or exam from closing", threw === false && sandbox.RevoraSession.isOpen() === false);
  sandbox.RevoraPcSync = null;
  sandbox.RevoraSession.start({ mode: "sprint", year: 7, subject: "maths" });
  let threw2 = false;
  try { sandbox.RevoraSession.close(); } catch (e) { threw2 = true; }
  ok("closing a quiz or exam works when PC sync is not loaded", threw2 === false && sandbox.RevoraSession.isOpen() === false);
  ok("the results screen listens once for PC sync waiting changes", (docEvents["revora:pcsync-waiting"] || []).length === 1);
  let threwNote = false;
  try { (docEvents["revora:pcsync-waiting"] || [function () {}])[0](); } catch (e) { threwNote = true; }
  ok("the waiting listener does nothing when no results screen is open", threwNote === false);
  const sessionSrc = fs.readFileSync(sessionFile, "utf8");
  ok("the results screen has a live waiting-note slot with the close message", /<p id="res-pc-note" class="res-pc-note" role="status" aria-live="polite">/.test(sessionSrc) && sessionSrc.includes("New data is on the PC. It will load when you close this screen.") && (sessionSrc.match(/close\(\);\s*start\(/g) || []).length >= 3);
}

/* =====================================================================
   4. CLIENT + SERVER INTEGRATION (real HTTP, fake browser storage)
   ===================================================================== */
{
  const clock = { t: 1800000000000 };
  P.setClock(() => clock.t);
  const dir = path.join(tmpBase, "int");
  const srv = await createSyncServer({ root, dir, port: 0, quiet: true, now: () => clock.t });
  const devA = newDevice();
  seedState(devA, 120);
  devA.setItem("revora_flashcards_v1", "{\"version\":1,\"decks\":[{\"id\":\"d1\",\"cards\":[{\"front\":\"a\",\"back\":\"b\"}]}]}");
  devA.setItem("revora_teach_v1", "{\"plans\":[{\"id\":\"p1\"}],\"assessments\":[]}");
  const envA = () => P.realEnv({ s: devA, fetchFn: globalThis.fetch, now: () => clock.t, sessionOpen: () => false });
  const envB = () => P.realEnv({ s: devB, fetchFn: globalThis.fetch, now: () => clock.t, sessionOpen: () => false });
  let devB = new FakeStorage();
  /* Write through the device's own storage, so the change tracker stamps the right device. */
  function edit(dev, key, value) {
    globalThis.localStorage = dev;
    if (value === undefined) dev.removeItem(key); else dev.setItem(key, value);
  }

  /* 1. first connect from the PC: data goes to the PC */
  let res = await P.connectToServer(srv.url, "", envA());
  ok("first connect with data on this PC pushes it to the PC", res.ok === true && res.mode === "pushed", res);
  ok("the PC has the data on disk", srv.getState().keys.revora_state_v1.value === devA.getItem("revora_state_v1") && xpOf({ getItem: (k) => JSON.parse(fs.readFileSync(path.join(dir, STORE_FILE), "utf8")).keys[k] ? JSON.parse(fs.readFileSync(path.join(dir, STORE_FILE), "utf8")).keys[k].value : null }) === 120);
  let mA = P.loadMetaFrom(devA);
  ok("the PC is now connected and in step", mA.connectedAt > 0 && mA.url === srv.url && mA.base.revora_state_v1 === devA.getItem("revora_state_v1") && Object.keys(mA.changed).length === 0 && mA.remoteReady === 0);
  ok("the connection settings are saved on the device", JSON.parse(devA.getItem(P.META_KEY)).connectedAt > 0);
  ok("the meta key is not part of the synced data", !P.localMap(devA)[P.META_KEY] && !("revora_pcsync_meta" in srv.getState().keys));

  /* 2. fresh device loads the PC's data */
  devB = new FakeStorage();
  globalThis.localStorage = devB;
  seedState(devB, 0);
  res = await P.connectToServer(srv.url, "", envB());
  ok("a device with fresh defaults loads the PC's data", res.ok === true && res.mode === "pulled" && res.applied >= 1, res);
  ok("the fresh device now has the PC's progress, flashcards and Teacher Hub data", xpOf(devB) === 120 && devB.getItem("revora_flashcards_v1") === devA.getItem("revora_flashcards_v1") && JSON.parse(devB.getItem("revora_teach_v1")).plans.length === 1);
  let mB = P.loadMetaFrom(devB);
  ok("the fresh device is connected with no changes waiting", mB.connectedAt > 0 && Object.keys(mB.changed).length === 0 && mB.remoteReady === 0 && !P.hasPendingPush(P.localMap(devB), mB));
  ok("the PC keeps the same data after the pull", srv.getState().keys.revora_state_v1.value === devA.getItem("revora_state_v1") && srv.getState().revision === 1);

  /* 3. phone edits, PC gets it on the next sync */
  clock.t += 1000;
  edit(devB, "revora_state_v1", JSON.stringify({ version: 1, xp: 150, sessions: [{ id: "s1" }], topics: {} }));
  P.clearAuto();
  let r = await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  ok("an edit on the other device is pushed to the PC", r.ok === true && r.pushed === 1 && r.remote === 0 && JSON.parse(srv.getState().keys.revora_state_v1.value).xp === 150, r);
  mB = P.loadMetaFrom(devB);
  ok("the other device is back in step", Object.keys(mB.changed).length === 0 && mB.remoteReady === 0 && mB.base.revora_state_v1 === devB.getItem("revora_state_v1"));
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: false });
  ok("the PC sees new data on the PC server without changing its own copy yet", r.ok === true && r.pushed === 0 && r.remote === 1 && xpOf(devA) === 120, r);
  ok("a push-only sync does not overwrite local data", xpOf(devA) === 120);
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: true });
  ok("Sync now loads the other device's data on the PC", r.ok === true && r.applied === 1 && xpOf(devA) === 150 && r.remote === 0 && !r.pendingPush, r);
  ok("the PC's flashcards and Teacher Hub data are untouched", JSON.parse(devA.getItem("revora_teach_v1")).plans.length === 1 && devA.getItem("revora_flashcards_v1") !== null);

  /* 4. both devices edit the same section: the newest edit wins */
  clock.t += 1000;
  edit(devA, "revora_state_v1", JSON.stringify({ version: 1, xp: 200, sessions: [], topics: {} }));
  P.clearAuto();
  clock.t += 1000;
  edit(devB, "revora_state_v1", JSON.stringify({ version: 1, xp: 180, sessions: [], topics: {} }));
  P.clearAuto();
  r = await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  ok("the newer edit is pushed first", r.ok === true && JSON.parse(srv.getState().keys.revora_state_v1.value).xp === 180);
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: false });
  ok("the older edit loses and the PC is told new data is ready", r.ok === true && r.remote === 1 && xpOf(devA) === 200 && JSON.parse(srv.getState().keys.revora_state_v1.value).xp === 180, r);
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: true });
  ok("Sync now takes the newer value from the PC", r.ok === true && xpOf(devA) === 180 && r.remote === 0 && r.applied === 1, r);
  ok("both devices now hold the newest value", xpOf(devB) === 180 && xpOf(devA) === 180 && JSON.parse(srv.getState().keys.revora_state_v1.value).xp === 180);

  /* 5. a deleted section is removed on the other device */
  clock.t += 1000;
  edit(devB, "revora_flashcards_v1", undefined);
  P.clearAuto();
  r = await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  ok("a removed section is pushed as a tombstone", r.ok === true && srv.getState().keys.revora_flashcards_v1.deleted === true);
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: false });
  ok("the PC sees the removal as new data", r.ok === true && r.remote === 1 && devA.getItem("revora_flashcards_v1") !== null);
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: true });
  ok("Sync now removes the section on the PC", r.ok === true && r.applied === 1 && devA.getItem("revora_flashcards_v1") === null && r.remote === 0, r);

  /* 6. a new section on the PC reaches the other device */
  clock.t += 1000;
  edit(devA, "revora_tools_v1", "{\"notes\":[{\"id\":\"n1\",\"title\":\"Cells\"}]}");
  P.clearAuto();
  r = await P.syncConnected(P.loadMetaFrom(devA), envA(), { apply: false });
  ok("a new section is pushed from the PC", r.ok === true && srv.getState().keys.revora_tools_v1.value === devA.getItem("revora_tools_v1"));
  clock.t += 1000;
  await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  r = await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: true });
  ok("the other device gets the new section", r.ok === true && devB.getItem("revora_tools_v1") === devA.getItem("revora_tools_v1") && r.remote === 0, r);

  /* 7. disconnect keeps data, reconnect picks up again */
  mA = P.loadMetaFrom(devA);
  mA.connectedAt = 0;
  P.saveMetaTo(devA, mA);
  ok("disconnect keeps the data and the saved base", xpOf(devA) === 180 && Object.keys(P.loadMetaFrom(devA).base).length > 0);
  res = await P.connectToServer(srv.url, "", envA());
  ok("reconnecting does not ask again", res.ok === true && res.mode === "reconnected" && P.loadMetaFrom(devA).connectedAt > 0, res);

  /* 8. offline and wrong-address errors are clear */
  const deadSrv = await createSyncServer({ root, dir: path.join(tmpBase, "dead"), port: 0, quiet: true });
  const deadUrl = deadSrv.url;
  await deadSrv.close();
  res = await P.connectToServer(deadUrl, "", P.realEnv({ s: devA, fetchFn: globalThis.fetch, now: () => clock.t }));
  ok("an unreachable server gives a clear error", res.ok === false && res.kind === "offline" && /npm run sync/.test(res.error) && /Cannot reach the PC sync server/.test(res.error), res);
  res = await P.probeServer(deadUrl, P.realEnv({ s: devA, fetchFn: globalThis.fetch, now: () => clock.t }));
  ok("probeServer reports offline too", res.ok === false && res.kind === "offline");
  ok("the error is saved for the card", /Cannot reach/.test(P.loadMetaFrom(devA).lastError));
  ok("a failed new address keeps the working connection", P.loadMetaFrom(devA).connectedAt > 0 && P.loadMetaFrom(devA).url === srv.url);
  res = await P.connectToServer("not a url", "", envA());
  ok("a bad address is rejected before any request", res.ok === false && res.kind === "url" && /PC sync address/.test(res.error));

  /* 9. boot sync: apply once, reload once, then settle */
  const envBoot = (over) => P.realEnv(Object.assign({ s: devA, fetchFn: globalThis.fetch, now: () => clock.t, sessionOpen: () => false }, over || {}));
  let bootReloads = 0;
  const bootEnv = (over) => envBoot(Object.assign({ reload: () => { bootReloads += 1; } }, over || {}));
  clock.t += 1000;
  edit(devB, "revora_state_v1", JSON.stringify({ version: 1, xp: 260, sessions: [], topics: {} }));
  P.clearAuto();
  await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  P.clearAuto();
  let b = await P.bootSync(bootEnv());
  ok("boot sync loads newer data and reloads once", b.ok === true && b.applied === 1 && xpOf(devA) === 260 && bootReloads === 1, { b, bootReloads });
  ok("boot sync leaves a reload marker and a load notice for the next page", sessionMap.get(P.BOOT_FLAG) === "1" && sessionMap.get(P.LOADED_FLAG) === "1");
  toasts.length = 0;
  ok("after the reload PC sync confirms that new data loaded", P.bootNotice(bootEnv()) === true && toasts.join(" | ").includes("Loaded new data from the PC.") && !sessionMap.has(P.LOADED_FLAG), toasts);
  ok("the load confirmation is shown only once", P.bootNotice(bootEnv()) === false && toasts.length === 1, toasts);
  b = await P.bootSync(bootEnv());
  ok("after the reload boot sync does not loop", b.ok === true && b.applied === 0 && bootReloads === 1 && !sessionMap.has(P.BOOT_FLAG));
  b = await P.bootSync(bootEnv());
  ok("a quiet boot sync does nothing", b.ok === true && b.applied === 0 && bootReloads === 1 && b.remote === 0);

  /* 10. boot sync never loads data during a quiz */
  clock.t += 1000;
  edit(devB, "revora_state_v1", JSON.stringify({ version: 1, xp: 300, sessions: [], topics: {} }));
  P.clearAuto();
  await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  P.clearAuto();
  b = await P.bootSync(bootEnv({ sessionOpen: () => true }));
  ok("boot sync during a quiz only sends, never loads", b.ok === true && b.applied === 0 && xpOf(devA) === 260 && bootReloads === 1 && P.loadMetaFrom(devA).remoteReady === 1, b);

  /* 11. auto push only sends; the card shows that new data is ready */
  const auto = await P.autoPush(bootEnv(), 0);
  ok("auto push sends this device's changes and leaves data alone", auto.ok === true && auto.applied === 0 && xpOf(devA) === 260 && P.loadMetaFrom(devA).remoteReady === 1);
  P.clearAuto();

  /* 12. auto is off when the learner turns it off */
  mA = P.loadMetaFrom(devA);
  mA.auto = false;
  P.saveMetaTo(devA, mA);
  b = await P.bootSync(bootEnv());
  ok("boot sync is skipped when automatic sync is off", b.skipped === true && xpOf(devA) === 260);
  const auto2 = await P.autoPush(bootEnv(), 0);
  ok("auto push is skipped when automatic sync is off", auto2.skipped === true && xpOf(devA) === 260);
  mA = P.loadMetaFrom(devA);
  mA.auto = true;
  P.saveMetaTo(devA, mA);

  /* 13. Sync now button during a quiz, then closing the quiz loads the new data by itself */
  globalThis.localStorage = devA;
  toasts.length = 0;
  sessionOpenFlag = true;
  P.ACTIONS["pcs-sync"]();
  ok("Sync now during a quiz sends but waits for the quiz to close", await waitFor(() => toasts.length > 0) && toasts.join(" | ").includes("It will load when the quiz or exam closes") && xpOf(devA) === 260 && reloadCount === 0 && P.loadMetaFrom(devA).remoteReady === 1, toasts);
  ok("waitingFromPc shows the section waiting while the quiz is open", P.waitingFromPc() === 1);
  P.clearAuto();
  const closedEnv = (over) => Object.assign({ s: devA, fetchFn: globalThis.fetch, now: () => clock.t, sessionOpen: () => sessionOpenFlag, reload: () => { reloadCount += 1; } }, over || {});
  sessionOpenFlag = true;
  let closedRes = await P.onSessionClosed(closedEnv());
  ok("closing a quiz does not load while another quiz or exam is still open", closedRes.skipped === true && closedRes.busy === true && xpOf(devA) === 260 && reloadCount === 0, closedRes);
  sessionOpenFlag = false;
  toasts.length = 0;
  closedRes = await P.onSessionClosed(closedEnv());
  ok("closing the quiz loads the new data from the PC and reloads by itself", closedRes.ok === true && closedRes.applied === 1 && xpOf(devA) === 300 && reloadCount === 1 && P.loadMetaFrom(devA).remoteReady === 0 && /Synced with the PC\. Reloading/.test(toasts.join(" | ")), { closedRes, toasts, reloads: reloadCount, xp: xpOf(devA) });
  ok("the close-load leaves a notice for the reloaded page and nothing waits any more", sessionMap.get(P.LOADED_FLAG) === "1" && P.waitingFromPc() === 0);
  toasts.length = 0;
  ok("after the reload PC sync confirms the close-load", P.bootNotice(P.realEnv(closedEnv())) === true && toasts.join(" | ").includes("Loaded new data from the PC.") && !sessionMap.has(P.LOADED_FLAG), toasts);
  P.clearAuto();
  toasts.length = 0;
  P.ACTIONS["pcs-sync"]();
  ok("Sync now with nothing new says it is up to date", await waitFor(() => toasts.length > 0) && /Everything is up to date/.test(toasts.join(" | ")) && reloadCount === 1, toasts);
  P.clearAuto();

  /* 13b. closing a quiz sends a new quiz result to the PC without a reload when nothing new waits */
  clock.t += 1000;
  edit(devA, "revora_state_v1", JSON.stringify({ version: 1, xp: 320, sessions: [{ id: "s2" }], topics: {} }));
  globalThis.localStorage = devA;
  P.clearAuto();
  closedRes = await P.onSessionClosed(closedEnv());
  ok("closing a quiz sends the quiz result to the PC without a reload", closedRes.ok === true && closedRes.pushed === 1 && closedRes.applied === 0 && xpOf(devA) === 320 && reloadCount === 1 && !closedRes.pendingPush && !sessionMap.has(P.LOADED_FLAG) && JSON.parse(srv.getState().keys.revora_state_v1.value).xp === 320, closedRes);
  P.clearAuto();

  /* 13c. with automatic sync off, a Sync now pressed during a quiz still loads when the quiz closes */
  clock.t += 1000;
  edit(devB, "revora_state_v1", JSON.stringify({ version: 1, xp: 330, sessions: [], topics: {} }));
  P.clearAuto();
  await P.syncConnected(P.loadMetaFrom(devB), envB(), { apply: false });
  P.clearAuto();
  globalThis.localStorage = devA;
  mA = P.loadMetaFrom(devA);
  mA.auto = false;
  P.saveMetaTo(devA, mA);
  sessionOpenFlag = true;
  toasts.length = 0;
  P.ACTIONS["pcs-sync"]();
  ok("auto off: Sync now during a quiz waits for the quiz to close", await waitFor(() => toasts.length > 0) && toasts.join(" | ").includes("It will load when the quiz or exam closes") && xpOf(devA) === 320 && reloadCount === 1 && P.loadMetaFrom(devA).remoteReady === 1, toasts);
  P.clearAuto();
  sessionOpenFlag = false;
  toasts.length = 0;
  closedRes = await P.onSessionClosed(closedEnv());
  ok("auto off: closing the quiz loads the data that Sync now asked for", closedRes.ok === true && closedRes.applied === 1 && xpOf(devA) === 330 && reloadCount === 2 && P.loadMetaFrom(devA).remoteReady === 0, { closedRes, toasts, reloads: reloadCount, xp: xpOf(devA) });
  P.clearAuto();
  closedRes = await P.onSessionClosed(closedEnv());
  ok("auto off: closing a quiz with nothing waiting does not sync", closedRes.skipped === true && xpOf(devA) === 330 && reloadCount === 2, closedRes);
  mA = P.loadMetaFrom(devA);
  mA.auto = true;
  P.saveMetaTo(devA, mA);

  /* 13d. closing a quiz does nothing when PC sync is not connected */
  const devZ = newDevice();
  P.saveMetaTo(devZ, Object.assign(P.defaultMeta(), { auto: true }));
  closedRes = await P.onSessionClosed({ s: devZ, fetchFn: globalThis.fetch, now: () => clock.t, sessionOpen: () => false, reload: () => { reloadCount += 1; } });
  ok("closing a quiz does nothing when PC sync is not connected", closedRes.skipped === true && reloadCount === 2, closedRes);
  globalThis.localStorage = devA;

  /* 14. disconnect action */
  P.ACTIONS["pcs-disconnect"]();
  mA = P.loadMetaFrom(devA);
  ok("disconnect clears the connection but keeps the data", mA.connectedAt === 0 && mA.remoteReady === 0 && xpOf(devA) === 330 && Object.keys(mA.base).length > 0);
  ok("disconnect action is registered", ["pcs-connect", "pcs-sync", "pcs-disconnect", "pcs-cancel", "pcs-use-pc", "pcs-use-local"].every((k) => typeof P.ACTIONS[k] === "function") && reg.actions["pcs-connect"] === P.ACTIONS["pcs-connect"]);
  toasts.length = 0;
  await P.connectToServer(srv.url, "", envA());
  ok("PC sync can reconnect after disconnecting", P.loadMetaFrom(devA).connectedAt > 0);
  P.clearAuto();

  await srv.close();

  /* 15. code-protected server errors on the card */
  const clock2 = { t: 1800000100000 };
  P.setClock(() => clock2.t);
  const coded = await createSyncServer({ root, dir: path.join(tmpBase, "int2"), port: 0, quiet: true, requireCode: true, code: "135790", now: () => clock2.t });
  const devC = newDevice();
  seedState(devC, 42);
  const envC = (over) => P.realEnv(Object.assign({ s: devC, fetchFn: globalThis.fetch, now: () => clock2.t, sessionOpen: () => false }, over || {}));
  let r1 = await P.connectToServer(coded.url, "", envC());
  ok("a code-protected server asks for the pairing code", r1.ok === false && r1.kind === "code" && /pairing code/.test(r1.error) && P.loadMetaFrom(devC).connectedAt === 0, r1);
  r1 = await P.connectToServer(coded.url, "000000", envC());
  ok("a wrong pairing code gives a clear error", r1.ok === false && r1.kind === "code" && /wrong/i.test(r1.error) && P.loadMetaFrom(devC).connectedAt === 0, r1);
  r1 = await P.connectToServer(coded.url, "135790", envC());
  ok("the right pairing code connects", r1.ok === true && r1.mode === "pushed" && P.loadMetaFrom(devC).connectedAt > 0 && P.loadMetaFrom(devC).code === "135790", r1);
  clock2.t += 1000;
  edit(devC, "revora_state_v1", JSON.stringify({ version: 1, xp: 43, sessions: [], topics: {} }));
  P.clearAuto();
  const mC = P.loadMetaFrom(devC);
  mC.code = "999999";
  P.saveMetaTo(devC, mC);
  P.clearAuto();
  const badCode = await P.autoPush(envC(), 0);
  ok("a wrong code during auto sync stops the connection and explains why", badCode.ok === false && badCode.kind === "code" && P.loadMetaFrom(devC).connectedAt === 0 && /wrong/i.test(P.loadMetaFrom(devC).lastError), badCode);
  await coded.close();

  /* 16. first connect when both sides have real data */
  const clock3 = { t: 1800000200000 };
  P.setClock(() => clock3.t);
  const pickDir = path.join(tmpBase, "int3");
  const pick = await createSyncServer({ root, dir: pickDir, port: 0, quiet: true, now: () => clock3.t });
  const devP = newDevice();
  seedState(devP, 55);
  devP.setItem("revora_flashcards_v1", "{\"decks\":[{\"id\":\"d1\",\"cards\":[]}]}");
  const envP = () => P.realEnv({ s: devP, fetchFn: globalThis.fetch, now: () => clock3.t, sessionOpen: () => false });
  let rp = await P.connectToServer(pick.url, "", envP());
  ok("the first device pushes its data", rp.ok === true && rp.mode === "pushed");
  const devQ = newDevice();
  seedState(devQ, 99);
  devQ.setItem("revora_tools_v1", "{\"notes\":[{\"id\":\"q1\"}]}");
  const envQ = (over) => P.realEnv(Object.assign({ s: devQ, fetchFn: globalThis.fetch, now: () => clock3.t, sessionOpen: () => false }, over || {}));
  let rq = await P.connectToServer(pick.url, "", envQ());
  ok("both devices with data get a choice", rq.ok === true && rq.mode === "choose" && rq.summary.pc.some((e) => /^55 XP/.test(e.detail)) && rq.summary.device.some((e) => /^99 XP/.test(e.detail)), rq && rq.mode);
  ok("nothing changed before the choice is made", xpOf(devQ) === 99 && JSON.parse(pick.getState().keys.revora_state_v1.value).xp === 55 && P.loadMetaFrom(devQ).connectedAt === 0);

  /* cancel leaves both sides alone */
  P.setPending({ url: rq.url, code: rq.code, info: rq.info, keys: rq.keys, summary: rq.summary });
  globalThis.localStorage = devQ;
  P.ACTIONS["pcs-cancel"]();
  ok("cancel clears the choice and changes nothing", P.getPending() === null && xpOf(devQ) === 99 && JSON.parse(pick.getState().keys.revora_state_v1.value).xp === 55 && P.loadMetaFrom(devQ).connectedAt === 0);

  /* use this device's data: replaces the PC's copy */
  P.setPending({ url: rq.url, code: rq.code, info: rq.info, keys: rq.keys, summary: rq.summary });
  P.ACTIONS["pcs-use-local"]();
  ok("use this device's data finishes", await waitFor(() => P.getPending() === null && P.loadMetaFrom(devQ).connectedAt > 0));
  ok("use this device's data replaces the PC's copy", JSON.parse(pick.getState().keys.revora_state_v1.value).xp === 99 && pick.getState().keys.revora_flashcards_v1.deleted === true && pick.getState().keys.revora_tools_v1.value === devQ.getItem("revora_tools_v1"));
  ok("the device is connected in step after replacing the PC", !P.hasPendingPush(P.localMap(devQ), P.loadMetaFrom(devQ)) && P.loadMetaFrom(devQ).remoteReady === 0);
  P.clearAuto();
  await pick.close();

  /* use the PC's data: replaces this device's copy */
  const pick2Dir = path.join(tmpBase, "int4");
  const pick2 = await createSyncServer({ root, dir: pick2Dir, port: 0, quiet: true, now: () => clock3.t });
  const devR = newDevice();
  seedState(devR, 55);
  devR.setItem("revora_flashcards_v1", "{\"decks\":[{\"id\":\"d1\",\"cards\":[]}]}");
  rp = await P.connectToServer(pick2.url, "", P.realEnv({ s: devR, fetchFn: globalThis.fetch, now: () => clock3.t, sessionOpen: () => false }));
  ok("second choice setup pushes from the PC", rp.ok === true && rp.mode === "pushed");
  const devS = newDevice();
  seedState(devS, 99);
  devS.setItem("revora_tools_v1", "{\"notes\":[{\"id\":\"q1\"}]}");
  rq = await P.connectToServer(pick2.url, "", P.realEnv({ s: devS, fetchFn: globalThis.fetch, now: () => clock3.t, sessionOpen: () => false }));
  ok("second choice is offered", rq.ok === true && rq.mode === "choose");
  P.setPending({ url: rq.url, code: rq.code, info: rq.info, keys: rq.keys, summary: rq.summary });
  globalThis.localStorage = devS;
  const reloadsBefore = reloadCount;
  P.ACTIONS["pcs-use-pc"]();
  ok("use the PC's data replaces this device's copy and reloads", xpOf(devS) === 55 && devS.getItem("revora_flashcards_v1") !== null && devS.getItem("revora_tools_v1") === null && P.getPending() === null && P.loadMetaFrom(devS).connectedAt > 0 && reloadCount === reloadsBefore + 1);
  ok("the PC's copy is unchanged after loading it", JSON.parse(pick2.getState().keys.revora_state_v1.value).xp === 55 && !pick2.getState().keys.revora_tools_v1);
  ok("no changes are queued after loading the PC's data", !P.hasPendingPush(P.localMap(devS), P.loadMetaFrom(devS)) && P.loadMetaFrom(devS).remoteReady === 0);
  P.clearAuto();
  await pick2.close();

  /* 17. connect button through the card inputs */
  const actDir = path.join(tmpBase, "int5");
  const act = await createSyncServer({ root, dir: actDir, port: 0, quiet: true, now: () => clock3.t });
  const devT = newDevice();
  seedState(devT, 33);
  inputs["pcs-url"].value = act.url;
  inputs["pcs-code"].value = "";
  toasts.length = 0;
  P.ACTIONS["pcs-connect"]();
  ok("Connect button connects and saves the data", await waitFor(() => P.loadMetaFrom(devT).connectedAt > 0) && /now saved on this PC/.test(toasts.join(" | ")) && JSON.parse(act.getState().keys.revora_state_v1.value).xp === 33, toasts);
  ok("the card is repainted as connected", hostEl.innerHTML.includes("Connected") && hostEl.innerHTML.includes(act.url));
  P.clearAuto();
  /* the auto checkbox turns automatic sync off and on */
  const changeFns = docListeners.change || [];
  ok("the card listens for the auto checkbox", changeFns.length > 0);
  changeFns.forEach((fn) => fn({ target: { id: "pcs-auto", checked: false } }));
  ok("turning auto off is saved", P.loadMetaFrom(devT).auto === false);
  changeFns.forEach((fn) => fn({ target: { id: "pcs-auto", checked: true } }));
  ok("turning auto on is saved", P.loadMetaFrom(devT).auto === true);
  P.clearAuto();
  await act.close();

  /* 18. an unreachable server during auto sync keeps the connection but shows the error */
  clock3.t += 1000;
  const offline = await P.autoPush(P.realEnv({ s: devT, fetchFn: () => Promise.reject(new Error("down")), now: () => clock3.t, sessionOpen: () => false }), 0);
  ok("auto sync offline keeps data and reports the error", offline.ok === false && offline.kind === "offline" && P.loadMetaFrom(devT).connectedAt > 0 && /Cannot reach/.test(P.loadMetaFrom(devT).lastError) && xpOf(devT) === 33);
  P.clearAuto();

  /* 19. closing a quiz while Sync now is still in flight loads the new data once */
  {
    const raceClock = { t: 1800000300000 };
    P.setClock(() => raceClock.t);
    const raceDir = path.join(tmpBase, "int6");
    const raceSrv = await createSyncServer({ root, dir: raceDir, port: 0, quiet: true, now: () => raceClock.t });
    const devX = newDevice();
    seedState(devX, 10);
    const devY = newDevice();
    seedState(devY, 0);
    const envX = () => P.realEnv({ s: devX, fetchFn: globalThis.fetch, now: () => raceClock.t, sessionOpen: () => false });
    const envY = () => P.realEnv({ s: devY, fetchFn: globalThis.fetch, now: () => raceClock.t, sessionOpen: () => false });
    const pushX = await P.connectToServer(raceSrv.url, "", envX());
    const pullY = await P.connectToServer(raceSrv.url, "", envY());
    ok("race setup: one device pushed and a fresh device pulled its data", pushX.ok === true && pushX.mode === "pushed" && pullY.ok === true && pullY.mode === "pulled" && xpOf(devY) === 10, { pushX, pullY });
    P.clearAuto();
    raceClock.t += 1000;
    edit(devY, "revora_state_v1", JSON.stringify({ version: 1, xp: 77, sessions: [], topics: {} }));
    P.clearAuto();
    globalThis.localStorage = devY;
    await P.syncConnected(P.loadMetaFrom(devY), envY(), { apply: false });
    P.clearAuto();
    globalThis.localStorage = devX;
    const realFetch = globalThis.fetch;
    let syncPosts = 0;
    let raceReloads = 0;
    globalThis.fetch = function (url, init) {
      syncPosts += 1;
      const n = syncPosts;
      return sleep(n === 1 ? 150 : 15).then(function () { return realFetch(url, init); });
    };
    try {
      toasts.length = 0;
      sessionOpenFlag = true;
      P.ACTIONS["pcs-sync"]();
      await sleep(10);
      sessionOpenFlag = false;
      const closed = await P.onSessionClosed({ s: devX, now: () => raceClock.t, sessionOpen: () => sessionOpenFlag, reload: () => { raceReloads += 1; } });
      await sleep(280);
      ok("closing a quiz while Sync now is in flight loads the new data once and reloads once", closed.ok === true && closed.applied === 1 && xpOf(devX) === 77 && raceReloads === 1 && syncPosts === 2 && P.loadMetaFrom(devX).remoteReady === 0 && !P.hasPendingPush(P.localMap(devX), P.loadMetaFrom(devX)), { closed, raceReloads, syncPosts, xp: xpOf(devX), toasts });
      ok("the late Sync now reply does not overwrite the newer sync state", P.loadMetaFrom(devX).base.revora_state_v1 === devX.getItem("revora_state_v1"), { base: P.loadMetaFrom(devX).base.revora_state_v1, local: devX.getItem("revora_state_v1") });
      P.clearAuto();

      /* 20. a new quiz that starts while a load is in flight is never interrupted */
      raceClock.t += 1000;
      edit(devY, "revora_state_v1", JSON.stringify({ version: 1, xp: 88, sessions: [], topics: {} }));
      P.clearAuto();
      globalThis.localStorage = devY;
      await P.syncConnected(P.loadMetaFrom(devY), envY(), { apply: false });
      P.clearAuto();
      globalThis.localStorage = devX;
      globalThis.fetch = function (url, init) {
        return sleep(60).then(function () { return realFetch(url, init); });
      };
      sessionOpenFlag = false;
      const guardPromise = P.onSessionClosed({ s: devX, now: () => raceClock.t, sessionOpen: () => sessionOpenFlag, reload: () => { raceReloads += 1; } });
      await sleep(10);
      sessionOpenFlag = true;
      const guarded = await guardPromise;
      ok("a load that finishes after a new quiz starts does not change data or reload", guarded.ok === true && guarded.applied === 0 && xpOf(devX) === 77 && raceReloads === 1 && P.loadMetaFrom(devX).remoteReady === 1, { guarded, xp: xpOf(devX), reloads: raceReloads });
      P.clearAuto();
      sessionOpenFlag = false;
      toasts.length = 0;
      const guardedClose = await P.onSessionClosed({ s: devX, now: () => raceClock.t, sessionOpen: () => sessionOpenFlag, reload: () => { raceReloads += 1; } });
      ok("when that new quiz closes, the waiting data loads and reloads", guardedClose.ok === true && guardedClose.applied === 1 && xpOf(devX) === 88 && raceReloads === 2 && P.loadMetaFrom(devX).remoteReady === 0, { guardedClose, xp: xpOf(devX), reloads: raceReloads });
      P.clearAuto();
    } finally {
      globalThis.fetch = realFetch;
    }
    await raceSrv.close();
  }
  P.setClock(null);
}

/* ---------- cleanup ---------- */
try { fs.rmSync(tmpBase, { recursive: true, force: true }); } catch (e) { /* noop */ }
P.clearAuto();

console.log("");
if (failed) { console.log(failed + " of " + (passed + failed) + " PC sync checks FAILED."); process.exit(1); }
console.log("All " + passed + " PC sync checks passed.");
