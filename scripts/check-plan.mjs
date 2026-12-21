#!/usr/bin/env node
/* Node checks for the Revora timetable planner. Usage: node scripts/check-plan.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");

globalThis.window = globalThis;
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(String(k)) ? store.get(String(k)) : null),
  setItem: (k, v) => { store.set(String(k), String(v)); },
  removeItem: (k) => { store.delete(String(k)); }
};

/* Minimal registry stub matching plus-core.js. */
const reg = { views: {}, actions: {}, nav: [], hooks: {} };
globalThis.RevoraPlus = {
  registerView(route, title, fn) { reg.views[route] = { title, fn }; },
  registerActions(map) { Object.assign(reg.actions, map); },
  registerNav(items) { items.forEach((i) => reg.nav.push(i)); },
  onBoot() {}, onApply() {}, onAfterRender() {}, onChrome() {},
  onReset(fn) { reg.hooks.reset = fn; }
};
const docListeners = {};
globalThis.document = {
  addEventListener(type, fn) { (docListeners[type] = docListeners[type] || []).push(fn); },
  getElementById() { return null; },
  querySelector() { return null; }
};

/* Mock bank for validation and topic lookup. */
const TOPIC_SETS = {
  maths: [
    { id: "t1", key: "maths:9:t1", name: "Algebra basics" },
    { id: "t2", key: "maths:9:t2", name: "Quadratics" },
    { id: "t3", key: "maths:9:t3", name: "Geometry" },
    { id: "t4", key: "maths:9:t4", name: "Probability" }
  ],
  science: [
    { id: "s1", key: "science:9:s1", name: "Cells" },
    { id: "s2", key: "science:9:s2", name: "Forces" }
  ]
};
globalThis.RevoraBank = {
  subjects: { maths: { id: "maths", name: "Maths" }, science: { id: "science", name: "Science" }, english: { id: "english", name: "English" } },
  subjectOrder: ["maths", "science", "english"],
  getTopics(year, subjectId) { return TOPIC_SETS[subjectId] || []; }
};

vm.runInThisContext(fs.readFileSync(path.join(jsDir, "plan.js"), "utf8"), { filename: "plan.js" });
const Plan = globalThis.RevoraPlan;
const T = Plan._test;

let passed = 0;
function check(name, actual, expected) {
  assert.deepEqual(actual, expected, name);
  passed += 1;
  console.log("ok   " + name);
}
function ok(name, cond, detail) {
  assert.ok(cond, name + (detail ? ": " + detail : ""));
  passed += 1;
  console.log("ok   " + name);
}

/* ---------- registration ---------- */
check("view registered", Object.keys(reg.views), ["timetable"]);
check("view title", reg.views.timetable.title, "Timetable");
check("nav registered", reg.nav.map((n) => n.route), ["timetable"]);
check("nav meta", [reg.nav[0].label, reg.nav[0].icon], ["Timetable", "calendar"]);
for (const a of ["pl-generate", "pl-clear", "pl-toggle-task", "pl-delete-task", "pl-start", "pl-remove-exam"]) {
  ok("action registered: " + a, typeof reg.actions[a] === "function");
}
ok("reset hook registered", typeof reg.hooks.reset === "function");

/* ---------- date helpers ---------- */
check("addDays month end", T.addDays("2027-01-31", 1), "2027-02-01");
check("addDays year end", T.addDays("2026-12-31", 1), "2027-01-01");
check("addDays negative", T.addDays("2027-01-04", -4), "2026-12-31");
check("diffDays", T.diffDays("2027-01-04", "2027-01-18"), 14);
check("diffDays negative", T.diffDays("2027-01-18", "2027-01-04"), -14);
check("validDateKey good", T.validDateKey("2027-02-28"), true);
check("validDateKey bad day", T.validDateKey("2027-02-30"), false);
check("validDateKey junk", T.validDateKey("hello"), false);
check("weekdayKey Monday", T.weekdayKey("2027-01-04"), "mon");
check("weekdayKey Sunday", T.weekdayKey("2027-01-10"), "sun");
check("fromKey invalid", T.fromKey("2027-13-01"), null);
check("countdown today", T.countdownLabel("2027-01-04", "2027-01-04"), "Today!");
check("countdown tomorrow", T.countdownLabel("2027-01-05", "2027-01-04"), "Tomorrow");
check("countdown 12 days", T.countdownLabel("2027-01-16", "2027-01-04"), "in 12 days");
check("countdown passed", T.countdownLabel("2027-01-03", "2027-01-04"), "Date passed");
check("clampAvail rounds to 5", T.clampAvail(33), 35);
check("clampAvail max", T.clampAvail(999), 240);
check("clampAvail min", T.clampAvail(-10), 0);
check("clampAvail junk", T.clampAvail("abc"), 0);
check("fmtMinutes short", T.fmtMinutes(45), "45 min");
check("fmtMinutes hour", T.fmtMinutes(75), "1h 15m");
check("fmtMinutes exact hour", T.fmtMinutes(120), "2h");

/* ---------- validation ---------- */
const TODAY = "2027-01-04";
const validExam = { title: "GCSE Maths Paper 1", subjectId: "maths", year: 9, date: "2027-01-18", confidence: 3 };
check("valid exam passes", T.validateExamInput(validExam, TODAY), null);
ok("exam needs title", typeof T.validateExamInput({ ...validExam, title: "   " }, TODAY) === "string");
ok("exam rejects unknown subject", typeof T.validateExamInput({ ...validExam, subjectId: "nope" }, TODAY) === "string");
ok("exam rejects bad year", typeof T.validateExamInput({ ...validExam, year: 2 }, TODAY) === "string");
ok("exam rejects past date", /passed/i.test(T.validateExamInput({ ...validExam, date: "2027-01-03" }, TODAY)));
ok("exam accepts today", T.validateExamInput({ ...validExam, date: TODAY }, TODAY) === null);
ok("exam rejects far date", typeof T.validateExamInput({ ...validExam, date: "2030-01-01" }, TODAY) === "string");
ok("exam rejects confidence 0", typeof T.validateExamInput({ ...validExam, confidence: 0 }, TODAY) === "string");
ok("exam rejects confidence 6", typeof T.validateExamInput({ ...validExam, confidence: 6 }, TODAY) === "string");
ok("exam rejects junk date", typeof T.validateExamInput({ ...validExam, date: "2027-02-31" }, TODAY) === "string");
check("valid custom passes", T.validateCustomInput({ title: "Read notes", date: "2027-01-06", minutes: 20 }, TODAY), null);
ok("custom needs title", typeof T.validateCustomInput({ title: "", date: "2027-01-06", minutes: 20 }, TODAY) === "string");
ok("custom rejects past", typeof T.validateCustomInput({ title: "x", date: "2027-01-01", minutes: 20 }, TODAY) === "string");
ok("custom rejects low minutes", typeof T.validateCustomInput({ title: "x", date: "2027-01-06", minutes: 3 }, TODAY) === "string");
ok("custom rejects high minutes", typeof T.validateCustomInput({ title: "x", date: "2027-01-06", minutes: 200 }, TODAY) === "string");

/* ---------- mastery + hydration ---------- */
check("masteryOf unseen", T.masteryOf({ topics: {} }, { key: "maths:9:t1" }), 0);
check("masteryOf formula", T.masteryOf({ topics: { "maths:9:t1": { seen: 10, correct: 8 } } }, { key: "maths:9:t1" }), 75);
const hyd = T.hydratePlan({
  exams: [{ id: "a", title: "X", subjectId: "maths", year: 9, date: "2027-01-18", confidence: 9 }, { id: "b", date: "nope" }],
  availability: { mon: 999, tue: -4, wed: 33 },
  sessionLength: 77,
  tasks: [
    { id: "t", date: "2027-01-05", title: "Task", custom: true, mode: "custom", minutes: 500 },
    { id: "bad", date: "bad" }
  ]
});
check("hydrate filters bad exams", hyd.exams.length, 1);
check("hydrate clamps confidence", hyd.exams[0].confidence, 5);
check("hydrate clamps availability", [hyd.availability.mon, hyd.availability.tue, hyd.availability.wed, hyd.availability.thu], [240, 0, 35, 30]);
check("hydrate default session length", hyd.sessionLength, 25);
check("hydrate keeps custom task", [hyd.tasks.length, hyd.tasks[0].custom, hyd.tasks[0].mode], [1, true, "custom"]);
check("hydrate clamps task minutes", hyd.tasks[0].minutes, 240);
check("hydrate rejects junk", T.hydratePlan("nope").tasks.length, 0);

/* ---------- generator helpers ---------- */
const MASTERY = { t1: 0, t2: 35, t3: 60, t4: 85, s1: 20, s2: 70 };
function getMastery(topic) { return MASTERY[topic.id] == null ? 0 : MASTERY[topic.id]; }
const AVAIL = { mon: 30, tue: 30, wed: 30, thu: 30, fri: 30, sat: 45, sun: 45 };
function oneExam(extra) {
  return Object.assign({ id: "ex1", title: "GCSE Maths Paper 1", subjectId: "maths", year: 9, date: "2027-01-18", confidence: 3, createdAt: 1 }, extra || {});
}
function baseInput(over) {
  return Object.assign({
    exams: [oneExam()], availability: AVAIL, sessionLength: 25, today: TODAY,
    minutesLeftToday: 30, getTopics: (y, s) => globalThis.RevoraBank.getTopics(y, s), getMastery
  }, over || {});
}
const REASON_RE = /^(Weak topic · \d+% mastery|Mixed practice|Keep it fresh|Exam today|Exam in \d+ days?)$/;

/* ---------- scenario A: single exam, 14 days away ---------- */
{
  const tasks = T.buildTasks(baseInput());
  check("A: task count", tasks.length, 19);
  ok("A: all dates within today..exam", tasks.every((t) => t.date >= TODAY && t.date <= "2027-01-18"));
  ok("A: all minutes within 10..25", tasks.every((t) => t.minutes >= 10 && t.minutes <= 25));
  ok("A: reasons all valid", tasks.every((t) => REASON_RE.test(t.reason)), JSON.stringify([...new Set(tasks.map((t) => t.reason))]));
  ok("A: modes are sprint or smart", tasks.every((t) => t.mode === "sprint" || t.mode === "smart"));
  ok("A: generated ids unique", new Set(tasks.map((t) => t.id)).size === tasks.length);
  ok("A: tasks carry examId", tasks.every((t) => t.examId === "ex1"));

  const byDay = {};
  tasks.forEach((t) => { (byDay[t.date] = byDay[t.date] || []).push(t); });
  ok("A: weekday dates total 25 minutes", Object.keys(byDay).filter((k) => ["mon", "tue", "wed", "thu", "fri"].includes(T.weekdayKey(k))).every((k) =>
    byDay[k].reduce((a, t) => a + t.minutes, 0) === 25));
  ok("A: no 5-minute leftovers are scheduled", tasks.every((t) => t.minutes !== 5));
  ok("A: no day exceeds availability", Object.keys(byDay).every((k) => {
    const cap = ["sat", "sun"].includes(T.weekdayKey(k)) ? 45 : 30;
    return byDay[k].reduce((a, t) => a + t.minutes, 0) <= cap;
  }));
  ok("A: weekend days split into two sessions", byDay["2027-01-09"].length === 2 && byDay["2027-01-09"].map((t) => t.minutes).join(",") === "25,20");

  /* Weakest topic first, then spacing avoids repeating it the next day. */
  check("A: first task date", tasks[0].date, "2027-01-04");
  check("A: first task is weakest topic", [tasks[0].topicId, tasks[0].title, tasks[0].mode, tasks[0].reason], ["t1", "Algebra basics", "sprint", "Weak topic · 0% mastery"]);
  check("A: second day uses next weakest", [tasks[1].date, tasks[1].topicId, tasks[1].reason], ["2027-01-05", "t2", "Weak topic · 35% mastery"]);
  check("A: third day returns to weakest (spaced)", [tasks[2].date, tasks[2].topicId], ["2027-01-06", "t1"]);
  ok("A: strong topic later gets Keep it fresh", tasks.some((t) => t.topicId === "t3" && t.reason === "Keep it fresh"));

  /* No duplicate topic twice for the same exam on the same day. */
  const seenPairs = new Set();
  let dupSprint = false, dupSmart = false;
  tasks.forEach((t) => {
    if (t.mode === "smart") {
      const k = t.date + "|smart";
      if (seenPairs.has(k)) dupSmart = true;
      seenPairs.add(k);
    } else {
      const k = t.date + "|" + t.topicId;
      if (seenPairs.has(k)) dupSprint = true;
      seenPairs.add(k);
    }
  });
  ok("A: no duplicate sprint topic on a date", !dupSprint);
  ok("A: no duplicate smart task on a date", !dupSmart);

  /* Final week: every second task per exam is a mixed Smart Practice paper. */
  const smart = tasks.filter((t) => t.mode === "smart");
  ok("A: final week has smart tasks", smart.length >= 3, "smart=" + smart.length);
  ok("A: all smart tasks in final 7 days", smart.every((t) => T.diffDays(t.date, "2027-01-18") <= 7));
  ok("A: no smart task before final week", tasks.filter((t) => T.diffDays(t.date, "2027-01-18") > 7).every((t) => t.mode !== "smart"));
  ok("A: smart task shape", smart.every((t) => t.topicId === null && t.title === "Mixed practice — Maths" && t.reason === "Mixed practice"));
  check("A: smart dates", smart.map((t) => t.date), ["2027-01-11", "2027-01-13", "2027-01-15", "2027-01-16", "2027-01-17"]);
}

/* ---------- scenario B: horizon capped at 21 days, no smart before final week ---------- */
{
  const tasks = T.buildTasks(baseInput({ exams: [oneExam({ date: "2027-02-20" })] }));
  ok("B: tasks generated", tasks.length > 0);
  const maxDate = tasks.reduce((m, t) => (t.date > m ? t.date : m), "");
  check("B: horizon ends 21 days from today", maxDate, "2027-01-25");
  ok("B: no smart tasks when exam is far", tasks.every((t) => t.mode !== "smart"));
}

/* ---------- scenario C: minutesLeftToday = 0 skips today ---------- */
{
  const tasks = T.buildTasks(baseInput({ minutesLeftToday: 0 }));
  ok("C: nothing scheduled today", tasks.every((t) => t.date !== TODAY));
  check("C: starts tomorrow", tasks[0].date, "2027-01-05");
  check("C: one fewer session", tasks.length, 18);
}

/* ---------- scenario D: two exams interleave ---------- */
{
  const exams = [
    oneExam({ id: "ex1", title: "Maths Paper 1", subjectId: "maths", date: "2027-01-11", createdAt: 1 }),
    oneExam({ id: "ex2", title: "Science Paper 1", subjectId: "science", date: "2027-01-18", createdAt: 2 })
  ];
  const tasks = T.buildTasks(baseInput({ exams }));
  const firstWeek = tasks.filter((t) => t.date >= "2027-01-04" && t.date <= "2027-01-08");
  check("D: first week has one session per weekday", firstWeek.length, 5);
  ok("D: single-session days alternate between exams", new Set(firstWeek.map((t) => t.examId)).size === 2);
  check("D: day 1 is the nearest exam", firstWeek[0].examId, "ex1");
  check("D: day 2 is the other exam", firstWeek[1].examId, "ex2");
  const sat = tasks.filter((t) => t.date === "2027-01-09");
  check("D: two-session day covers both exams", sat.map((t) => t.examId).sort(), ["ex1", "ex2"]);
  ok("D: science tasks use science topics", tasks.filter((t) => t.examId === "ex2" && t.mode === "sprint").every((t) => ["s1", "s2"].includes(t.topicId)));
  ok("D: no tasks for maths after its exam date", tasks.filter((t) => t.examId === "ex1").every((t) => t.date <= "2027-01-11"));
  ok("D: science plan continues after maths exam", tasks.some((t) => t.examId === "ex2" && t.date > "2027-01-11"));
}

/* ---------- scenario E: ignored / empty inputs ---------- */
{
  check("E: no exams", T.buildTasks(baseInput({ exams: [] })).length, 0);
  check("E: past exam ignored", T.buildTasks(baseInput({ exams: [oneExam({ date: "2027-01-01" })] })).length, 0);
  check("E: exam with no topics", T.buildTasks(baseInput({ exams: [oneExam({ subjectId: "english" })] })).length, 0);
  check("E: zero availability", T.buildTasks(baseInput({ availability: { mon: 0, tue: 0, wed: 0, thu: 0, fri: 0, sat: 0, sun: 0 }, minutesLeftToday: 0 })).length, 0);
  check("E: one session on exam day", T.buildTasks(baseInput({ exams: [oneExam({ date: TODAY })], minutesLeftToday: 25 })).length, 1);
  const examDay = T.buildTasks(baseInput({ exams: [oneExam({ date: TODAY })], minutesLeftToday: 25, getMastery: () => 80 }));
  check("E: strong topic on exam day", [examDay[0].mode, examDay[0].reason], ["sprint", "Exam today"]);
}

/* ---------- scenario F: 140-task cap and 240-minute day cap ---------- */
{
  const bigAvail = { mon: 240, tue: 240, wed: 240, thu: 240, fri: 240, sat: 240, sun: 240 };
  const tasks = T.buildTasks({
    exams: [oneExam({ date: "2027-03-31" })], availability: bigAvail, sessionLength: 15, today: TODAY,
    minutesLeftToday: 240, getTopics: (y, s) => globalThis.RevoraBank.getTopics(y, s), getMastery
  });
  check("F: capped at 140 tasks", tasks.length, T.MAX_TASKS);
  ok("F: never past horizon", tasks.every((t) => t.date <= "2027-01-25"));
  const daily = {};
  tasks.forEach((t) => { daily[t.date] = (daily[t.date] || 0) + t.minutes; });
  ok("F: no day above 240 minutes", Object.values(daily).every((m) => m <= 240));
  ok("F: each task is 15 minutes", tasks.every((t) => t.minutes === 15));
}

/* ---------- scenario G: merge keeps custom tasks ---------- */
{
  const custom = { id: "cus-1", date: "2027-01-05", title: "Read notes", custom: true, mode: "custom", minutes: 20, done: true };
  const oldGen = { id: "gen-old", date: "2027-01-04", title: "Old", custom: false, mode: "sprint", minutes: 25 };
  const fresh = [{ id: "gen-new-1", date: TODAY, title: "New", custom: false, mode: "sprint", minutes: 25 }];
  const merged = T.mergeGenerated([custom, oldGen], fresh);
  check("G: custom kept and generated replaced", merged.map((t) => t.id), ["cus-1", "gen-new-1"]);
  check("G: custom done state kept", merged[0].done, true);
}

/* ---------- storage round trip + public helpers ---------- */
{
  store.clear();
  globalThis.RevoraApp = { state: { profile: { year: 9 } }, refresh() {} };
  const raw = {
    exams: [{ id: "ex1", title: "Maths mock", subjectId: "maths", year: 9, date: T.addDays(T.todayKey(), 5), confidence: 2, createdAt: 1 }],
    availability: AVAIL, sessionLength: 25,
    tasks: [{ id: "cus-1", date: T.todayKey(), title: "My task", custom: true, mode: "custom", minutes: 20, done: false }],
    generatedAt: "2027-01-04T10:00:00.000Z"
  };
  store.set("revora_plan_v1", JSON.stringify(raw));
  const st = Plan.getState();
  check("storage: exams loaded", st.exams.length, 1);
  check("storage: custom task loaded", st.tasks[0].custom, true);
  const up = Plan.upcomingExams();
  check("upcomingExams returns daysLeft", up[0].daysLeft, 5);
  check("upcomingExams subject name", up[0].subjectName, "Maths");
  check("todayTasks returns today's task", Plan.todayTasks().map((t) => t.id), ["cus-1"]);
  reg.hooks.reset();
  check("reset clears stored plan", store.has("revora_plan_v1"), false);
  const fresh = Plan.getState();
  check("getState after reset is default", [fresh.exams.length, fresh.tasks.length, fresh.sessionLength], [0, 0, 25]);
}

/* ---------- render + action smoke tests (stubbed UI) ---------- */
{
  const toasts = [];
  let refreshed = 0;
  const started = [];
  globalThis.RevoraUI = {
    esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); },
    icon() { return '<svg class="ic"></svg>'; },
    plural(n, one, many) { return n === 1 ? one : (many || one + "s"); },
    fmt(n) { return String(n); },
    toast(m) { toasts.push(String(m)); },
    sound() {},
    confirmDialog(o) { if (o && typeof o.onConfirm === "function") o.onConfirm(); }
  };
  globalThis.RevoraState = { YEARS: [7, 8, 9, 10, 11], THEMES: { lime: { soft: "#eef7d8", strong: "#c8f65a" }, sky: { soft: "#e0f2ff", strong: "#7fcdf2" } } };
  globalThis.RevoraApp = {
    state: { profile: { year: 9 }, learn: { subject: "maths" } },
    refresh() { refreshed += 1; }
  };
  globalThis.RevoraSession = { start(opts) { started.push(opts); } };
  const today = T.todayKey();
  const render = reg.views.timetable.fn;

  /* Empty state. */
  reg.hooks.reset();
  let html = render({});
  ok("render: root present", html.includes('id="pl-root"'));
  ok("render: empty exam state", html.includes("No exam dates yet"));
  ok("render: empty plan state", html.includes("No plan yet"));
  ok("render: forms present", html.includes('id="pl-exam-form"') && html.includes('id="pl-custom-form"'));
  ok("render: no undefined leaked", !/undefined|NaN/.test(html), (html.match(/undefined|NaN/g) || []).join(","));

  /* Generate with no exams explains what to do instead of crashing. */
  reg.actions["pl-generate"]({}, null, null);
  ok("action pl-generate without exams explains", /Add an exam date first/.test(toasts[toasts.length - 1]));

  /* Form handlers: drive the real document submit/change listeners with fake forms. */
  function makeForm(id, values) {
    const errorEl = { textContent: "", hidden: true };
    const fields = { ["#" + id.replace("-form", "-error")]: errorEl };
    const ids = {
      "pl-exam-form": { title: "pl-exam-title", subjectId: "pl-exam-subject", year: "pl-exam-year", date: "pl-exam-date", confidence: "pl-exam-confidence" },
      "pl-custom-form": { title: "pl-custom-title", date: "pl-custom-date", minutes: "pl-custom-minutes" }
    }[id] || {};
    Object.keys(ids).forEach((k) => { fields["#" + ids[k]] = { value: String(values[k] == null ? "" : values[k]), focus() {} }; });
    return {
      id, errorEl,
      querySelector(sel) { return fields[sel] || null; }
    };
  }
  function submitForm(form) {
    let prevented = false;
    docListeners.submit.forEach((fn) => fn({ target: form, preventDefault() { prevented = true; } }));
    return prevented;
  }
  function changeField(el) {
    docListeners.change.forEach((fn) => fn({ target: el }));
  }

  store.clear();
  const badExam = makeForm("pl-exam-form", { title: "  ", subjectId: "maths", year: 9, date: T.addDays(today, 10), confidence: 3 });
  ok("exam form: submit is prevented", submitForm(badExam) === true);
  ok("exam form: empty title shows inline error", badExam.errorEl.hidden === false && /Give your exam a name/.test(badExam.errorEl.textContent));
  check("exam form: invalid exam not stored", Plan.getState().exams.length, 0);
  const pastExam = makeForm("pl-exam-form", { title: "Late paper", subjectId: "maths", year: 9, date: T.addDays(today, -1), confidence: 3 });
  submitForm(pastExam);
  ok("exam form: past date shows inline error", pastExam.errorEl.hidden === false && /already passed/.test(pastExam.errorEl.textContent));
  check("exam form: past exam not stored", Plan.getState().exams.length, 0);
  const goodExam = makeForm("pl-exam-form", { title: "  GCSE Maths Paper 1  ", subjectId: "maths", year: 9, date: T.addDays(today, 10), confidence: "2" });
  submitForm(goodExam);
  const addedExam = Plan.getState().exams[0];
  ok("exam form: valid exam stored and trimmed", addedExam && addedExam.title === "GCSE Maths Paper 1");
  check("exam form: stored fields", [addedExam.subjectId, addedExam.year, addedExam.confidence, addedExam.date], ["maths", 9, 2, T.addDays(today, 10)]);
  ok("exam form: success clears error", goodExam.errorEl.hidden === true);
  ok("exam form: success toast shown", /Exam added/.test(toasts[toasts.length - 1]));
  const dupExam = makeForm("pl-exam-form", { title: "GCSE Maths Paper 1", subjectId: "maths", year: 9, date: T.addDays(today, 10), confidence: 4 });
  submitForm(dupExam);
  ok("exam form: duplicate rejected inline", dupExam.errorEl.hidden === false && /already added/.test(dupExam.errorEl.textContent));
  check("exam form: duplicate not stored", Plan.getState().exams.length, 1);

  const badTask = makeForm("pl-custom-form", { title: "Read notes", date: today, minutes: 3 });
  ok("custom form: submit is prevented", submitForm(badTask) === true);
  ok("custom form: bad minutes show inline error", badTask.errorEl.hidden === false && /Minutes must be/.test(badTask.errorEl.textContent));
  check("custom form: invalid task not stored", Plan.getState().tasks.length, 0);
  const goodTask = makeForm("pl-custom-form", { title: "Read Macbeth notes", date: today, minutes: 20 });
  submitForm(goodTask);
  const customTask = Plan.getState().tasks[0];
  ok("custom form: task stored as custom", customTask && customTask.custom === true && customTask.mode === "custom" && customTask.title === "Read Macbeth notes" && customTask.minutes === 20 && customTask.date === today);

  /* Availability and session length change handlers. */
  const beforeRefresh = refreshed;
  changeField({ dataset: { plAvail: "mon" }, value: "47" });
  check("change: availability clamps and rounds", Plan.getState().availability.mon, 45);
  ok("change: availability refreshes the view", refreshed > beforeRefresh);
  changeField({ dataset: { plAvail: "sun" }, value: "9999" });
  check("change: availability capped at 240", Plan.getState().availability.sun, 240);
  changeField({ dataset: {}, id: "pl-session-length", value: "999" });
  check("change: invalid session length ignored", Plan.getState().sessionLength, 25);
  changeField({ dataset: {}, id: "pl-session-length", value: "30" });
  check("change: session length saved", Plan.getState().sessionLength, 30);
  changeField({ dataset: {}, id: "pl-session-length", value: "25" });
  reg.hooks.reset();
  check("setup: storage cleared before generate", Plan.getState().exams.length, 0);
  store.set("revora_plan_v1", JSON.stringify({
    exams: [{ id: "ex1", title: "Maths <b>mock</b>", subjectId: "maths", year: 9, date: T.addDays(today, 10), confidence: 2, createdAt: 1 }],
    availability: AVAIL, sessionLength: 25, tasks: [], generatedAt: null
  }));
  reg.actions["pl-generate"]({}, null, null);
  const generatedPlan = Plan.getState();
  ok("action pl-generate creates tasks", generatedPlan.tasks.length > 0, "tasks=" + generatedPlan.tasks.length);
  ok("action pl-generate sets generatedAt", !!generatedPlan.generatedAt);
  ok("action pl-generate refreshes", refreshed > 0);

  html = render({});
  ok("render: populated plan shows exam (escaped)", html.includes("Maths &lt;b&gt;mock&lt;/b&gt;") && !html.includes("Maths <b>mock</b>"));
  ok("render: populated plan shows sections", html.includes("Today's plan") && html.includes("Your week at a glance") && html.includes("When can you study?"));
  ok("render: shows Regenerate and Clear", html.includes("Regenerate") && html.includes("Clear plan"));
  ok("render: no undefined leaked in populated view", !/undefined|NaN/.test(html), (html.match(/undefined|NaN/g) || []).join(","));

  /* Toggle, start and delete a task. */
  const firstTask = generatedPlan.tasks[0];
  reg.actions["pl-toggle-task"]({ task: firstTask.id }, null, null);
  check("action pl-toggle-task marks done", Plan.getState().tasks.find((t) => t.id === firstTask.id).done, true);
  reg.actions["pl-toggle-task"]({ task: firstTask.id }, null, null);
  check("action pl-toggle-task unmarks done", Plan.getState().tasks.find((t) => t.id === firstTask.id).done, false);

  const sprintTask = Plan.getState().tasks.find((t) => t.mode === "sprint");
  reg.actions["pl-start"]({ task: sprintTask.id }, null, null);
  check("action pl-start launches a topic sprint", [started[0].mode, started[0].smart, started[0].subject, started[0].topicId], ["sprint", false, "maths", sprintTask.topicId]);
  const smartTask = Plan.getState().tasks.find((t) => t.mode === "smart");
  if (smartTask) {
    reg.actions["pl-start"]({ task: smartTask.id }, null, null);
    check("action pl-start launches a smart mix", [started[1].smart, started[1].subject, started[1].topicId == null], [true, "maths", true]);
  }

  /* Custom task: added via direct storage + merge, start refuses politely, delete removes. */
  const p2 = Plan.getState();
  p2.tasks.push({ id: "cus-9", date: today, title: "My own task", subjectId: "", subjectName: "My task", year: 9, topicId: null, topicName: "", examId: null, minutes: 20, mode: "custom", custom: true, done: false, reason: "Added by you" });
  store.set("revora_plan_v1", JSON.stringify(p2));
  html = render({});
  ok("render: custom task shown with My task tag", html.includes("My own task") && html.includes("My task"));
  ok("render: custom task has no Start button", !html.includes('data-action="pl-start" data-task="cus-9"'));
  const beforeStart = started.length;
  reg.actions["pl-start"]({ task: "cus-9" }, null, null);
  check("action pl-start ignores custom tasks", started.length, beforeStart);
  reg.actions["pl-delete-task"]({ task: "cus-9" }, null, null);
  ok("action pl-delete-task removes the task", !Plan.getState().tasks.some((t) => t.id === "cus-9"));

  /* Regenerate keeps custom tasks. */
  const p3 = Plan.getState();
  p3.tasks.push({ id: "cus-10", date: today, title: "Keep me", subjectId: "", subjectName: "My task", year: 9, topicId: null, topicName: "", examId: null, minutes: 15, mode: "custom", custom: true, done: true, reason: "Added by you" });
  store.set("revora_plan_v1", JSON.stringify(p3));
  reg.actions["pl-generate"]({}, null, null);
  const afterRegen = Plan.getState();
  ok("regenerate keeps custom task with done state", afterRegen.tasks.some((t) => t.id === "cus-10" && t.done === true));
  ok("regenerate replaces generated tasks", afterRegen.tasks.filter((t) => !t.custom).every((t) => t.id.startsWith("gen-")) && afterRegen.tasks.filter((t) => !t.custom).length > 0);

  /* Remove exam clears its generated tasks, keeps custom tasks. */
  reg.actions["pl-remove-exam"]({ exam: "ex1" }, null, null);
  const afterRemove = Plan.getState();
  check("remove exam empties exam list", afterRemove.exams.length, 0);
  ok("remove exam drops linked generated tasks", afterRemove.tasks.filter((t) => !t.custom).length === 0);
  ok("remove exam keeps custom tasks", afterRemove.tasks.some((t) => t.id === "cus-10"));

  /* Clear plan removes everything. */
  reg.actions["pl-clear"]({}, null, null);
  check("clear plan removes all tasks", Plan.getState().tasks.length, 0);
  check("clear plan resets generatedAt", Plan.getState().generatedAt, null);
}

console.log("\nAll " + passed + " timetable planner checks passed.");
