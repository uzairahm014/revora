/* Revora Teacher Hub: classroom tools and printable teaching resources that save on this device.
   Tools use the real Revora question bank. No accounts, no network, no student data leaves the device. */
(function () {
  "use strict";

  const KEY = "revora_teach_v1";
  const TABS = [
    { id: "worksheets", label: "Worksheet maker", icon: "clipboard" },
    { id: "planner", label: "Lesson planner", icon: "edit" },
    { id: "classroom", label: "Class tools", icon: "user" },
    { id: "timer", label: "Class timer", icon: "timer" },
    { id: "rubrics", label: "Rubric maker", icon: "table" },
    { id: "markbook", label: "Markbook", icon: "chart" },
    { id: "bank", label: "Question explorer", icon: "search" },
    { id: "library", label: "Printables", icon: "bookOpen" }
  ];

  const SHEET_TYPES = [
    { id: "worksheet", label: "Worksheet", count: 8, minutes: 20, blurb: "Name, date and working space." },
    { id: "homework", label: "Homework", count: 12, minutes: 30, blurb: "Name, due date and working space." },
    { id: "quiz", label: "Mini quiz", count: 5, minutes: 10, blurb: "Quick in-class check." },
    { id: "exit", label: "Exit ticket", count: 3, minutes: 5, blurb: "Three quick questions for the door." }
  ];
  const QUESTION_STYLES = [
    { id: "mixed", label: "Mixed" },
    { id: "mcq", label: "Multiple choice only" },
    { id: "written", label: "Written answers only" }
  ];
  const TIMER_PRESETS = [
    { id: "1", label: "1 min", seconds: 60 },
    { id: "3", label: "3 min", seconds: 180 },
    { id: "5", label: "5 min", seconds: 300 },
    { id: "10", label: "10 min", seconds: 600 },
    { id: "15", label: "15 min", seconds: 900 },
    { id: "20", label: "20 min", seconds: 1200 }
  ];
  const MAX_TEXT = 4000;
  const MAX_LIST = 60;

  /* ---------- small helpers ---------- */
  function Plus() { return window.RevoraPlus; }
  function UI() { return window.RevoraUI; }
  function App() { return window.RevoraApp; }
  function Bank() { return window.RevoraBank; }
  function icon(name, size) {
    const u = UI();
    return u && typeof u.icon === "function" ? u.icon(name, size || 18, "") : "";
  }
  function esc(v) {
    const u = UI();
    if (u && typeof u.esc === "function") return u.esc(v);
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function toast(msg, opts) {
    const u = UI();
    if (u && typeof u.toast === "function") u.toast(msg, opts || {});
  }
  function confirmDialog(opts) {
    const u = UI();
    if (u && typeof u.confirmDialog === "function") u.confirmDialog(opts);
    else if (typeof window.confirm === "function" && window.confirm(opts.text || opts.title)) opts.onConfirm && opts.onConfirm();
  }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function uid(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function clean(v, max) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max || 200); }
  function todayKey() { const d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function prettyDate(key) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ""));
    if (!m) return String(key || "");
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function clockText(totalSeconds) {
    const s = Math.max(0, Math.round(Number(totalSeconds) || 0));
    return pad2(Math.floor(s / 60)) + ":" + pad2(s % 60);
  }

  /* ---------- storage ---------- */
  function defaultStore() {
    return {
      plans: [], rubrics: [], assessments: [], sheets: [],
      klass: { name: "", students: [] },
      sheet: { type: "worksheet", style: "mixed", year: 9, subject: "maths", topic: "", count: 8, title: "", includeKey: true, shuffle: true, seed: 20261 },
      rubricDraft: { title: "", criteria: [] },
      timer: { seconds: 300, label: "Task time" },
      picked: []
    };
  }
  function sanitizeStudents(list) {
    const out = [];
    (Array.isArray(list) ? list : []).forEach(function (n) {
      const name = clean(n, 40);
      if (name && out.indexOf(name) === -1 && out.length < MAX_LIST) out.push(name);
    });
    return out;
  }
  function sanitizeStore(raw) {
    const out = defaultStore();
    if (!raw || typeof raw !== "object") return out;
    (Array.isArray(raw.plans) ? raw.plans : []).forEach(function (p) {
      if (!p || typeof p !== "object") return;
      out.plans.push({
        id: clean(p.id, 40) || uid("p"),
        title: clean(p.title, 120) || "Untitled lesson",
        subject: clean(p.subject, 60),
        yearGroup: clean(p.yearGroup, 40),
        duration: clampNum(Number(p.duration) || 60, 5, 240),
        date: /^\d{4}-\d{2}-\d{2}$/.test(String(p.date || "")) ? p.date : "",
        objectives: clean(p.objectives, MAX_TEXT),
        keywords: clean(p.keywords, 400),
        starter: clean(p.starter, MAX_TEXT),
        main: clean(p.main, MAX_TEXT),
        differentiation: clean(p.differentiation, MAX_TEXT),
        assessment: clean(p.assessment, MAX_TEXT),
        plenary: clean(p.plenary, MAX_TEXT),
        homework: clean(p.homework, 500),
        resources: clean(p.resources, 400),
        createdAt: Number(p.createdAt) || Date.now(),
        updatedAt: Number(p.updatedAt) || Number(p.createdAt) || Date.now()
      });
    });
    (Array.isArray(raw.rubrics) ? raw.rubrics : []).forEach(function (r) {
      if (!r || typeof r !== "object") return;
      const rows = [];
      (Array.isArray(r.criteria) ? r.criteria : []).slice(0, 12).forEach(function (c) {
        if (!c || typeof c !== "object") return;
        rows.push({ id: clean(c.id, 40) || uid("c"), name: clean(c.name, 120), marks: clampNum(Number(c.marks) || 1, 1, 100), descriptor: clean(c.descriptor, 600) });
      });
      out.rubrics.push({ id: clean(r.id, 40) || uid("r"), title: clean(r.title, 120) || "Untitled rubric", notes: clean(r.notes, 400), criteria: rows, createdAt: Number(r.createdAt) || Date.now(), updatedAt: Number(r.updatedAt) || Date.now() });
    });
    (Array.isArray(raw.assessments) ? raw.assessments : []).forEach(function (a) {
      if (!a || typeof a !== "object") return;
      const scores = {};
      if (a.scores && typeof a.scores === "object") {
        Object.keys(a.scores).slice(0, MAX_LIST).forEach(function (k) {
          const n = Number(a.scores[k]);
          if (Number.isFinite(n) && n >= 0) scores[clean(k, 40)] = n;
        });
      }
      out.assessments.push({
        id: clean(a.id, 40) || uid("a"), title: clean(a.title, 120) || "Untitled assessment",
        date: /^\d{4}-\d{2}-\d{2}$/.test(String(a.date || "")) ? a.date : "",
        outOf: clampNum(Number(a.outOf) || 10, 1, 1000), scores: scores,
        createdAt: Number(a.createdAt) || Date.now()
      });
    });
    (Array.isArray(raw.sheets) ? raw.sheets : []).forEach(function (s) {
      if (!s || typeof s !== "object") return;
      if (out.sheets.length >= 30) return;
      out.sheets.push({
        id: clean(s.id, 40) || uid("s"), title: clean(s.title, 140), type: clean(s.type, 20) || "worksheet",
        year: Number(s.year) || 9, subject: clean(s.subject, 24), topicId: clean(s.topicId, 60), topicName: clean(s.topicName, 160),
        questionIds: (Array.isArray(s.questionIds) ? s.questionIds : []).map(function (x) { return clean(x, 60); }).slice(0, 30),
        includeKey: s.includeKey !== false, createdAt: Number(s.createdAt) || Date.now()
      });
    });
    if (raw.klass && typeof raw.klass === "object") {
      out.klass = { name: clean(raw.klass.name, 80), students: sanitizeStudents(raw.klass.students) };
    }
    if (raw.sheet && typeof raw.sheet === "object") {
      const s = raw.sheet;
      if (SHEET_TYPES.some(function (t) { return t.id === s.type; })) out.sheet.type = s.type;
      if (QUESTION_STYLES.some(function (t) { return t.id === s.style; })) out.sheet.style = s.style;
      if ([7, 8, 9, 10, 11].indexOf(Number(s.year)) >= 0) out.sheet.year = Number(s.year);
      out.sheet.subject = clean(s.subject, 24) || "maths";
      out.sheet.topic = clean(s.topic, 60);
      out.sheet.count = clampNum(Math.round(Number(s.count) || 8), 1, 30);
      out.sheet.title = clean(s.title, 120);
      out.sheet.includeKey = s.includeKey !== false;
      out.sheet.shuffle = s.shuffle !== false;
      out.sheet.seed = Number.isFinite(Number(s.seed)) ? Math.abs(Math.round(Number(s.seed))) % 1000000000 : 20261;
    }
    if (raw.rubricDraft && typeof raw.rubricDraft === "object") {
      out.rubricDraft.title = clean(raw.rubricDraft.title, 120);
      (Array.isArray(raw.rubricDraft.criteria) ? raw.rubricDraft.criteria : []).slice(0, 12).forEach(function (c) {
        if (!c || typeof c !== "object" || !clean(c.name, 120)) return;
        out.rubricDraft.criteria.push({ id: clean(c.id, 40) || uid("c"), name: clean(c.name, 120), marks: clampNum(Number(c.marks) || 1, 1, 100), descriptor: clean(c.descriptor, 600) });
      });
    }
    if (raw.timer && typeof raw.timer === "object") {
      out.timer.seconds = clampNum(Math.round(Number(raw.timer.seconds) || 300), 30, 7200);
      out.timer.label = clean(raw.timer.label, 60) || "Task time";
    }
    out.picked = sanitizeStudents(raw.picked).slice(0, MAX_LIST);
    return out;
  }

  let memory = null;
  function loadStore() {
    if (memory) return memory;
    let raw = null;
    try {
      if (typeof localStorage !== "undefined") raw = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (e) { raw = null; }
    memory = sanitizeStore(raw);
    return memory;
  }
  function persist() {
    try {
      if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(loadStore()));
    } catch (e) { /* private mode: keep in memory only */ }
  }
  function clearStore() {
    memory = defaultStore();
    try { if (typeof localStorage !== "undefined") localStorage.removeItem(KEY); } catch (e) { /* noop */ }
  }

  /* ---------- module view state ---------- */
  let activeTab = "worksheets";
  let activePlanId = null;
  let activeRubricId = null;
  let activeAssessmentId = null;
  let printedHTML = "";
  let printedTitle = "Revora Teacher Hub";
  let bankQuery = { year: "", subject: "", topic: "", text: "", showAnswers: true };
  let planSaveTimer = null;
  const timerState = { running: false, endsAt: 0, remaining: 0, timerId: null };
  let timerLoaded = false;

  /* =====================================================================
     WORKSHEET MAKER (uses the real Revora question bank)
     ===================================================================== */
  function makeRng(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleWithRng(list, rng) {
    const arr = list.slice();
    const rand = rng || Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  function filterQuestions(questions, style) {
    return (questions || []).filter(function (q) {
      if (!q || !q.q) return false;
      if (style === "mcq") return q.type === "mcq";
      if (style === "written") return q.type === "input";
      return true;
    });
  }
  function pickQuestions(questions, style, count, rng) {
    const pool = filterQuestions(questions, style);
    const want = clampNum(Math.round(Number(count) || 8), 1, 30);
    const shuffled = shuffleWithRng(pool, rng);
    return shuffled.slice(0, Math.min(want, shuffled.length));
  }
  function answerText(q) {
    if (!q) return "";
    if (q.type === "mcq" && Array.isArray(q.options) && Number.isInteger(q.correct)) return String(q.options[q.correct] == null ? "" : q.options[q.correct]);
    return String(q.answer == null ? "" : q.answer);
  }
  /* Flat list of every question in the bank with its topic info, for worksheets + explorer. */
  function bankIndex() {
    const bank = Bank();
    if (!bank || !Array.isArray(bank.topics)) return [];
    const out = [];
    bank.topics.forEach(function (t) {
      (t.questions || []).forEach(function (q) {
        out.push({ q: q, topic: t });
      });
    });
    return out;
  }
  function findQuestionsByIds(ids) {
    const bank = Bank();
    const map = {};
    if (bank && Array.isArray(bank.topics)) {
      bank.topics.forEach(function (t) {
        (t.questions || []).forEach(function (q) { map[q.id] = { q: q, topic: t }; });
      });
    }
    return (ids || []).map(function (id) { return map[id]; }).filter(Boolean);
  }
  function sheetType(id) {
    return SHEET_TYPES.find(function (t) { return t.id === id; }) || SHEET_TYPES[0];
  }
  function buildSheet(options) {
    const o = options || {};
    const bank = Bank();
    const t = bank && typeof bank.getTopic === "function" ? bank.getTopic(Number(o.year), o.subject, o.topic) : null;
    if (!t) return { ok: false, error: "Pick a year, subject and topic first." };
    const type = sheetType(o.type);
    const style = QUESTION_STYLES.some(function (s) { return s.id === o.style; }) ? o.style : "mixed";
    const count = clampNum(Math.round(Number(o.count) || type.count), 1, 30);
    const rng = typeof o.rng === "function" ? o.rng : (o.seed != null ? makeRng(o.seed) : Math.random);
    let qs = pickQuestions(t.questions, style, count, rng);
    if (!qs.length) {
      return { ok: false, error: style === "written" ? "This topic has no written-answer questions. Choose Mixed or Multiple choice." : "This topic has no multiple-choice questions. Choose Mixed or Written answers." };
    }
    const title = clean(o.title, 120) || (t.subjectName + " · " + t.name);
    return {
      ok: true,
      title: title, type: type.id,
      year: Number(o.year), subject: o.subject, topicId: t.id, topicName: t.name, subjectName: t.subjectName,
      questions: qs, count: qs.length, requested: count,
      includeKey: o.includeKey !== false, shuffle: o.shuffle !== false,
      minutes: type.minutes, error: ""
    };
  }
  function sheetHTML(sheet) {
    if (!sheet || !sheet.ok) return "";
    const type = sheetType(sheet.type);
    const lines = [];
    if (sheet.type === "exit") lines.push('<div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i></div>');
    else if (sheet.type === "homework") lines.push('<div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i><span>Due:</span><i></i></div>');
    else if (sheet.type === "quiz") lines.push('<div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i><span>Date:</span><i></i></div>');
    else lines.push('<div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i><span>Date:</span><i></i></div>');

    const body = sheet.questions.map(function (q, i) {
      const num = i + 1;
      let answerArea = "";
      if (q.type === "mcq") {
        answerArea = '<ol class="tch-sheet-opts" type="A">' + (q.options || []).map(function (op) {
          return "<li>" + esc(op) + "</li>";
        }).join("") + "</ol>";
      } else {
        answerArea = '<div class="tch-sheet-lines" aria-hidden="true"><span></span><span></span><span></span></div>';
      }
      return '<li class="tch-sheet-q"><div class="tch-sheet-qtext">' + esc(q.q) + "</div>" + answerArea + "</li>";
    }).join("");

    let key = "";
    if (sheet.includeKey) {
      key = '<section class="tch-sheet-key"><h2>Answer key</h2><ol>' + sheet.questions.map(function (q, i) {
        const ans = answerText(q);
        const why = q.why ? '<div class="tch-sheet-why"><strong>Why:</strong> ' + esc(q.why) + "</div>" : "";
        return '<li><div><strong>' + esc(ans) + "</strong>" + why + "</div></li>";
      }).join("") + "</ol></section>";
    }

    return '<article class="tch-sheet">' +
      '<header class="tch-sheet-head">' +
        '<div class="tch-sheet-brand">Revora Teacher Hub · ' + esc(type.label) + "</div>" +
        "<h1>" + esc(sheet.title) + "</h1>" +
        '<p>' + esc(sheet.subjectName) + " · Year " + esc(sheet.year) + " · " + esc(sheet.topicName) + " · " + sheet.questions.length + " questions · about " + esc(sheet.minutes) + " minutes</p>" +
      "</header>" +
      lines.join("") +
      '<p class="tch-sheet-instr">Answer all questions. Show your working where it helps. Circle the best answer for multiple-choice questions.</p>' +
      '<ol class="tch-sheet-questions">' + body + "</ol>" +
      '<p class="tch-sheet-src">Questions are original Revora practice questions. They are not official exam questions or past papers.</p>' +
      key +
    "</article>";
  }
  function saveSheet(sheet) {
    if (!sheet || !sheet.ok) return null;
    const db = loadStore();
    const entry = {
      id: uid("s"), title: sheet.title, type: sheet.type, year: sheet.year, subject: sheet.subject,
      topicId: sheet.topicId, topicName: sheet.topicName, subjectName: sheet.subjectName,
      questionIds: sheet.questions.map(function (q) { return q.id; }), includeKey: sheet.includeKey,
      createdAt: Date.now()
    };
    db.sheets.unshift(entry);
    db.sheets = db.sheets.slice(0, 30);
    db.sheet = Object.assign({}, db.sheet, {
      type: sheet.type, year: sheet.year, subject: sheet.subject, topic: sheet.topicId,
      title: sheet.title === sheet.subjectName + " · " + sheet.topicName ? "" : sheet.title,
      includeKey: sheet.includeKey
    });
    persist();
    return entry;
  }
  function savedSheetToSheet(entry) {
    const found = findQuestionsByIds(entry.questionIds);
    if (!found.length) return { ok: false, error: "This saved sheet could not find its questions in the question bank." };
    const first = found[0].topic;
    const type = sheetType(entry.type);
    return {
      ok: true, title: entry.title, type: type.id, year: first.year, subject: first.subject,
      topicId: first.id, topicName: entry.topicName || first.name, subjectName: first.subjectName,
      questions: found.map(function (x) { return x.q; }), count: found.length, requested: found.length,
      includeKey: entry.includeKey !== false, minutes: type.minutes, error: ""
    };
  }

  /* =====================================================================
     LESSON PLANNER
     ===================================================================== */
  const PLAN_FIELDS = [
    { key: "objectives", label: "Learning objectives", hint: "What will students know or be able to do by the end?", big: true },
    { key: "keywords", label: "Key vocabulary", hint: "Terms to display and use in the lesson." },
    { key: "starter", label: "Starter / Do Now", hint: "5 minutes. Retrieval practice or a hook.", big: true },
    { key: "main", label: "Main activities", hint: "I do, we do, you do. Include timings.", big: true },
    { key: "differentiation", label: "Differentiation & SEND support", hint: "Scaffolds, challenge, reading and access supports.", big: true },
    { key: "assessment", label: "Assessment / check for understanding", hint: "Mini whiteboards, exit ticket, hinge questions, marking.", big: true },
    { key: "plenary", label: "Plenary", hint: "Last 5 minutes. Summarise and link forward.", big: true },
    { key: "resources", label: "Resources", hint: "Worksheets, slides, practical equipment." },
    { key: "homework", label: "Homework", hint: "Optional task for home." }
  ];
  function emptyPlan() {
    return {
      id: uid("p"), title: "New lesson plan", subject: "", yearGroup: "", duration: 60, date: todayKey(),
      objectives: "", keywords: "", starter: "", main: "", differentiation: "", assessment: "",
      plenary: "", homework: "", resources: "", createdAt: Date.now(), updatedAt: Date.now()
    };
  }
  function planSummary(p) {
    const filled = PLAN_FIELDS.filter(function (f) { return clean(p[f.key], 1); }).length;
    return filled + " of " + PLAN_FIELDS.length + " sections filled";
  }
  function planPrintHTML(p) {
    const rows = PLAN_FIELDS.map(function (f) {
      if (!clean(p[f.key], 1)) return "";
      return '<section class="tch-sheet-block"><h2>' + esc(f.label) + "</h2><p>" + esc(p[f.key]).replace(/\n/g, "<br>") + "</p></section>";
    }).join("");
    return '<article class="tch-sheet tch-sheet-plan">' +
      '<header class="tch-sheet-head"><div class="tch-sheet-brand">Revora Teacher Hub · Lesson plan</div>' +
      "<h1>" + esc(p.title) + "</h1>" +
      "<p>" + [p.subject, p.yearGroup ? "Year " + p.yearGroup : "", p.duration + " minutes", p.date ? prettyDate(p.date) : ""].filter(Boolean).map(esc).join(" · ") + "</p></header>" +
      (rows || '<p class="tch-sheet-instr">This plan has no content yet.</p>') +
      '<p class="tch-sheet-src">Made with Revora Teacher Hub. Saved on this device.</p></article>';
  }

  /* =====================================================================
     CLASS TOOLS
     ===================================================================== */
  function pickRandom(list, exclude, rng) {
    const rand = rng || Math.random;
    const pool = (list || []).filter(function (n) { return (exclude || []).indexOf(n) === -1; });
    if (!pool.length) return null;
    return pool[Math.floor(rand() * pool.length)];
  }
  function makeGroups(list, sizeOrCount, mode, rng) {
    const names = shuffleWithRng(list || [], rng);
    if (!names.length) return [];
    let n = Math.max(1, Math.round(Number(sizeOrCount) || 2));
    const groups = [];
    if (mode === "count") {
      const count = Math.min(n, names.length);
      for (let i = 0; i < count; i++) groups.push([]);
      names.forEach(function (name, i) {
        const g = groups[i % count];
        // snake draft keeps group sizes within one
        const idx = Math.floor(i / count);
        if (idx % 2 === 0) g.push(name);
        else g.unshift(name);
      });
    } else {
      for (let i = 0; i < names.length; i += n) groups.push(names.slice(i, i + n));
    }
    return groups;
  }
  function seatingGrid(list, cols, rng) {
    const width = clampNum(Math.round(Number(cols) || 4), 1, 8);
    const names = shuffleWithRng(list || [], rng);
    const rows = [];
    for (let i = 0; i < names.length; i += width) {
      const row = names.slice(i, i + width);
      while (row.length < width) row.push("");
      rows.push(row);
    }
    return rows;
  }

  /* =====================================================================
     RUBRICS & MARKBOOK
     ===================================================================== */
  function rubricTotal(r) {
    return (r && Array.isArray(r.criteria) ? r.criteria : []).reduce(function (a, c) { return a + (Number(c.marks) || 0); }, 0);
  }
  function assessmentStats(a, students) {
    const names = Array.isArray(students) ? students : Object.keys((a && a.scores) || {});
    const outOf = clampNum(Number(a && a.outOf) || 10, 1, 1000);
    const marks = [];
    let missing = 0;
    names.forEach(function (n) {
      const v = a && a.scores ? a.scores[n] : undefined;
      if (v === undefined || v === null || v === "" || !Number.isFinite(Number(v))) { missing += 1; return; }
      marks.push(clampNum(Number(v), 0, outOf));
    });
    if (!marks.length) return { entered: 0, missing: missing, average: null, highest: null, lowest: null, averagePct: null, passed: 0, total: names.length };
    const sum = marks.reduce(function (x, y) { return x + y; }, 0);
    const average = sum / marks.length;
    const passed = marks.filter(function (m) { return (m / outOf) >= 0.5; }).length;
    return {
      entered: marks.length, missing: missing, average: average, highest: Math.max.apply(null, marks), lowest: Math.min.apply(null, marks),
      averagePct: Math.round((average / outOf) * 1000) / 10, passed: passed, total: names.length
    };
  }
  function toCsv(rows) {
    return (rows || []).map(function (row) {
      return (row || []).map(function (cell) {
        const s = String(cell == null ? "" : cell);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(",");
    }).join("\r\n");
  }
  function markbookCsv(students, assessments) {
    const names = Array.isArray(students) ? students : [];
    const header = ["Student"].concat((assessments || []).map(function (a) { return a.title + " (/" + a.outOf + ")"; }));
    const rows = [header];
    names.forEach(function (n) {
      rows.push([n].concat((assessments || []).map(function (a) {
        const v = a.scores ? a.scores[n] : undefined;
        return v === undefined || v === null ? "" : v;
      })));
    });
    return toCsv(rows);
  }

  /* =====================================================================
     CLASS TIMER
     ===================================================================== */
  let audioCtx = null;
  function beep() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      if (!audioCtx) audioCtx = new Ctx();
      if (typeof audioCtx.resume === "function") audioCtx.resume();
      const now = audioCtx.currentTime;
      [0, 0.25, 0.5].forEach(function (offset) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, now + offset);
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.22, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.18);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now + offset); osc.stop(now + offset + 0.2);
      });
      return true;
    } catch (e) { return false; }
  }
  function stopTimerTicker() {
    if (timerState.timerId) { clearInterval(timerState.timerId); timerState.timerId = null; }
  }
  function timerRemaining() {
    if (timerState.running) return Math.max(0, Math.ceil((timerState.endsAt - Date.now()) / 1000));
    return timerState.remaining;
  }
  function timerDisplay() {
    return clockText(timerState.remaining);
  }
  function syncTimerDom() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("tch-root");
    if (!root) { stopTimerTicker(); timerState.running = false; return; }
    const timeEl = document.getElementById("tch-timer-time");
    if (timeEl) timeEl.textContent = clockText(timerState.running ? timerRemaining() : timerState.remaining);
    const startBtn = root.querySelector('[data-action="tch-timer-start"]');
    const pauseBtn = root.querySelector('[data-action="tch-timer-pause"]');
    const resetBtn = root.querySelector('[data-action="tch-timer-reset"]');
    if (startBtn) startBtn.disabled = timerState.running;
    if (pauseBtn) pauseBtn.disabled = !timerState.running;
    if (resetBtn) resetBtn.disabled = !timerState.running && timerState.remaining === loadStore().timer.seconds;
    const card = root.querySelector(".tch-timer-card");
    if (card) card.classList.toggle("is-done", !timerState.running && timerState.remaining === 0);
  }
  function ensureTimerTicker() {
    if (timerState.timerId) return;
    timerState.timerId = setInterval(function () {
      const root = typeof document !== "undefined" ? document.getElementById("tch-root") : null;
      if (!root) { stopTimerTicker(); timerState.running = false; return; }
      if (!timerState.running) return;
      const left = timerRemaining();
      if (left <= 0) {
        timerState.running = false;
        timerState.remaining = 0;
        stopTimerTicker();
        beep();
        syncTimerDom();
        toast("Time is up.", { icon: "timer" });
        return;
      }
      syncTimerDom();
    }, 250);
  }
  function setTimer(seconds, label) {
    const db = loadStore();
    timerState.running = false;
    stopTimerTicker();
    timerState.remaining = clampNum(Math.round(Number(seconds) || 300), 30, 7200);
    timerState.endsAt = 0;
    db.timer = { seconds: timerState.remaining, label: clean(label, 60) || db.timer.label || "Task time" };
    timerLoaded = true;
    persist();
  }

  /* =====================================================================
     PRINTABLE LIBRARY
     ===================================================================== */
  function linesHTML(n) {
    let out = "";
    for (let i = 0; i < n; i++) out += "<span></span>";
    return '<div class="tch-print-lines" aria-hidden="true">' + out + "</div>";
  }
  function boxesHTML(n) {
    let out = "";
    for (let i = 0; i < n; i++) out += "<span></span>";
    return '<div class="tch-print-boxes" aria-hidden="true">' + out + "</div>";
  }
  function printHead(title, sub) {
    return '<header class="tch-sheet-head"><div class="tch-sheet-brand">Revora Teacher Hub · Printable</div><h1>' + esc(title) + "</h1><p>" + esc(sub) + "</p></header>" +
      '<div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i><span>Date:</span><i></i></div>';
  }
  const PRINTABLES = [
    {
      id: "frayer", title: "Frayer model", tag: "Vocabulary", icon: "grid",
      blurb: "Four-quadrant vocabulary organiser: definition, facts, examples and non-examples.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Frayer model", "Word or concept: ______________________________") +
          '<div class="tch-frayer"><div><h3>Definition</h3><p>In your own words.</p></div><div><h3>Key facts</h3><p>Rules, features or formula.</p></div><div><h3>Examples</h3><p>Three clear examples.</p></div><div><h3>Non-examples</h3><p>Close, but not quite.</p></div></div>' +
          linesHTML(8) + "</article>";
      }
    },
    {
      id: "kwl", title: "KWL chart", tag: "Planning", icon: "table",
      blurb: "Know, Want to know, Learned. A quick before-and-after topic check.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("KWL chart", "Topic: ______________________________") +
          '<table class="tch-table tch-print-table"><thead><tr><th>K — What I already know</th><th>W — What I want to know</th><th>L — What I have learned</th></tr></thead><tbody><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>' +
          "</article>";
      }
    },
    {
      id: "venn", title: "Venn diagram", tag: "Compare", icon: "grid",
      blurb: "Two overlapping circles for comparing two ideas, texts, causes or processes.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Venn diagram", "Compare: ____________________ and ____________________") +
          '<div class="tch-venn"><div class="tch-venn-c tch-venn-a"><span>A</span></div><div class="tch-venn-c tch-venn-b"><span>B</span></div><div class="tch-venn-ov">Both</div></div>' +
          '<div class="tch-print-two"><div><h3>Only A</h3>' + linesHTML(5) + '</div><div><h3>Only B</h3>' + linesHTML(5) + '</div><div><h3>Both</h3>' + linesHTML(4) + "</div></div>" +
          "</article>";
      }
    },
    {
      id: "cornell", title: "Cornell notes", tag: "Note taking", icon: "edit",
      blurb: "Cue questions, detailed notes and a summary box. Good for revision from a textbook or video.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Cornell notes", "Topic: ______________________________") +
          '<div class="tch-cornell"><div class="tch-cornell-cues"><h3>Cues / questions</h3>' + linesHTML(12) + '</div><div class="tch-cornell-notes"><h3>Notes</h3>' + linesHTML(12) + '</div></div>' +
          '<h3 class="tch-print-h">Summary</h3>' + linesHTML(3) + "</article>";
      }
    },
    {
      id: "exit", title: "Exit tickets", tag: "Assessment", icon: "clipboard",
      blurb: "Four tickets on one page. Two questions plus one thing learned and one question left.",
      build: function () {
        let cards = "";
        for (let i = 0; i < 4; i++) {
          cards += '<div class="tch-exit-card"><div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i></div>' +
            "<p><strong>1.</strong> __________________________________________________</p><p><strong>2.</strong> __________________________________________________</p>" +
            "<p><strong>3.</strong> One thing I learned today:</p>" + linesHTML(2) + "<p><strong>4.</strong> A question I still have:</p>" + linesHTML(2) + "</div>";
        }
        return '<article class="tch-sheet">' + printHead("Exit tickets", "Cut along the lines. Four tickets per page.") + '<div class="tch-exit-grid">' + cards + "</div></article>";
      }
    },
    {
      id: "revision-mat", title: "Revision mat", tag: "Revision", icon: "layers",
      blurb: "Six-box topic mat: definitions, key facts, worked example, common mistakes, exam tips and practice.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Revision mat", "Topic: ______________________________") +
          '<div class="tch-mat"><div><h3>Key definitions</h3>' + linesHTML(4) + '</div><div><h3>Key facts & formulas</h3>' + linesHTML(4) + '</div><div><h3>Worked example</h3>' + linesHTML(4) + '</div><div><h3>Common mistakes</h3>' + linesHTML(4) + '</div><div><h3>Exam tips</h3>' + linesHTML(4) + '</div><div><h3>My practice questions</h3>' + linesHTML(4) + "</div></div>" +
          "</article>";
      }
    },
    {
      id: "essay-plan", title: "Essay plan", tag: "Writing", icon: "edit",
      blurb: "Thesis, three paragraphs with evidence, and a conclusion. For extended answers across subjects.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Essay plan", "Question: ______________________________________________________") +
          '<h3 class="tch-print-h">Introduction — thesis and key terms</h3>' + linesHTML(3) +
          [1, 2, 3].map(function (n) {
            return '<h3 class="tch-print-h">Paragraph ' + n + ' — point, evidence, explanation, link</h3>' + linesHTML(3);
          }).join("") +
          '<h3 class="tch-print-h">Conclusion — answer the question and link to the wider topic</h3>' + linesHTML(3) + "</article>";
      }
    },
    {
      id: "timetable", title: "Revision timetable", tag: "Planning", icon: "calendar",
      blurb: "A weekly blank timetable with subject, focus and done columns for students to fill in.",
      build: function () {
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        return '<article class="tch-sheet">' + printHead("Weekly revision timetable", "Plan short sessions. Tick each one off.") +
          '<table class="tch-table tch-print-table"><thead><tr><th>Day</th><th>Subject / topic</th><th>Session</th><th>Done</th></tr></thead><tbody>' +
          days.map(function (d) { return "<tr><td><strong>" + d + "</strong></td><td></td><td></td><td></td></tr>"; }).join("") +
          "</tbody></table></article>";
      }
    },
    {
      id: "exam-guide", title: "Exam technique guide", tag: "Guide", icon: "compass",
      blurb: "A one-page student handout on timing, command words, showing working and checking answers.",
      build: function () {
        const cmds = [
          ["Define", "Give the exact meaning. One clear sentence."],
          ["Describe", "Say what happens or what it is like. Give details, no reasons needed."],
          ["Explain", "Give reasons and link cause to effect. Use “because”, “so” or “therefore”."],
          ["Compare", "Give both similarities and differences. Use “whereas” and “both”."],
          ["Evaluate", "Weigh strengths and weaknesses, then give a clear judgement."],
          ["Calculate", "Show the formula, substitute the numbers, give the answer with units."]
        ];
        return '<article class="tch-sheet">' + printHead("Exam technique guide", "Read it. Use it in every practice paper.") +
          '<h3 class="tch-print-h">1. Before you write</h3><ul class="tch-print-list"><li>Read the whole question and find the command word.</li><li>Check the number of marks: one mark needs one clear point.</li><li>Plan longer answers in two or three bullet points.</li></ul>' +
          '<h3 class="tch-print-h">2. Command words</h3><table class="tch-table tch-print-table"><thead><tr><th>Command word</th><th>What to do</th></tr></thead><tbody>' +
          cmds.map(function (r) { return "<tr><td><strong>" + r[0] + "</strong></td><td>" + r[1] + "</td></tr>"; }).join("") + "</tbody></table>" +
          '<h3 class="tch-print-h">3. Manage your time</h3><ul class="tch-print-list"><li>Divide the total minutes by the number of marks.</li><li>Do not spend too long on one question. Move on and come back.</li><li>Keep an eye on the clock. Leave time to check.</li></ul>' +
          '<h3 class="tch-print-h">4. Check your answer</h3><ul class="tch-print-list"><li>Did you answer the question that was asked?</li><li>Are units and working shown in maths and science?</li><li>Have you used key words from the topic?</li></ul>' +
          '<p class="tch-sheet-src">Revora Teacher Hub handout. General exam advice only. Always follow your own exam board rules.</p></article>';
      }
    },
    {
      id: "question-matrix", title: "Questioning planner", tag: "Planning", icon: "target",
      blurb: "Plan questions before the lesson: hinge question, challenge questions and who you will ask.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Questioning planner", "Topic: ______________________________") +
          '<table class="tch-table tch-print-table"><thead><tr><th>Stage</th><th>Question</th><th>Expected answer</th><th>Follow-up</th></tr></thead><tbody>' +
          ["Starter retrieval", "Hinge question", "Stretch", "Check for understanding", "Plenary"].map(function (s) {
            return "<tr><td><strong>" + s + "</strong></td><td></td><td></td><td></td></tr>";
          }).join("") + "</tbody></table>" +
          '<h3 class="tch-print-h">Pose, pause, pounce, bounce</h3>' + linesHTML(3) + "</article>";
      }
    },
    {
      id: "practical", title: "Practical write-up", tag: "Science", icon: "science",
      blurb: "Method, risk, results table and conclusion frames for science practical work.",
      build: function () {
        return '<article class="tch-sheet">' + printHead("Practical write-up", "Investigation question: ______________________________________") +
          '<h3 class="tch-print-h">Hypothesis</h3>' + linesHTML(2) +
          '<h3 class="tch-print-h">Variables</h3><table class="tch-table tch-print-table"><tbody><tr><th>Independent variable</th><td>&nbsp;</td></tr><tr><th>Dependent variable</th><td>&nbsp;</td></tr><tr><th>Control variables</th><td>&nbsp;</td></tr></tbody></table>' +
          '<h3 class="tch-print-h">Method and risk assessment</h3>' + linesHTML(4) +
          '<h3 class="tch-print-h">Results</h3><table class="tch-table tch-print-table"><thead><tr><th></th><th></th><th></th><th></th><th></th></tr></thead><tbody><tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr><tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr></tbody></table>' +
          '<h3 class="tch-print-h">Conclusion</h3>' + linesHTML(3) + "</article>";
      }
    },
    {
      id: "peer-feedback", title: "Peer feedback slips", tag: "Assessment", icon: "heart",
      blurb: "Six feedback slips using “two stars and a wish” plus one next step.",
      build: function () {
        let slips = "";
        for (let i = 0; i < 6; i++) {
          slips += '<div class="tch-slip"><div class="tch-sheet-line"><span>Work by:</span><i></i><span>Marked by:</span><i></i></div>' +
            "<p><strong>★ Star 1:</strong></p>" + linesHTML(1) + "<p><strong>★ Star 2:</strong></p>" + linesHTML(1) + "<p><strong>Wish — one next step:</strong></p>" + linesHTML(2) + "</div>";
        }
        return '<article class="tch-sheet">' + printHead("Peer feedback slips", "Two stars and a wish. Be kind, specific and useful.") + '<div class="tch-slip-grid">' + slips + "</div></article>";
      }
    }
  ];
  function printableById(id) {
    return PRINTABLES.find(function (p) { return p.id === id; }) || null;
  }

  /* =====================================================================
     VIEW: WORKSHEETS
     ===================================================================== */
  function topicOptions(year, subject, selected) {
    const bank = Bank();
    if (!bank || typeof bank.getTopics !== "function") return "";
    return bank.getTopics(Number(year), subject).map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (t.id === selected ? " selected" : "") + ">" + esc(t.name) + " (" + t.count + " questions)</option>";
    }).join("");
  }
  function firstTopicId(year, subject) {
    const bank = Bank();
    const list = bank && typeof bank.getTopics === "function" ? bank.getTopics(Number(year), subject) : [];
    return list[0] ? list[0].id : "";
  }
  function subjectOptions(selected) {
    const bank = Bank();
    const ids = bank && Array.isArray(bank.subjectOrder) ? bank.subjectOrder : ["maths", "english", "science", "history", "geography", "computing", "french"];
    return ids.map(function (id) {
      const s = bank && bank.subjects ? bank.subjects[id] : null;
      return '<option value="' + esc(id) + '"' + (id === selected ? " selected" : "") + ">" + esc(s ? s.name : id) + "</option>";
    }).join("");
  }
  function tabButton(t) {
    return '<button type="button" class="tch-tab' + (activeTab === t.id ? " is-active" : "") + '" data-action="tch-tab" data-tab="' + esc(t.id) + '"' + (activeTab === t.id ? ' aria-current="true"' : "") + ">" + icon(t.icon, 16) + "<span>" + esc(t.label) + "</span></button>";
  }
  function renderWorksheets() {
    const db = loadStore();
    const s = db.sheet;
    const bank = Bank();
    const fallbackSubject = bank && bank.subjectOrder && bank.subjectOrder[0] || "maths";
    const subject = s.subject || fallbackSubject;
    let topics = bank && typeof bank.getTopics === "function" ? bank.getTopics(Number(s.year), subject) : [];
    let topicId = s.topic && topics.some(function (t) { return t.id === s.topic; }) ? s.topic : (topics[0] ? topics[0].id : "");
    if (topicId && s.topic !== topicId) { s.topic = topicId; persist(); }
    const type = sheetType(s.type);
    const count = clampNum(Math.round(Number(s.count) || type.count), 1, 30);
    const saved = db.sheets;

    const built = topicId ? buildSheet({
      year: s.year, subject: subject, topic: topicId, style: s.style, count: count, type: s.type,
      title: s.title, includeKey: s.includeKey, seed: s.seed
    }) : { ok: false, error: "Choose a topic to build a sheet." };

    const savedList = saved.length ? saved.map(function (e) {
      return '<li class="tch-saved-row"><div class="tch-saved-text"><strong>' + esc(e.title) + '</strong><small>Year ' + esc(e.year) + " · " + esc(e.subject) + " · " + e.questionIds.length + " questions · " + esc(prettyDate(new Date(e.createdAt).toISOString().slice(0, 10))) + "</small></div>" +
        '<div class="tch-saved-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="tch-sheet-open" data-id="' + esc(e.id) + '">' + icon("play", 14) + " Open</button>" +
          '<button type="button" class="icon-btn" data-action="tch-sheet-delete" data-id="' + esc(e.id) + '" aria-label="Delete saved sheet">' + icon("trash", 16) + "</button>" +
        "</div></li>";
    }).join("") : '<li class="tch-empty-row">' + icon("clipboard", 22) + "<span>No saved sheets yet. Make a sheet and press <strong>Save</strong> to keep it here.</span></li>";

    return '<div class="tch-grid tch-grid-ws">' +
      '<section class="tch-card tch-builder" aria-labelledby="tch-ws-h">' +
        '<div class="tch-card-head"><div><span class="kicker">Step 1</span><h2 id="tch-ws-h">Build a worksheet</h2><p>Choose questions from the real Revora bank. Sheets can be printed or saved as PDF.</p></div></div>' +
        '<div class="tch-form-grid">' +
          '<label class="tch-field"><span>Sheet type</span><select id="tch-ws-type" class="tch-select" data-tch-field="sheet.type">' +
            SHEET_TYPES.map(function (t) { return '<option value="' + t.id + '"' + (t.id === s.type ? " selected" : "") + ">" + esc(t.label) + " — " + t.count + " questions, about " + t.minutes + " min</option>"; }).join("") +
          "</select></label>" +
          '<label class="tch-field"><span>Question style</span><select id="tch-ws-style" class="tch-select" data-tch-field="sheet.style">' +
            QUESTION_STYLES.map(function (t) { return '<option value="' + t.id + '"' + (t.id === s.style ? " selected" : "") + ">" + esc(t.label) + "</option>"; }).join("") +
          "</select></label>" +
          '<label class="tch-field"><span>Year</span><select id="tch-ws-year" class="tch-select" data-tch-field="sheet.year">' +
            (bank && bank.years ? bank.years : [7, 8, 9, 10, 11]).map(function (y) { return '<option value="' + y + '"' + (Number(s.year) === y ? " selected" : "") + ">Year " + y + "</option>"; }).join("") +
          "</select></label>" +
          '<label class="tch-field"><span>Subject</span><select id="tch-ws-subject" class="tch-select" data-tch-field="sheet.subject">' + subjectOptions(subject) + "</select></label>" +
          '<label class="tch-field tch-field-wide"><span>Topic</span><select id="tch-ws-topic" class="tch-select" data-tch-field="sheet.topic">' + topicOptions(s.year, subject, topicId) + "</select></label>" +
          '<label class="tch-field"><span>Number of questions (1–30)</span><input id="tch-ws-count" class="tch-input" type="number" min="1" max="30" value="' + count + '" data-tch-field="sheet.count"></label>' +
          '<label class="tch-field tch-field-wide"><span>Sheet title <em>(optional)</em></span><input id="tch-ws-title" class="tch-input" type="text" maxlength="120" value="' + esc(s.title) + '" placeholder="e.g. Week 3 homework — fractions" data-tch-field="sheet.title"></label>' +
        "</div>" +
        '<div class="tch-check-row">' +
          '<label class="tch-check"><input type="checkbox" id="tch-ws-key"' + (s.includeKey ? " checked" : "") + ' data-tch-field="sheet.includeKey"><span>Include answer key with explanations</span></label>' +
        "</div>" +
        '<div class="tch-actions">' +
          '<button type="button" class="btn btn-primary" data-action="tch-sheet-print">' + icon("download", 16) + " Print / Save as PDF</button>" +
          '<button type="button" class="btn btn-outline" data-action="tch-sheet-save">' + icon("layers", 16) + " Save sheet</button>" +
          '<button type="button" class="btn btn-ghost" data-action="tch-sheet-shuffle">' + icon("shuffle", 16) + " Different questions</button>" +
        "</div>" +
        '<p class="tch-note">' + icon("info", 15) + "<span>Questions are original Revora practice questions, not official exam questions. Answer key is built in, with the explanation for each question.</span></p>" +
        (built.ok ? "" : '<p class="tch-alert">' + esc(built.error) + "</p>") +
      "</section>" +
      '<section class="tch-card tch-preview-card" aria-labelledby="tch-ws-ph">' +
        '<div class="tch-card-head"><div><span class="kicker">Step 2</span><h2 id="tch-ws-ph">Preview</h2><p>' + (built.ok ? esc(built.questions.length + " questions ready") : "Nothing to preview yet") + "</p></div></div>" +
        '<div class="tch-preview">' + (built.ok ? sheetHTML(built) : '<div class="tch-empty">' + icon("clipboard", 26) + "<strong>Your sheet will appear here</strong><p>Pick a topic on the left.</p></div>") + "</div>" +
      "</section>" +
    "</div>" +
    '<section class="tch-card tch-saved-card" aria-labelledby="tch-saved-h">' +
      '<div class="tch-card-head"><div><h2 id="tch-saved-h">Saved sheets</h2><p>Stored on this device only. Up to 30 sheets.</p></div></div>' +
      '<ul class="tch-saved-list">' + savedList + "</ul>" +
    "</section>";
  }

  /* =====================================================================
     VIEW: LESSON PLANNER
     ===================================================================== */
  function currentPlan(db) {
    if (!db.plans.length) return null;
    const hit = db.plans.find(function (p) { return p.id === activePlanId; });
    return hit || db.plans[0];
  }
  function renderPlanner() {
    const db = loadStore();
    const plan = currentPlan(db);
    if (!plan) {
      return '<section class="tch-card tch-empty-card">' +
        '<div class="tch-empty-lg">' + '<span class="tch-empty-ic">' + icon("edit", 26) + "</span>" +
        "<h3>Plan your next lesson</h3><p>Write objectives, activities, differentiation and assessment in one place. Print it or save it as a PDF. Everything stays on this device.</p>" +
        '<button type="button" class="btn btn-primary btn-lg" data-action="tch-plan-new">' + icon("edit", 17) + " New lesson plan</button>" +
        "</div></section>" + planStartersCard();
    }
    const list = db.plans.map(function (p) {
      return '<button type="button" class="tch-plan-item' + (p.id === plan.id ? " is-active" : "") + '" data-action="tch-plan-select" data-id="' + esc(p.id) + '">' +
        "<strong>" + esc(p.title) + "</strong><small>" + esc([p.subject, p.yearGroup ? "Year " + p.yearGroup : "", p.duration + " min"].filter(Boolean).join(" · ") || planSummary(p)) + "</small></button>";
    }).join("");

    const fields = PLAN_FIELDS.map(function (f) {
      const value = plan[f.key] || "";
      const control = f.big
        ? '<textarea class="tch-textarea" id="tch-plan-' + f.key + '" rows="' + (f.key === "main" || f.key === "differentiation" ? 5 : 3) + '" maxlength="' + MAX_TEXT + '" data-tch-plan="' + f.key + '" placeholder="' + esc(f.hint) + '">' + esc(value) + "</textarea>"
        : '<input class="tch-input" type="text" id="tch-plan-' + f.key + '" maxlength="' + (f.key === "homework" ? 500 : 400) + '" value="' + esc(value) + '" data-tch-plan="' + f.key + '" placeholder="' + esc(f.hint) + '">';
      return '<label class="tch-field' + (f.big ? " tch-field-wide" : "") + '"><span>' + esc(f.label) + " <em>" + esc(f.hint) + "</em></span>" + control + "</label>";
    }).join("");

    return '<div class="tch-grid tch-grid-plan">' +
      '<aside class="tch-card tch-plan-list" aria-label="Saved lesson plans">' +
        '<div class="tch-card-head"><div><h2>Lesson plans</h2><p>' + db.plans.length + (db.plans.length === 1 ? " plan" : " plans") + " saved</p></div></div>" +
        '<div class="tch-plan-items">' + list + "</div>" +
        '<button type="button" class="btn btn-outline btn-block" data-action="tch-plan-new">' + icon("edit", 15) + " New lesson plan</button>" +
      "</aside>" +
      '<section class="tch-card tch-plan-editor" aria-labelledby="tch-plan-h">' +
        '<div class="tch-card-head"><div><span class="kicker">Lesson plan</span><h2 id="tch-plan-h">' + esc(plan.title) + '</h2><p id="tch-plan-save-state">' + esc(planSummary(plan)) + " · saved on this device</p></div>" +
          '<div class="tch-head-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="tch-plan-print">' + icon("download", 15) + " Print</button>" +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="tch-plan-duplicate">' + icon("copy", 15) + " Duplicate</button>" +
            '<button type="button" class="icon-btn" data-action="tch-plan-delete" aria-label="Delete lesson plan">' + icon("trash", 16) + "</button>" +
          "</div></div>" +
        '<div class="tch-form-grid">' +
          '<label class="tch-field tch-field-wide"><span>Lesson title</span><input class="tch-input" type="text" id="tch-plan-title" maxlength="120" value="' + esc(plan.title) + '" data-tch-plan="title" data-tch-plan-meta="1"></label>' +
          '<label class="tch-field"><span>Subject</span><input class="tch-input" type="text" id="tch-plan-subject" maxlength="60" value="' + esc(plan.subject) + '" placeholder="e.g. GCSE Maths" data-tch-plan="subject" data-tch-plan-meta="1"></label>' +
          '<label class="tch-field"><span>Year group / class</span><input class="tch-input" type="text" id="tch-plan-yearGroup" maxlength="40" value="' + esc(plan.yearGroup) + '" placeholder="e.g. Year 9 Set 2" data-tch-plan="yearGroup" data-tch-plan-meta="1"></label>' +
          '<label class="tch-field"><span>Duration (minutes)</span><input class="tch-input" type="number" id="tch-plan-duration" min="5" max="240" step="5" value="' + esc(plan.duration) + '" data-tch-plan="duration" data-tch-plan-meta="1"></label>' +
          '<label class="tch-field"><span>Date</span><input class="tch-input" type="date" id="tch-plan-date" value="' + esc(plan.date) + '" data-tch-plan="date" data-tch-plan-meta="1"></label>' +
          fields +
        "</div>" +
      "</section>" +
    "</div>" + planStartersCard();
  }
  function planStartersCard() {
    const tips = [
      ["Start with retrieval", "Begin with two or three questions from last lesson. It strengthens memory before new content."],
      ["One clear objective", "Use “By the end, students will be able to…”. Keep it visible for the whole lesson."],
      ["Check before you move on", "A hinge question tells you whether to move on or re-teach. Plan it in advance."],
      ["Plan the support first", "Scaffolds, sentence starters and key words help every student, not just SEND students."],
      ["End with the exit ticket", "Three quick questions show what stuck. Use the answers to plan the next starter."]
    ];
    return '<section class="tch-card tch-tips-card"><div class="tch-card-head"><div><span class="kicker">Quick guides</span><h2>Lesson planning tips</h2></div></div><div class="tch-tip-grid">' +
      tips.map(function (t) { return '<div class="tch-tip"><strong>' + esc(t[0]) + "</strong><p>" + esc(t[1]) + "</p></div>"; }).join("") + "</div></section>";
  }

  /* =====================================================================
     VIEW: CLASS TOOLS
     ===================================================================== */
  function renderClassroom() {
    const db = loadStore();
    const students = db.klass.students;
    const picked = db.picked;
    const remaining = students.length - picked.length;
    const roster = students.length
      ? students.map(function (n, i) {
          return '<li class="tch-name-chip' + (picked.indexOf(n) !== -1 ? " is-picked" : "") + '"><span>' + esc(n) + '</span><button type="button" class="tch-chip-x" data-action="tch-class-remove" data-name="' + esc(n) + '" aria-label="Remove ' + esc(n) + '">' + icon("x", 13) + "</button></li>";
        }).join("")
      : "";

    const pickedList = picked.length
      ? '<div class="tch-picked-wrap"><span class="tch-field-label">Picked so far</span><div class="tch-picked">' + picked.map(function (n) { return "<span>" + esc(n) + "</span>"; }).join("") + "</div></div>"
      : "";

    return '<div class="tch-grid tch-grid-class">' +
      '<section class="tch-card">' +
        '<div class="tch-card-head"><div><span class="kicker">Class list</span><h2>Your class</h2><p>' + students.length + (students.length === 1 ? " name" : " names") + " · " + remaining + " still to pick</p></div>" +
          (students.length ? '<button type="button" class="btn btn-ghost btn-sm" data-action="tch-class-clear">Clear list</button>' : "") +
        "</div>" +
        (students.length
          ? '<ul class="tch-name-list">' + roster + "</ul>"
          : '<div class="tch-empty">' + icon("user", 26) + "<strong>Add your class first</strong><p>Use first names or initials only. The list stays on this device.</p></div>") +
        '<div class="tch-add-row">' +
          '<input class="tch-input" id="tch-class-name" type="text" maxlength="40" placeholder="Type a name, then press Enter" autocomplete="off">' +
          '<button type="button" class="btn btn-primary" data-action="tch-class-add">' + icon("check", 15) + " Add</button>" +
        "</div>" +
        '<div class="tch-add-row tch-add-bulk">' +
          '<textarea class="tch-textarea" id="tch-class-bulk" rows="2" placeholder="Or paste several names separated by commas or new lines"></textarea>' +
          '<button type="button" class="btn btn-outline" data-action="tch-class-add-bulk">Add all</button>' +
        "</div>" +
        '<p class="tch-note">' + icon("info", 15) + "<span>Only put first names or initials here. Do not store surnames, contact details or other personal data. Lists are saved in this browser only.</span></p>" +
      "</section>" +
      '<div class="tch-class-col">' +
        '<section class="tch-card">' +
          '<div class="tch-card-head"><div><span class="kicker">Random picker</span><h2>Pick a student</h2><p>Fair pick with no repeats until everyone has had a turn.</p></div></div>' +
          '<div class="tch-pick-display" id="tch-pick-display" aria-live="polite">' + (picked.length ? esc(picked[picked.length - 1]) : "—") + "</div>" +
          '<div class="tch-actions">' +
            '<button type="button" class="btn btn-primary" data-action="tch-pick"' + (!remaining ? " disabled" : "") + ">" + icon("shuffle", 16) + (remaining ? " Pick a name" : (students.length ? " Everyone picked" : " Add names first")) + "</button>" +
            (picked.length ? '<button type="button" class="btn btn-outline" data-action="tch-pick-reset">' + icon("rotate", 15) + " Reset picks</button>" : "") +
          "</div>" +
          pickedList +
        "</section>" +
        '<section class="tch-card">' +
          '<div class="tch-card-head"><div><span class="kicker">Group maker</span><h2>Make groups</h2><p>Shuffle the class into fair groups for pair or group work.</p></div></div>' +
          '<div class="tch-inline-form">' +
            '<label class="tch-field"><span>Number of groups</span><input class="tch-input" id="tch-group-count" type="number" min="2" max="12" value="4"></label>' +
            '<button type="button" class="btn btn-primary" data-action="tch-groups-count"' + (!students.length ? " disabled" : "") + ">" + icon("shuffle", 15) + " Make groups</button>" +
          "</div>" +
          '<div id="tch-groups-out" class="tch-groups-out"></div>' +
        "</section>" +
        '<section class="tch-card">' +
          '<div class="tch-card-head"><div><span class="kicker">Seating plan</span><h2>Shuffle a seating plan</h2><p>Random desk layout. Print it and adjust by hand if you need to.</p></div>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="tch-seat-print"' + (!students.length ? " disabled" : "") + ">" + icon("download", 14) + " Print</button></div>" +
          '<div class="tch-inline-form">' +
            '<label class="tch-field"><span>Desks across the room</span><input class="tch-input" id="tch-seat-cols" type="number" min="1" max="8" value="4"></label>' +
            '<button type="button" class="btn btn-primary" data-action="tch-seat-shuffle"' + (!students.length ? " disabled" : "") + ">" + icon("shuffle", 15) + " Shuffle seats</button>" +
          "</div>" +
          '<div id="tch-seat-out" class="tch-seat-out"></div>' +
        "</section>" +
      "</div>" +
    "</div>";
  }

  /* =====================================================================
     VIEW: CLASS TIMER
     ===================================================================== */
  function renderTimer() {
    const db = loadStore();
    const seconds = timerState.running ? timerRemaining() : timerState.remaining;
    const done = !timerState.running && timerState.remaining === 0;
    const label = timerState.running || timerState.remaining !== db.timer.seconds ? (db.timer.label || "Task time") : (db.timer.label || "Task time");
    return '<div class="tch-grid tch-grid-timer">' +
      '<section class="tch-card tch-timer-card' + (done ? " is-done" : "") + '" aria-labelledby="tch-timer-h">' +
        '<div class="tch-card-head"><div><span class="kicker">Class timer</span><h2 id="tch-timer-h">' + (done ? "Time is up" : esc(label)) + '</h2><p>Counts down while the tab is open and beeps when time is up.</p></div></div>' +
        '<div class="tch-timer-display" id="tch-timer-time" role="timer" aria-live="off">' + clockText(seconds) + "</div>" +
        '<div class="tch-timer-presets" role="group" aria-label="Timer presets">' +
          TIMER_PRESETS.map(function (t) {
            const on = !timerState.running && timerState.remaining === t.seconds;
            return '<button type="button" class="tch-chip' + (on ? " is-active" : "") + '" data-action="tch-timer-preset" data-seconds="' + t.seconds + '"' + (timerState.running ? " disabled" : "") + ">" + esc(t.label) + "</button>";
          }).join("") +
        "</div>" +
        '<div class="tch-timer-custom">' +
          '<label class="tch-field"><span>Minutes</span><input class="tch-input" id="tch-timer-min" type="number" min="1" max="120" value="' + Math.max(1, Math.round(seconds / 60)) + '"' + (timerState.running ? " disabled" : "") + "></label>" +
          '<button type="button" class="btn btn-outline" data-action="tch-timer-set"' + (timerState.running ? " disabled" : "") + ">Set custom time</button>" +
        "</div>" +
        '<label class="tch-field"><span>What is the timer for?</span><input class="tch-input" id="tch-timer-label" type="text" maxlength="60" value="' + esc(label) + '" placeholder="e.g. Independent practice"></label>' +
        '<div class="tch-actions tch-timer-actions">' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="tch-timer-start"' + (timerState.running ? " disabled" : "") + ">" + icon("play", 17) + " Start</button>" +
          '<button type="button" class="btn btn-outline btn-lg" data-action="tch-timer-pause"' + (!timerState.running ? " disabled" : "") + ">" + icon("clock", 17) + " Pause</button>" +
          '<button type="button" class="btn btn-ghost btn-lg" data-action="tch-timer-reset">' + icon("rotate", 17) + " Reset</button>" +
        "</div>" +
        '<p class="tch-note">' + icon("volume", 15) + "<span>The beep plays through this device's speaker. If your browser blocks sound, watch the clock instead.</span></p>" +
      "</section>" +
      '<aside class="tch-card tch-timer-side">' +
        '<div class="tch-card-head"><div><span class="kicker">Ideas</span><h2>Ways to use it</h2></div></div>' +
        '<ul class="tch-list">' +
          "<li><strong>Starter:</strong> set 3 minutes for the Do Now.</li>" +
          "<li><strong>Independent practice:</strong> 10 or 15 minutes of silent work.</li>" +
          "<li><strong>Think, pair, share:</strong> 1 minute alone, 2 minutes in pairs, then share.</li>" +
          "<li><strong>Exam timing:</strong> set the real time for one exam question.</li>" +
          "<li><strong>Transitions:</strong> 1 minute to pack away and line up.</li>" +
          "<li><strong>Plenary:</strong> 5 minutes for the exit ticket.</li>" +
        "</ul>" +
        '<div class="tch-tip-box">' + icon("info", 16) + "<p>The timer keeps running if you move to another page in Revora. It stops if you close the tab.</p></div>" +
      "</aside>" +
    "</div>";
  }

  /* =====================================================================
     VIEW: RUBRIC MAKER
     ===================================================================== */
  function rubricHTML(r) {
    const rows = (r.criteria || []).map(function (c) {
      return "<tr><td><strong>" + esc(c.name) + "</strong><div class=\"tch-print-desc\">" + esc(c.descriptor || "").replace(/\n/g, "<br>") + "</div></td><td class=\"tch-mark-cell\">" + esc(c.marks) + "</td><td class=\"tch-mark-cell\"></td></tr>";
    }).join("");
    return '<article class="tch-sheet">' +
      '<header class="tch-sheet-head"><div class="tch-sheet-brand">Revora Teacher Hub · Rubric</div><h1>' + esc(r.title) + "</h1>" + (r.notes ? "<p>" + esc(r.notes) + "</p>" : "") + "</header>" +
      '<div class="tch-sheet-line"><span>Name:</span><i></i><span>Class:</span><i></i><span>Date:</span><i></i></div>' +
      '<table class="tch-table tch-print-table tch-rubric-table"><thead><tr><th>Criteria</th><th>Max marks</th><th>Marks awarded</th></tr></thead><tbody>' + rows + "</tbody>" +
      '<tfoot><tr><td><strong>Total</strong></td><td class="tch-mark-cell"><strong>' + rubricTotal(r) + "</strong></td><td></td></tr></tfoot></table>" +
      '<h3 class="tch-print-h">Teacher comment</h3>' + linesHTML(3) +
      '<p class="tch-sheet-src">A Revora Teacher Hub rubric. Not an official mark scheme.</p></article>';
  }
  function renderRubrics() {
    const db = loadStore();
    const draft = db.rubricDraft;
    const rows = draft.criteria.map(function (c, i) {
      return '<div class="tch-crit-row" data-crit="' + esc(c.id) + '">' +
        '<div class="tch-crit-fields">' +
          '<label class="tch-field"><span>Criterion ' + (i + 1) + '</span><input class="tch-input" type="text" maxlength="120" value="' + esc(c.name) + '" placeholder="e.g. Clear method" data-tch-crit="name" data-id="' + esc(c.id) + '"></label>' +
          '<label class="tch-field tch-field-marks"><span>Marks</span><input class="tch-input" type="number" min="1" max="100" value="' + esc(c.marks) + '" data-tch-crit="marks" data-id="' + esc(c.id) + '"></label>' +
        "</div>" +
        '<label class="tch-field"><span>What full marks looks like</span><textarea class="tch-textarea" rows="2" maxlength="600" placeholder="Describe the evidence you are looking for." data-tch-crit="descriptor" data-id="' + esc(c.id) + '">' + esc(c.descriptor) + "</textarea></label>" +
        '<button type="button" class="icon-btn tch-crit-del" data-action="tch-rubric-remove-crit" data-id="' + esc(c.id) + '" aria-label="Remove criterion">' + icon("trash", 15) + "</button>" +
      "</div>";
    }).join("");
    const saved = db.rubrics.length ? db.rubrics.map(function (r) {
      return '<li class="tch-saved-row"><div class="tch-saved-text"><strong>' + esc(r.title) + "</strong><small>" + r.criteria.length + (r.criteria.length === 1 ? " criterion" : " criteria") + " · " + rubricTotal(r) + " marks</small></div>" +
        '<div class="tch-saved-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="tch-rubric-open" data-id="' + esc(r.id) + '">Open</button>' +
          '<button type="button" class="icon-btn" data-action="tch-rubric-delete" data-id="' + esc(r.id) + '" aria-label="Delete rubric">' + icon("trash", 16) + "</button>" +
        "</div></li>";
    }).join("") : '<li class="tch-empty-row">' + icon("table", 22) + "<span>No saved rubrics yet. Build one and press <strong>Save rubric</strong>.</span></li>";

    return '<div class="tch-grid tch-grid-rubric">' +
      '<section class="tch-card">' +
        '<div class="tch-card-head"><div><span class="kicker">Rubric maker</span><h2>Build a marking rubric</h2><p>Add criteria, marks and what success looks like. Print it for students or stick it in their books.</p></div></div>' +
        '<label class="tch-field"><span>Rubric title</span><input class="tch-input" type="text" id="tch-rubric-title" maxlength="120" value="' + esc(draft.title) + '" placeholder="e.g. Extended answer — explanation" data-tch-rubric-meta="title"></label>' +
        '<label class="tch-field"><span>Task or question <em>(optional)</em></span><input class="tch-input" type="text" id="tch-rubric-notes" maxlength="400" value="' + esc(draft.notes || "") + '" placeholder="What are students being marked on?" data-tch-rubric-meta="notes"></label>' +
        '<div class="tch-crit-list" id="tch-crit-list">' + (rows || '<div class="tch-empty">' + icon("table", 24) + "<strong>No criteria yet</strong><p>Add at least one criterion to build your rubric.</p></div>") + "</div>" +
        '<div class="tch-actions">' +
          '<button type="button" class="btn btn-outline" data-action="tch-rubric-add-crit">' + icon("plus", 15) + " Add criterion</button>" +
          '<button type="button" class="btn btn-primary" data-action="tch-rubric-save">' + icon("check", 15) + " Save rubric</button>" +
          '<button type="button" class="btn btn-ghost" data-action="tch-rubric-print">' + icon("download", 15) + " Print preview</button>" +
        "</div>" +
        '<p class="tch-note">' + icon("info", 15) + "<span>Total marks: <strong id=\"tch-rubric-total\">" + rubricTotal(draft) + "</strong>. Rubrics are general teacher tools, not official mark schemes.</span></p>" +
      "</section>" +
      '<section class="tch-card tch-preview-card"><div class="tch-card-head"><div><span class="kicker">Preview</span><h2>Rubric preview</h2></div></div>' +
        '<div class="tch-preview" id="tch-rubric-preview">' + (draft.criteria.length ? rubricHTML(draft) : '<div class="tch-empty">' + icon("table", 26) + "<strong>Your rubric will appear here</strong><p>Add criteria to see the printable version.</p></div>") + "</div></section>" +
    "</div>" +
    '<section class="tch-card tch-saved-card"><div class="tch-card-head"><div><h2>Saved rubrics</h2><p>Stored on this device only.</p></div></div><ul class="tch-saved-list">' + saved + "</ul></section>";
  }

  /* =====================================================================
     VIEW: MARKBOOK
     ===================================================================== */
  function syncMarkStatsDom() {
    if (typeof document === "undefined") return;
    const db = loadStore();
    const students = db.klass.students;
    const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
    if (!active) return;
    const st = assessmentStats(active, students);
    const set = function (id, val) { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("tch-stat-entered", st.entered + " / " + st.total);
    set("tch-stat-avg", st.average === null ? "—" : (Math.round(st.average * 10) / 10) + " / " + active.outOf);
    set("tch-stat-avgpct", st.averagePct === null ? "—" : st.averagePct + "%");
    set("tch-stat-high", st.highest === null ? "—" : String(st.highest));
    set("tch-stat-low", st.lowest === null ? "—" : String(st.lowest));
    set("tch-stat-pass", st.entered ? st.passed + " / " + st.entered : "—");
    const cells = document.querySelectorAll("[data-tch-pct]");
    Array.prototype.forEach.call(cells, function (cell) {
      const n = cell.getAttribute("data-tch-pct");
      const v = active.scores[n];
      const has = v !== undefined && v !== null && v !== "";
      const pct = has ? (Number(v) / active.outOf) * 100 : null;
      cell.textContent = pct === null ? "—" : Math.round(pct) + "%";
      const input = cell.parentNode ? cell.parentNode.querySelector(".tch-mark-input") : null;
      if (input) {
        input.classList.toggle("is-high", pct !== null && pct >= 80);
        input.classList.toggle("is-mid", pct !== null && pct >= 50 && pct < 80);
        input.classList.toggle("is-low", pct !== null && pct < 50);
      }
    });
  }
  function renderMarkbook() {
    const db = loadStore();
    const students = db.klass.students;
    const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0] || null;
    const list = db.assessments.length ? db.assessments.map(function (a) {
      const st = assessmentStats(a, students.length ? students : Object.keys(a.scores));
      return '<button type="button" class="tch-plan-item' + (active && a.id === active.id ? " is-active" : "") + '" data-action="tch-mark-select" data-id="' + esc(a.id) + '">' +
        "<strong>" + esc(a.title) + "</strong><small>/" + esc(a.outOf) + (st.average !== null ? " · average " + esc(Math.round(st.average * 10) / 10) : " · no marks yet") + (a.date ? " · " + esc(prettyDate(a.date)) : "") + "</small></button>";
    }).join("") : "";

    let editor = "";
    if (!active) {
      editor = '<div class="tch-empty tch-empty-lg">' + '<span class="tch-empty-ic">' + icon("chart", 26) + "</span>" +
        "<strong>No assessments yet</strong><p>Add an assessment, enter marks out of the total, and Revora works out the average and who needs support.</p>" +
        '<button type="button" class="btn btn-primary" data-action="tch-mark-new">' + icon("plus", 16) + " New assessment</button></div>";
    } else {
      const st = assessmentStats(active, students);
      const names = students.length ? students : [];
      const rows = names.length ? names.map(function (n) {
        const v = active.scores[n];
        const has = v !== undefined && v !== null && v !== "";
        const pct = has ? (Number(v) / active.outOf) * 100 : null;
        const band = pct === null ? "" : (pct >= 80 ? " is-high" : (pct >= 50 ? " is-mid" : " is-low"));
        return "<tr><td>" + esc(n) + '</td><td><input class="tch-input tch-mark-input' + band + '" type="number" min="0" max="' + active.outOf + '" step="0.5" value="' + (has ? esc(v) : "") + '" data-tch-mark="' + esc(n) + '" aria-label="Mark for ' + esc(n) + '"></td><td class="tch-mark-pct" data-tch-pct="' + esc(n) + '">' + (pct === null ? "—" : Math.round(pct) + "%") + "</td></tr>";
      }).join("") : "";
      editor = '<div class="tch-card-head"><div><span class="kicker">Assessment</span><h2>' + esc(active.title) + "</h2><p>Out of " + esc(active.outOf) + (active.date ? " · " + esc(prettyDate(active.date)) : "") + "</p></div>" +
          '<div class="tch-head-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="tch-mark-csv">' + icon("download", 14) + " Export CSV</button>" +
            '<button type="button" class="btn btn-outline btn-sm" data-action="tch-mark-print">' + icon("download", 14) + " Print</button>" +
            '<button type="button" class="icon-btn" data-action="tch-mark-delete" aria-label="Delete assessment">' + icon("trash", 16) + "</button>" +
          "</div></div>" +
        '<div class="tch-form-grid tch-mark-meta">' +
          '<label class="tch-field"><span>Assessment title</span><input class="tch-input" type="text" id="tch-mark-title" maxlength="120" value="' + esc(active.title) + '" data-tch-mark-title="1"></label>' +
          '<label class="tch-field"><span>Date</span><input class="tch-input" type="date" id="tch-mark-date" value="' + esc(active.date) + '" data-tch-mark-date="1"></label>' +
        "</div>" +
        '<div class="tch-stats-row">' +
          '<div class="tch-stat"><small>Entered</small><strong id="tch-stat-entered">' + st.entered + " / " + st.total + "</strong></div>" +
          '<div class="tch-stat"><small>Average</small><strong id="tch-stat-avg">' + (st.average === null ? "—" : (Math.round(st.average * 10) / 10) + " / " + active.outOf) + "</strong></div>" +
          '<div class="tch-stat"><small>Average %</small><strong id="tch-stat-avgpct">' + (st.averagePct === null ? "—" : st.averagePct + "%") + "</strong></div>" +
          '<div class="tch-stat"><small>Highest</small><strong id="tch-stat-high">' + (st.highest === null ? "—" : st.highest) + "</strong></div>" +
          '<div class="tch-stat"><small>Lowest</small><strong id="tch-stat-low">' + (st.lowest === null ? "—" : st.lowest) + "</strong></div>" +
          '<div class="tch-stat"><small>At 50% or more</small><strong id="tch-stat-pass">' + (st.entered ? st.passed + " / " + st.entered : "—") + "</strong></div>" +
        "</div>" +
        (names.length
          ? '<div class="tch-table-wrap"><table class="tch-table tch-mark-table"><thead><tr><th>Student</th><th>Mark /' + esc(active.outOf) + "</th><th>%</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
            '<p class="tch-note">' + icon("info", 15) + "<span>Marks save as you type. Colour bands: under 50% needs support, 50–79% secure, 80% or more strong. Use the class list in <strong>Class tools</strong> to add students. Stored on this device only.</span></p>"
          : '<div class="tch-empty">' + icon("user", 26) + "<strong>Add students first</strong><p>Open <strong>Class tools</strong> and add first names or initials. Then come back to enter marks.</p>" +
            '<button type="button" class="btn btn-outline btn-sm" data-route="teach" data-tch-goto="classroom">Go to Class tools</button></div>') +
        '<label class="tch-field tch-mark-total"><span>Total marks for this assessment</span><input class="tch-input" type="number" id="tch-mark-outof" min="1" max="1000" value="' + esc(active.outOf) + '" data-tch-mark-outof="1"></label>';
    }
    return '<div class="tch-grid tch-grid-mark">' +
      '<aside class="tch-card tch-plan-list" aria-label="Assessments"><div class="tch-card-head"><div><h2>Assessments</h2><p>Marks and class averages</p></div></div>' +
        '<div class="tch-plan-items">' + (list || '<div class="tch-empty-row tch-empty-row-plain"><span>No assessments yet.</span></div>') + "</div>" +
        '<button type="button" class="btn btn-outline btn-block" data-action="tch-mark-new">' + icon("plus", 15) + " New assessment</button>" +
      "</aside>" +
      '<section class="tch-card tch-mark-editor" aria-labelledby="tch-mark-h">' + (active ? '<h2 id="tch-mark-h" class="tch-sr-only">' + esc(active.title) + "</h2>" : "") + editor + "</section>" +
    "</div>";
  }

  /* =====================================================================
     VIEW: QUESTION EXPLORER
     ===================================================================== */
  function explorerResults() {
    const bank = Bank();
    if (!bank || !Array.isArray(bank.topics)) return [];
    const q = bankQuery;
    const text = clean(q.text, 80).toLowerCase();
    let list = bank.topics.filter(function (t) {
      if (q.year && t.year !== Number(q.year)) return false;
      if (q.subject && t.subject !== q.subject) return false;
      if (q.topic && t.id !== q.topic) return false;
      return true;
    });
    const out = [];
    list.forEach(function (t) {
      (t.questions || []).forEach(function (qq) {
        if (out.length >= 30) return;
        if (text && !(String(qq.q) + " " + String(qq.why || "") + " " + answerText(qq)).toLowerCase().includes(text)) return;
        out.push({ q: qq, topic: t });
      });
    });
    return out;
  }
  function explorerCount() {
    const bank = Bank();
    if (!bank || !Array.isArray(bank.topics)) return 0;
    const q = bankQuery;
    const text = clean(q.text, 80).toLowerCase();
    let n = 0;
    bank.topics.forEach(function (t) {
      if (q.year && t.year !== Number(q.year)) return;
      if (q.subject && t.subject !== q.subject) return;
      if (q.topic && t.id !== q.topic) return;
      (t.questions || []).forEach(function (qq) {
        if (text && !(String(qq.q) + " " + String(qq.why || "") + " " + answerText(qq)).toLowerCase().includes(text)) return;
        n += 1;
      });
    });
    return n;
  }
  function bankResultsHTML() {
    const q = bankQuery;
    const results = explorerResults();
    const total = explorerCount();
    const cards = results.length ? results.map(function (item) {
      const qq = item.q;
      const ans = answerText(qq);
      const typeLabel = qq.type === "mcq" ? "Multiple choice" : "Written answer";
      return '<li class="tch-q-card">' +
        '<div class="tch-q-meta"><span class="pill">' + esc(item.topic.subjectName) + " · Year " + esc(item.topic.year) + '</span><span class="pill">' + esc(item.topic.name) + '</span><span class="pill">' + typeLabel + "</span>" + (qq.diff ? '<span class="pill">' + esc(qq.diff) + "</span>" : "") + "</div>" +
        '<p class="tch-q-text">' + esc(qq.q) + "</p>" +
        (qq.type === "mcq" && Array.isArray(qq.options) ? '<ol class="tch-q-opts" type="A">' + qq.options.map(function (o, i) { return "<li" + (i === qq.correct && q.showAnswers ? ' class="is-correct"' : "") + ">" + esc(o) + "</li>"; }).join("") + "</ol>" : "") +
        (q.showAnswers ? '<div class="tch-q-ans"><strong>Answer: ' + esc(ans) + "</strong>" + (qq.why ? "<p>" + esc(qq.why) + "</p>" : "") + "</div>" : "") +
      "</li>";
    }).join("") : '<li class="tch-empty-row">' + icon("search", 22) + "<span>No questions match these filters. Try another topic or clear the search.</span></li>";
    const note = total === 0
      ? "No matching questions. Try another topic, year or search word."
      : (total > results.length ? "Showing the first " + results.length + " of " + total + " matching questions." : "Showing " + total + (total === 1 ? " matching question." : " matching questions.")) + " All are original Revora practice questions.";
    return '<p class="tch-note tch-bank-count" id="tch-bank-count">' + icon("info", 15) + "<span>" + note + "</span></p>" +
      '<ul class="tch-q-list">' + cards + "</ul>";
  }
  function renderBank() {
    const bank = Bank();
    const q = bankQuery;
    const subject = q.subject || "maths";
    const year = Number(q.year) || 9;
    const topics = bank && typeof bank.getTopics === "function" ? bank.getTopics(year, subject) : [];
    const topicId = q.topic && topics.some(function (t) { return t.id === q.topic; }) ? q.topic : "";

    return '<section class="tch-card tch-explorer">' +
      '<div class="tch-card-head"><div><span class="kicker">Question explorer</span><h2>Browse the question bank</h2><p>' + (bank && bank.stats ? bank.stats.totalQuestions.toLocaleString("en-GB") : "8,134") + " original questions across Years 7–11. Use it to plan, project questions on the board or pick examples.</p></div>" +
        '<button type="button" class="btn btn-outline btn-sm" data-action="tch-bank-toggle-answers">' + icon(q.showAnswers ? "volume-off" : "check", 14) + (q.showAnswers ? " Hide answers" : " Show answers") + "</button></div>" +
      '<div class="tch-form-grid tch-bank-filters">' +
        '<label class="tch-field"><span>Year</span><select class="tch-select" id="tch-bank-year" data-tch-bank="year"><option value="">All years</option>' +
          (bank && bank.years ? bank.years : [7, 8, 9, 10, 11]).map(function (y) { return '<option value="' + y + '"' + (String(q.year) === String(y) ? " selected" : "") + ">Year " + y + "</option>"; }).join("") + "</select></label>" +
        '<label class="tch-field"><span>Subject</span><select class="tch-select" id="tch-bank-subject" data-tch-bank="subject"><option value="">All subjects</option>' + subjectOptions(q.subject) + "</select></label>" +
        '<label class="tch-field"><span>Topic</span><select class="tch-select" id="tch-bank-topic" data-tch-bank="topic"><option value="">All topics</option>' + topicOptions(year, subject, topicId) + "</select></label>" +
        '<label class="tch-field"><span>Search words</span><input class="tch-input" id="tch-bank-text" type="search" maxlength="80" value="' + esc(q.text) + '" placeholder="e.g. fractions, photosynthesis" data-tch-bank="text" autocomplete="off"></label>' +
      "</div>" +
      '<div id="tch-bank-results">' + bankResultsHTML() + "</div>" +
    "</section>";
  }

  /* =====================================================================
     VIEW: PRINTABLES LIBRARY
     ===================================================================== */
  function renderLibrary() {
    const cards = PRINTABLES.map(function (p) {
      return '<article class="tch-print-card">' +
        '<span class="tch-print-ic">' + icon(p.icon, 20) + "</span>" +
        '<div class="tch-print-text"><span class="pill">' + esc(p.tag) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.blurb) + "</p></div>" +
        '<div class="tch-print-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="tch-printable-print" data-id="' + esc(p.id) + '">' + icon("download", 14) + " Print</button>" +
          '<button type="button" class="btn btn-outline btn-sm" data-action="tch-printable-view" data-id="' + esc(p.id) + '">' + icon("search", 14) + " View</button>" +
        "</div></article>";
    }).join("");
    return '<section class="tch-library-head"><div class="tch-card-head"><div><span class="kicker">Printables</span><h2>' + PRINTABLES.length + " ready-to-print classroom resources</h2><p>Open any resource, then print it or save it as a PDF. Everything is free and works offline once the page has loaded.</p></div></div></section>" +
      '<div class="tch-print-grid">' + cards + "</div>" +
      '<section class="tch-card tch-library-preview" id="tch-library-preview-card"><div class="tch-card-head"><div><span class="kicker">Preview</span><h2 id="tch-library-preview-title">Choose a resource</h2><p>Press View or Print on a resource above.</p></div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="tch-printable-print-current" id="tch-library-print-current" hidden>' + icon("download", 14) + " Print this resource</button></div>" +
        '<div class="tch-preview" id="tch-library-preview"><div class="tch-empty">' + icon("bookOpen", 26) + "<strong>Nothing selected yet</strong><p>There are " + PRINTABLES.length + " resources in the library.</p></div></div></section>";
  }

  /* =====================================================================
     MAIN RENDER
     ===================================================================== */
  function ensureTimerLoaded() {
    if (timerLoaded) return;
    timerLoaded = true;
    timerState.remaining = loadStore().timer.seconds;
  }
  function renderTeach() {
    ensureTimerLoaded();
    let body = "";
    if (activeTab === "worksheets") body = renderWorksheets();
    else if (activeTab === "planner") body = renderPlanner();
    else if (activeTab === "classroom") body = renderClassroom();
    else if (activeTab === "timer") body = renderTimer();
    else if (activeTab === "rubrics") body = renderRubrics();
    else if (activeTab === "markbook") body = renderMarkbook();
    else if (activeTab === "bank") body = renderBank();
    else body = renderLibrary();

    const db = loadStore();
    const count = db.plans.length + db.rubrics.length + db.assessments.length + db.sheets.length;
    return '<div class="page page-teach" id="tch-root">' +
      '<div class="page-head">' +
        '<div><span class="kicker">Teacher Hub</span><h1>Plan, print, teach.</h1>' +
        "<p>Classroom tools and ready-to-print resources for teachers. Make worksheets from the Revora question bank, plan lessons, pick students fairly and track marks. Everything is free and saved on this device.</p></div>" +
        '<div class="head-stat"><span class="head-stat-ic">' + icon("bookOpen", 22) + '</span><div><strong>' + PRINTABLES.length + " printables · " + TABS.length + ' tools</strong><small>Saved on this device</small></div></div>' +
      "</div>" +
      '<div class="tch-note-bar">' + icon("info", 17) + "<span><strong>For teachers and tutors.</strong> No account is needed. Do not enter student surnames, contact details or other personal information. Nothing here is sent to a server, and worksheets use original Revora practice questions.</span></div>" +
      '<div class="tch-tabs" role="tablist" aria-label="Teacher Hub tools">' + TABS.map(tabButton).join("") + "</div>" +
      '<div class="tch-body" id="tch-body">' + body + "</div>" +
      '<p class="tch-foot">' + count + (count === 1 ? " saved item" : " saved items") + " on this device. Reset all progress in Settings clears Teacher Hub data too.</p>" +
    "</div>";
  }

  /* =====================================================================
     PRINT
     ===================================================================== */
  function openPrint(html, title) {
    if (!html) { toast("Nothing to print yet.", { icon: "info" }); return; }
    const U = UI();
    printedHTML = html;
    printedTitle = title || "Revora Teacher Hub";
    U.openModal({
      className: "modal-lg tch-print-modal",
      label: "Print preview: " + printedTitle,
      html:
        '<div class="tch-print-modal-head"><div><span class="kicker">Print preview</span><h3>' + esc(printedTitle) + '</h3><p>Use your browser print dialog. Choose “Save as PDF” to keep a copy.</p></div>' +
          '<div class="tch-print-modal-actions"><button type="button" class="btn btn-primary" data-action="tch-print-run">' + icon("download", 16) + ' Print / Save as PDF</button></div></div>' +
        '<div class="tch-print-preview" id="tch-print-preview">' + html + "</div>"
    });
  }
  function runPrint() {
    try { window.print(); } catch (e) { toast("Printing is not available in this browser.", { icon: "info" }); }
  }

  /* =====================================================================
     ACTIONS
     ===================================================================== */
  function refresh(keepScroll) {
    const a = App();
    if (a && typeof a.refresh === "function") { a.refresh(); return; }
    const root = typeof document !== "undefined" ? document.getElementById("tch-root") : null;
    if (root) root.outerHTML = renderTeach();
  }
  function updatePlanField(key, value) {
    const db = loadStore();
    const p = currentPlan(db);
    if (!p) return;
    if (key === "duration") p.duration = clampNum(Number(value) || 60, 5, 240);
    else if (key === "title") p.title = clean(value, 120) || "Untitled lesson";
    else if (key === "date") p.date = /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? value : "";
    else if (key === "subject" || key === "yearGroup" || key === "keywords" || key === "resources" || key === "homework") p[key] = clean(value, key === "homework" ? 500 : 400);
    else p[key] = String(value == null ? "" : value).slice(0, MAX_TEXT);
    p.updatedAt = Date.now();
    persist();
  }
  function updateSheetDomFromStore() {
    if (typeof document === "undefined") return;
    const body = document.getElementById("tch-body");
    if (!body) return;
    body.innerHTML = renderWorksheets();
  }
  const ACTIONS = {
    "tch-tab": function (ds) {
      if (!TABS.some(function (t) { return t.id === ds.tab; })) return;
      activeTab = ds.tab;
      refresh();
      const root = typeof document !== "undefined" ? document.getElementById("tch-root") : null;
      if (root && typeof root.scrollIntoView === "function") {
        const a = App();
        const reduce = a && a.state && a.state.settings ? a.state.settings.reduceMotion : false;
        try { root.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); } catch (e) { /* noop */ }
      }
    },

    /* ----- worksheets ----- */
    "tch-sheet-print": function () {
      const db = loadStore();
      const s = db.sheet;
      const sheet = buildSheet({ year: s.year, subject: s.subject, topic: s.topic, style: s.style, count: s.count, type: s.type, title: s.title, includeKey: s.includeKey, seed: s.seed });
      if (!sheet.ok) { toast(sheet.error, { icon: "info" }); return; }
      openPrint(sheetHTML(sheet), sheet.title);
    },
    "tch-sheet-save": function () {
      const db = loadStore();
      const s = db.sheet;
      const sheet = buildSheet({ year: s.year, subject: s.subject, topic: s.topic, style: s.style, count: s.count, type: s.type, title: s.title, includeKey: s.includeKey, seed: s.seed });
      if (!sheet.ok) { toast(sheet.error, { icon: "info" }); return; }
      saveSheet(sheet);
      toast("Sheet saved. Find it under Saved sheets.", { icon: "check" });
      updateSheetDomFromStore();
    },
    "tch-sheet-shuffle": function () {
      const db = loadStore();
      const s = db.sheet;
      s.seed = ((Number(s.seed) || 20261) + 7919) % 1000000000;
      persist();
      const sheet = buildSheet({ year: s.year, subject: s.subject, topic: s.topic, style: s.style, count: s.count, type: s.type, title: s.title, includeKey: s.includeKey, seed: s.seed });
      if (!sheet.ok) { toast(sheet.error, { icon: "info" }); return; }
      updateSheetDomFromStore();
      toast("New set of " + sheet.questions.length + " questions ready.", { icon: "shuffle" });
    },
    "tch-sheet-open": function (ds) {
      const db = loadStore();
      const entry = db.sheets.find(function (e) { return e.id === ds.id; });
      if (!entry) return;
      const sheet = savedSheetToSheet(entry);
      if (!sheet.ok) { toast(sheet.error, { icon: "info" }); return; }
      db.sheet = Object.assign({}, db.sheet, { type: entry.type, year: sheet.year, subject: sheet.subject, topic: sheet.topicId, title: entry.title, includeKey: entry.includeKey !== false });
      persist();
      openPrint(sheetHTML(sheet), sheet.title);
    },
    "tch-sheet-delete": function (ds) {
      const db = loadStore();
      db.sheets = db.sheets.filter(function (e) { return e.id !== ds.id; });
      persist();
      updateSheetDomFromStore();
      toast("Saved sheet deleted.", { icon: "trash" });
    },

    /* ----- lesson planner ----- */
    "tch-plan-new": function () {
      const db = loadStore();
      const p = emptyPlan();
      db.plans.unshift(p);
      activePlanId = p.id;
      persist();
      refresh();
      const el = typeof document !== "undefined" ? document.getElementById("tch-plan-title") : null;
      if (el && typeof el.focus === "function") { try { el.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
    },
    "tch-plan-select": function (ds) {
      activePlanId = ds.id;
      refresh();
    },
    "tch-plan-duplicate": function () {
      const db = loadStore();
      const p = currentPlan(db);
      if (!p) return;
      const copy = Object.assign({}, p, { id: uid("p"), title: clean(p.title + " (copy)", 120), createdAt: Date.now(), updatedAt: Date.now() });
      db.plans.unshift(copy);
      activePlanId = copy.id;
      persist();
      toast("Plan duplicated.", { icon: "copy" });
      refresh();
    },
    "tch-plan-delete": function () {
      const db = loadStore();
      const p = currentPlan(db);
      if (!p) return;
      confirmDialog({
        title: "Delete this lesson plan?", icon: "trash",
        text: "“" + p.title + "” will be removed from this device. This cannot be undone.",
        confirmLabel: "Delete plan", cancelLabel: "Keep it", danger: true,
        onConfirm: function () {
          const d = loadStore();
          d.plans = d.plans.filter(function (x) { return x.id !== p.id; });
          activePlanId = null;
          persist();
          toast("Lesson plan deleted.", { icon: "trash" });
          refresh();
        }
      });
    },
    "tch-plan-print": function () {
      const db = loadStore();
      const p = currentPlan(db);
      if (!p) return;
      openPrint(planPrintHTML(p), p.title);
    },

    /* ----- class tools ----- */
    "tch-class-add": function () {
      const el = typeof document !== "undefined" ? document.getElementById("tch-class-name") : null;
      const name = clean(el ? el.value : "", 40);
      if (!name) { toast("Type a name first.", { icon: "info" }); return; }
      const db = loadStore();
      if (db.klass.students.indexOf(name) !== -1) { toast("That name is already in the list.", { icon: "info" }); return; }
      if (db.klass.students.length >= MAX_LIST) { toast("The class list is full (" + MAX_LIST + " names).", { icon: "info" }); return; }
      db.klass.students.push(name);
      persist();
      refresh();
      const next = typeof document !== "undefined" ? document.getElementById("tch-class-name") : null;
      if (next && typeof next.focus === "function") { try { next.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
    },
    "tch-class-add-bulk": function () {
      const el = typeof document !== "undefined" ? document.getElementById("tch-class-bulk") : null;
      const parts = String(el ? el.value : "").split(/[\n,;]+/).map(function (x) { return clean(x, 40); }).filter(Boolean);
      if (!parts.length) { toast("Paste some names first.", { icon: "info" }); return; }
      const db = loadStore();
      let added = 0;
      parts.forEach(function (n) {
        if (db.klass.students.indexOf(n) === -1 && db.klass.students.length < MAX_LIST) { db.klass.students.push(n); added += 1; }
      });
      persist();
      refresh();
      toast(added ? added + (added === 1 ? " name added." : " names added.") : "No new names to add.", { icon: added ? "check" : "info" });
    },
    "tch-class-remove": function (ds) {
      const db = loadStore();
      const name = clean(ds.name, 40);
      db.klass.students = db.klass.students.filter(function (n) { return n !== name; });
      db.picked = db.picked.filter(function (n) { return n !== name; });
      db.assessments.forEach(function (a) { delete a.scores[name]; });
      persist();
      refresh();
    },
    "tch-class-clear": function () {
      confirmDialog({
        title: "Clear the class list?", icon: "trash",
        text: "This removes the class list and the names picked so far. Marks already saved stay in the markbook but will not show until names are added again.",
        confirmLabel: "Clear list", cancelLabel: "Keep the list", danger: true,
        onConfirm: function () {
          const db = loadStore();
          db.klass.students = [];
          db.picked = [];
          persist();
          refresh();
        }
      });
    },
    "tch-pick": function () {
      const db = loadStore();
      const name = pickRandom(db.klass.students, db.picked);
      if (!name) { toast(db.klass.students.length ? "Everyone has been picked. Reset picks to start again." : "Add names to your class first.", { icon: "info" }); return; }
      db.picked.push(name);
      persist();
      refresh();
    },
    "tch-pick-reset": function () {
      const db = loadStore();
      db.picked = [];
      persist();
      refresh();
    },
    "tch-groups-count": function () {
      const el = typeof document !== "undefined" ? document.getElementById("tch-group-count") : null;
      const count = clampNum(Math.round(Number(el ? el.value : 4) || 4), 2, 12);
      const groups = makeGroups(loadStore().klass.students, count, "count");
      const out = typeof document !== "undefined" ? document.getElementById("tch-groups-out") : null;
      if (!out) return;
      if (!groups.length) { out.innerHTML = '<p class="tch-empty-inline">Add names to your class first.</p>'; return; }
      out.innerHTML = '<div class="tch-groups">' + groups.map(function (g, i) {
        return '<div class="tch-group"><strong>Group ' + (i + 1) + "</strong><ul>" + g.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>";
      }).join("") + "</div>";
    },
    "tch-seat-shuffle": function () {
      const el = typeof document !== "undefined" ? document.getElementById("tch-seat-cols") : null;
      const cols = clampNum(Math.round(Number(el ? el.value : 4) || 4), 1, 8);
      const grid = seatingGrid(loadStore().klass.students, cols);
      const out = typeof document !== "undefined" ? document.getElementById("tch-seat-out") : null;
      if (!out) return;
      if (!grid.length) { out.innerHTML = '<p class="tch-empty-inline">Add names to your class first.</p>'; return; }
      out.innerHTML = '<div class="tch-seat-grid" style="--tch-cols:' + cols + '">' + grid.map(function (row) {
        return row.map(function (n) { return '<div class="tch-seat' + (n ? "" : " is-empty") + '">' + (n ? esc(n) : "") + "</div>"; }).join("");
      }).join("") + '</div><p class="tch-note">' + icon("info", 14) + "<span>Front of the room is at the top. Shuffle again for a new layout.</span></p>";
    },
    "tch-seat-print": function () {
      const el = typeof document !== "undefined" ? document.getElementById("tch-seat-cols") : null;
      const cols = clampNum(Math.round(Number(el ? el.value : 4) || 4), 1, 8);
      const grid = seatingGrid(loadStore().klass.students, cols);
      if (!grid.length) { toast("Add names to your class first.", { icon: "info" }); return; }
      const html = '<article class="tch-sheet"><header class="tch-sheet-head"><div class="tch-sheet-brand">Revora Teacher Hub · Seating plan</div><h1>Seating plan</h1></header>' +
        '<p class="tch-sheet-instr">Front of the room is at the top of the page.</p>' +
        '<div class="tch-seat-grid tch-seat-print" style="--tch-cols:' + cols + '">' + grid.map(function (row) {
          return row.map(function (n) { return '<div class="tch-seat' + (n ? "" : " is-empty") + '">' + (n ? esc(n) : "") + "</div>"; }).join("");
        }).join("") + "</div></article>";
      openPrint(html, "Seating plan");
    },

    /* ----- timer ----- */
    "tch-timer-preset": function (ds) {
      const secs = clampNum(Number(ds.seconds) || 300, 30, 7200);
      setTimer(secs, loadStore().timer.label);
      refresh();
    },
    "tch-timer-set": function () {
      const el = typeof document !== "undefined" ? document.getElementById("tch-timer-min") : null;
      const mins = clampNum(Math.round(Number(el ? el.value : 5) || 5), 1, 120);
      setTimer(mins * 60, loadStore().timer.label);
      refresh();
    },
    "tch-timer-start": function () {
      if (timerState.running) return;
      if (timerState.remaining <= 0) timerState.remaining = loadStore().timer.seconds;
      timerState.endsAt = Date.now() + timerState.remaining * 1000;
      timerState.running = true;
      ensureTimerTicker();
      beep(); // unlocks audio on this click so the end beep is allowed
      syncTimerDom();
    },
    "tch-timer-pause": function () {
      if (!timerState.running) return;
      timerState.remaining = timerRemaining();
      timerState.running = false;
      stopTimerTicker();
      syncTimerDom();
    },
    "tch-timer-reset": function () {
      const db = loadStore();
      timerState.running = false;
      stopTimerTicker();
      timerState.remaining = db.timer.seconds;
      timerState.endsAt = 0;
      refresh();
    },

    /* ----- rubrics ----- */
    "tch-rubric-add-crit": function () {
      const db = loadStore();
      if (db.rubricDraft.criteria.length >= 12) { toast("A rubric can have up to 12 criteria.", { icon: "info" }); return; }
      db.rubricDraft.criteria.push({ id: uid("c"), name: "", marks: 1, descriptor: "" });
      persist();
      refresh();
      const inputs = typeof document !== "undefined" ? document.querySelectorAll('[data-tch-crit="name"]') : [];
      const last = inputs[inputs.length - 1];
      if (last && typeof last.focus === "function") { try { last.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
    },
    "tch-rubric-remove-crit": function (ds) {
      const db = loadStore();
      db.rubricDraft.criteria = db.rubricDraft.criteria.filter(function (c) { return c.id !== ds.id; });
      persist();
      refresh();
    },
    "tch-rubric-save": function () {
      const db = loadStore();
      const draft = db.rubricDraft;
      const criteria = draft.criteria.filter(function (c) { return clean(c.name, 1); });
      if (!clean(draft.title, 1)) { toast("Give the rubric a title first.", { icon: "info" }); return; }
      if (!criteria.length) { toast("Add at least one criterion with a name.", { icon: "info" }); return; }
      db.rubrics.unshift({ id: uid("r"), title: clean(draft.title, 120), notes: clean(draft.notes, 400), criteria: criteria, createdAt: Date.now(), updatedAt: Date.now() });
      db.rubrics = db.rubrics.slice(0, 20);
      db.rubricDraft = { title: "", criteria: [] };
      persist();
      toast("Rubric saved.", { icon: "check" });
      refresh();
    },
    "tch-rubric-open": function (ds) {
      const db = loadStore();
      const r = db.rubrics.find(function (x) { return x.id === ds.id; });
      if (!r) return;
      db.rubricDraft = { title: r.title, notes: r.notes || "", criteria: r.criteria.map(function (c) { return Object.assign({}, c); }) };
      persist();
      refresh();
    },
    "tch-rubric-delete": function (ds) {
      const db = loadStore();
      db.rubrics = db.rubrics.filter(function (x) { return x.id !== ds.id; });
      persist();
      refresh();
      toast("Rubric deleted.", { icon: "trash" });
    },
    "tch-rubric-print": function () {
      const db = loadStore();
      const draft = db.rubricDraft;
      const criteria = draft.criteria.filter(function (c) { return clean(c.name, 1); });
      if (!criteria.length) { toast("Add at least one criterion first.", { icon: "info" }); return; }
      const rTitle = clean(draft.title, 120) || "Untitled rubric";
      openPrint(rubricHTML({ title: rTitle, notes: clean(draft.notes, 400), criteria: criteria }), rTitle);
    },

    /* ----- markbook ----- */
    "tch-mark-new": function () {
      const db = loadStore();
      const a = { id: uid("a"), title: "New assessment", date: todayKey(), outOf: 10, scores: {}, createdAt: Date.now() };
      db.assessments.unshift(a);
      activeAssessmentId = a.id;
      persist();
      refresh();
    },
    "tch-mark-select": function (ds) {
      activeAssessmentId = ds.id;
      refresh();
    },
    "tch-mark-delete": function () {
      const db = loadStore();
      const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
      if (!active) return;
      confirmDialog({
        title: "Delete this assessment?", icon: "trash",
        text: "“" + active.title + "” and all its marks will be removed. This cannot be undone.",
        confirmLabel: "Delete assessment", cancelLabel: "Keep it", danger: true,
        onConfirm: function () {
          const d = loadStore();
          d.assessments = d.assessments.filter(function (a) { return a.id !== active.id; });
          activeAssessmentId = null;
          persist();
          toast("Assessment deleted.", { icon: "trash" });
          refresh();
        }
      });
    },
    "tch-mark-csv": function () {
      const db = loadStore();
      const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
      if (!active) return;
      const csv = markbookCsv(db.klass.students, db.assessments);
      const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "revora-markbook.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) { /* noop */ } }, 1000);
      toast("Markbook CSV downloaded.", { icon: "download" });
    },
    "tch-mark-print": function () {
      const db = loadStore();
      const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
      if (!active) return;
      const st = assessmentStats(active, db.klass.students);
      const rows = db.klass.students.map(function (n) {
        const v = active.scores[n];
        const has = v !== undefined && v !== null && v !== "";
        return "<tr><td>" + esc(n) + "</td><td class=\"tch-mark-cell\">" + (has ? esc(v) : "") + "</td><td class=\"tch-mark-cell\">" + (has ? Math.round((Number(v) / active.outOf) * 100) + "%" : "") + "</td></tr>";
      }).join("");
      const html = '<article class="tch-sheet"><header class="tch-sheet-head"><div class="tch-sheet-brand">Revora Teacher Hub · Markbook</div><h1>' + esc(active.title) + "</h1><p>Out of " + esc(active.outOf) + (active.date ? " · " + esc(prettyDate(active.date)) : "") + (st.average !== null ? " · class average " + esc(Math.round(st.average * 10) / 10) : "") + "</p></header>" +
        '<table class="tch-table tch-print-table"><thead><tr><th>Student</th><th>Mark</th><th>%</th></tr></thead><tbody>' + rows + "</tbody></table>" +
        '<p class="tch-sheet-src">Marks are stored on the teacher\'s device only.</p></article>';
      openPrint(html, active.title);
    },

    /* ----- explorer ----- */
    "tch-bank-toggle-answers": function () {
      bankQuery.showAnswers = !bankQuery.showAnswers;
      refresh();
    },

    /* ----- printables ----- */
    "tch-printable-view": function (ds) {
      const p = printableById(ds.id);
      if (!p) return;
      const box = typeof document !== "undefined" ? document.getElementById("tch-library-preview") : null;
      const title = typeof document !== "undefined" ? document.getElementById("tch-library-preview-title") : null;
      if (title) title.textContent = p.title;
      if (box) box.innerHTML = p.build();
      const btn = typeof document !== "undefined" ? document.getElementById("tch-library-print-current") : null;
      if (btn) { btn.hidden = false; btn.setAttribute("data-id", p.id); }
      const card = typeof document !== "undefined" ? document.getElementById("tch-library-preview-card") : null;
      if (card && typeof card.scrollIntoView === "function") {
        const a = App();
        const reduce = a && a.state && a.state.settings ? a.state.settings.reduceMotion : false;
        try { card.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); } catch (e) { /* noop */ }
      }
    },
    "tch-printable-print": function (ds) {
      const p = printableById(ds.id);
      if (!p) return;
      openPrint(p.build(), p.title);
    },
    "tch-printable-print-current": function (ds) {
      const p = printableById(ds.id);
      if (!p) return;
      openPrint(p.build(), p.title);
    },
    "tch-print-run": function () { runPrint(); }
  };

  /* =====================================================================
     DOM LISTENERS (own elements only)
     ===================================================================== */
  function onTeachRoute() {
    const a = App();
    return !!(a && a.route && a.route.name === "teach");
  }
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("input", function (e) {
      const el = e.target;
      if (!el || !el.getAttribute) return;
      if (el.getAttribute("data-tch-plan")) {
        updatePlanField(el.getAttribute("data-tch-plan"), el.value);
        const p = currentPlan(loadStore());
        const state = document.getElementById("tch-plan-save-state");
        if (state && p) state.textContent = planSummary(p) + " · saved on this device";
        if (p) {
          const item = document.querySelector(".tch-plan-item.is-active strong");
          if (item) item.textContent = p.title;
          const heading = document.getElementById("tch-plan-h");
          if (heading) heading.textContent = p.title;
        }
        return;
      }
      if (el.getAttribute("data-tch-field")) {
        const field = el.getAttribute("data-tch-field");
        const db = loadStore();
        if (field === "sheet.title") {
          db.sheet.title = clean(el.value, 120);
          persist();
          const h = document.querySelector(".tch-preview .tch-sheet-head h1");
          if (h && db.sheet.title) h.textContent = db.sheet.title;
        } else if (field === "sheet.count") {
          db.sheet.count = clampNum(Math.round(Number(el.value) || sheetType(db.sheet.type).count), 1, 30);
          persist();
        }
        return;
      }
      if (el.getAttribute("data-tch-bank")) {
        if (el.getAttribute("data-tch-bank") === "text") {
          bankQuery.text = el.value;
          const box = document.getElementById("tch-bank-results");
          if (box) box.innerHTML = bankResultsHTML();
          else refresh();
        }
        return;
      }
      if (el.getAttribute("data-tch-mark-title")) {
        const db = loadStore();
        const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
        if (!active) return;
        active.title = clean(el.value, 120) || "Untitled assessment";
        persist();
        const side = document.querySelector(".tch-plan-item.is-active strong");
        if (side) side.textContent = active.title;
        const heading = document.getElementById("tch-mark-h");
        if (heading) heading.textContent = active.title;
        return;
      }
      if (el.getAttribute("data-tch-rubric-meta")) {
        const db = loadStore();
        db.rubricDraft[el.getAttribute("data-tch-rubric-meta")] = clean(el.value, el.getAttribute("data-tch-rubric-meta") === "notes" ? 400 : 120);
        persist();
        return;
      }
      if (el.getAttribute("data-tch-crit")) {
        const db = loadStore();
        const row = db.rubricDraft.criteria.find(function (c) { return c.id === el.getAttribute("data-id"); });
        if (!row) return;
        const field = el.getAttribute("data-tch-crit");
        if (field === "marks") row.marks = clampNum(Math.round(Number(el.value) || 1), 1, 100);
        else if (field === "name") row.name = clean(el.value, 120);
        else row.descriptor = String(el.value || "").slice(0, 600);
        persist();
        const total = document.getElementById("tch-rubric-total");
        if (total) total.textContent = String(rubricTotal(db.rubricDraft));
        const preview = document.getElementById("tch-rubric-preview");
        if (preview) preview.innerHTML = db.rubricDraft.criteria.some(function (c) { return clean(c.name, 1); }) ? rubricHTML(db.rubricDraft) : renderRubricsPreviewEmpty();
        return;
      }
      if (el.getAttribute("data-tch-mark") !== null && el.getAttribute("data-tch-mark") !== undefined) {
        const db = loadStore();
        const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
        if (!active) return;
        const name = el.getAttribute("data-tch-mark");
        if (el.value === "") delete active.scores[name];
        else {
          const n = Number(el.value);
          if (Number.isFinite(n)) active.scores[name] = clampNum(n, 0, active.outOf);
        }
        persist();
        syncMarkStatsDom();
        return;
      }
      if (el.getAttribute("data-tch-mark-outof")) {
        const db = loadStore();
        const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
        if (!active) return;
        return;
      }
      if (el.id === "tch-group-count" || el.id === "tch-seat-cols" || el.id === "tch-timer-label") return;
    });

    document.addEventListener("change", function (e) {
      const el = e.target;
      if (!el || !el.getAttribute) return;
      if (el.id === "tch-rubric-notes") {
        /* handled by input event */
      }
      if (el.getAttribute("data-tch-plan") === "date" || el.getAttribute("data-tch-plan") === "duration") {
        const db = loadStore();
        const p = currentPlan(db);
        if (p) { updatePlanField(el.getAttribute("data-tch-plan"), el.value); }
        return;
      }
      if (el.id === "tch-timer-label") {
        const db = loadStore();
        db.timer.label = clean(el.value, 60) || "Task time";
        persist();
        const active = document.getElementById("tch-timer-h");
        if (active && timerState.remaining > 0) active.textContent = db.timer.label;
        return;
      }
      if (el.getAttribute("data-tch-plan") === "title" && el.value.trim() === "") {
        el.value = "Untitled lesson";
        updatePlanField("title", "Untitled lesson");
        return;
      }
      const fld = el.getAttribute("data-tch-field");
      if (fld) {
        const db = loadStore();
        let handled = false;
        if (fld === "sheet.title") { db.sheet.title = clean(el.value, 120); handled = true; }
        else if (fld === "sheet.count") { db.sheet.count = clampNum(Math.round(Number(el.value) || sheetType(db.sheet.type).count), 1, 30); handled = true; }
        else if (fld === "sheet.topic") { db.sheet.topic = el.value; handled = true; }
        else if (fld === "sheet.type") { db.sheet.type = el.value; db.sheet.count = sheetType(el.value).count; handled = true; }
        else if (fld === "sheet.year" || fld === "sheet.subject") {
          if (fld === "sheet.year") db.sheet.year = Number(el.value);
          else db.sheet.subject = el.value;
          db.sheet.topic = firstTopicId(db.sheet.year, db.sheet.subject);
          handled = true;
        } else if (fld === "sheet.style") { db.sheet.style = el.value; handled = true; }
        else if (fld === "sheet.includeKey") { db.sheet.includeKey = !!el.checked; handled = true; }
        if (handled) {
          persist();
          if (fld !== "sheet.title") updateSheetDomFromStore();
          return;
        }
      }
      const bankKey = el.getAttribute("data-tch-bank");
      if (bankKey === "year" || bankKey === "subject") {
        bankQuery[bankKey] = el.value;
        if (bankKey === "subject") bankQuery.topic = "";
        refresh();
        return;
      }
      if (bankKey === "topic") { bankQuery.topic = el.value; refresh(); return; }
      if (el.getAttribute("data-tch-crit") === "name") {
        const body = document.getElementById("tch-body");
        /* Preview already updates from the input handler. */
      }
      if (el.getAttribute("data-tch-mark-outof")) {
        const db = loadStore();
        const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
        if (!active) return;
        const v = clampNum(Math.round(Number(el.value) || 10), 1, 1000);
        active.outOf = v;
        Object.keys(active.scores).forEach(function (k) { if (active.scores[k] > v) active.scores[k] = v; });
        persist();
        refresh();
        return;
      }
      if (el.getAttribute("data-tch-mark-title")) {
        const db = loadStore();
        const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
        if (!active) return;
        active.title = clean(el.value, 120) || "Untitled assessment";
        persist();
        refresh();
        return;
      }
      if (el.getAttribute("data-tch-mark-date")) {
        const db = loadStore();
        const active = db.assessments.find(function (a) { return a.id === activeAssessmentId; }) || db.assessments[0];
        if (!active) return;
        active.date = /^\d{4}-\d{2}-\d{2}$/.test(String(el.value)) ? el.value : "";
        persist();
        refresh();
        return;
      }
    });

    document.addEventListener("keydown", function (e) {
      const el = e.target;
      if (!el || !el.id) return;
      if (el.id === "tch-class-name" && e.key === "Enter") {
        e.preventDefault();
        ACTIONS["tch-class-add"]();
      }
    });
  }
  function renderRubricsPreviewEmpty() {
    return '<div class="tch-empty">' + icon("table", 26) + "<strong>Your rubric will appear here</strong><p>Add criteria to see the printable version.</p></div>";
  }

  /* After each render of the teach route, restore transient DOM that is not stored in HTML (groups, seating, picked display stays in HTML). */
  function afterTeachRender() {
    if (timerState.running) {
      ensureTimerTicker();
      syncTimerDom();
    }
  }

  /* =====================================================================
     REGISTRATION
     ===================================================================== */
  if (window.RevoraPlus) {
    Plus().registerView("teach", "Teacher Hub", renderTeach);
    Plus().registerNav([{
      route: "teach", label: "Teacher Hub", icon: "bookOpen",
      desc: "Worksheets, lesson plans, class tools, rubrics, markbook and printables."
    }]);
    Plus().registerActions(ACTIONS);
    Plus().onAfterRender(function (routeName) {
      if (routeName === "teach") afterTeachRender();
    });
    Plus().onReset(function () {
      stopTimerTicker();
      timerState.running = false;
      timerState.endsAt = 0;
      timerState.remaining = 0;
      timerLoaded = false;
      clearStore();
      activeTab = "worksheets";
      activePlanId = null;
      activeRubricId = null;
      activeAssessmentId = null;
      bankQuery = { year: "", subject: "", topic: "", text: "", showAnswers: true };
    });
  }

  /* ---------- public API + test hooks ---------- */
  window.RevoraTeach = {
    TABS: TABS, SHEET_TYPES: SHEET_TYPES, PRINTABLES: PRINTABLES, PLAN_FIELDS: PLAN_FIELDS,
    render: renderTeach, openPrint: openPrint,
    getStore: loadStore,
    setTab: function (id) { if (TABS.some(function (t) { return t.id === id; })) activeTab = id; },
    _test: {
      sanitizeStore: sanitizeStore, defaultStore: defaultStore,
      shuffleWithRng: shuffleWithRng, filterQuestions: filterQuestions, pickQuestions: pickQuestions,
      answerText: answerText,       makeRng: makeRng, buildSheet: buildSheet, sheetHTML: sheetHTML, saveSheet: saveSheet,
      savedSheetToSheet: savedSheetToSheet, planPrintHTML: planPrintHTML, planSummary: planSummary, PLAN_FIELDS: PLAN_FIELDS,
      pickRandom: pickRandom, makeGroups: makeGroups, seatingGrid: seatingGrid,
      rubricTotal: rubricTotal, rubricHTML: rubricHTML,
      assessmentStats: assessmentStats, markbookCsv: markbookCsv, toCsv: toCsv,
      clockText: clockText, timerState: timerState,
      printableById: printableById, PRINTABLES: PRINTABLES, SHEET_TYPES: SHEET_TYPES,
      explorerResults: explorerResults, setBankQuery: function (q) { bankQuery = Object.assign({}, bankQuery, q); },
      resetStore: function () { clearStore(); activeTab = "worksheets"; activePlanId = null; activeAssessmentId = null; bankQuery = { year: "", subject: "", topic: "", text: "", showAnswers: true }; },
      setActivePlan: function (id) { activePlanId = id; },
      setActiveAssessment: function (id) { activeAssessmentId = id; },
      setTimer: setTimer, timerRemaining: timerRemaining, currentPlan: currentPlan, currentStore: loadStore,
      updatePlanField: updatePlanField, actions: ACTIONS
    }
  };
})();
