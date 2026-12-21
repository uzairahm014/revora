/* Revora Revision Timetable Builder: exam dates, study availability and an automatic weak-topic plan. */
(function () {
  "use strict";

  const KEY = "revora_plan_v1";
  const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const DAY_LABEL = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const DAY_SHORT = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
  const SESSION_LENGTHS = [15, 20, 25, 30, 35, 45];
  const CONFIDENCE_LABEL = { 1: "Just starting", 2: "A bit shaky", 3: "Getting there", 4: "Fairly confident", 5: "Confident" };
  const MAX_TASKS = 140;
  const HORIZON_DAYS = 21;
  const BREAK_MIN = 5;
  const MAX_AVAIL = 240;
  const MIN_SESSION = 10;
  const FINAL_WEEK_DAYS = 7;
  const SPACING_DAYS = 2;

  function Plus() { return window.RevoraPlus; }
  function UI() { return window.RevoraUI; }
  function Bank() { return window.RevoraBank; }
  function App() { return window.RevoraApp; }

  /* ---------- date helpers (self-contained so the planner is testable) ---------- */
  function pad2(n) { return String(n).padStart(2, "0"); }
  function toKey(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function fromKey(key) {
    const p = String(key == null ? "" : key).split("-").map(Number);
    if (p.length !== 3 || !Number.isFinite(p[0]) || !Number.isFinite(p[1]) || !Number.isFinite(p[2])) return null;
    const d = new Date(p[0], p[1] - 1, p[2], 12, 0, 0, 0);
    if (d.getFullYear() !== p[0] || d.getMonth() !== p[1] - 1 || d.getDate() !== p[2]) return null;
    return d;
  }
  function validDateKey(key) {
    return /^\d{4}-\d{2}-\d{2}$/.test(String(key == null ? "" : key)) && !!fromKey(key);
  }
  function addDays(key, n) {
    const d = fromKey(key);
    if (!d) return key;
    d.setDate(d.getDate() + Number(n || 0));
    return toKey(d);
  }
  function diffDays(from, to) {
    const a = fromKey(from), b = fromKey(to);
    if (!a || !b) return NaN;
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  function todayKey() { return toKey(new Date()); }
  function weekdayKey(key) {
    const d = fromKey(key);
    if (!d) return null;
    return ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][d.getDay()];
  }
  function shortDate(key) {
    const d = fromKey(key);
    return d ? d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) : String(key || "");
  }
  function longDate(key) {
    const d = fromKey(key);
    return d ? d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : String(key || "");
  }
  function prettyDay(key, today) {
    const d = fromKey(key);
    if (!d) return String(key || "");
    const diff = today ? diffDays(today, key) : null;
    const label = diff === 0 ? "Today" : (diff === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "long" }));
    return label + " · " + d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }
  function countdownLabel(dateKeyStr, today) {
    const days = diffDays(today || todayKey(), dateKeyStr);
    if (isNaN(days)) return "";
    if (days < 0) return "Date passed";
    if (days === 0) return "Today!";
    if (days === 1) return "Tomorrow";
    return "in " + days + " days";
  }

  /* ---------- storage ---------- */
  let memory = null;

  function defaultPlan() {
    return {
      exams: [],
      availability: { mon: 30, tue: 30, wed: 30, thu: 30, fri: 30, sat: 45, sun: 45 },
      sessionLength: 25,
      tasks: [],
      generatedAt: null
    };
  }
  function clampAvail(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(MAX_AVAIL, Math.round(n / 5) * 5));
  }
  function hydratePlan(raw) {
    if (!raw || typeof raw !== "object") return defaultPlan();
    const out = defaultPlan();
    (Array.isArray(raw.exams) ? raw.exams : []).forEach(function (e) {
      if (!e || !e.id || !validDateKey(e.date)) return;
      out.exams.push({
        id: String(e.id),
        title: String(e.title || "Exam").slice(0, 70),
        subjectId: String(e.subjectId || "maths"),
        year: Number(e.year) || 9,
        date: e.date,
        confidence: Math.max(1, Math.min(5, Math.round(Number(e.confidence) || 3))),
        createdAt: Number(e.createdAt) || 0
      });
    });
    if (raw.availability && typeof raw.availability === "object") {
      DAYS.forEach(function (d) {
        if (raw.availability[d] !== undefined) out.availability[d] = clampAvail(raw.availability[d]);
      });
    }
    if (SESSION_LENGTHS.indexOf(Number(raw.sessionLength)) >= 0) out.sessionLength = Number(raw.sessionLength);
    (Array.isArray(raw.tasks) ? raw.tasks : []).forEach(function (t) {
      if (!t || !t.id || !validDateKey(t.date)) return;
      const mode = ["sprint", "smart", "boss", "custom"].indexOf(t.mode) >= 0 ? t.mode : "sprint";
      out.tasks.push({
        id: String(t.id),
        date: t.date,
        title: String(t.title || "Study session").slice(0, 90),
        subjectId: String(t.subjectId || ""),
        subjectName: String(t.subjectName || ""),
        year: Number(t.year) || 9,
        topicId: t.topicId ? String(t.topicId) : null,
        topicName: String(t.topicName || ""),
        examId: t.examId ? String(t.examId) : null,
        minutes: Math.max(5, Math.min(240, Math.round(Number(t.minutes) || 20))),
        mode: mode,
        custom: !!t.custom || mode === "custom",
        done: !!t.done,
        reason: String(t.reason || "")
      });
    });
    out.generatedAt = raw.generatedAt ? String(raw.generatedAt) : null;
    return out;
  }
  function getState() {
    try {
      const raw = localStorage.getItem(KEY);
      memory = raw ? hydratePlan(JSON.parse(raw)) : (memory || defaultPlan());
    } catch (e) {
      memory = memory || defaultPlan();
    }
    return memory;
  }
  function saveState(st) {
    memory = st;
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
      return true;
    } catch (e) {
      return false;
    }
  }
  function resetPlan() {
    try { localStorage.removeItem(KEY); } catch (e) { /* in-memory only */ }
    memory = null;
  }

  /* ---------- validation ---------- */
  function validateExamInput(input, today) {
    const title = String((input && input.title) || "").trim();
    if (!title) return "Give your exam a name, such as “GCSE Maths Paper 1”.";
    if (title.length > 70) return "Keep the exam name under 70 characters.";
    const subjectId = String((input && input.subjectId) || "");
    const bank = Bank();
    if (bank && bank.subjects && !bank.subjects[subjectId]) return "Pick a subject.";
    const year = Number(input && input.year);
    const RS = window.RevoraState;
    const years = (RS && RS.YEARS) || [7, 8, 9, 10, 11];
    if (years.indexOf(year) < 0) return "Pick a school year.";
    const date = String((input && input.date) || "");
    if (!validDateKey(date)) return "Pick a real exam date.";
    const t = today || todayKey();
    const away = diffDays(t, date);
    if (away < 0) return "That date has already passed. Pick today or a future date.";
    if (away > 730) return "Pick a date within the next two years.";
    const conf = Number(input && input.confidence);
    if (!(conf >= 1 && conf <= 5)) return "Choose how confident you feel, from 1 to 5.";
    return null;
  }
  function validateCustomInput(input, today) {
    const title = String((input && input.title) || "").trim();
    if (!title) return "Give your task a name.";
    if (title.length > 70) return "Keep the task name under 70 characters.";
    const date = String((input && input.date) || "");
    if (!validDateKey(date)) return "Pick a real date for this task.";
    const t = today || todayKey();
    if (diffDays(t, date) < 0) return "That date has already passed. Pick today or a future date.";
    const mins = Number(input && input.minutes);
    if (!Number.isFinite(mins) || mins < 5 || mins > 180) return "Minutes must be between 5 and 180.";
    return null;
  }

  /* ---------- mastery + plan generator (pure) ---------- */
  function masteryOf(learnerState, topic) {
    const st = learnerState && learnerState.topics ? learnerState.topics[topic.key] : null;
    if (!st || !st.seen) return 0;
    const accuracy = st.correct / st.seen;
    const coverage = Math.min(1, st.seen / 15);
    return Math.min(100, Math.round((accuracy * 0.65 + coverage * 0.35) * 100));
  }

  function subjectNameOf(exam) {
    const bank = Bank();
    if (bank && bank.subjects && bank.subjects[exam.subjectId]) return bank.subjects[exam.subjectId].name;
    return exam.subjectName || exam.subjectId || "Subject";
  }

  /*
   * buildTasks(input) -> generated tasks (custom tasks are merged separately).
   * input: { exams, availability, sessionLength, today, horizonDays?, minutesLeftToday?,
   *          minutesPerDayCap?, getTopics(year, subjectId), learnerState?, getMastery?(topic) }
   */
  function buildTasks(input) {
    const today = input.today;
    const horizonDays = input.horizonDays == null ? HORIZON_DAYS : Number(input.horizonDays);
    const horizonEnd = addDays(today, horizonDays);
    const length = Number(input.sessionLength) || 25;
    const avail = input.availability || {};
    const getTopics = input.getTopics || function () { return []; };
    const tasks = [];

    const active = (input.exams || [])
      .filter(function (e) { return e && validDateKey(e.date) && diffDays(today, e.date) >= 0; })
      .sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? -1 : 1;
        return (a.createdAt || 0) - (b.createdAt || 0);
      });
    if (!active.length) return tasks;

    const lastExam = active.reduce(function (m, e) { return e.date > m ? e.date : m; }, active[0].date);
    const endKey = lastExam < horizonEnd ? lastExam : horizonEnd;

    const topicCache = {};
    const lastUsed = {};
    const examCount = {};
    const smartUsed = {};
    let rotation = 0;
    let seq = 0;

    function topicsFor(exam) {
      if (!topicCache[exam.id]) {
        const raw = getTopics(exam.year, exam.subjectId) || [];
        topicCache[exam.id] = raw.map(function (t, i) {
          const mastery = input.getMastery ? Number(input.getMastery(t)) || 0 : masteryOf(input.learnerState, t);
          return {
            id: t.id, key: t.key || (exam.subjectId + ":" + exam.year + ":" + t.id),
            name: t.name || t.id, mastery: Math.max(0, Math.min(100, mastery)), order: i
          };
        });
      }
      return topicCache[exam.id];
    }
    function pickTopic(exam, day) {
      const pool = topicsFor(exam).slice().sort(function (a, b) {
        return a.mastery - b.mastery || a.order - b.order;
      });
      /* Prefer a topic not used in the last two days (spacing). */
      let found = pool.find(function (t) {
        return lastUsed[exam.id + "|" + t.key] == null || diffDays(lastUsed[exam.id + "|" + t.key], day) >= SPACING_DAYS;
      });
      if (found) return found;
      /* Everything was used recently: take the least recently used, then weakest. */
      return pool.slice().sort(function (a, b) {
        const la = lastUsed[exam.id + "|" + a.key] || "0000-00-00";
        const lb = lastUsed[exam.id + "|" + b.key] || "0000-00-00";
        if (la !== lb) return la < lb ? -1 : 1;
        return a.mastery - b.mastery || a.order - b.order;
      })[0] || null;
    }

    let day = today;
    let guard = 0;
    while (day <= endKey && guard++ < 400 && tasks.length < MAX_TASKS) {
      const dayExams = active.filter(function (e) { return e.date >= day && topicsFor(e).length > 0; });
      if (dayExams.length) {
        const dow = weekdayKey(day);
        let cap;
        if (day === today && input.minutesLeftToday != null) cap = Math.max(0, Number(input.minutesLeftToday) || 0);
        else cap = clampAvail(avail[dow] == null ? 0 : avail[dow]);
        let safety = 0;
        while (cap >= MIN_SESSION && tasks.length < MAX_TASKS && safety++ < 60) {
          const sessMin = Math.min(length, cap);
          if (sessMin < MIN_SESSION) break;
          const exam = dayExams[rotation % dayExams.length];
          rotation += 1;
          const topics = topicsFor(exam);
          const daysTo = diffDays(day, exam.date);
          const subjectName = subjectNameOf(exam);
          const count = (examCount[exam.id] || 0) + 1;
          examCount[exam.id] = count;
          const smartKey = exam.id + "|" + day;
          /* In the final week every second task for an exam is a mixed Smart Practice paper. */
          const wantSmart = daysTo <= FINAL_WEEK_DAYS && count % 2 === 0 && !smartUsed[smartKey];
          if (wantSmart) {
            smartUsed[smartKey] = true;
            tasks.push({
              id: "gen-" + day + "-" + (++seq), date: day,
              title: "Mixed practice — " + subjectName,
              subjectId: exam.subjectId, subjectName: subjectName, year: exam.year,
              topicId: null, topicName: "Weak and mixed topics", examId: exam.id,
              minutes: sessMin, mode: "smart", custom: false, done: false, reason: "Mixed practice"
            });
          } else {
            const topic = pickTopic(exam, day);
            if (!topic) { cap -= sessMin; continue; }
            const mastery = topic.mastery;
            let reason;
            if (mastery < 50) reason = "Weak topic · " + mastery + "% mastery";
            else if (daysTo <= FINAL_WEEK_DAYS) reason = daysTo === 0 ? "Exam today" : ("Exam in " + daysTo + (daysTo === 1 ? " day" : " days"));
            else reason = "Keep it fresh";
            tasks.push({
              id: "gen-" + day + "-" + (++seq), date: day, title: topic.name,
              subjectId: exam.subjectId, subjectName: subjectName, year: exam.year,
              topicId: topic.id, topicName: topic.name, examId: exam.id,
              minutes: sessMin, mode: "sprint", custom: false, done: false, reason: reason
            });
            lastUsed[exam.id + "|" + topic.key] = day;
          }
          cap -= sessMin;
        }
      }
      day = addDays(day, 1);
    }
    return tasks;
  }

  /* Regenerating replaces generated tasks but always keeps the learner's own tasks. */
  function mergeGenerated(existingTasks, generated) {
    const custom = (existingTasks || []).filter(function (t) { return t && t.custom; });
    return custom.concat(generated || []);
  }

  /* ---------- public data helpers ---------- */
  function upcomingExams() {
    const plan = getState();
    const today = todayKey();
    return plan.exams
      .filter(function (e) { return diffDays(today, e.date) >= 0; })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; })
      .map(function (e) {
        return Object.assign({}, e, { daysLeft: diffDays(today, e.date), subjectName: subjectNameOf(e) });
      });
  }
  function todayTasks() {
    const t = todayKey();
    return getState().tasks.filter(function (x) { return x.date === t; });
  }
  function generateAndStore() {
    const plan = getState();
    const today = todayKey();
    const hour = new Date().getHours();
    const availToday = clampAvail(plan.availability[weekdayKey(today)]);
    let leftToday = availToday;
    if (hour >= 20) leftToday = 0;
    else if (hour >= 17) leftToday = Math.min(availToday, plan.sessionLength);
    const app = App();
    const tasks = buildTasks({
      exams: plan.exams,
      availability: plan.availability,
      sessionLength: plan.sessionLength,
      learnerState: app && app.state ? app.state : { topics: {} },
      today: today,
      minutesLeftToday: leftToday,
      getTopics: function (year, subjectId) {
        const bank = Bank();
        return bank && typeof bank.getTopics === "function" ? bank.getTopics(year, subjectId) : [];
      }
    });
    plan.tasks = mergeGenerated(plan.tasks, tasks);
    plan.generatedAt = new Date().toISOString();
    saveState(plan);
    return tasks.length;
  }

  /* ---------- formatting ---------- */
  function icon(name, size, cls) { return UI().icon(name, size, cls || ""); }
  function esc(v) { return UI().esc(v); }
  function fmtMinutes(mins) {
    const m = Math.max(0, Math.round(Number(mins) || 0));
    if (m < 60) return m + " min";
    const h = Math.floor(m / 60), r = m % 60;
    return h + "h" + (r ? " " + r + "m" : "");
  }

  /* ---------- rendering: pieces ---------- */
  function taskHTML(t, compact) {
    const done = !!t.done;
    const showStart = !t.custom && !done && t.mode !== "custom";
    const startLabel = t.mode === "smart" ? "Start mix" : "Start";
    return '<div class="pl-task ' + (done ? "is-done " : "") + (compact ? "pl-task-sm " : "") + (t.custom ? "is-custom" : "") + '" data-pl-task="' + esc(t.id) + '">' +
      '<button type="button" class="pl-check" role="checkbox" aria-checked="' + (done ? "true" : "false") + '" data-action="pl-toggle-task" data-task="' + esc(t.id) + '" aria-label="' + (done ? "Mark as not done: " : "Mark as done: ") + esc(t.title) + '">' + icon("check", 14) + "</button>" +
      '<div class="pl-task-body">' +
        '<div class="pl-task-top"><strong>' + esc(t.title) + '</strong><span class="pl-min">' + t.minutes + " min</span></div>" +
        '<div class="pl-task-meta">' +
          (t.custom
            ? '<span class="pl-tag pl-tag-custom">My task</span>'
            : '<span class="pl-tag">' + esc(t.subjectName) + (t.year ? " · Y" + t.year : "") + "</span>") +
          (t.reason ? '<span class="pl-reason">' + esc(t.reason) + "</span>" : "") +
        "</div>" +
      "</div>" +
      '<div class="pl-task-actions">' +
        (showStart
          ? '<button type="button" class="btn btn-primary btn-sm pl-start-btn" data-action="pl-start" data-task="' + esc(t.id) + '" title="' + (t.mode === "smart" ? "Start a Smart Practice mix for this subject" : "Start a Sprint on this topic") + '">' + icon("play", 13) + " " + startLabel + "</button>"
          : "") +
        '<button type="button" class="icon-btn pl-del" data-action="pl-delete-task" data-task="' + esc(t.id) + '" aria-label="Remove task: ' + esc(t.title) + '" title="Remove task">' + icon("x", 16) + "</button>" +
      "</div>" +
    "</div>";
  }

  function examHTML(e, today) {
    const bank = Bank();
    const subj = (bank && bank.subjects && bank.subjects[e.subjectId]) || { name: e.subjectId, icon: "book", theme: "lime" };
    const RS = window.RevoraState;
    const theme = RS && RS.THEMES ? (RS.THEMES[subj.theme] || RS.THEMES.lime) : null;
    const days = diffDays(today, e.date);
    const cd = countdownLabel(e.date, today);
    const cdClass = days < 0 ? "passed" : (days <= 3 ? "soon" : (days <= 7 ? "near" : ""));
    let dots = "";
    for (let i = 1; i <= 5; i++) dots += "<i" + (i <= e.confidence ? ' class="on"' : "") + "></i>";
    return '<div class="pl-exam ' + (days < 0 ? "is-past" : "") + '"' + (theme ? ' style="--pl-soft:' + theme.soft + ";--pl-strong:" + theme.strong + '"' : "") + ">" +
      '<span class="pl-exam-ic">' + icon(subj.icon || "book", 20) + "</span>" +
      '<div class="pl-exam-body">' +
        "<strong>" + esc(e.title) + "</strong>" +
        "<small>" + esc(subj.name) + " · Year " + e.year + " · " + esc(shortDate(e.date)) + "</small>" +
        '<span class="pl-conf" title="Confidence: ' + e.confidence + ' of 5">' + dots + "<em>" + esc(CONFIDENCE_LABEL[e.confidence] || "") + "</em></span>" +
      "</div>" +
      '<div class="pl-exam-side"><span class="pl-cd ' + cdClass + '">' + esc(cd) + "</span>" +
        '<button type="button" class="icon-btn pl-del" data-action="pl-remove-exam" data-exam="' + esc(e.id) + '" aria-label="Remove exam: ' + esc(e.title) + '" title="Remove exam">' + icon("trash", 16) + "</button>" +
      "</div>" +
    "</div>";
  }

  function examFormHTML(today) {
    const bank = Bank();
    const RS = window.RevoraState;
    const years = (RS && RS.YEARS) || [7, 8, 9, 10, 11];
    const app = App();
    const st = app && app.state ? app.state : { profile: {}, learn: {} };
    const defYear = years.indexOf(Number(st.profile && st.profile.year)) >= 0 ? Number(st.profile.year) : 9;
    const defSubject = st.learn && bank.subjects[st.learn.subject] ? st.learn.subject : (bank.subjectOrder[0] || "maths");
    return '<form id="pl-exam-form" class="pl-form" novalidate>' +
      '<div class="pl-form-row">' +
        '<label class="pl-field pl-field-grow"><span>Exam or paper</span><input type="text" id="pl-exam-title" name="title" maxlength="70" placeholder="e.g. GCSE Maths Paper 1" autocomplete="off"></label>' +
      "</div>" +
      '<div class="pl-form-row">' +
        '<label class="pl-field"><span>Subject</span><select id="pl-exam-subject" name="subjectId">' +
          bank.subjectOrder.map(function (sid) {
            return '<option value="' + esc(sid) + '"' + (sid === defSubject ? " selected" : "") + ">" + esc(bank.subjects[sid].name) + "</option>";
          }).join("") +
        "</select></label>" +
        '<label class="pl-field"><span>Year</span><select id="pl-exam-year" name="year">' +
          years.map(function (y) { return '<option value="' + y + '"' + (y === defYear ? " selected" : "") + ">Year " + y + "</option>"; }).join("") +
        "</select></label>" +
        '<label class="pl-field"><span>Exam date</span><input type="date" id="pl-exam-date" name="date" min="' + today + '" value="' + addDays(today, 14) + '"></label>' +
      "</div>" +
      '<div class="pl-form-row">' +
        '<label class="pl-field pl-field-grow"><span>How confident do you feel?</span><select id="pl-exam-confidence" name="confidence">' +
          [1, 2, 3, 4, 5].map(function (n) {
            return '<option value="' + n + '"' + (n === 3 ? " selected" : "") + ">" + n + " · " + CONFIDENCE_LABEL[n] + "</option>";
          }).join("") +
        "</select></label>" +
        '<button type="submit" class="btn btn-primary pl-exam-add">' + icon("calendar", 16) + " Add exam</button>" +
      "</div>" +
      '<p class="pl-error" id="pl-exam-error" role="alert" hidden></p>' +
    "</form>";
  }

  function availabilityHTML(plan) {
    const weekAvail = DAYS.reduce(function (a, d) { return a + plan.availability[d]; }, 0);
    return '<div class="pl-avail-grid">' +
      DAYS.map(function (d) {
        return '<label class="pl-avail-row">' +
          '<span class="pl-avail-day">' + DAY_SHORT[d] + "<small>" + DAY_LABEL[d] + "</small></span>" +
          '<span class="pl-avail-input"><input type="number" inputmode="numeric" min="0" max="' + MAX_AVAIL + '" step="5" value="' + plan.availability[d] + '" data-pl-avail="' + d + '" aria-label="Minutes available on ' + DAY_LABEL[d] + '"><em>min</em></span>' +
        "</label>";
      }).join("") +
    "</div>" +
    '<div class="pl-avail-foot">' +
      '<label class="pl-field"><span>Session length</span><select id="pl-session-length" data-pl-session>' +
        SESSION_LENGTHS.map(function (n) { return '<option value="' + n + '"' + (plan.sessionLength === n ? " selected" : "") + ">" + n + " minutes</option>"; }).join("") +
      "</select></label>" +
      '<p class="pl-avail-total">' + icon("clock", 14) + " You have <strong>" + esc(fmtMinutes(weekAvail)) + "</strong> a week set aside for revision.</p>" +
      '<p class="pl-note">' + icon("info", 14) + " Revora adds a " + BREAK_MIN + "-minute break between sessions. Breaks are not counted in the study minutes above.</p>" +
    "</div>";
  }

  function customFormHTML(today) {
    return '<form id="pl-custom-form" class="pl-form pl-custom-form" novalidate>' +
      '<div class="pl-form-row">' +
        '<label class="pl-field pl-field-grow"><span>Task</span><input type="text" id="pl-custom-title" maxlength="70" placeholder="e.g. Read Macbeth Act 1 notes" autocomplete="off"></label>' +
        '<label class="pl-field"><span>Date</span><input type="date" id="pl-custom-date" min="' + today + '" value="' + today + '"></label>' +
        '<label class="pl-field pl-field-sm"><span>Minutes</span><input type="number" id="pl-custom-minutes" min="5" max="180" step="5" value="20" inputmode="numeric"></label>' +
        '<button type="submit" class="btn btn-outline pl-custom-add">' + icon("edit", 15) + " Add task</button>" +
      "</div>" +
      '<p class="pl-error" id="pl-custom-error" role="alert" hidden></p>' +
    "</form>";
  }

  function dayGroupHTML(dayKey, tasks, today) {
    const total = tasks.reduce(function (a, t) { return a + t.minutes; }, 0);
    return '<div class="pl-day ' + (dayKey === today ? "is-today" : "") + '">' +
      '<div class="pl-day-head"><span class="pl-day-name">' + esc(prettyDay(dayKey, today)) + "</span>" +
        '<span class="pl-day-total">' + (tasks.length ? tasks.length + " " + UI().plural(tasks.length, "session") + " · " + total + " min" : "No sessions") + "</span></div>" +
      (tasks.length ? '<div class="pl-day-tasks">' + tasks.map(function (t) { return taskHTML(t, true); }).join("") + "</div>" : "") +
    "</div>";
  }

  /* ---------- rendering: page ---------- */
  function renderTimetable() {
    const plan = getState();
    const today = todayKey();
    const exams = plan.exams.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
    const next = upcomingExams()[0] || null;
    const weekKeys = [];
    for (let i = 0; i < 7; i++) weekKeys.push(addDays(today, i));
    const tasksByDay = {};
    plan.tasks.forEach(function (t) { (tasksByDay[t.date] = tasksByDay[t.date] || []).push(t); });
    const todayList = tasksByDay[today] || [];
    const todayDone = todayList.filter(function (t) { return t.done; }).length;
    const todayMinutes = todayList.reduce(function (a, t) { return a + t.minutes; }, 0);
    const weekTasks = plan.tasks.filter(function (t) { return weekKeys.indexOf(t.date) >= 0; });
    const weekMinutes = weekTasks.reduce(function (a, t) { return a + t.minutes; }, 0);
    const generatedCount = plan.tasks.filter(function (t) { return !t.custom; }).length;
    const doneAll = plan.tasks.filter(function (t) { return t.done; }).length;
    const nextTask = plan.tasks.filter(function (t) { return !t.done && t.date > today; })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; })[0] || null;

    const headStat =
      '<div class="head-stat"><span class="head-stat-ic">' + icon("calendar", 22) + "</span><div><strong>" +
        esc(next ? countdownLabel(next.date, today) : "No exams yet") + "</strong><small>" +
        esc(next ? next.title : "Add a date to begin") + "</small></div></div>";

    const statCards =
      '<div class="pl-stats">' +
        '<div class="pl-stat"><span class="pl-stat-ic pl-ic-lime">' + icon("flag", 19) + '</span><div><small>Next exam</small><strong>' + esc(next ? countdownLabel(next.date, today) : "None yet") + "</strong></div></div>" +
        '<div class="pl-stat"><span class="pl-stat-ic pl-ic-sky">' + icon("calendar", 19) + '</span><div><small>Next 7 days</small><strong>' + weekTasks.length + " " + UI().plural(weekTasks.length, "session") + "</strong></div></div>" +
        '<div class="pl-stat"><span class="pl-stat-ic pl-ic-amber">' + icon("clock", 19) + '</span><div><small>Planned this week</small><strong>' + esc(fmtMinutes(weekMinutes)) + "</strong></div></div>" +
        '<div class="pl-stat"><span class="pl-stat-ic pl-ic-mint">' + icon("check", 19) + '</span><div><small>Tasks done</small><strong>' + doneAll + " / " + plan.tasks.length + "</strong></div></div>" +
      "</div>";

    const examListHTML = exams.length
      ? '<div class="pl-exams-list">' + exams.map(function (e) { return examHTML(e, today); }).join("") + "</div>"
      : '<div class="empty-state empty-sm pl-empty"><span class="empty-ic">' + icon("flag", 24) + "</span><h3>No exam dates yet</h3><p>Add an exam and Revora will count down to it and plan around your weakest topics.</p></div>";

    const planBtns = generatedCount > 0
      ? '<button type="button" class="btn btn-outline btn-sm" data-action="pl-generate">' + icon("rotate", 15) + " Regenerate</button>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="pl-clear">' + icon("trash", 15) + " Clear plan</button>"
      : '<button type="button" class="btn btn-primary btn-sm" data-action="pl-generate">' + icon("sparkles", 15) + " Generate plan</button>";

    let todayBody;
    if (todayList.length) {
      todayBody =
        '<div class="pl-today-sum">' + icon("check", 15) + " " + todayDone + " of " + todayList.length + " done · " + todayMinutes + " min planned</div>" +
        '<div class="pl-tasks">' + todayList.map(function (t) { return taskHTML(t, false); }).join("") + "</div>" +
        '<p class="pl-note">' + icon("info", 14) + " Each session ends with a " + BREAK_MIN + "-minute break. Start a session to earn XP and points as usual.</p>";
    } else if (plan.tasks.length) {
      todayBody =
        '<div class="empty-state empty-sm pl-empty"><span class="empty-ic">' + icon("clock", 24) + "</span><h3>Nothing planned for today</h3><p>" +
          (nextTask
            ? "Next up: " + esc(prettyDay(nextTask.date, today)) + " — " + esc(nextTask.title) + "."
            : "Add an exam date or your own task, then regenerate your plan.") +
        "</p></div>";
    } else {
      const emptyMsg = exams.length
        ? "Set the time you can study, then generate a plan built around your weakest topics."
        : "Add an exam date so Revora knows what to plan for. You can also add your own tasks below.";
      todayBody =
        '<div class="empty-state empty-sm pl-empty"><span class="empty-ic">' + icon("calendar", 26) + "</span><h3>No plan yet</h3><p>" + esc(emptyMsg) + "</p>" +
        '<button type="button" class="btn btn-primary" data-action="pl-generate">' + icon("sparkles", 16) + " Generate my plan</button></div>";
    }

    const weekBody =
      '<div class="pl-week">' +
        weekKeys.map(function (k) { return dayGroupHTML(k, tasksByDay[k] || [], today); }).join("") +
      "</div>";

    return (
      '<div class="page page-timetable" id="pl-root">' +
        '<div class="page-head">' +
          "<div><span class=\"kicker\">Revision timetable</span><h1>Plan it once. Revise daily.</h1>" +
          "<p>Add your exam dates, say when you can study, and Revora builds a realistic plan around your weakest topics.</p></div>" +
          headStat +
        "</div>" +
        statCards +
        '<div class="pl-setup">' +
          '<section class="panel pl-panel pl-exams" aria-labelledby="pl-exams-h">' +
            '<div class="panel-head"><div><span class="kicker">Step 1</span><h2 id="pl-exams-h">Your exams</h2></div>' +
              '<span class="panel-note">' + icon("info", 13) + " Countdowns update every day</span></div>" +
            examListHTML +
            examFormHTML(today) +
          "</section>" +
          '<section class="panel pl-panel pl-avail" aria-labelledby="pl-avail-h">' +
            '<div class="panel-head"><div><span class="kicker">Step 2</span><h2 id="pl-avail-h">When can you study?</h2></div></div>' +
            availabilityHTML(plan) +
          "</section>" +
        "</div>" +
        '<section class="panel pl-panel pl-today" aria-labelledby="pl-today-h">' +
          '<div class="panel-head"><div><span class="kicker">' + esc(longDate(today)) + '</span><h2 id="pl-today-h">Today\'s plan</h2></div>' +
            '<div class="pl-head-actions">' + planBtns + "</div></div>" +
          todayBody +
        "</section>" +
        '<section class="panel pl-panel pl-week-panel" aria-labelledby="pl-week-h">' +
          '<div class="panel-head"><div><span class="kicker">Next 7 days</span><h2 id="pl-week-h">Your week at a glance</h2></div>' +
            '<span class="panel-note">' + icon("calendar", 13) + " " + weekTasks.length + " " + UI().plural(weekTasks.length, "session") + " · " + esc(fmtMinutes(weekMinutes)) + "</span></div>" +
          weekBody +
        "</section>" +
        '<section class="panel pl-panel pl-custom" aria-labelledby="pl-custom-h">' +
          '<div class="panel-head"><div><span class="kicker">Your own tasks</span><h2 id="pl-custom-h">Add something to your plan</h2></div>' +
            '<span class="panel-note">' + icon("edit", 13) + " Shown in your week, not launched as a quiz</span></div>" +
          customFormHTML(today) +
        "</section>" +
      "</div>"
    );
  }

  /* ---------- form + action handlers ---------- */
  function showError(el, message) {
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
  }
  function clearError(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
  }

  function addExamFromForm(form) {
    const errEl = form.querySelector("#pl-exam-error");
    const titleEl = form.querySelector("#pl-exam-title");
    const input = {
      title: titleEl ? titleEl.value : "",
      subjectId: form.querySelector("#pl-exam-subject") ? form.querySelector("#pl-exam-subject").value : "",
      year: Number(form.querySelector("#pl-exam-year") ? form.querySelector("#pl-exam-year").value : 0),
      date: form.querySelector("#pl-exam-date") ? form.querySelector("#pl-exam-date").value : "",
      confidence: Number(form.querySelector("#pl-exam-confidence") ? form.querySelector("#pl-exam-confidence").value : 0)
    };
    const err = validateExamInput(input, todayKey());
    if (err) { showError(errEl, err); if (titleEl) titleEl.focus(); return; }
    const plan = getState();
    const cleanTitle = input.title.trim().slice(0, 70);
    const duplicate = plan.exams.some(function (e) {
      return e.subjectId === input.subjectId && e.date === input.date && e.title.toLowerCase() === cleanTitle.toLowerCase();
    });
    if (duplicate) { showError(errEl, "You already added that exam. Change the date or name if it is a different paper."); return; }
    clearError(errEl);
    plan.exams.push({
      id: "ex-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 46656).toString(36),
      title: cleanTitle, subjectId: input.subjectId, year: input.year, date: input.date,
      confidence: input.confidence, createdAt: Date.now()
    });
    saveState(plan);
    UI().toast("Exam added. " + (plan.tasks.some(function (t) { return !t.custom; }) ? "Regenerate your plan to include it." : "Generate a plan when you are ready."), { icon: "calendar" });
    App().refresh();
  }

  function addCustomFromForm(form) {
    const errEl = form.querySelector("#pl-custom-error");
    const titleEl = form.querySelector("#pl-custom-title");
    const input = {
      title: titleEl ? titleEl.value : "",
      date: form.querySelector("#pl-custom-date") ? form.querySelector("#pl-custom-date").value : "",
      minutes: Number(form.querySelector("#pl-custom-minutes") ? form.querySelector("#pl-custom-minutes").value : 0)
    };
    const err = validateCustomInput(input, todayKey());
    if (err) { showError(errEl, err); if (titleEl) titleEl.focus(); return; }
    clearError(errEl);
    const plan = getState();
    plan.tasks.push({
      id: "cus-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 46656).toString(36),
      date: input.date, title: input.title.trim().slice(0, 70),
      subjectId: "", subjectName: "My task", year: 9, topicId: null, topicName: "", examId: null,
      minutes: Math.max(5, Math.min(180, Math.round(input.minutes))), mode: "custom",
      custom: true, done: false, reason: "Added by you"
    });
    saveState(plan);
    UI().toast("Task added to " + prettyDay(input.date, todayKey()) + ".", { icon: "check" });
    App().refresh();
  }

  function afterGenerate(n) {
    const app = App();
    if (!n) {
      UI().toast("No sessions were planned. Check your free time and exam dates.", { icon: "info" });
      if (app) app.refresh();
      return;
    }
    UI().sound("finish");
    UI().toast("Plan ready: " + n + " " + UI().plural(n, "session") + " lined up.", { icon: "calendar" });
    if (app) app.refresh();
  }

  function registerActions() {
    Plus().registerActions({
      "pl-generate": function () {
        const plan = getState();
        const today = todayKey();
        const activeCount = plan.exams.filter(function (e) { return diffDays(today, e.date) >= 0; }).length;
        if (!activeCount) {
          UI().toast(plan.exams.length
            ? "All your exam dates have passed. Add a new exam date to generate a plan."
            : "Add an exam date first so Revora knows what to plan for.", { icon: "info" });
          return;
        }
        const generated = plan.tasks.filter(function (t) { return !t.custom; }).length;
        if (generated > 0) {
          UI().confirmDialog({
            title: "Regenerate your plan?", icon: "rotate",
            text: "This replaces your " + generated + " planned " + UI().plural(generated, "session") + " with a fresh plan built from today. Your own tasks and exam dates stay.",
            confirmLabel: "Regenerate plan", cancelLabel: "Keep current plan",
            onConfirm: function () { afterGenerate(generateAndStore()); }
          });
        } else {
          afterGenerate(generateAndStore());
        }
      },
      "pl-clear": function () {
        const plan = getState();
        const total = plan.tasks.length;
        if (!total) return;
        UI().confirmDialog({
          title: "Clear all tasks?", danger: true, icon: "trash",
          text: "This removes all " + total + " " + UI().plural(total, "task") + " from your timetable, including tasks you added yourself. Exam dates and availability stay.",
          confirmLabel: "Clear tasks", cancelLabel: "Keep tasks",
          onConfirm: function () {
            plan.tasks = [];
            plan.generatedAt = null;
            saveState(plan);
            UI().toast("Timetable cleared. Exam dates are safe.", { icon: "check" });
            App().refresh();
          }
        });
      },
      "pl-toggle-task": function (ds) {
        const plan = getState();
        const task = plan.tasks.find(function (t) { return t.id === ds.task; });
        if (!task) return;
        task.done = !task.done;
        saveState(plan);
        if (task.done) {
          UI().sound("correct");
          UI().toast("Nice — one task done.", { icon: "check" });
        }
        App().refresh();
      },
      "pl-delete-task": function (ds) {
        const plan = getState();
        const idx = plan.tasks.findIndex(function (t) { return t.id === ds.task; });
        if (idx < 0) return;
        const removed = plan.tasks.splice(idx, 1)[0];
        saveState(plan);
        UI().toast("Removed: " + removed.title + ".", { icon: "trash" });
        App().refresh();
      },
      "pl-start": function (ds) {
        const plan = getState();
        const task = plan.tasks.find(function (t) { return t.id === ds.task; });
        if (!task) return;
        if (task.custom || task.mode === "custom") {
          UI().toast("This is your own task. Pick a quiz in Learn when you are ready.", { icon: "info" });
          return;
        }
        const Session = window.RevoraSession;
        if (!Session || typeof Session.start !== "function") {
          UI().toast("Sessions are not available right now.", { icon: "info" });
          return;
        }
        if (task.mode === "smart") {
          Session.start({ mode: "sprint", smart: true, year: task.year, subject: task.subjectId });
        } else {
          Session.start({ mode: task.mode === "boss" ? "boss" : "sprint", smart: false, year: task.year, subject: task.subjectId, topicId: task.topicId });
        }
      },
      "pl-remove-exam": function (ds) {
        const plan = getState();
        const exam = plan.exams.find(function (e) { return e.id === ds.exam; });
        if (!exam) return;
        const linked = plan.tasks.filter(function (t) { return !t.custom && t.examId === exam.id; }).length;
        UI().confirmDialog({
          title: "Remove this exam?", danger: true, icon: "trash",
          text: "“" + exam.title + "” will be removed" + (linked ? ", along with " + linked + " planned " + UI().plural(linked, "session") + " for it" : "") + ". Your own tasks and other exams stay.",
          confirmLabel: "Remove exam", cancelLabel: "Keep exam",
          onConfirm: function () {
            plan.exams = plan.exams.filter(function (e) { return e.id !== exam.id; });
            plan.tasks = plan.tasks.filter(function (t) { return t.custom || t.examId !== exam.id; });
            saveState(plan);
            UI().toast("Exam removed.", { icon: "check" });
            App().refresh();
          }
        });
      }
    });
  }

  /* ---------- wiring ---------- */
  if (window.RevoraPlus) {
    Plus().registerView("timetable", "Timetable", renderTimetable);
    Plus().registerNav([{ route: "timetable", label: "Timetable", icon: "calendar", desc: "Exam dates, smart revision plans and daily tasks." }]);
    registerActions();
    Plus().onReset(function () { resetPlan(); });
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("submit", function (e) {
      const form = e.target;
      if (!form || !form.id) return;
      if (form.id === "pl-exam-form") { e.preventDefault(); addExamFromForm(form); }
      else if (form.id === "pl-custom-form") { e.preventDefault(); addCustomFromForm(form); }
    });
    document.addEventListener("change", function (e) {
      const el = e.target;
      if (!el || !el.dataset) return;
      if (el.dataset.plAvail) {
        const day = el.dataset.plAvail;
        if (DAYS.indexOf(day) < 0) return;
        const plan = getState();
        const v = clampAvail(el.value);
        if (plan.availability[day] === v) { el.value = v; return; }
        plan.availability[day] = v;
        saveState(plan);
        App().refresh();
      } else if (el.id === "pl-session-length") {
        const v = Number(el.value);
        if (SESSION_LENGTHS.indexOf(v) < 0) return;
        const plan = getState();
        if (plan.sessionLength === v) return;
        plan.sessionLength = v;
        saveState(plan);
        App().refresh();
      }
    });
  }

  window.RevoraPlan = {
    getState: getState,
    upcomingExams: upcomingExams,
    todayTasks: todayTasks,
    _test: {
      toKey: toKey, fromKey: fromKey, validDateKey: validDateKey, addDays: addDays, diffDays: diffDays,
      todayKey: todayKey, weekdayKey: weekdayKey, prettyDay: prettyDay, countdownLabel: countdownLabel,
      hydratePlan: hydratePlan, defaultPlan: defaultPlan, clampAvail: clampAvail,
      validateExamInput: validateExamInput, validateCustomInput: validateCustomInput,
      masteryOf: masteryOf, buildTasks: buildTasks, mergeGenerated: mergeGenerated,
      fmtMinutes: fmtMinutes, MAX_TASKS: MAX_TASKS, HORIZON_DAYS: HORIZON_DAYS, BREAK_MIN: BREAK_MIN,
      SESSION_LENGTHS: SESSION_LENGTHS, DAYS: DAYS
    }
  };
})();
