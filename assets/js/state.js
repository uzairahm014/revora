/* Revora local state, progress maths, grading and session scoring. */
(function () {
  "use strict";

  const BANK = window.RevoraBank;
  const DATA = window.RevoraRewards;
  const KEY = "revora_state_v1";

  const YEAR_INFO = {
    7: { label: "Year 7", stage: "KS3", ages: "11–12" },
    8: { label: "Year 8", stage: "KS3", ages: "12–13" },
    9: { label: "Year 9", stage: "KS3", ages: "13–14" },
    10: { label: "Year 10", stage: "GCSE", ages: "14–15" },
    11: { label: "Year 11", stage: "GCSE", ages: "15–16" }
  };
  const YEARS = [7, 8, 9, 10, 11];

  const THEMES = {
    lime: { bg: "#DDF7A5", soft: "#F0FBD3", strong: "#C8F65A", ink: "#111713" },
    coral: { bg: "#FFD1C3", soft: "#FFEEE8", strong: "#FF7A59", ink: "#111713" },
    sky: { bg: "#C7EAFB", soft: "#ECF8FE", strong: "#7FCDF2", ink: "#111713" },
    amber: { bg: "#FFE6A8", soft: "#FFF6E0", strong: "#FFD05B", ink: "#111713" },
    mint: { bg: "#BFEFD9", soft: "#E9FAF3", strong: "#7ADDB8", ink: "#111713" },
    lilac: { bg: "#E1D7FF", soft: "#F4EFFF", strong: "#B8A4FF", ink: "#111713" },
    rose: { bg: "#FFD2DF", soft: "#FFF0F4", strong: "#FFA6BF", ink: "#111713" }
  };

  const MODES = {
    sprint: {
      id: "sprint", label: "Sprint", verb: "Quick 10", icon: "bolt", count: 10,
      seconds: null, perQuestion: null, lives: null, instant: true, hints: 2,
      coinsPerCorrect: 10, xpPerCorrect: 12, completeBonus: 30, xpBonus: 20, perfectBonus: 40,
      blurb: "10 questions. Instant feedback. A fast win."
    },
    blitz: {
      id: "blitz", label: "Blitz", verb: "60-second rush", icon: "timer", count: null,
      seconds: 60, perQuestion: null, lives: null, instant: true, hints: 1, secondsPerCorrect: 3,
      coinsPerCorrect: 8, xpPerCorrect: 8, completeBonus: 0, xpBonus: 0, perfectBonus: 0,
      blurb: "60 seconds. Every correct answer adds 3 seconds."
    },
    boss: {
      id: "boss", label: "Boss Battle", verb: "Beat the topic", icon: "crown", count: 12,
      seconds: null, perQuestion: 25, lives: 3, instant: true, hints: 1, bossHp: 8,
      coinsPerCorrect: 14, xpPerCorrect: 16, completeBonus: 0, winBonus: 60, xpBonus: 30, perfectBonus: 40,
      blurb: "8 hits to win. 3 lives. 25 seconds a question."
    },
    exam: {
      id: "exam", label: "Exam Paper", verb: "Full test", icon: "flag", count: 20,
      seconds: 900, perQuestion: null, lives: null, instant: false, hints: 0,
      coinsPerCorrect: 10, xpPerCorrect: 12, completeBonus: 30, xpBonus: 25, perfectBonus: 50,
      blurb: "20 questions. 15 minutes. Feedback at the end."
    }
  };

  /* ---------- dates ---------- */
  function pad(n) { return String(n).padStart(2, "0"); }
  function dateKey(d) {
    const dt = d || new Date();
    return dt.getFullYear() + "-" + pad(dt.getMonth() + 1) + "-" + pad(dt.getDate());
  }
  function fromKey(key) {
    const parts = String(key).split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
  }
  function addDays(key, n) {
    const d = fromKey(key);
    d.setDate(d.getDate() + n);
    return dateKey(d);
  }
  function todayKey() { return dateKey(new Date()); }
  function lastNDays(n, endKey) {
    const end = endKey || todayKey();
    const out = [];
    for (let i = n - 1; i >= 0; i--) out.push(addDays(end, -i));
    return out;
  }
  function weekKey() {
    const d = new Date();
    const day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day);
    return dateKey(d);
  }
  function prettyDate(key) {
    const d = fromKey(key);
    return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }
  function todayLabel() {
    return new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  }
  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }
  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seeded(seed) {
    let a = hashStr(seed);
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ---------- state ---------- */
  function defaultState() {
    const year = 9;
    return {
      version: 1,
      profile: { name: "", year: year, onboarded: false },
      xp: 0,
      coins: DATA.welcomeCoins,
      coinsEarned: DATA.welcomeCoins,
      coinsSpent: 0,
      streak: { count: 0, best: 0, lastDay: null },
      totals: { answered: 0, correct: 0, sessions: 0, bossWins: 0 },
      days: {},
      topics: {},
      qStats: {},
      badges: [],
      redemptions: [],
      sessions: [],
      settings: { sound: true, reduceMotion: false },
      learn: { subject: "maths" },
      lastTopic: null
    };
  }

  function hydrate(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    const s = Object.assign({}, base, raw);
    s.profile = Object.assign({}, base.profile, raw.profile || {});
    s.streak = Object.assign({}, base.streak, raw.streak || {});
    s.totals = Object.assign({}, base.totals, raw.totals || {});
    s.settings = Object.assign({}, base.settings, raw.settings || {});
    s.learn = Object.assign({}, base.learn, raw.learn || {});
    s.days = raw.days && typeof raw.days === "object" ? raw.days : {};
    s.topics = raw.topics && typeof raw.topics === "object" ? raw.topics : {};
    s.qStats = raw.qStats && typeof raw.qStats === "object" ? raw.qStats : {};
    s.badges = Array.isArray(raw.badges) ? raw.badges : [];
    s.redemptions = Array.isArray(raw.redemptions) ? raw.redemptions : [];
    s.sessions = Array.isArray(raw.sessions) ? raw.sessions : [];
    s.profile.year = YEARS.includes(Number(s.profile.year)) ? Number(s.profile.year) : 9;
    s.profile.name = String(s.profile.name || "").slice(0, 24);
    if (!BANK.subjects[s.learn.subject] || s.learn.subject === "all") s.learn.subject = "maths";
    s.xp = Math.max(0, Number(s.xp) || 0);
    s.coins = Math.max(0, Number(s.coins) || 0);
    s.coinsEarned = Math.max(s.coinsEarned || 0, Number(raw.coinsEarned) || 0);
    s.coinsSpent = Math.max(0, Number(s.coinsSpent) || 0);
    if (s.lastTopic && !BANK.getTopic(s.lastTopic.year, s.lastTopic.subject, s.lastTopic.topicId)) s.lastTopic = null;
    return s;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      return hydrate(JSON.parse(raw));
    } catch (err) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      const copy = Object.assign({}, state);
      /* Keep local history compact. */
      const cutoff = addDays(todayKey(), -150);
      const days = {};
      Object.keys(state.days || {}).forEach(function (k) {
        if (k >= cutoff) days[k] = state.days[k];
      });
      copy.days = days;
      copy.sessions = (state.sessions || []).slice(0, 40);
      localStorage.setItem(KEY, JSON.stringify(copy));
      return true;
    } catch (err) {
      return false;
    }
  }

  function getDaily(state, key) {
    const k = key || todayKey();
    if (!state.days[k]) {
      state.days[k] = {
        questions: 0, correct: 0, xp: 0, coins: 0, sessions: 0,
        bestCombo: 0, sharp: false, bossWins: 0, claimed: {}
      };
    }
    const d = state.days[k];
    d.claimed = d.claimed || {};
    return d;
  }

  /* ---------- levels, mastery, stats ---------- */
  function threshold(level) { return 50 * (level - 1) * level; }
  function levelInfo(xp) {
    let level = 1;
    while (threshold(level + 1) <= xp) level++;
    const floor = threshold(level);
    const next = threshold(level + 1);
    return {
      level: level,
      title: rankTitle(level),
      into: xp - floor,
      span: next - floor,
      pct: Math.min(100, Math.round(((xp - floor) / (next - floor)) * 100)),
      nextAt: next
    };
  }
  function rankTitle(level) {
    const titles = ["Curious", "Starter", "Builder", "Achiever", "Scholar", "Strategist", "Master", "Legend"];
    return titles[Math.min(titles.length - 1, Math.max(0, level - 1))];
  }

  function topicStats(state, topicKey) {
    return state.topics[topicKey] || { seen: 0, correct: 0, sessions: 0, best: 0, lastPlayed: 0 };
  }
  function masteryForTopic(state, topic) {
    const st = state.topics[topic.key];
    if (!st || !st.seen) return 0;
    const accuracy = st.correct / st.seen;
    const coverage = Math.min(1, st.seen / 15);
    return Math.min(100, Math.round((accuracy * 0.65 + coverage * 0.35) * 100));
  }
  function topicStatus(state, topic) {
    const st = state.topics[topic.key];
    if (!st || !st.seen) return "new";
    return masteryForTopic(state, topic) >= 80 ? "mastered" : "building";
  }
  function subjectStats(state, year, subjectId) {
    const topics = BANK.getTopics(year, subjectId);
    let masterySum = 0, started = 0, mastered = 0, seen = 0, correct = 0, questions = 0;
    topics.forEach(function (t) {
      const st = state.topics[t.key];
      const m = masteryForTopic(state, t);
      masterySum += m;
      if (st && st.seen) { started++; seen += st.seen; correct += st.correct; }
      if (st && st.seen && m >= 80) mastered++;
      questions += t.count;
    });
    return {
      topics: topics.length, questions: questions, started: started, mastered: mastered,
      seen: seen, correct: correct, accuracy: seen ? Math.round((correct / seen) * 100) : 0,
      mastery: topics.length ? Math.round(masterySum / topics.length) : 0
    };
  }
  function overallStats(state) {
    const topics = Object.values(state.topics);
    const started = topics.filter(function (t) { return t && t.seen > 0; });
    const mastered = BANK.topics.filter(function (t) { return topicStatus(state, t) === "mastered"; }).length;
    const seen = started.reduce(function (a, t) { return a + t.seen; }, 0);
    const correct = started.reduce(function (a, t) { return a + t.correct; }, 0);
    const subjectSet = new Set(Object.keys(state.topics).filter(function (k) { return state.topics[k] && state.topics[k].seen > 0; }).map(function (k) { return k.split(":")[0]; }));
    return {
      startedTopics: started.length,
      masteredTopics: mastered,
      seenAnswers: seen,
      accuracy: seen ? Math.round((correct / seen) * 100) : 0,
      subjectsTried: subjectSet.size
    };
  }
  function last7(state) {
    return lastNDays(7).map(function (key) {
      const d = state.days[key];
      return { key: key, xp: d ? d.xp : 0, sessions: d ? d.sessions : 0 };
    });
  }
  function weeklyXp(state) {
    return last7(state).reduce(function (a, d) { return a + d.xp; }, 0);
  }
  function dailyGoal(state) {
    const d = getDaily(state);
    const goal = 50;
    return { xp: d.xp, goal: goal, pct: Math.min(100, Math.round((d.xp / goal) * 100)) };
  }

  /* ---------- quests & badges ---------- */
  function questProgress(state, quest) {
    const d = getDaily(state);
    let value = 0;
    if (quest.metric === "questions") value = d.questions;
    else if (quest.metric === "combo") value = d.bestCombo;
    else if (quest.metric === "sharp") value = d.sharp ? 1 : 0;
    else if (quest.metric === "boss") value = d.bossWins;
    const capped = Math.min(quest.target, value);
    return { value: capped, raw: value, target: quest.target, done: value >= quest.target, claimed: !!d.claimed[quest.id] };
  }
  function claimQuest(state, questId) {
    const quest = DATA.quests.find(function (q) { return q.id === questId; });
    if (!quest) return null;
    const p = questProgress(state, quest);
    if (!p.done || p.claimed) return null;
    const d = getDaily(state);
    d.claimed[quest.id] = true;
    d.coins += quest.coins;
    state.coins += quest.coins;
    state.coinsEarned += quest.coins;
    saveState(state);
    return quest;
  }
  function checkBadges(state, ctx) {
    const earned = new Set(state.badges.map(function (b) { return typeof b === "string" ? b : b.id; }));
    const unlocked = [];
    DATA.badges.forEach(function (b) {
      if (earned.has(b.id)) return;
      let ok = false;
      if (b.id === "first-steps") ok = state.totals.sessions >= 1;
      else if (b.id === "hot-streak") ok = state.streak.best >= 3;
      else if (b.id === "sharp-shooter") ok = ctx.accuracy >= 90 && ctx.total >= 8 && (ctx.mode !== "exam" || ctx.allAnswered);
      else if (b.id === "boss-slayer") ok = ctx.mode === "boss" && ctx.bossWon;
      else if (b.id === "century") ok = state.totals.answered >= 100;
      else if (b.id === "explorer") ok = overallStats(state).subjectsTried >= 3;
      else if (b.id === "flawless") ok = ctx.perfect && ["sprint", "boss", "exam"].includes(ctx.mode) && ctx.total >= 8;
      else if (b.id === "coin-collector") ok = state.coinsEarned >= 1000;
      if (ok) unlocked.push(b);
    });
    return unlocked;
  }

  /* ---------- question selection ---------- */
  function questionWeight(state, q) {
    const s = state.qStats[q.id];
    if (!s || !s.s) return 0; /* unseen first */
    return 1 + (s.w || 0) * 2 - (s.c || 0) * 0.15;
  }
  function pickQuestions(state, pool, count) {
    const ranked = pool.slice().sort(function (a, b) {
      const wa = questionWeight(state, a), wb = questionWeight(state, b);
      if (wa !== wb) return wa - wb;
      return Math.random() - 0.5;
    });
    const unseen = shuffle(ranked.filter(function (q) { return !state.qStats[q.id] || !state.qStats[q.id].s; }));
    const seen = ranked.filter(function (q) { return state.qStats[q.id] && state.qStats[q.id].s; }).slice(0, Math.max(0, count));
    const ordered = shuffle(unseen).concat(seen);
    const picked = ordered.slice(0, count);
    if (picked.length >= count) return shuffle(picked);
    const rest = shuffle(pool.filter(function (q) { return !picked.includes(q); }));
    return shuffle(picked.concat(rest.slice(0, count - picked.length)));
  }
  function weakestQuestions(state, pool, n) {
    return pool.slice().sort(function (a, b) {
      const sa = state.qStats[a.id] || { s: 0, c: 0, w: 0 };
      const sb = state.qStats[b.id] || { s: 0, c: 0, w: 0 };
      const wa = sa.s ? (sa.w + 0.5) / (sa.s + 1) : 0.55;
      const wb = sb.s ? (sb.w + 0.5) / (sb.s + 1) : 0.55;
      return wb - wa || Math.random() - 0.5;
    }).slice(0, n);
  }

  function buildSmartPool(state, year, subjectId) {
    const subjectIds = subjectId && BANK.subjects[subjectId] ? [subjectId] : BANK.subjectOrder.slice();
    const entries = [];
    subjectIds.forEach(function (sid) {
      BANK.getTopics(year, sid).forEach(function (t) {
        const st = state.topics[t.key];
        let priority;
        if (!st || !st.seen) priority = 46 + Math.random() * 10;
        else priority = 100 - masteryForTopic(state, t) + Math.random() * 6;
        entries.push({ topic: t, priority: priority });
      });
    });
    entries.sort(function (a, b) { return b.priority - a.priority; });
    const chosenTopics = entries.slice(0, subjectId ? 5 : 7);
    const pool = [];
    const used = new Set();
    chosenTopics.forEach(function (entry, i) {
      const want = subjectId ? (i < 2 ? 3 : 2) : 2;
      const picks = weakestQuestions(state, entry.topic.questions, want + 1);
      let added = 0;
      picks.forEach(function (q) {
        if (added < want && !used.has(q.id)) { used.add(q.id); pool.push(q); added++; }
      });
    });
    /* Top up to 12 from other questions in the chosen topics. */
    if (pool.length < 12) {
      const all = chosenTopics.flatMap(function (e) { return e.topic.questions; });
      shuffle(all).some(function (q) {
        if (pool.length >= 12) return true;
        if (!used.has(q.id)) { used.add(q.id); pool.push(q); }
        return false;
      });
    }
    return shuffle(pool).slice(0, 12);
  }

  function startConfig(state, opts) {
    const mode = MODES[opts.mode] || MODES.sprint;
    if (opts.smart) {
      const scopeSubject = opts.subject && opts.subject !== "all" ? opts.subject : null;
      const pool = buildSmartPool(state, opts.year, scopeSubject);
      const subjectName = scopeSubject ? BANK.subjects[scopeSubject].name : "All subjects";
      const theme = scopeSubject ? (BANK.subjects[scopeSubject].theme || "lime") : "lime";
      return {
        questions: pool, mode: mode,
        meta: {
          smart: true, year: opts.year, subject: scopeSubject || "all", subjectName: subjectName,
          topicId: null, topicName: "Smart Practice", unit: "Smart mix", name: "Smart Practice mix",
          blurb: "A 12-question mix chosen from your weakest and least-practised topics.",
          key: "smart:" + opts.year + ":" + (scopeSubject || "all"), theme: theme, icon: scopeSubject ? BANK.subjects[scopeSubject].icon : "sparkles",
          title: "Smart Practice · " + subjectName
        }
      };
    }
    const topic = BANK.getTopic(opts.year, opts.subject, opts.topicId);
    if (!topic) return null;
    let questions;
    if (mode.id === "blitz") {
      const shuffled = shuffle(topic.questions);
      questions = [];
      for (let i = 0; i < 80; i++) questions.push(shuffled[i % shuffled.length]);
    } else {
      questions = pickQuestions(state, topic.questions, mode.count);
    }
    return {
      questions: questions, mode: mode,
      meta: {
        smart: false, year: topic.year, subject: topic.subject, subjectName: topic.subjectName,
        topicId: topic.id, topicName: topic.name, unit: topic.unit, name: topic.name,
        blurb: topic.blurb, key: topic.key, theme: BANK.subjects[topic.subject].theme || "lime",
        icon: BANK.subjects[topic.subject].icon || "book", title: topic.name
      }
    };
  }

  /* ---------- answer grading ---------- */
  function normText(value) {
    return String(value == null ? "" : value)
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.!?]+$/g, "")
      .trim();
  }
  function normTight(value) {
    return normText(value).replace(/\s*([-/])\s*/g, "$1").replace(/\s*'\s*/g, "'");
  }
  function parseNumeric(value) {
    let s = String(value == null ? "" : value).trim().replace(/[£$€]/g, "").replace(/,/g, "").replace(/−/g, "-").replace(/\s+/g, "");
    /* Accept scientific notation such as 3.2e5, 3.2 × 10^5 or 3.2 × 10⁵. */
    s = s.replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (_, sup) {
      return "10^" + sup.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (ch) { return String("⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(ch)); });
    });
    s = s.replace(/[×x*]10\^?\(?([+-]?\d+)\)?/i, "e$1");
    const m = s.match(/^(-?\d+(?:\.\d+)?)(?:e([+-]?\d+))?([a-zA-Zµμ°%]+(?:\/[a-zA-Z]+)?[²³]?)?$/i);
    if (!m) return NaN;
    const num = Number(m[1] + (m[2] !== undefined ? "e" + m[2] : ""));
    return Number.isFinite(num) ? num : NaN;
  }
  function isResponseEmpty(q, response) {
    if (q.type === "mcq") return typeof response !== "number" || response < 0;
    return response === null || response === undefined || String(response).trim() === "";
  }
  function gradeQuestion(q, response) {
    if (isResponseEmpty(q, response)) return false;
    if (q.type === "mcq") return response === q.correct;
    const givenTight = normTight(response);
    const accept = q.accept && q.accept.length ? q.accept : [q.answer];
    if (accept.some(function (a) { return normTight(a) === givenTight; })) return true;
    if (q.numeric) {
      const parsed = parseNumeric(response);
      const target = Number(q.answer);
      if (Number.isFinite(parsed) && Number.isFinite(target)) {
        return Math.abs(parsed - target) <= (q.tolerance || 0.0001) + 1e-9;
      }
    }
    return false;
  }
  function answerText(q, response) {
    if (q.type === "mcq") {
      return typeof response === "number" && q.options[response] != null ? q.options[response] : "";
    }
    return response == null ? "" : String(response);
  }
  function correctAnswerText(q) {
    if (q.type === "mcq") return q.options[q.correct];
    return q.answer;
  }

  /* ---------- finishing a session ---------- */
  function touchStreak(state) {
    const today = todayKey();
    if (state.streak.lastDay === today) return;
    if (state.streak.lastDay === addDays(today, -1)) state.streak.count += 1;
    else state.streak.count = 1;
    state.streak.lastDay = today;
    state.streak.best = Math.max(state.streak.best || 0, state.streak.count);
  }

  function finishSession(state, payload) {
    const meta = payload.meta;
    const mode = payload.mode;
    const answers = payload.answers || [];
    const total = answers.length;
    /* A Boss timeout uses a life, so it counts as an answered miss. */
    const answeredItems = answers.filter(function (a) { return a.timedOut || !isResponseEmpty(a.q, a.response); });
    const answered = answeredItems.length;
    const correct = answers.filter(function (a) { return a.correct; }).length;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    const allAnswered = total > 0 && answered === total;
    const durationSec = Math.max(0, Math.round(payload.durationSec || 0));
    const bossWon = mode.id === "boss" && !!payload.bossWon;
    /* "Completed" means the run earns its completion bonus and XP bonus:
       - Boss: only a win. A loss never pays the win or XP bonus.
       - Exam: every question answered. Blank or partial papers pay no bonus.
       - Sprint: all 10 questions answered. Blitz has no bonus. */
    let completed = false;
    if (mode.id === "boss") completed = bossWon;
    else if (mode.id === "exam") completed = allAnswered;
    else if (mode.id === "sprint") completed = total >= mode.count && allAnswered;
    const counted = answered > 0;

    const baseCoins = correct * mode.coinsPerCorrect;
    let bonusCoins = 0;
    const bonusLines = [];
    if (mode.id === "boss") {
      if (bossWon) { bonusCoins += mode.winBonus; bonusLines.push({ label: "Boss defeated", value: mode.winBonus }); }
    } else if (completed && mode.completeBonus > 0) {
      bonusCoins += mode.completeBonus;
      bonusLines.push({ label: mode.id === "exam" ? "Paper finished" : "Session complete", value: mode.completeBonus });
    }
    const anyHint = answers.some(function (a) { return a.usedHint; });
    /* A flawless bonus needs a finished run: a win for Boss, all answers for Sprint and Exam. */
    const perfect = allAnswered && correct === total && !anyHint && (mode.id === "boss" ? bossWon : completed);
    let perfectBonus = 0;
    if (perfect && mode.perfectBonus > 0) {
      perfectBonus = mode.perfectBonus;
      bonusLines.push({ label: "Flawless bonus", value: perfectBonus });
    }
    const xpEarned = correct * mode.xpPerCorrect + (completed ? mode.xpBonus : 0);
    const coinsEarned = baseCoins + bonusCoins + perfectBonus;

    state.xp += xpEarned;
    state.coins += coinsEarned;
    state.coinsEarned += coinsEarned;
    state.totals.answered += answered;
    state.totals.correct += correct;
    if (counted) state.totals.sessions += 1;
    if (bossWon) state.totals.bossWins += 1;

    const day = getDaily(state);
    day.questions += answered;
    day.correct += correct;
    day.xp += xpEarned;
    day.coins += coinsEarned;
    if (counted) day.sessions += 1;
    day.bestCombo = Math.max(day.bestCombo || 0, payload.bestCombo || 0);
    if (answered >= 5 && accuracy >= 80 && (mode.id !== "exam" || allAnswered)) day.sharp = true;
    if (bossWon) day.bossWins += 1;
    if (counted) touchStreak(state);

    /* Per-topic stats (grouped so Smart Practice updates every topic it touched).
       Unanswered questions are skipped so they never count as seen or wrong. */
    const groups = {};
    answeredItems.forEach(function (a) {
      const k = a.q.subject + ":" + a.q.year + ":" + a.q.topicId;
      if (!groups[k]) groups[k] = { seen: 0, correct: 0 };
      groups[k].seen += 1;
      if (a.correct) groups[k].correct += 1;
      const qs = state.qStats[a.q.id] || { s: 0, c: 0, w: 0, last: 0 };
      qs.s += 1;
      if (a.correct) qs.c += 1; else qs.w += 1;
      qs.last = Date.now();
      state.qStats[a.q.id] = qs;
    });
    Object.keys(groups).forEach(function (k) {
      const g = groups[k];
      const t = state.topics[k] || { seen: 0, correct: 0, sessions: 0, best: 0, lastPlayed: 0 };
      t.seen += g.seen;
      t.correct += g.correct;
      t.sessions = (t.sessions || 0) + 1;
      t.best = Math.max(t.best || 0, Math.round((g.correct / g.seen) * 100));
      t.lastPlayed = Date.now();
      state.topics[k] = t;
    });

    if (!meta.smart && counted) {
      state.lastTopic = { year: meta.year, subject: meta.subject, topicId: meta.topicId };
    }

    const newBadges = checkBadges(state, {
      mode: mode.id, accuracy: accuracy, total: answered, bossWon: bossWon, perfect: perfect,
      allAnswered: allAnswered
    });
    newBadges.forEach(function (b) { state.badges.push(b.id); });

    const record = {
      id: "s" + Date.now(),
      ts: Date.now(),
      date: todayKey(),
      topicKey: meta.smart ? null : meta.key,
      name: meta.smart ? "Smart Practice" : meta.name,
      subject: meta.subject,
      subjectName: meta.subjectName,
      year: meta.year,
      mode: mode.id,
      correct: correct,
      total: total,
      answered: answered,
      accuracy: accuracy,
      xp: xpEarned,
      coins: coinsEarned,
      durationSec: durationSec,
      bossWon: bossWon
    };
    if (counted) {
      state.sessions.unshift(record);
      state.sessions = state.sessions.slice(0, 40);
    }

    const level = levelInfo(state.xp);
    saveState(state);

    return {
      accuracy: accuracy, correct: correct, total: total, answered: answered,
      xpEarned: xpEarned, coinsEarned: coinsEarned, baseCoins: baseCoins,
      bonusCoins: bonusCoins, perfectBonus: perfectBonus, bonusLines: bonusLines,
      perfect: perfect, bossWon: bossWon, newBadges: newBadges, bestCombo: payload.bestCombo || 0,
      durationSec: durationSec, level: level, record: record
    };
  }

  /* ---------- rewards ---------- */
  function nextReward(state) {
    const sorted = DATA.rewards.slice().sort(function (a, b) { return a.cost - b.cost; });
    return sorted.find(function (r) { return r.cost > state.coins; }) || sorted[sorted.length - 1];
  }
  function voucherCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    const arr = new Uint32Array(8);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr);
    else for (let i = 0; i < 8; i++) arr[i] = Math.floor(Math.random() * 1e9);
    for (let i = 0; i < 8; i++) {
      out += chars[arr[i] % chars.length];
      if (i === 3) out += "-";
    }
    return "RV-" + out;
  }
  function redeemReward(state, reward) {
    if (!reward || state.coins < reward.cost) return null;
    const partial = voucherCode();
    state.coins -= reward.cost;
    state.coinsSpent += reward.cost;
    const entry = {
      id: "r" + Date.now(),
      rewardId: reward.id, brand: reward.brand, title: reward.title, mark: reward.mark,
      bg: reward.bg, fg: reward.fg, cost: reward.cost, code: partial,
      date: todayKey(), ts: Date.now(), status: "preview"
    };
    state.redemptions.unshift(entry);
    state.redemptions = state.redemptions.slice(0, 30);
    saveState(state);
    return entry;
  }

  /* ---------- sample weekly league ---------- */
  const RIVALS = [
    ["Maya R.", "#FFD05B"], ["Zain A.", "#93D7F5"], ["Chloe T.", "#FFAFC5"],
    ["Ibrahim K.", "#C8F65A"], ["Sofia M.", "#C5B3FF"], ["Noah P.", "#8FE3C0"],
    ["Aisha B.", "#FF7A59"], ["Leo W.", "#FFD05B"], ["Priya S.", "#93D7F5"]
  ];
  function league(state) {
    const wk = weekKey();
    const rand = seeded("revora-league|" + wk);
    const rows = RIVALS.map(function (r, i) {
      const base = 700 - i * 55;
      return {
        id: "rival-" + i, name: r[0], color: r[1],
        initials: r[0].split(" ").map(function (w) { return w[0]; }).join(""),
        xp: Math.max(30, Math.round(base + (rand() - 0.5) * 220)), me: false
      };
    });
    const name = state.profile.name ? state.profile.name : "You";
    rows.push({
      id: "me", name: name, color: "#C8F65A",
      initials: name.slice(0, 2).toUpperCase(), xp: weeklyXp(state), me: true
    });
    rows.sort(function (a, b) { return b.xp - a.xp || (a.me ? -1 : 1); });
    rows.forEach(function (r, i) { r.rank = i + 1; });
    return rows;
  }

  window.RevoraState = {
    KEY, YEARS, YEAR_INFO, THEMES, MODES,
    dateKey, fromKey, addDays, todayKey, lastNDays, weekKey, prettyDate, todayLabel, greeting,
    defaultState, loadState, saveState, hydrate, getDaily,
    threshold, levelInfo, rankTitle,
    topicStats, masteryForTopic, topicStatus, subjectStats, overallStats, last7, weeklyXp, dailyGoal,
    questProgress, claimQuest, checkBadges,
    pickQuestions, buildSmartPool, startConfig,
    normText, normTight, parseNumeric, isResponseEmpty, gradeQuestion, answerText, correctAnswerText,
    finishSession, nextReward, voucherCode, redeemReward, league
  };
})();
