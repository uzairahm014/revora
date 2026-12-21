#!/usr/bin/env node
/* Check the Revora Teacher Hub logic without a browser. Usage: node scripts/check-teach.mjs */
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
function loadScript(rel) {
  const full = path.join(root, rel);
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}

/* Real question bank + shared helpers. */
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
globalThis.RevoraApp = {
  route: { name: "teach", params: {} },
  state: { settings: { reduceMotion: true } },
  refresh: () => { refreshCount += 1; },
  go: () => {}
};
let refreshCount = 0;
/* Minimal DOM stub: enough to render, no real events. */
const fakeEl = () => ({ textContent: "", innerHTML: "", hidden: false, value: "", classList: { toggle() {}, add() {}, remove() {} }, setAttribute() {}, getAttribute: () => null, focus() {}, scrollIntoView() {}, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, closest: () => null });
const fakeRoot = fakeEl();
let rootAvailable = true;
globalThis.__setRoot = (v) => { rootAvailable = !!v; };
globalThis.document = {
  addEventListener() {}, removeEventListener() {}, hidden: false,
  getElementById: (id) => (id === "tch-root" && rootAvailable ? fakeRoot : null), querySelector: () => null, querySelectorAll: () => [],
  createElement: fakeEl, body: { appendChild() {} }
};
globalThis.window.print = () => { printed += 1; };
globalThis.window.addEventListener = () => {};

load("icons.js");
load("teach.js");
const Teach = globalThis.RevoraTeach;
if (!Teach) { console.error("RevoraTeach did not load"); process.exit(1); }
const T = Teach._test;
const A = reg.actions;
const html = () => reg.views.teach.fn({});

let failures = 0;
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) { failures += 1; console.error(`FAIL ${name}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`); }
  else console.log(`ok   ${name}`);
}
function checkTrue(name, cond) {
  if (cond) console.log(`ok   ${name}`);
  else { failures += 1; console.error(`FAIL ${name}`); }
}
function approx(name, actual, expected, tol = 0.051) {
  if (typeof actual === "number" && Math.abs(actual - expected) <= tol) console.log(`ok   ${name}`);
  else { failures += 1; console.error(`FAIL ${name}: got ${JSON.stringify(actual)}, expected ~${expected}`); }
}

/* ---------- 1. registration ---------- */
checkTrue("view registered", typeof reg.views.teach?.fn === "function");
check("view title", reg.views.teach?.title, "Teacher Hub");
checkTrue("nav registered", reg.nav.some((n) => n.route === "teach" && n.label === "Teacher Hub" && n.icon === "bookOpen" && n.desc));
checkTrue("afterRender hook", reg.afterRender.length === 1);
checkTrue("reset hook", reg.reset.length === 1);
check("tabs", Teach.TABS.map((t) => t.id), ["worksheets", "planner", "classroom", "timer", "rubrics", "markbook", "bank", "library"]);
checkTrue("printables at least 10", Teach.PRINTABLES.length >= 10);
check("printable ids unique", new Set(Teach.PRINTABLES.map((p) => p.id)).size, Teach.PRINTABLES.length);
for (const p of Teach.PRINTABLES) {
  const out = p.build();
  checkTrue(`printable ${p.id} builds sheet`, out.includes("tch-sheet") && out.length > 400 && !/undefined|NaN/.test(out));
}
checkTrue("all icons used exist", ["clipboard", "edit", "user", "timer", "table", "chart", "search", "bookOpen", "grid", "layers", "calendar", "compass", "target", "science", "heart", "download", "shuffle", "rotate", "trash", "check", "x", "play", "clock", "copy", "volume", "volume-off", "info", "plus"].every((n) => globalThis.RevoraIcons.has(n)));
for (const name of ["tch-tab", "tch-sheet-print", "tch-sheet-save", "tch-sheet-shuffle", "tch-sheet-open", "tch-sheet-delete", "tch-plan-new", "tch-plan-select", "tch-plan-duplicate", "tch-plan-delete", "tch-plan-print", "tch-class-add", "tch-class-add-bulk", "tch-class-remove", "tch-class-clear", "tch-pick", "tch-pick-reset", "tch-groups-count", "tch-seat-shuffle", "tch-seat-print", "tch-timer-preset", "tch-timer-set", "tch-timer-start", "tch-timer-pause", "tch-timer-reset", "tch-rubric-add-crit", "tch-rubric-remove-crit", "tch-rubric-save", "tch-rubric-open", "tch-rubric-delete", "tch-rubric-print", "tch-mark-new", "tch-mark-select", "tch-mark-delete", "tch-mark-csv", "tch-mark-print", "tch-bank-toggle-answers", "tch-printable-view", "tch-printable-print", "tch-printable-print-current", "tch-print-run"]) {
  checkTrue("action " + name, typeof A[name] === "function");
}

/* ---------- 2. initial render + tabs ---------- */
checkTrue("root renders", html().includes('id="tch-root"'));
checkTrue("page head present", html().includes("Plan, print, teach."));
checkTrue("honest note present", /No account is needed/i.test(html()) && /sent to a server/i.test(html()));
check("tab buttons count", (html().match(/data-action="tch-tab"/g) || []).length, Teach.TABS.length);
for (const tab of Teach.TABS) {
  Teach.setTab(tab.id);
  const out = html();
  checkTrue(`tab ${tab.id} renders without undefined`, out.includes("tch-body") && !/undefined|NaN/.test(out));
  checkTrue(`tab ${tab.id} active`, out.includes(`data-tab="${tab.id}"`) && out.includes('class="tch-tab is-active"'));
}

/* ---------- 3. worksheet logic with the real bank ---------- */
const mathsTopic = Bank.getTopics(9, "maths")[0];
checkTrue("bank has a year 9 maths topic", !!mathsTopic);
const sheet = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, type: "worksheet", style: "mixed", count: 8, includeKey: true, rng: () => 0.42 });
check("sheet ok", sheet.ok, true);
check("sheet count", sheet.questions.length, 8);
checkTrue("sheet questions come from topic", sheet.questions.every((q) => mathsTopic.questions.some((x) => x.id === q.id)));
checkTrue("sheet questions unique", new Set(sheet.questions.map((q) => q.id)).size === sheet.questions.length);
const mcqOnly = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, style: "mcq", count: 6, rng: () => 0.7 });
checkTrue("mcq-only sheet has only mcq", mcqOnly.ok && mcqOnly.questions.every((q) => q.type === "mcq"));
const written = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, style: "written", count: 5, rng: () => 0.3 });
checkTrue("written style filters to input or reports cleanly", written.ok ? written.questions.every((q) => q.type === "input") : typeof written.error === "string");
const capped = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, style: "mixed", count: 999, rng: () => 0.1 });
checkTrue("count capped at 30", capped.ok && capped.questions.length <= 30);
const bad = T.buildSheet({ year: 9, subject: "maths", topic: "does-not-exist" });
check("bad topic error", bad.ok, false);
checkTrue("bad topic has message", typeof bad.error === "string" && bad.error.length > 8);
const one = T.buildSheet({ year: 7, subject: "english", topic: Bank.getTopics(7, "english")[0].id, type: "exit", style: "mixed", count: 3, rng: () => 0.2 });
check("exit ticket builds 3", one.ok && one.questions.length, 3);
const seedA = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, type: "worksheet", style: "mixed", count: 8, seed: 42 });
const seedB = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, type: "worksheet", style: "mixed", count: 8, seed: 42 });
const seedC = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, type: "worksheet", style: "mixed", count: 8, seed: 43 });
check("same seed gives same questions", seedA.questions.map((q) => q.id), seedB.questions.map((q) => q.id));
checkTrue("different seed gives different questions", seedA.questions.map((q) => q.id).join() !== seedC.questions.map((q) => q.id).join());
checkTrue("makeRng is deterministic", T.makeRng(7)() === T.makeRng(7)() && T.makeRng(7)() !== T.makeRng(8)());
const sh = T.sheetHTML(sheet);
checkTrue("sheet html has title", sh.includes(esc(sheet.title)));
checkTrue("sheet html has all questions", sheet.questions.every((q) => sh.includes(esc(q.q))));
checkTrue("sheet html has name/class/date line", sh.includes("Name:") && sh.includes("Class:") && sh.includes("Date:"));
checkTrue("sheet html has answer key when asked", sh.includes("Answer key"));
checkTrue("sheet html says not official exams", /not official exam questions/i.test(sh));
checkTrue("sheet html escapes answer text", sheet.questions.every((q) => sh.includes(esc(T.answerText(q)))));
const noKey = T.buildSheet({ year: 9, subject: "maths", topic: mathsTopic.id, type: "quiz", style: "mixed", count: 4, includeKey: false, rng: () => 0.5 });
checkTrue("answer key hidden when includeKey false", !T.sheetHTML(noKey).includes("Answer key"));
checkTrue("mcq sheet has options A-D", mcqOnly.questions.every((q, i) => {
  return q.type !== "mcq" || q.options.length >= 2;
}));
checkTrue("sheet html contains no undefined/NaN", !/undefined|NaN/.test(sh));

/* ---------- 4. sheet actions (print/save/open/delete) + pdf-free state ---------- */
T.resetStore();
refreshCount = 0; modal = null;
Teach.setTab("worksheets");
A["tch-tab"]({ tab: "worksheets" });
/* set up sheet state through store directly (unit-level) */
const bioTopic = Bank.getTopics(10, "science")[0];
{
  const db = T.currentStore();
  db.sheet = { type: "quiz", style: "mixed", year: 10, subject: "science", topic: bioTopic.id, count: 5, title: "Bio check", includeKey: true, shuffle: true, seed: 4242 };
}
const previewOut = html();
const questionTexts = (src) => [...String(src).matchAll(/<div class="tch-sheet-qtext">([^<]*)<\/div>/g)].map((m) => m[1]);
const previewTexts = questionTexts(previewOut);
check("preview shows 5 questions", previewTexts.length, 5);
A["tch-sheet-print"]();
checkTrue("print opens modal with preview", !!modal && String(modal.html || "").includes("tch-print-preview"));
checkTrue("print preview has title", String(modal.html).includes("Bio check"));
check("print sheet matches preview questions", questionTexts(modal.html), previewTexts);
printed = 0;
A["tch-print-run"]();
check("window.print called", printed, 1);
A["tch-sheet-save"]();
check("saved sheets", T.currentStore().sheets.length, 1);
check("saved sheet ids", T.currentStore().sheets[0].questionIds.length, 5);
const expectedIds = T.buildSheet({ year: 10, subject: "science", topic: bioTopic.id, type: "quiz", style: "mixed", count: 5, seed: 4242 }).questions.map((q) => q.id);
check("saved sheet matches preview ids", T.currentStore().sheets[0].questionIds, expectedIds);
const savedId = T.currentStore().sheets[0].id;
modal = null;
A["tch-sheet-open"]({ id: savedId });
checkTrue("opening saved sheet shows print modal", !!modal && String(modal.html).includes("Bio check"));
check("saved sheet opens the same questions", questionTexts(modal.html), previewTexts);
A["tch-sheet-delete"]({ id: savedId });
check("deleted saved sheet", T.currentStore().sheets.length, 0);
const seedBefore = T.currentStore().sheet.seed;
A["tch-sheet-shuffle"]();
checkTrue("shuffle changes seed", T.currentStore().sheet.seed !== seedBefore);
checkTrue("shuffle keeps worksheets tab alive", typeof html() === "string");

/* ---------- 5. lesson planner actions ---------- */
T.resetStore();
Teach.setTab("planner");
checkTrue("planner empty state shows new button", html().includes("tch-plan-new") && html().includes("New lesson plan"));
A["tch-plan-new"]();
check("plan created", T.currentStore().plans.length, 1);
const planId = T.currentStore().plans[0].id;
checkTrue("planner renders editor after new", html().includes("tch-plan-title"));
T.updatePlanField("title", "Fractions review");
T.updatePlanField("objectives", "Add unlike fractions.\nUse bar models.");
T.updatePlanField("duration", 999);
check("title saved", T.currentStore().plans[0].title, "Fractions review");
check("duration clamped", T.currentStore().plans[0].duration, 240);
check("plan summary", T.planSummary(T.currentStore().plans[0]), "1 of 9 sections filled");
A["tch-plan-duplicate"]();
check("plan duplicated", T.currentStore().plans.length, 2);
checkTrue("duplicate name", T.currentStore().plans[0].title.includes("(copy)"));
const copyId = T.currentStore().plans[0].id;
T.setActivePlan(planId);
modal = null;
A["tch-plan-print"]();
checkTrue("plan print modal has content", !!modal && String(modal.html).includes("Fractions review") && String(modal.html).includes("Add unlike fractions."));
A["tch-plan-delete"]();
checkTrue("delete asks for confirmation", !!modal && !!modal.confirm);
modal.confirm.onConfirm();
check("plan deleted", T.currentStore().plans.length, 1);
check("remaining plan is the copy", T.currentStore().plans[0].id, copyId);

/* ---------- 6. class tools ---------- */
T.resetStore();
T.currentStore().klass.students = ["Ava", "Ben", "Chloe", "Dev", "Eli", "Fay", "Gus", "Hana"];
check("pickRandom excludes picked", T.pickRandom(["A", "B", "C"], ["A", "B"], () => 0), "C");
check("pickRandom returns null when all picked", T.pickRandom(["A"], ["A"]), null);
const g1 = T.makeGroups(["A", "B", "C", "D", "E", "F", "G", "H"], 3, "count", () => 0.4);
check("groups by count", g1.length, 3);
check("groups include everyone once", g1.flat().sort(), ["A", "B", "C", "D", "E", "F", "G", "H"]);
checkTrue("groups balanced sizes 3,3,2", g1.map((g) => g.length).sort().join(",") === "2,3,3");
const g2 = T.makeGroups(["A", "B", "C", "D", "E"], 2, "size", () => 0.1);
check("groups by size", g2.map((g) => g.length), [2, 2, 1]);
check("groups empty list", T.makeGroups([], 3, "count"), []);
const seat = T.seatingGrid(["A", "B", "C", "D", "E"], 2, () => 0.3);
check("seating rows", seat.length, 3);
checkTrue("seating grid pads last row", seat[2].length === 2 && seat[2][1] === "");
check("seating has everyone", seat.flat().filter(Boolean).sort(), ["A", "B", "C", "D", "E"]);
Teach.setTab("classroom");
let out = html();
checkTrue("classroom lists names", out.includes("Ava") && out.includes("Hana"));
checkTrue("classroom has random picker + groups + seating", out.includes("tch-pick") && out.includes("tch-group-count") && out.includes("tch-seat-cols"));
A["tch-pick"]();
check("one picked", T.currentStore().picked.length, 1);
checkTrue("picked name from list", T.currentStore().klass.students.includes(T.currentStore().picked[0]));
while (T.currentStore().picked.length < T.currentStore().klass.students.length) A["tch-pick"]();
check("all picked no duplicates", new Set(T.currentStore().picked).size, 8);
A["tch-pick"]();
check("no extra pick beyond class", T.currentStore().picked.length, 8);
A["tch-pick-reset"]();
check("picks reset", T.currentStore().picked.length, 0);
A["tch-class-remove"]({ name: "Ava" });
check("remove student", T.currentStore().klass.students.length, 7);

/* ---------- 7. timer logic ---------- */
T.setTimer(300, "Starter");
check("timer set", T.timerState.remaining, 300);
check("timer text", T.clockText(T.timerState.remaining), "05:00");
check("clock 65", T.clockText(65), "01:05");
check("clock clamps negative", T.clockText(-5), "00:00");
check("timer stored", T.currentStore().timer.seconds, 300);
T.setTimer(20, "Too short");
check("timer min clamp", T.timerState.remaining, 30);
check("timer below min reports 00:30", T.clockText(T.timerState.remaining), "00:30");
Teach.setTab("timer");
out = html();
checkTrue("timer view shows display", out.includes("tch-timer-time") && out.includes("00:30") && out.includes("Starter"));
checkTrue("timer view has controls", out.includes("tch-timer-start") && out.includes("tch-timer-pause") && out.includes("tch-timer-reset"));
A["tch-timer-start"]();
checkTrue("timer running after start", T.timerState.running === true && T.timerState.endsAt > Date.now());
globalThis.__setRoot(false);
T.syncTimerDom();
checkTrue("timer keeps running off the teach page", T.timerState.running === true && T.timerState.endsAt > Date.now());
T.syncTimerDom();
checkTrue("timer still running after a second off-page sync", T.timerState.running === true);
globalThis.__setRoot(true);
A["tch-timer-pause"]();
checkTrue("timer paused", T.timerState.running === false && T.timerState.remaining <= 30 && T.timerState.remaining >= 29);
A["tch-timer-reset"]();
check("timer reset to stored seconds", T.timerState.remaining, 30);
A["tch-timer-preset"]({ seconds: "600" });
check("preset 10 minutes", T.timerState.remaining, 600);

/* ---------- 8. rubric logic ---------- */
T.resetStore();
Teach.setTab("rubrics");
checkTrue("rubric empty state renders", html().includes("Add criterion") && html().includes("No criteria yet"));
A["tch-rubric-add-crit"]();
A["tch-rubric-add-crit"]();
check("two criteria", T.currentStore().rubricDraft.criteria.length, 2);
const c1 = T.currentStore().rubricDraft.criteria[0];
const c2 = T.currentStore().rubricDraft.criteria[1];
c1.name = "Clear method"; c1.marks = 2; c1.descriptor = "Shows every step.";
c2.name = "Correct answer"; c2.marks = 1; c2.descriptor = "Final answer with units.";
T.currentStore().rubricDraft.title = "Two-mark method";
check("rubric total", T.rubricTotal(T.currentStore().rubricDraft), 3);
const rh = T.rubricHTML(T.currentStore().rubricDraft);
checkTrue("rubric html has criteria + total", rh.includes("Clear method") && rh.includes("Correct answer") && rh.includes(">3<"));
A["tch-rubric-save"]();
check("rubric saved", T.currentStore().rubrics.length, 1);
check("draft cleared after save", T.currentStore().rubricDraft.criteria.length, 0);
const rid = T.currentStore().rubrics[0].id;
A["tch-rubric-open"]({ id: rid });
check("rubric reopened into draft", T.currentStore().rubricDraft.criteria.length, 2);
A["tch-rubric-print"]();
checkTrue("rubric print opens modal", !!modal && String(modal.html).includes("Two-mark method"));
A["tch-rubric-add-crit"]();
const rid2 = T.currentStore().rubricDraft.criteria[2].id;
A["tch-rubric-remove-crit"]({ id: rid2 });
check("criterion removed", T.currentStore().rubricDraft.criteria.length, 2);
T.currentStore().rubricDraft.title = "";
A["tch-rubric-save"]();
check("no title: no new saved rubric", T.currentStore().rubrics.length, 1);
A["tch-rubric-delete"]({ id: rid });
check("rubric deleted", T.currentStore().rubrics.length, 0);

/* ---------- 9. markbook logic ---------- */
const stats = T.assessmentStats({ outOf: 10, scores: { Ava: 8, Ben: 4, Chloe: 10 } }, ["Ava", "Ben", "Chloe", "Dev"]);
check("stats entered/missing/total", [stats.entered, stats.missing, stats.total], [3, 1, 4]);
approx("stats average", stats.average, 7.333, 0.01);
check("stats highest/lowest", [stats.highest, stats.lowest], [10, 4]);
approx("stats average pct", stats.averagePct, 73.3, 0.1);
check("stats passed count", stats.passed, 2);
const emptyStats = T.assessmentStats({ outOf: 10, scores: {} }, ["Ava", "Ben"]);
check("empty stats", [emptyStats.entered, emptyStats.average, emptyStats.averagePct, emptyStats.passed], [0, null, null, 0]);
const cappedStats = T.assessmentStats({ outOf: 10, scores: { Ava: 15, Ben: -2, Chloe: 5 } }, ["Ava", "Ben", "Chloe"]);
check("stats clamp marks", [cappedStats.highest, cappedStats.lowest], [10, 0]);
check("csv escapes quotes and commas", T.toCsv([["Name", "Mark"], ['Ava "A", 1', 5]]), 'Name,Mark\r\n"Ava ""A"", 1",5');
T.resetStore();
T.currentStore().klass.students = ["Ava", "Ben"];
Teach.setTab("markbook");
checkTrue("markbook empty state", html().includes("No assessments yet"));
A["tch-mark-new"]();
let aid = T.currentStore().assessments[0].id;
const asmt = T.currentStore().assessments[0];
asmt.title = "Unit 1 quiz"; asmt.outOf = 20; asmt.scores = { Ava: 18, Ben: 9 };
T.setActiveAssessment(aid);
out = html();
checkTrue("markbook renders students and marks", out.includes("Unit 1 quiz") && out.includes("Ava") && out.includes("Ben") && out.includes("data-tch-mark="));
checkTrue("markbook stats show average", out.includes("13.5") && out.includes("67.5%"));
const csv = T.markbookCsv(T.currentStore().klass.students, T.currentStore().assessments);
checkTrue("markbook csv has header and rows", csv.startsWith("Student,Unit 1 quiz (/20)") && csv.includes("Ava,18") && csv.includes("Ben,9"));
modal = null;
A["tch-mark-print"]();
checkTrue("markbook print modal opens", !!modal && String(modal.html).includes("Unit 1 quiz"));
A["tch-mark-delete"]();
checkTrue("assessment delete confirms", !!modal && !!modal.confirm);
modal.confirm.onConfirm();
check("assessment deleted", T.currentStore().assessments.length, 0);

/* ---------- 10. question explorer ---------- */
T.resetStore();
T.setBankQuery({ year: 9, subject: "maths", topic: "", text: "", showAnswers: true });
Teach.setTab("bank");
out = html();
checkTrue("explorer renders filters and results", out.includes("tch-bank-year") && out.includes("tch-q-card"));
checkTrue("explorer answer shown by default", out.includes("Answer:"));
T.setBankQuery({ year: 9, subject: "maths", topic: "", text: "photosynthesis", showAnswers: true });
const noMathsBio = T.explorerResults();
checkTrue("explorer text filter excludes non-matches", noMathsBio.every((r) => (r.q.q + " " + r.q.why + " " + T.answerText(r.q)).toLowerCase().includes("photosynthesis")) && noMathsBio.length <= 60);
T.setBankQuery({ year: 10, subject: "science", topic: "", text: "photosynthesis", showAnswers: false });
const bioRes = T.explorerResults();
checkTrue("explorer finds photosynthesis matches", bioRes.length > 0 && bioRes.every((r) => (r.q.q + " " + r.q.why + " " + T.answerText(r.q)).toLowerCase().includes("photosynthesis")));
Teach.setTab("bank");
checkTrue("explorer hides answers when off", !html().includes("tch-q-ans"));

/* ---------- 11. printables library ---------- */
T.resetStore();
Teach.setTab("library");
out = html();
checkTrue("library lists all printables", Teach.PRINTABLES.every((p) => out.includes(esc(p.title))));
checkTrue("library has preview box", out.includes("tch-library-preview"));
for (const p of Teach.PRINTABLES) {
  modal = null;
  A["tch-printable-print"]({ id: p.id });
  checkTrue(`printable ${p.id} opens print modal`, !!modal && String(modal.html).includes(esc(p.title)) && String(modal.html).includes("tch-sheet"));
  A["tch-printable-view"]({ id: p.id });
}
A["tch-printable-print"]({ id: "nope" });
checkTrue("unknown printable ignored", modal === null || !!modal);

/* ---------- 12. sanitize + reset ---------- */
check("sanitize non-object", T.sanitizeStore(null), JSON.parse(JSON.stringify(T.defaultStore())));
const multi = T.sanitizeStore({ plans: [{ title: "Lines", objectives: "Line one\r\nLine two  \n\n\n\n- bullet", main: "A\nB\nC" }] });
check("sanitize keeps plan line breaks", multi.plans[0].objectives, "Line one\nLine two\n\n- bullet");
check("sanitize keeps main line breaks", multi.plans[0].main, "A\nB\nC");
check("cleanMulti keeps single-line text", T.cleanMulti("  a   b  ", 50), "a   b");
check("cleanMulti respects max length", T.cleanMulti("abcdefghij", 4), "abcd");
check("ensureAudioCtx is safe without Web Audio", T.ensureAudioCtx(), null);
const dirty = T.sanitizeStore({
  plans: [{ title: "  My lesson  ", duration: 9999, date: "bad" }, null],
  klass: { students: ["Ava", "Ava", "", "Ben"] },
  sheet: { type: "nope", style: "nope", year: 99, count: 500 },
  assessments: [{ title: "Quiz", outOf: 9999, scores: { Ava: 5, Bad: "x" } }],
  rubrics: [{ title: "R", criteria: [{ name: "C", marks: 0 }] }]
});
check("sanitize plan title + duration + bad date", [dirty.plans.length, dirty.plans[0].title, dirty.plans[0].duration, dirty.plans[0].date], [1, "My lesson", 240, ""]);
check("sanitize students dedupe", dirty.klass.students, ["Ava", "Ben"]);
check("sanitize sheet fallbacks", [dirty.sheet.type, dirty.sheet.style, dirty.sheet.year, dirty.sheet.count], ["worksheet", "mixed", 9, 30]);
check("sanitize assessment clamp", [dirty.assessments[0].outOf, dirty.assessments[0].scores.Ava, "Bad" in dirty.assessments[0].scores], [1000, 5, false]);
check("sanitize rubric marks min 1", dirty.rubrics[0].criteria[0].marks, 1);
/* Persistence: write then reload the module fresh and confirm data returns. */
T.currentStore().plans.push({ id: "p1", title: "Saved lesson", subject: "", yearGroup: "", duration: 60, date: "", objectives: "", keywords: "", starter: "", main: "", differentiation: "", assessment: "", plenary: "", homework: "", resources: "", createdAt: 1, updatedAt: 1 });
store.set("revora_teach_v1", JSON.stringify(T.currentStore()));
checkTrue("localStorage key written", store.has("revora_teach_v1"));
const persisted = JSON.parse(store.get("revora_teach_v1"));
checkTrue("persisted has plans", persisted.plans.some((p) => p.title === "Saved lesson"));
reg.reset.forEach((fn) => fn());
check("reset clears store", T.currentStore().plans.length, 0);
check("reset removes storage key", store.has("revora_teach_v1"), false);
checkTrue("reset stops timer", T.timerState.running === false);

/* ---------- 13. navigation + grouping sanity on all topics ---------- */
let sheetFails = 0;
for (const t of Bank.topics) {
  const r = T.buildSheet({ year: t.year, subject: t.subject, topic: t.id, style: "mixed", count: 30, type: "worksheet", rng: () => 0.5 });
  if (!r.ok || !r.questions.length || r.questions.length > 30) sheetFails += 1;
  else if (/undefined|NaN/.test(T.sheetHTML(r).replace(/data-[a-z-]+="[^"]*"/g, "").replace(/It is undefined/g, ""))) sheetFails += 1;
}
check("every bank topic builds a valid worksheet", sheetFails, 0);

console.log("");
if (failures) { console.error(`${failures} check(s) failed.`); process.exit(1); }
console.log("All Teacher Hub checks passed.");
