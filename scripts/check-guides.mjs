#!/usr/bin/env node
/* Check the Revora Revision Guides logic without a browser. Usage: node scripts/check-guides.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");

globalThis.window = globalThis;
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => { store.set(k, String(v)); },
  removeItem: (k) => { store.delete(k); }
};
function load(file) {
  const full = path.join(jsDir, file);
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}

/* Real question bank. */
["bank-core.js", "bank-maths.js", "bank-english.js", "bank-science.js", "bank-history.js", "bank-geography.js", "bank-computing.js", "bank-french.js"].forEach(load);
const Bank = globalThis.RevoraBank;
Bank.build();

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
let printed = 0;
globalThis.RevoraUI = {
  esc, icon: (n, s) => `<svg data-ic="${n}" width="${s || 18}"></svg>`, fmt: (n) => String(n), plural: (n, one, many) => (n === 1 ? one : (many || one + "s")),
  toast: (m, o) => toasts.push(m), sound: () => {},
  openModal: (o) => { modal = o; }, closeModal: () => { modal = null; },
  confirmDialog: (o) => { modal = { confirm: o }; }, isModalOpen: () => !!modal, $: () => null, $$: () => []
};
let refreshCount = 0;
let lastSession = null;
let printCalls = 0;
globalThis.print = () => { printCalls += 1; };
globalThis.RevoraApp = {
  route: { name: "guides", params: {} },
  state: { settings: { reduceMotion: true } },
  refresh: () => { refreshCount += 1; },
  go: () => {}
};
globalThis.RevoraSession = { start: (opts) => { lastSession = opts; } };
globalThis.RevoraState = {
  correctAnswerText: (q) => (q.type === "mcq" ? String(q.options[q.correct]) : String(q.answer)),
  loadState: () => ({ topics: {} }),
  masteryForTopic: () => 0,
  topicStatus: () => "new"
};
globalThis.document = {
  addEventListener() {}, removeEventListener() {}, hidden: false,
  getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
  createElement: () => ({ style: {}, setAttribute() {}, click() {} }), body: { appendChild() {}, removeChild() {} }
};

load("guides.js");
const G = globalThis.RevoraGuides && globalThis.RevoraGuides._test;
if (!G) { console.error("RevoraGuides._test is missing"); process.exit(1); }

let passed = 0, failed = 0;
function ok(name, cond, extra) {
  if (cond) { passed += 1; console.log("ok   " + name); }
  else { failed += 1; console.log("FAIL " + name + (extra !== undefined ? " -> " + JSON.stringify(extra) : "")); }
}
function eq(name, actual, expected) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  ok(name, a === e, a === e ? undefined : { actual: a, expected: e });
}

/* ---------- 1. storage ---------- */
eq("default store", G.defaultStore(), { year: 7, subject: "", topicId: "", tab: "guide", seed: 0 });
eq("sanitize rejects bad values", G.sanitizeStore({ year: 99, subject: 5, topicId: null, tab: "x", seed: -4 }), { year: 7, subject: "", topicId: "", tab: "guide", seed: 0 });
eq("sanitize keeps valid values", G.sanitizeStore({ year: 10, subject: "maths", topicId: "algebra", tab: "glossary", seed: 7 }), { year: 10, subject: "maths", topicId: "algebra", tab: "glossary", seed: 7 });
eq("sanitize wraps huge seed", G.sanitizeStore({ seed: 123456 }).seed, 23456);
G.clearStore();
eq("load after clear is default", G.loadStore(), G.defaultStore());
G.saveStore({ year: 9, subject: "science", topicId: "cells", tab: "glossary", seed: 3 });
eq("save/load round trip", G.loadStore(), { year: 9, subject: "science", topicId: "cells", tab: "glossary", seed: 3 });
G.clearStore();

/* ---------- 2. selection + data ---------- */
const rawTopics = [];
Object.keys(Bank.subjects).forEach((sid) => {
  (Bank.subjects[sid].topics || []).forEach((t) => rawTopics.push({ sid, t }));
});
eq("bank has 176 topics", rawTopics.length, 176);
eq("bank has 7 subjects", G.subjectsFor(7).length, 7);

const sel = G.normaliseSelection(G.defaultStore());
ok("default selection picks a subject with topics", G.subjectsFor(7).some((s) => s.id === sel.subject), sel);
ok("default selection picks a topic with questions", G.topicsFor(7, sel.subject).some((t) => t.id === sel.topicId), sel);
const fixed = G.normaliseSelection({ year: 11, subject: "does-not-exist", topicId: "nope", tab: "guide", seed: 0 });
ok("bad subject is replaced", G.topicsFor(11, fixed.subject).length > 0, fixed);
const keptTopic = G.normaliseSelection({ year: 7, subject: sel.subject, topicId: sel.topicId, tab: "guide", seed: 0 });
eq("valid selection is kept", [keptTopic.subject, keptTopic.topicId], [sel.subject, sel.topicId]);
eq("parseGuideKey valid", G.parseGuideKey("maths:9:algebra"), { subject: "maths", year: 9, topicId: "algebra" });
eq("parseGuideKey bad year", G.parseGuideKey("maths:3:algebra"), null);
eq("parseGuideKey missing parts", G.parseGuideKey("maths:9"), null);
eq("parseGuideKey empty", G.parseGuideKey(null), null);

let withFacts = 0, factsTotal = 0, badFacts = 0, questTopics = 0;
rawTopics.forEach(({ sid, t }) => {
  const facts = G.factsFor(Number(t.year), sid, t.id);
  if (facts.length) { withFacts += 1; factsTotal += facts.length; }
  facts.forEach((f) => { if (!f.term || !f.detail) badFacts += 1; });
  if (Bank.getTopic(Number(t.year), sid, t.id).questions.length) questTopics += 1;
});
eq("every bank topic has questions", questTopics, 176);
ok("most topics have key facts", withFacts >= 170, { withFacts });
eq("no empty facts", badFacts, 0);
ok("bank holds thousands of key facts", factsTotal > 2000, { factsTotal });
const gloss = G.glossaryEntries();
eq("glossary covers every bank fact pair", gloss.length, factsTotal);
ok("glossary entries are complete", gloss.every((e) => e.term && e.detail && e.subjectName && e.topicName && e.year >= 7 && e.key.includes(":")));
eq("factsFor unknown topic", G.factsFor(7, "maths", "nope"), []);
eq("factsFor wrong year", G.factsFor(99, "maths", "number-sense"), []);

/* ---------- 3. glossary filter ---------- */
const ph = G.filterGlossary("photosynthesis", "", 60);
ok("glossary search finds photosynthesis", ph.total >= 1 && ph.items.some((e) => (e.term + " " + e.detail).toLowerCase().includes("photosynthesis")), ph.total);
const phUpper = G.filterGlossary("PHOTOSYNTHESIS", "", 60);
eq("glossary search is case-insensitive", phUpper.total, ph.total);
const phSci = G.filterGlossary("photosynthesis", "science", 60);
const phMaths = G.filterGlossary("photosynthesis", "maths", 60);
ok("subject filter narrows results", phSci.total >= 1 && phMaths.total === 0, { sci: phSci.total, maths: phMaths.total });
const multi = G.filterGlossary("prime number", "", 60);
ok("multi-word search finds prime number", multi.total >= 1 && multi.items.some((e) => e.term.toLowerCase().includes("prime")), multi.total);
eq("no match returns nothing", G.filterGlossary("zzzzqqqxxxx", "", 60).total, 0);
const all = G.filterGlossary("", "", 60);
eq("glossary list is capped at the limit", all.items.length, 60);
ok("glossary total is reported when capped", all.total > 60 && all.limited === true, { total: all.total });
const allBig = G.filterGlossary("", "", 300);
eq("limit is clamped to 300", allBig.items.length, Math.min(300, allBig.total));
const alpha = G.filterGlossary("", "", 300);
ok("alphabetical order when no query", alpha.items.every((e, i, arr) => i === 0 || arr[i - 1].term.toLowerCase().localeCompare(e.term.toLowerCase()) <= 0));
const uniq = new Set(allBig.items.map((e) => e.term.toLowerCase() + "|" + e.detail.toLowerCase()));
eq("glossary results are de-duplicated", uniq.size, allBig.items.length);
const rank = G.filterGlossary("factor", "", 60);
const firstTermStart = rank.items.findIndex((e) => e.term.toLowerCase().startsWith("factor"));
ok("term matches rank first", firstTermStart >= 0 && firstTermStart < 10, firstTermStart);

/* ---------- 4. quick check ---------- */
const t7 = G.topicsFor(7, "maths")[0];
const meta7 = Bank.getTopic(7, "maths", t7.id);
const pool7 = meta7.questions;
const qa = G.pickQuickCheck(7, "maths", t7.id, 0, 6);
eq("quick check returns 6 questions", qa.length, 6);
ok("quick check uses only this topic's questions", qa.every((q) => pool7.indexOf(q) >= 0));
eq("quick check has no repeats", new Set(qa.map((q) => q.id)).size, qa.length);
const qaAgain = G.pickQuickCheck(7, "maths", t7.id, 0, 6);
eq("quick check is deterministic for a seed", qaAgain.map((q) => q.id), qa.map((q) => q.id));
const qb = G.pickQuickCheck(7, "maths", t7.id, 1, 6);
ok("shuffle seed changes the set or order", JSON.stringify(qb.map((q) => q.id)) !== JSON.stringify(qa.map((q) => q.id)));
eq("count clamp minimum", G.pickQuickCheck(7, "maths", t7.id, 0, 0).length, 1);
eq("count clamp maximum", G.pickQuickCheck(7, "maths", t7.id, 0, 99).length, Math.min(12, pool7.length));
if (pool7.some((q) => q.type === "input")) {
  ok("quick check includes a written question when one exists", qa.some((q) => q.type === "input"));
}
let checkedTopics = 0, badQuick = 0;
rawTopics.slice(0, 60).forEach(({ sid, t }) => {
  const qs = G.pickQuickCheck(Number(t.year), sid, t.id, 2, 6);
  const pool = Bank.getTopic(Number(t.year), sid, t.id).questions;
  checkedTopics += 1;
  if (!qs.length || qs.some((q) => pool.indexOf(q) < 0) || new Set(qs.map((q) => q.id)).size !== qs.length) badQuick += 1;
});
ok("quick check is valid across 60 topics", checkedTopics === 60 && badQuick === 0, { checkedTopics, badQuick });
eq("quick check unknown topic", G.pickQuickCheck(7, "maths", "nope", 0, 6), []);

const mcq = pool7.find((q) => q.type === "mcq");
const inp = pool7.find((q) => q.type === "input");
eq("answerFor mcq", G.answerFor(mcq), mcq.options[mcq.correct]);
if (inp) eq("answerFor input", G.answerFor(inp), inp.answer);

/* ---------- 5. printable sheet ---------- */
const sheet = G.sheetHTML(7, "maths", t7.id, { seed: 0, count: 6 });
ok("sheet has brand", sheet.includes("Revora Revision Guide"));
ok("sheet has topic name", sheet.includes(esc(meta7.name)));
ok("sheet has subject and year", sheet.includes("Maths") && sheet.includes("Year 7"));
ok("sheet has key facts heading", sheet.includes("Key facts"));
ok("sheet has test yourself heading", sheet.includes("Test yourself"));
ok("sheet has answers page", sheet.includes("gd-sheet-key") && sheet.includes("<h2>Answers</h2>"));
ok("sheet has a name and date line", sheet.includes("Name:") && sheet.includes("Date:"));
ok("sheet lists every fact", G.factsFor(7, "maths", t7.id).every((f) => sheet.includes(esc(f.term)) && sheet.includes(esc(f.detail))));
ok("sheet lists the quick-check questions", qa.every((q) => sheet.includes(esc(q.q))));
ok("sheet has a footer disclaimer", sheet.includes("Not an exam board paper"));
const sheetNoKey = G.sheetHTML(7, "maths", t7.id, { seed: 0, count: 6, includeKey: false });
ok("sheet can omit the answer key", !sheetNoKey.includes("gd-sheet-key") && sheetNoKey.includes("Test yourself"));
eq("sheet unknown topic is empty", G.sheetHTML(7, "maths", "nope", {}), "");
eq("sheet unknown subject is empty", G.sheetHTML(7, "nope", t7.id, {}), "");
let sheetsOk = true;
rawTopics.forEach(({ sid, t }) => {
  const facts = G.factsFor(Number(t.year), sid, t.id);
  const html = G.sheetHTML(Number(t.year), sid, t.id, { seed: 1 });
  if (facts.length && (!html || !html.includes("gd-sheet") || html.includes("<script"))) sheetsOk = false;
  if (!facts.length && html !== "") sheetsOk = false;
});
ok("a valid sheet builds for every topic with facts", sheetsOk);

/* ---------- 6. render ---------- */
G.resetViewState();
G.clearStore();
const html = G.renderGuides();
ok("guides root renders", html.includes('id="gd-root"') && html.includes("page-guides"));
ok("both tabs render", html.includes('data-tab="guide"') && html.includes('data-tab="glossary"'));
ok("picker renders", html.includes('data-gd-pick="year"') && html.includes('data-gd-pick="subject"') && html.includes('data-gd-pick="topic"'));
ok("guide heading and key facts render", html.includes("<h2>" + esc(meta7.name) + "</h2>") && html.includes("Key facts"));
ok("quick check renders with hidden answers", html.includes("gd-qs") && html.includes("gd-ans\" hidden") && html.includes("Show answers"));
ok("practice buttons render all modes", G.PLAY_MODES.every((m) => html.includes('data-action="gd-play" data-mode="' + m.id + '"')));
ok("print button renders", html.includes('data-action="gd-print"') && html.includes("Print this guide as a revision sheet") && !html.includes("one-page"));
ok("mastery card renders", html.includes("Your progress") && html.includes("mastery"));
ok("topic count stat renders", html.includes("176 topic guides"));
ok("glossary stat renders with unique terms", html.includes(G.uniqueTermCount() + " key terms in the glossary") && G.uniqueTermCount() === G.filterGlossary("", "", 1).total, G.uniqueTermCount());
ok("all IDs unique enough to wire", (html.match(/id="gd-guide-card"/g) || []).length === 1);
ok("no unescaped script tag in render", !html.includes("<script"));

G.saveStore({ year: 7, subject: "maths", topicId: t7.id, tab: "glossary", seed: 0 });
const glossHtml = G.renderGuides();
ok("glossary tab renders search and filter", glossHtml.includes('id="gd-gloss-q"') && glossHtml.includes('id="gd-gloss-subject"'));
ok("glossary tab lists first 60 terms", (glossHtml.match(/class="gd-gloss-item"/g) || []).length === 60 && glossHtml.includes("Showing the first 60 of "));
ok("glossary items have open-guide buttons", glossHtml.includes('data-action="gd-open-guide"') && /data-key="[a-z]+:\d+:[a-z0-9-]+"/.test(glossHtml));
ok("glossary tab has no guide card", !glossHtml.includes('id="gd-guide-card"'));
G.resetViewState();
G.clearStore();

/* ---------- 7. actions ---------- */
let before = refreshCount;
reg.actions["gd-tab"]({ tab: "glossary" });
ok("gd-tab switches to glossary and refreshes", G.loadStore().tab === "glossary" && refreshCount === before + 1);
reg.actions["gd-tab"]({ tab: "guide" });
eq("gd-tab switches back", G.loadStore().tab, "guide");
before = refreshCount;
reg.actions["gd-shuffle"]();
eq("gd-shuffle increments seed", G.loadStore().seed, 1);
ok("gd-shuffle refreshes", refreshCount === before + 1);

before = refreshCount;
reg.actions["gd-open-guide"]({ key: "science:8:" + Bank.getTopics(8, "science")[0].id });
const opened = G.loadStore();
eq("gd-open-guide opens the right guide", [opened.subject, opened.year, opened.topicId, opened.tab], ["science", 8, Bank.getTopics(8, "science")[0].id, "guide"]);
ok("gd-open-guide refreshes", refreshCount === before + 1);
reg.actions["gd-open-guide"]({ key: "bad-key" });
eq("gd-open-guide ignores bad keys", [G.loadStore().subject, G.loadStore().year], ["science", 8]);

lastSession = null;
reg.actions["gd-play"]({ mode: "sprint" });
ok("sprint starts a topic session", lastSession && lastSession.mode === "sprint" && !lastSession.smart && lastSession.topicId === opened.topicId && lastSession.subject === "science" && lastSession.year === 8, lastSession);
reg.actions["gd-play"]({ mode: "boss" });
ok("boss starts a boss session", lastSession.mode === "boss" && lastSession.topicId === opened.topicId, lastSession);
reg.actions["gd-play"]({ mode: "exam" });
ok("exam starts an exam session", lastSession.mode === "exam" && lastSession.topicId === opened.topicId, lastSession);
reg.actions["gd-play"]({ mode: "smart" });
ok("smart starts a smart practice mix", lastSession.mode === "sprint" && lastSession.smart === true && lastSession.subject === "science" && lastSession.topicId === undefined, lastSession);

lastSession = null;
reg.actions["gd-play"]({ mode: "unknown" });
ok("unknown mode falls back to sprint", lastSession && lastSession.mode === "sprint" && !lastSession.smart, lastSession);

modal = null;
G.saveStore({ year: 7, subject: "maths", topicId: t7.id, tab: "guide", seed: 0 });
reg.actions["gd-print"]();
ok("gd-print opens a print preview modal", !!(modal && modal.html && modal.html.includes("gd-sheet") && modal.html.includes(esc(meta7.name))));
ok("print preview has a print button", !!(modal && modal.html.includes('data-action="gd-print-run"')));
const beforePrint = printCalls;
reg.actions["gd-print-run"]();
eq("gd-print-run calls window.print", printCalls, beforePrint + 1);
reg.actions["gd-toggle-ans"]();
reg.actions["gd-toggle-ans"]();
ok("gd-toggle-ans toggles without a DOM", true);

G.saveStore({ year: 7, subject: "maths", topicId: t7.id, tab: "guide", seed: 0 });
reg.actions["gd-toggle-ans"]();
const shownHTML = G.renderGuides();
ok("answers can be shown", !shownHTML.includes('gd-ans" hidden') && shownHTML.includes("Hide answers"));
reg.afterRender.forEach((fn) => fn("guides"));
ok("staying on the page keeps answers shown", !G.renderGuides().includes('gd-ans" hidden'));
reg.afterRender.forEach((fn) => fn("home"));
const hiddenHTML = G.renderGuides();
ok("leaving the page hides answers again", hiddenHTML.includes('gd-ans" hidden') && hiddenHTML.includes("Show answers"));
reg.actions["gd-gloss-clear"]();
ok("gd-gloss-clear runs safely without a DOM", true);

/* ---------- 8. reset ---------- */
reg.reset.forEach((fn) => fn({}));
eq("reset clears the store", G.loadStore(), G.defaultStore());

/* ---------- 9. registration ---------- */
ok("view registered", !!reg.views.guides && reg.views.guides.title === "Revision guides");
ok("nav item registered", reg.nav.some((n) => n.route === "guides" && n.label === "Revision guides" && n.icon === "bookOpen"));
ok("actions registered", ["gd-tab", "gd-toggle-ans", "gd-shuffle", "gd-print", "gd-print-run", "gd-open-guide", "gd-gloss-clear", "gd-play"].every((k) => typeof reg.actions[k] === "function"));

console.log(`\nRevision Guides: ${factsTotal} key facts across ${withFacts} topics; glossary ${gloss.length} entries.`);
if (failed) { console.log(`\n${failed} check(s) FAILED, ${passed} passed.`); process.exit(1); }
console.log(`All ${passed} Revision Guides checks passed.`);
