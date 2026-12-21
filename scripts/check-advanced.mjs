#!/usr/bin/env node
/* Check Revora Advanced Learning: data quality, grading with the real engine, and action-level quiz runs.
   Usage: node scripts/check-advanced.mjs */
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

/* Real grading engine (no bank files needed). */
load("bank-core.js");
load("rewards-data.js");
load("state.js");
const S = globalThis.RevoraState;

/* ---------- UI / app / registry stubs, then load data + module ---------- */
const reg = { views: {}, actions: {}, nav: [], afterRender: [], reset: [] };
globalThis.RevoraPlus = {
  registerView(route, title, fn) { reg.views[route] = { title, fn }; },
  registerActions(map) { Object.assign(reg.actions, map); },
  registerNav(items) { reg.nav.push(...items); },
  onAfterRender(fn) { reg.afterRender.push(fn); },
  onReset(fn) { reg.reset.push(fn); }
};
let modal = null;
let fakeInput = "";
const toasts = [];
const notes = [];
let confettiCount = 0;
let refreshCount = 0;
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
globalThis.RevoraUI = {
  esc, icon: () => "", fmt: (n) => String(n), plural: (n, one, many) => (n === 1 ? one : (many || one + "s")),
  toast: (m) => toasts.push(m), sound: () => {}, confetti: () => { confettiCount += 1; },
  openModal: (o) => { modal = o; }, closeModal: () => { modal = null; },
  confirmDialog: (o) => { modal = { confirm: o }; }, isModalOpen: () => !!modal,
  $: (sel) => (sel === "#adv-answer-input" ? { value: fakeInput } : null), $$: () => []
};
globalThis.RevoraNotify = { push: (n) => notes.push(n) };
globalThis.RevoraApp = {
  route: { name: "advanced", params: {} }, state: null,
  refresh: () => { refreshCount += 1; }, go: () => {}
};
globalThis.document = { addEventListener: () => {}, getElementById: () => null };

load("advanced-data.js");
const DATA = globalThis.RevoraAdvancedData;
load("advanced.js");
const Adv = globalThis.RevoraAdvanced;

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

/* ---------- 1. data completeness ---------- */
const expectedIds = ["advanced-maths", "olympiad", "advanced-sciences", "critical-thinking", "uni-prep"];
const allowedLevels = ["Advanced", "Expert", "Olympiad", "University preparation"];
const allowedThemes = ["lime", "coral", "sky", "amber", "mint", "lilac", "rose"];
const allowedIcons = ["maths", "trophy", "science", "compass", "bookOpen", "star", "medal"];
check("pathway count", DATA.pathways.length, 5);
check("pathway ids", DATA.pathways.map((p) => p.id), expectedIds);
check("unique pathway ids", new Set(DATA.pathways.map((p) => p.id)).size, 5);

const allIds = new Set();
const allPrompts = new Set();
let questionTotal = 0;
const dataErrors = [];
for (const p of DATA.pathways) {
  for (const field of ["title", "tagline", "level", "blurb", "project"]) {
    if (!p[field] || typeof p[field] !== "string" || p[field].trim().length < 8) dataErrors.push(`${p.id}: weak ${field}`);
  }
  if (!allowedThemes.includes(p.theme)) dataErrors.push(`${p.id}: bad theme ${p.theme}`);
  if (!allowedIcons.includes(p.icon)) dataErrors.push(`${p.id}: bad icon ${p.icon}`);
  if (!Array.isArray(p.briefing) || p.briefing.length < 3 || p.briefing.length > 4) dataErrors.push(`${p.id}: briefing count`);
  for (const b of p.briefing || []) {
    if (!b.heading || !b.body) dataErrors.push(`${p.id}: empty briefing item`);
    const words = String(b.body || "").trim().split(/\s+/).length;
    if (words < 45 || words > 175) dataErrors.push(`${p.id}: briefing "${b.heading}" has ${words} words`);
  }
  if (!Array.isArray(p.questions) || p.questions.length !== 10) dataErrors.push(`${p.id}: needs 10 questions`);
  for (const q of p.questions || []) {
    questionTotal += 1;
    if (!q.id || !q.id.startsWith("adv-")) dataErrors.push(`${p.id}: bad id ${q.id}`);
    if (allIds.has(q.id)) dataErrors.push(`duplicate id ${q.id}`);
    allIds.add(q.id);
    if (q.q.length < 15 || q.q.length > 420) dataErrors.push(`${q.id}: question length ${q.q.length}`);
    if (!q.why || q.why.length < 70) dataErrors.push(`${q.id}: explanation too short (${(q.why || "").length})`);
    if (!q.hint || q.hint.length < 8) dataErrors.push(`${q.id}: missing hint`);
    if (!allowedLevels.includes(q.level)) dataErrors.push(`${q.id}: bad level ${q.level}`);
    if (allPrompts.has(q.q)) dataErrors.push(`duplicate prompt ${q.id}`);
    allPrompts.add(q.q);
    if (q.type === "mcq") {
      if (!Array.isArray(q.options) || q.options.length !== 4) dataErrors.push(`${q.id}: needs 4 options`);
      const norm = (q.options || []).map((o) => String(o).trim().toLowerCase().replace(/\s+/g, " "));
      if (new Set(norm).size !== norm.length) dataErrors.push(`${q.id}: duplicate options`);
      if (!(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < (q.options || []).length)) dataErrors.push(`${q.id}: bad correct index`);
      if ((q.options || []).some((o) => !String(o).trim())) dataErrors.push(`${q.id}: empty option`);
    } else if (q.type === "input") {
      if (typeof q.answer !== "string" || !q.answer.trim()) dataErrors.push(`${q.id}: missing answer`);
      if (!Array.isArray(q.accept) || !q.accept.length) dataErrors.push(`${q.id}: missing accept`);
      else if (!q.accept.includes(q.answer)) dataErrors.push(`${q.id}: accept must include answer`);
      if (typeof q.numeric !== "boolean") dataErrors.push(`${q.id}: numeric flag missing`);
      if (q.numeric && !Number.isFinite(Number(q.answer))) dataErrors.push(`${q.id}: numeric answer not a number`);
    } else {
      dataErrors.push(`${q.id}: unknown type ${q.type}`);
    }
  }
}
check("question total", questionTotal, 50);
check("data errors", dataErrors, []);
if (dataErrors.length) console.error(dataErrors.join("\n"));

/* ---------- 2. grading every question with the real engine ---------- */
const gradeErrors = [];
for (const p of DATA.pathways) {
  for (const q of p.questions) {
    const right = q.type === "mcq" ? q.correct : q.answer;
    const wrong = q.type === "mcq" ? (q.correct + 1) % 4 : "__definitely_wrong__";
    if (S.isResponseEmpty(q, right)) gradeErrors.push(`${q.id}: correct response seen as empty`);
    if (!S.gradeQuestion(q, right)) gradeErrors.push(`${q.id}: correct response not graded true`);
    if (S.gradeQuestion(q, wrong)) gradeErrors.push(`${q.id}: wrong response graded true`);
    if (!String(S.correctAnswerText(q)).trim()) gradeErrors.push(`${q.id}: no correct answer text`);
    if (q.type === "input") {
      for (const alt of q.accept) {
        if (!S.gradeQuestion(q, alt)) gradeErrors.push(`${q.id}: accepted answer "${alt}" not graded true`);
      }
    }
  }
}
check("grading errors", gradeErrors, []);
if (gradeErrors.length) console.error(gradeErrors.join("\n"));

/* ---------- 3. module registration ---------- */
checkTrue("view registered", typeof reg.views.advanced?.fn === "function");
check("view title", reg.views.advanced?.title, "Advanced Learning");
checkTrue("nav registered", reg.nav.some((n) => n.route === "advanced" && n.label === "Advanced" && n.icon === "star" && n.desc));
const actionNames = Object.keys(reg.actions).sort();
check("actions registered", actionNames, ["adv-back", "adv-cert-view", "adv-check", "adv-close-cert", "adv-hint", "adv-next", "adv-open", "adv-option", "adv-print", "adv-retry", "adv-start"].sort());
checkTrue("afterRender hook", reg.afterRender.length === 1);
checkTrue("reset hook", reg.reset.length === 1);

const A = reg.actions;
const html = () => reg.views.advanced.fn("advanced");

function resetAll() {
  reg.reset.forEach((fn) => fn());
  notes.length = 0;
  modal = null;
  confettiCount = 0;
}
/* respond() submits one answer and stops on the feedback; answer() also moves on. */
function respond(q, correct) {
  if (q.type === "mcq") {
    A["adv-option"]({ index: String(correct ? q.correct : (q.correct + 1) % 4) });
  } else {
    fakeInput = correct ? q.answer : "__definitely_wrong__";
    A["adv-check"]({});
  }
}
function answer(q, correct) {
  respond(q, correct);
  A["adv-next"]({});
}

/* ---------- 4. catalogue and pathway render ---------- */
resetAll();
let out = html();
checkTrue("catalogue renders root", out.includes('id="adv-root"'));
for (const p of DATA.pathways) checkTrue(`catalogue lists ${p.id}`, out.includes(esc(p.title)));
checkTrue("catalogue has no undefined", !/undefined|NaN/.test(out));
checkTrue("catalogue states not official", /not official exam questions/i.test(out));

A["adv-open"]({ pathway: "olympiad" });
out = html();
checkTrue("pathway renders briefing", out.includes("Learn the ideas first") && out.includes("Start the challenge") && out.includes(DATA.pathways[1].briefing[0].heading));
checkTrue("pathway has no undefined", !/undefined|NaN/.test(out));

/* ---------- 5. perfect run on every pathway ---------- */
for (const p of DATA.pathways) {
  const before = notes.length;
  A["adv-start"]({ pathway: p.id });
  for (let i = 0; i < p.questions.length; i++) {
    const quizHTML = html();
    if (i === 0) checkTrue(`${p.id}: quiz shows first question`, quizHTML.includes('id="adv-qtext"') && quizHTML.includes('id="adv-quiz"') === false);
    if (i === 3) {
      /* Hint toggle keeps the input value / question and shows the hint */
      A["adv-hint"]({});
      checkTrue(`${p.id}: hint shows`, html().includes(p.questions[i].hint.replace(/'/g, "&#39;")) || html().includes("Hide hint"));
      A["adv-hint"]({});
    }
    if (i === 0) {
      respond(p.questions[i], true);
      const afterFirst = html();
      checkTrue(`${p.id}: feedback shows worked solution`, afterFirst.includes("Worked solution") && afterFirst.includes("Correct — well done."));
      checkTrue(`${p.id}: feedback shows the explanation`, afterFirst.includes("Worked solution") && afterFirst.includes("adv-feedback ok"));
      A["adv-next"]({});
    } else {
      answer(p.questions[i], true);
    }
  }
  const db = Adv.getState();
  const prog = db.progress[p.id];
  check(`${p.id}: best score 10`, prog.best, 10);
  check(`${p.id}: attempts 1`, prog.attempts, 1);
  checkTrue(`${p.id}: completedAt set`, typeof prog.completedAt === "string" && prog.completedAt.length === 10);
  const cert = db.certificates.find((c) => c.pathwayId === p.id);
  checkTrue(`${p.id}: certificate stored`, !!cert && cert.score === 10 && cert.total === 10 && cert.name.length > 0);
  check(`${p.id}: one notification`, notes.length - before, 1);
  checkTrue(`${p.id}: notification id and route`, notes[notes.length - 1].id === "adv-cert-" + p.id && notes[notes.length - 1].route === "advanced");
  checkTrue(`${p.id}: certificate modal opened`, !!modal && /Certificate of Completion/.test(modal.html) && modal.html.includes(esc(p.title)) && /Revora internal award/.test(modal.html) && /not an official qualification/i.test(modal.html));
  checkTrue(`${p.id}: certificate modal has no undefined`, !/undefined|NaN/.test(modal.html));
  check("adv view mode after finish", Adv.getView().mode, "results");
  out = html();
  checkTrue(`${p.id}: results show 100%`, out.includes("100%") && out.includes("Flawless victory!"));
  A["adv-close-cert"]({});
  checkTrue(`${p.id}: modal closes`, modal === null);
  A["adv-back"]({});
  check(`${p.id}: back to catalogue`, Adv.getView().mode, "catalogue");
}
check("certificates total", Adv.getState().certificates.length, 5);
out = html();
checkTrue("catalogue shows earned chips", (out.match(/Certificate earned/g) || []).length === 5);
checkTrue("catalogue has no undefined after runs", !/undefined|NaN/.test(out));

/* ---------- 6. failed run, retry, no duplicate certificates ---------- */
resetAll();
const OLY = DATA.pathways.find((p) => p.id === "olympiad");
A["adv-start"]({ pathway: "olympiad" });
for (let i = 0; i < 10; i++) answer(OLY.questions[i], i < 7);
let db = Adv.getState();
check("fail run: best 7", db.progress.olympiad.best, 7);
check("fail run: attempts 1", db.progress.olympiad.attempts, 1);
check("fail run: lastScore 7", db.progress.olympiad.lastScore, 7);
check("fail run: no completedAt", db.progress.olympiad.completedAt, null);
check("fail run: no certificates", db.certificates.length, 0);
check("fail run: no notifications", notes.length, 0);
checkTrue("fail run: no modal", modal === null);
out = html();
checkTrue("fail run: results says Good effort", out.includes("Good effort.") && out.includes("70%"));

/* retry: 8/10 passes */
A["adv-retry"]({});
check("retry resets to quiz", Adv.getView().mode, "quiz");
check("retry resets index", Adv.getView().index, 0);
for (let i = 0; i < 10; i++) answer(OLY.questions[i], i < 8);
db = Adv.getState();
check("pass run: best 8", db.progress.olympiad.best, 8);
check("pass run: attempts 2", db.progress.olympiad.attempts, 2);
check("pass run: certificate added", db.certificates.length, 1);
check("pass run: certificate score", db.certificates[0].score, 8);
check("pass run: one notification", notes.length, 1);
out = html();
checkTrue("pass run: results says Certificate earned", out.includes("Certificate earned!") && out.includes("80%"));
A["adv-close-cert"]({});

/* retake and score 10: best updates, certificate is not duplicated */
A["adv-retry"]({});
for (let i = 0; i < 10; i++) answer(OLY.questions[i], true);
db = Adv.getState();
check("retake: best 10", db.progress.olympiad.best, 10);
check("retake: attempts 3", db.progress.olympiad.attempts, 3);
check("retake: still one certificate", db.certificates.length, 1);
check("retake: no extra notification", notes.length, 1);
checkTrue("retake: no new modal", modal === null);

/* certificate view action opens the stored certificate */
A["adv-cert-view"]({ cert: db.certificates[0].id });
checkTrue("cert view opens modal", !!modal && modal.html.includes("Certificate of Completion"));
A["adv-close-cert"]({});

/* ---------- 7. leaving mid-quiz asks first; graded answers cannot be changed ---------- */
resetAll();
A["adv-start"]({ pathway: "advanced-maths" });
const MQ = DATA.pathways[0].questions[0];
A["adv-option"]({ index: String(MQ.correct) });
check("one answer logged", Adv.getView().log.length, 1);
A["adv-option"]({ index: String((MQ.correct + 1) % 4) });
check("second click after grading ignored", Adv.getView().log.length, 1);
A["adv-back"]({});
checkTrue("leave asks for confirmation", !!modal && !!modal.confirm && modal.confirm.title === "Leave this challenge?");
modal.confirm.onConfirm();
check("confirmed leave goes to catalogue", Adv.getView().mode, "catalogue");

/* empty quiz exits without a prompt */
resetAll();
A["adv-start"]({ pathway: "uni-prep" });
A["adv-back"]({});
check("empty quiz leaves without prompt", Adv.getView().mode, "catalogue");
checkTrue("no confirmation modal for empty quiz", modal === null);

/* wrong flow: empty typed answer is rejected with a toast, no grading */
resetAll();
const UNI = DATA.pathways.find((p) => p.id === "uni-prep");
A["adv-start"]({ pathway: "uni-prep" });
let guard = 0;
while (UNI.questions[Adv.getView().index].type !== "input" && guard++ < 12) {
  const q = UNI.questions[Adv.getView().index];
  answer(q, true);
}
const inputQ = UNI.questions[Adv.getView().index];
check("found input question", inputQ.type, "input");
const toastsBefore = toasts.length;
fakeInput = "   ";
A["adv-check"]({});
check("empty input not graded", Adv.getView().graded, false);
check("empty input shows toast", toasts.length, toastsBefore + 1);
check("empty input logs nothing", Adv.getView().log.length, Adv.getView().index);

/* ---------- 8. pure helpers ---------- */
const T = Adv._test;
check("eligible 8/10", T.eligible(8, 10), true);
check("eligible 9/10", T.eligible(9, 10), true);
check("eligible 7/10", T.eligible(7, 10), false);
check("eligible 0/10", T.eligible(0, 10), false);
check("scoreAttempt 8/10", T.scoreAttempt(8, 10), 80);
check("scoreAttempt 10/10", T.scoreAttempt(10, 10), 100);
check("pathwayById", T.pathwayById("olympiad").title, "Olympiad Problem Solving");
const hyd = T.hydrate({ progress: { olympiad: { best: 99, attempts: -3, lastScore: "x", completedAt: 5 } }, certificates: [{ id: "c1", pathwayId: "olympiad", score: 42, name: "A".repeat(80) }, { bad: true }] });
check("hydrate clamps best", hyd.progress.olympiad.best, 10);
check("hydrate clamps attempts", hyd.progress.olympiad.attempts, 0);
check("hydrate drops bad completedAt", hyd.progress.olympiad.completedAt, null);
check("hydrate clamps cert score", hyd.certificates[0].score, 10);
check("hydrate trims cert name", hyd.certificates[0].name.length, 40);
check("hydrate drops invalid certs", hyd.certificates.length, 1);
check("hydrate handles null", T.hydrate(null).certificates.length, 0);

/* ---------- 9. reset hook clears progress ---------- */
resetAll();
A["adv-start"]({ pathway: "advanced-maths" });
for (let i = 0; i < 10; i++) answer(DATA.pathways[0].questions[i], true);
check("pre-reset certificates", Adv.getState().certificates.length, 1);
resetAll();
check("post-reset certificates", Adv.getState().certificates.length, 0);
check("post-reset progress keys", Object.keys(Adv.getState().progress).length, 0);
check("post-reset view", Adv.getView().mode, "catalogue");
check("storage key cleared", store.has("revora_advanced_v1"), false);

/* ---------- answer key for human spot-check ---------- */
console.log("\nANSWER KEY");
for (const p of DATA.pathways) {
  console.log(`\n[${p.id}] ${p.title}`);
  for (const q of p.questions) {
    console.log(`  ${q.id}  (${q.level}, ${q.type})  =>  ${S.correctAnswerText(q)}`);
  }
}

if (failures) {
  console.error(`\n${failures} advanced check(s) failed.`);
  process.exit(1);
}
console.log("\nAll advanced learning checks passed.");
