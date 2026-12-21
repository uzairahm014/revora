/* Revora Revision Guides: key facts, quick checks, printable revision sheets and a full key-term glossary for every topic. */
(function () {
  "use strict";

  const Plus = window.RevoraPlus;
  if (!Plus) return;

  const KEY = "revora_guides_v1";
  const DEFAULT_COUNT = 6;
  const GLOSS_LIMIT = 60;
  const TABS = [
    { id: "guide", label: "Topic guides", icon: "bookOpen" },
    { id: "glossary", label: "Key-term glossary", icon: "search" }
  ];
  const PLAY_MODES = [
    { id: "sprint", label: "Sprint", detail: "10 questions", icon: "bolt" },
    { id: "boss", label: "Boss Battle", detail: "Up to 12 questions", icon: "target" },
    { id: "exam", label: "Exam Paper", detail: "20 questions, 15 minutes", icon: "clipboard" },
    { id: "smart", label: "Smart Practice", detail: "12-question subject mix", icon: "sparkles" }
  ];

  function UI() { return window.RevoraUI; }
  function Bank() { return window.RevoraBank; }
  function S() { return window.RevoraState; }
  function App() { return window.RevoraApp; }
  function esc(v) { const U = UI(); return U && U.esc ? U.esc(v) : String(v == null ? "" : v); }
  function icon(n, s) { const U = UI(); return U && U.icon ? U.icon(n, s || 18, "") : ""; }
  function toast(msg, opts) { const U = UI(); if (U && U.toast) U.toast(msg, opts || { icon: "info" }); }

  /* =====================================================================
     STORAGE
     ===================================================================== */
  let memory = null;

  function defaultStore() {
    return { year: 7, subject: "", topicId: "", tab: "guide", seed: 0 };
  }
  function sanitizeStore(raw) {
    const out = defaultStore();
    if (!raw || typeof raw !== "object") return out;
    const y = Number(raw.year);
    out.year = [7, 8, 9, 10, 11].indexOf(y) >= 0 ? y : 7;
    out.subject = typeof raw.subject === "string" ? raw.subject.slice(0, 40) : "";
    out.topicId = typeof raw.topicId === "string" ? raw.topicId.slice(0, 80) : "";
    out.tab = raw.tab === "glossary" ? "glossary" : "guide";
    out.seed = Math.max(0, Math.round(Number(raw.seed) || 0)) % 100000;
    return out;
  }
  function loadStore() {
    let raw = null;
    try {
      if (typeof localStorage !== "undefined") {
        const s = localStorage.getItem(KEY);
        if (s) raw = JSON.parse(s);
      }
    } catch (e) { raw = null; }
    if (raw) memory = sanitizeStore(raw);
    else if (!memory) memory = defaultStore();
    return memory;
  }
  function saveStore(store) {
    memory = sanitizeStore(store);
    try { if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* in-memory only */ }
    return memory;
  }
  function clearStore() {
    memory = defaultStore();
    try { if (typeof localStorage !== "undefined") localStorage.removeItem(KEY); } catch (e) { /* noop */ }
  }

  /* ---------- module view state ---------- */
  let showAnswers = false;
  let glossQuery = "";
  let glossSubject = "";

  /* =====================================================================
     DATA (read from the real question bank)
     ===================================================================== */
  let glossCache = null;

  function rawSubjects() {
    const bank = Bank();
    if (!bank || !bank.subjects || !Array.isArray(bank.subjectOrder)) return [];
    return bank.subjectOrder.map(function (sid) { return bank.subjects[sid]; }).filter(Boolean);
  }
  function rawTopicsOf(subject) {
    return subject && Array.isArray(subject.topics) ? subject.topics.filter(function (t) { return t && t.id && t.name; }) : [];
  }
  function rawTopic(year, subjectId, topicId) {
    const bank = Bank();
    if (!bank || !bank.subjects || !bank.subjects[subjectId]) return null;
    const list = rawTopicsOf(bank.subjects[subjectId]);
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === topicId && Number(list[i].year) === Number(year)) return list[i];
    }
    return null;
  }
  function factsFor(year, subjectId, topicId) {
    const t = rawTopic(year, subjectId, topicId);
    if (!t || !Array.isArray(t.facts)) return [];
    const out = [];
    t.facts.forEach(function (pair) {
      if (!Array.isArray(pair) || pair.length < 2) return;
      const term = String(pair[0] == null ? "" : pair[0]).trim();
      const detail = String(pair[1] == null ? "" : pair[1]).trim();
      if (term && detail) out.push({ term: term, detail: detail });
    });
    return out;
  }
  function topicsFor(year, subjectId) {
    const bank = Bank();
    if (!bank || typeof bank.getTopics !== "function") return [];
    return bank.getTopics(Number(year), subjectId) || [];
  }
  function subjectsFor(year) {
    return rawSubjects().filter(function (s) { return topicsFor(year, s.id).length > 0; });
  }
  function normaliseSelection(store) {
    const out = sanitizeStore(store);
    const subs = subjectsFor(out.year);
    if (!subs.length) return out;
    const sub = subs.find(function (s) { return s.id === out.subject; });
    if (!sub) out.subject = subs[0].id;
    const topics = topicsFor(out.year, out.subject);
    const topic = topics.find(function (t) { return t.id === out.topicId; });
    if (!topic && topics.length) out.topicId = topics[0].id;
    return out;
  }
  function guideKey(year, subjectId, topicId) {
    return subjectId + ":" + Number(year) + ":" + topicId;
  }
  function parseGuideKey(key) {
    const parts = String(key == null ? "" : key).split(":");
    const year = Number(parts[1]);
    if (parts.length !== 3 || !parts[0] || !parts[2] || [7, 8, 9, 10, 11].indexOf(year) < 0) return null;
    return { subject: parts[0], year: year, topicId: parts[2] };
  }
  function glossaryEntries() {
    if (glossCache) return glossCache;
    const out = [];
    rawSubjects().forEach(function (sub) {
      rawTopicsOf(sub).forEach(function (t) {
        const year = Number(t.year);
        factsFor(year, sub.id, t.id).forEach(function (f) {
          out.push({
            term: f.term, detail: f.detail,
            subject: sub.id, subjectName: sub.name, year: year,
            topicId: t.id, topicName: t.name, key: guideKey(year, sub.id, t.id)
          });
        });
      });
    });
    glossCache = out;
    return out;
  }
  let uniqueCountCache = null;
  function uniqueTermCount() {
    if (uniqueCountCache != null) return uniqueCountCache;
    const seen = new Set();
    glossaryEntries().forEach(function (e) { seen.add(e.term.toLowerCase() + "|" + e.detail.toLowerCase()); });
    uniqueCountCache = seen.size;
    return uniqueCountCache;
  }
  function filterGlossary(query, subjectId, limit) {
    const q = String(query == null ? "" : query).toLowerCase().replace(/\s+/g, " ").trim();
    const sub = String(subjectId || "");
    const lim = Math.max(1, Math.min(Number(limit) || GLOSS_LIMIT, 300));
    let list = glossaryEntries();
    if (sub) list = list.filter(function (e) { return e.subject === sub; });
    if (q) {
      const words = q.split(" ").filter(Boolean);
      list = list.filter(function (e) {
        const hay = (e.term + " " + e.detail).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      list = list.map(function (e, i) {
        const tl = e.term.toLowerCase();
        const rank = tl.indexOf(q) === 0 ? 0 : (tl.indexOf(q) >= 0 ? 1 : 2);
        return { e: e, rank: rank, i: i };
      }).sort(function (a, b) { return (a.rank - b.rank) || (a.i - b.i); }).map(function (x) { return x.e; });
    } else {
      list = list.slice().sort(function (a, b) {
        return a.term.toLowerCase().localeCompare(b.term.toLowerCase()) || a.subject.localeCompare(b.subject) || a.year - b.year;
      });
    }
    /* Remove exact repeats, e.g. the same fact listed in two topics. */
    const seen = new Set();
    const unique = [];
    list.forEach(function (e) {
      const k = e.term.toLowerCase() + "|" + e.detail.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      unique.push(e);
    });
    return { total: unique.length, items: unique.slice(0, lim), limited: unique.length > lim };
  }

  /* ---------- seeded quick check ---------- */
  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function seeded(seedStr) {
    let a = hashStr(String(seedStr));
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleWith(rng, list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function pickQuickCheck(year, subjectId, topicId, seed, count) {
    const bank = Bank();
    const topic = bank && typeof bank.getTopic === "function" ? bank.getTopic(Number(year), subjectId, topicId) : null;
    if (!topic || !Array.isArray(topic.questions) || !topic.questions.length) return [];
    const asked = count == null ? DEFAULT_COUNT : Math.round(Number(count));
    const n = Math.max(1, Math.min(Number.isFinite(asked) ? asked : DEFAULT_COUNT, 12, topic.questions.length));
    const rng = seeded("gd|" + subjectId + "|" + Number(year) + "|" + topicId + "|" + (Number(seed) || 0));
    const input = shuffleWith(rng, topic.questions.filter(function (q) { return q && q.type === "input"; }));
    const mcq = shuffleWith(rng, topic.questions.filter(function (q) { return q && q.type !== "input"; }));
    const maxInput = Math.min(n, Math.max(1, Math.floor(n / 3)));
    const takeInput = input.slice(0, maxInput);
    const merged = takeInput.concat(mcq.slice(0, n - takeInput.length));
    if (merged.length < n) input.slice(takeInput.length).forEach(function (q) { if (merged.length < n) merged.push(q); });
    return shuffleWith(rng, merged);
  }
  function answerFor(q) {
    if (!q) return "";
    const st = S();
    if (st && typeof st.correctAnswerText === "function") {
      const a = st.correctAnswerText(q);
      if (a != null && a !== "") return String(a);
    }
    if (q.type === "mcq" && Array.isArray(q.options) && Number.isInteger(q.correct)) return String(q.options[q.correct] == null ? "" : q.options[q.correct]);
    return String(q.answer == null ? "" : q.answer);
  }

  /* =====================================================================
     PRINTABLE REVISION SHEET
     ===================================================================== */
  function sheetHTML(year, subjectId, topicId, opts) {
    const o = opts || {};
    const bank = Bank();
    const sub = rawSubjects().find(function (s) { return s.id === subjectId; });
    const topic = bank && typeof bank.getTopic === "function" ? bank.getTopic(Number(year), subjectId, topicId) : null;
    const raw = rawTopic(year, subjectId, topicId);
    if (!sub || !topic || !raw) return "";
    const facts = factsFor(year, subjectId, topicId);
    if (!facts.length) return "";
    const qs = pickQuickCheck(year, subjectId, topicId, o.seed || 0, o.count || DEFAULT_COUNT);
    const includeKey = o.includeKey !== false;

    const factsHTML = facts.map(function (f) {
      return '<li><strong>' + esc(f.term) + '</strong> — ' + esc(f.detail) + "</li>";
    }).join("");

    const qsHTML = qs.map(function (q, i) {
      let body = '<div class="gd-sheet-q"><span class="gd-sheet-qn">' + (i + 1) + '.</span><span>' + esc(q.q) + "</span></div>";
      if (q.type === "mcq" && Array.isArray(q.options)) {
        body += '<div class="gd-sheet-opts">' + q.options.map(function (op, j) {
          return '<div><span class="gd-sheet-opt-l">' + String.fromCharCode(65 + j) + ")</span> " + esc(op) + "</div>";
        }).join("") + "</div>";
      } else {
        body += '<div class="gd-sheet-line" aria-hidden="true"></div>';
      }
      return "<li>" + body + "</li>";
    }).join("");

    const keyHTML = includeKey && qs.length
      ? '<section class="gd-sheet-key"><h2>Answers</h2><ol class="gd-sheet-keys">' + qs.map(function (q, i) {
          return "<li><strong>Q" + (i + 1) + ".</strong> " + esc(answerFor(q)) + (q.why ? ' <span class="gd-sheet-why">' + esc(q.why) + "</span>" : "") + "</li>";
        }).join("") + "</ol></section>"
      : "";

    return (
      '<article class="gd-sheet">' +
        '<header class="gd-sheet-head">' +
          '<div class="gd-sheet-brand">Revora Revision Guide</div>' +
          "<h1>" + esc(topic.name) + "</h1>" +
          "<p>" + esc(sub.name) + " · Year " + Number(year) + " · " + facts.length + " key facts · " + qs.length + " quick-check questions</p>" +
          '<div class="gd-sheet-name"><span>Name: ______________________</span><span>Date: ____________</span></div>' +
        "</header>" +
        '<section class="gd-sheet-sec"><h2>Key facts</h2><ol class="gd-sheet-facts">' + factsHTML + "</ol></section>" +
        '<section class="gd-sheet-sec"><h2>Test yourself</h2><ol class="gd-sheet-qs">' + qsHTML + "</ol></section>" +
        keyHTML +
        '<footer class="gd-sheet-foot">Revora original practice questions, built from the Revora question bank. Not an exam board paper. · revora-learn.vercel.app</footer>' +
      "</article>"
    );
  }
  function openPrint(html, title) {
    if (!html) { toast("This topic has no key facts to print yet.", { icon: "info" }); return; }
    const U = UI();
    U.openModal({
      className: "modal-lg gd-print-modal",
      label: "Print preview: " + title,
      html:
        '<div class="gd-print-head"><div><span class="kicker">Print preview</span><h3>' + esc(title) + '</h3><p>Use your browser print dialog. Choose “Save as PDF” to keep a copy.</p></div>' +
          '<div class="gd-print-actions"><button type="button" class="btn btn-primary" data-action="gd-print-run">' + icon("download", 16) + " Print / Save as PDF</button></div></div>" +
        '<div class="gd-print-preview">' + html + "</div>"
    });
  }

  /* =====================================================================
     VIEW: REVISION GUIDES
     ===================================================================== */
  function selectedTopic(store) {
    const bank = Bank();
    return bank && typeof bank.getTopic === "function" ? bank.getTopic(Number(store.year), store.subject, store.topicId) : null;
  }
  function headHTML(store) {
    const totalTopics = rawSubjects().reduce(function (a, s) { return a + rawTopicsOf(s).length; }, 0);
    const terms = uniqueTermCount();
    const to = store.tab === "glossary";
    return (
      '<div class="page-head">' +
        '<div><span class="kicker">Revision guides</span><h1>Revise it. Then check it.</h1>' +
          "<p>Key facts, a quick check and a printable sheet for every topic. Search the key-term glossary for any subject. Built from the Revora question bank.</p></div>" +
        '<div class="head-stat"><span class="head-stat-ic">' + icon("bookOpen", 22) + '</span><div><strong>' + totalTopics + " topic guides</strong><small>" + terms + " key terms in the glossary</small></div></div>" +
      "</div>" +
      '<div class="gd-tabs" role="tablist" aria-label="Revision guide tools">' +
        TABS.map(function (t) {
          const on = (t.id === "glossary") === to;
          return '<button type="button" role="tab" class="gd-tab' + (on ? " is-active" : "") + '" aria-selected="' + (on ? "true" : "false") + '" data-action="gd-tab" data-tab="' + t.id + '">' + icon(t.icon, 16) + " " + esc(t.label) + "</button>";
        }).join("") +
      "</div>"
    );
  }

  function pickerHTML(store) {
    const years = [7, 8, 9, 10, 11];
    const subs = subjectsFor(store.year);
    const topics = topicsFor(store.year, store.subject);
    const sub = rawSubjects().find(function (s) { return s.id === store.subject; });
    return (
      '<div class="gd-picker">' +
        '<label class="gd-field"><span>Year</span><select data-gd-pick="year" aria-label="Choose year">' +
          years.map(function (y) { return '<option value="' + y + '"' + (y === store.year ? " selected" : "") + ">Year " + y + "</option>"; }).join("") +
        "</select></label>" +
        '<label class="gd-field"><span>Subject</span><select data-gd-pick="subject" aria-label="Choose subject">' +
          subs.map(function (s) { return '<option value="' + esc(s.id) + '"' + (s.id === store.subject ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") +
        "</select></label>" +
        '<label class="gd-field gd-field-wide"><span>Topic</span><select data-gd-pick="topic" aria-label="Choose topic">' +
          topics.map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === store.topicId ? " selected" : "") + ">" + esc(t.name) + "</option>"; }).join("") +
        "</select></label>" +
        (sub ? '<div class="gd-picker-meta"><span class="pill">' + esc(sub.name) + '</span><span class="pill">Year ' + store.year + '</span><span class="pill">' + topics.length + " " + (topics.length === 1 ? "topic" : "topics") + "</span></div>" : "") +
      "</div>"
    );
  }

  function questionHTML(q, idx) {
    const opts = q.type === "mcq" && Array.isArray(q.options)
      ? '<ul class="gd-opts">' + q.options.map(function (o, i) {
          return '<li><span class="gd-opt-l">' + String.fromCharCode(65 + i) + "</span><span>" + esc(o) + "</span></li>";
        }).join("") + "</ul>"
      : '<p class="gd-written">Write your answer in your book, then check below.</p>';
    return (
      '<li class="gd-q-item">' +
        '<p class="gd-q"><span class="gd-q-n">' + (idx + 1) + "</span><span>" + esc(q.q) + "</span></p>" + opts +
        '<div class="gd-ans"' + (showAnswers ? "" : " hidden") + '><span class="gd-ans-label">Answer</span><strong>' + esc(answerFor(q)) + "</strong>" +
          (q.why ? "<p><em>Why:</em> " + esc(q.why) + "</p>" : "") +
        "</div>" +
      "</li>"
    );
  }

  function masteryHTML(store) {
    const bank = Bank();
    const meta = bank && typeof bank.getTopic === "function" ? bank.getTopic(Number(store.year), store.subject, store.topicId) : null;
    const st = S();
    let mastery = 0, status = "new", seen = 0, acc = 0;
    try {
      const state = st.loadState();
      if (meta && typeof st.masteryForTopic === "function") mastery = st.masteryForTopic(state, meta);
      if (meta && typeof st.topicStatus === "function") status = st.topicStatus(state, meta);
      const ts = state && state.topics && meta ? state.topics[meta.key] : null;
      if (ts) { seen = ts.seen || 0; acc = ts.seen ? Math.round((ts.correct / ts.seen) * 100) : 0; }
    } catch (e) { /* keep defaults */ }
    const label = status === "mastered" ? "Mastered" : (status === "building" ? "Building" : "New");
    return (
      '<div class="gd-progress">' +
        '<div class="gd-progress-top"><strong>Your progress</strong><span class="pill gd-pill-' + esc(status) + '">' + esc(label) + "</span></div>" +
        '<div class="gd-bar" role="img" aria-label="Topic mastery ' + mastery + ' percent"><span style="width:' + mastery + '%"></span></div>' +
        '<div class="gd-progress-stats"><span><strong>' + mastery + '%</strong> mastery</span><span><strong>' + seen + "</strong> answered</span><span><strong>" + (seen ? acc + "%" : "–") + "</strong> accuracy</span></div>" +
      "</div>"
    );
  }

  function guidePanelHTML(store) {
    const bank = Bank();
    const sub = rawSubjects().find(function (s) { return s.id === store.subject; });
    const meta = selectedTopic(store);
    const topic = rawTopic(store.year, store.subject, store.topicId);
    if (!sub || !meta || !topic) {
      return '<div class="gd-card"><div class="empty-state"><div class="empty-ic">' + icon("bookOpen", 26) + "</div><h3>No guide here yet</h3><p>Choose a year, subject and topic to open its revision guide.</p></div></div>";
    }
    const facts = factsFor(store.year, store.subject, store.topicId);
    const qs = pickQuickCheck(store.year, store.subject, store.topicId, store.seed, DEFAULT_COUNT);
    const blurb = topic.blurb || meta.blurb || "";

    const factsHTML = facts.length
      ? '<ol class="gd-facts">' + facts.map(function (f) {
          return '<li class="gd-fact"><span class="gd-fact-term">' + esc(f.term) + '</span><span class="gd-fact-detail">' + esc(f.detail) + "</span></li>";
        }).join("") + "</ol>"
      : '<p class="gd-note">This topic has practice questions but no written key facts yet. Use the quick check or start a practice session.</p>';

    const qsHTML = qs.length
      ? '<ol class="gd-qs">' + qs.map(questionHTML).join("") + "</ol>"
      : '<p class="gd-note">No questions are available for this topic.</p>';

    const playHTML = PLAY_MODES.map(function (m) {
      return '<button type="button" class="gd-play-btn" data-action="gd-play" data-mode="' + m.id + '">' +
        '<span class="gd-play-ic">' + icon(m.icon, 17) + '</span><span class="gd-play-text"><strong>' + esc(m.label) + "</strong><small>" + esc(m.detail) + "</small></span>" + icon("arrow-right", 14) +
      "</button>";
    }).join("");

    return (
      pickerHTML(store) +
      '<div class="gd-grid">' +
        '<div class="gd-main">' +
          '<article class="gd-card gd-guide-card" id="gd-guide-card">' +
            '<header class="gd-guide-head">' +
              '<div class="gd-pills"><span class="pill gd-pill-subject">' + esc(sub.name) + '</span><span class="pill">Year ' + store.year + '</span>' + (topic.unit ? '<span class="pill">' + esc(topic.unit) + "</span>" : "") + "</div>" +
              "<h2>" + esc(meta.name) + "</h2>" +
              (blurb ? "<p>" + esc(blurb) + "</p>" : "") +
            "</header>" +
            '<section class="gd-section" aria-label="Key facts">' +
              '<div class="gd-sec-head"><h3>Key facts</h3><span class="gd-count">' + facts.length + " " + (facts.length === 1 ? "fact" : "facts") + "</span></div>" +
              factsHTML +
            "</section>" +
            '<section class="gd-section" aria-label="Quick check">' +
              '<div class="gd-sec-head"><h3>Quick check</h3><div class="gd-sec-tools">' +
                '<button type="button" class="btn btn-ghost btn-sm gd-toggle" data-action="gd-toggle-ans" aria-pressed="' + (showAnswers ? "true" : "false") + '">' + icon(showAnswers ? "check" : "info", 14) + ' <span class="gd-toggle-label">' + (showAnswers ? "Hide answers" : "Show answers") + "</span></button>" +
                '<button type="button" class="btn btn-ghost btn-sm" data-action="gd-shuffle" title="Pick a different set of questions">' + icon("shuffle", 14) + " Shuffle</button>" +
              "</div></div>" +
              qsHTML +
            "</section>" +
          "</article>" +
        "</div>" +
        '<aside class="gd-side">' +
          '<div class="gd-card gd-side-card">' +
            masteryHTML(store) +
          "</div>" +
          '<div class="gd-card gd-side-card">' +
            '<div class="gd-sec-head"><h3>Practise this topic</h3></div>' +
            '<div class="gd-play-list">' + playHTML + "</div>" +
            '<p class="gd-note">Sprint and Exam Paper use this topic. Smart Practice mixes weaker topics in this subject.</p>' +
          "</div>" +
          '<div class="gd-card gd-side-card gd-keep-card">' +
            '<div class="gd-sec-head"><h3>Print and keep</h3></div>' +
            "<p>Print this guide as a revision sheet with key facts, a quick check and an answer key.</p>" +
            '<button type="button" class="btn btn-primary btn-block" data-action="gd-print">' + icon("download", 16) + " Print revision sheet</button>" +
          "</div>" +
        "</aside>" +
      "</div>"
    );
  }

  function glossResultsHTML() {
    const res = filterGlossary(glossQuery, glossSubject, GLOSS_LIMIT);
    const q = glossQuery.trim();
    if (!res.items.length) {
      return '<div class="empty-state"><div class="empty-ic">' + icon("search", 26) + "</div><h3>No key terms match</h3><p>Try a shorter word, check the spelling, or choose All subjects.</p>" +
        '<button type="button" class="btn btn-outline btn-sm" data-action="gd-gloss-clear">Clear search</button></div>';
    }
    let line;
    if (q) line = "Showing the first " + res.items.length + " of " + res.total + " " + (res.total === 1 ? "term that matches" : "terms that match") + " “" + esc(q) + "”.";
    else line = "Showing the first " + res.items.length + " of " + res.total + " key terms.";
    return (
      '<p class="gd-gloss-count" role="status">' + line + (res.limited ? " Type more letters to narrow the list." : "") + "</p>" +
      '<ul class="gd-gloss-list">' + res.items.map(function (e) {
        return (
          '<li class="gd-gloss-item">' +
            '<div class="gd-gloss-main"><strong>' + esc(e.term) + "</strong><p>" + esc(e.detail) + "</p>" +
              '<span class="gd-gloss-meta">' + esc(e.subjectName) + " · Year " + e.year + " · " + esc(e.topicName) + "</span></div>" +
            '<button type="button" class="btn btn-outline btn-sm gd-gloss-open" data-action="gd-open-guide" data-key="' + esc(e.key) + '">Open guide</button>' +
          "</li>"
        );
      }).join("") + "</ul>"
    );
  }

  function glossaryPanelHTML() {
    const subs = rawSubjects();
    return (
      '<div class="gd-card gd-gloss-card">' +
        '<div class="gd-gloss-bar">' +
          '<label class="gd-search">' + icon("search", 18) + '<input type="search" id="gd-gloss-q" placeholder="Search key terms and definitions" aria-label="Search key terms" autocomplete="off" spellcheck="false" value="' + esc(glossQuery) + '"></label>' +
          '<label class="gd-field gd-gloss-subject"><span>Subject</span><select id="gd-gloss-subject" aria-label="Filter key terms by subject"><option value="">All subjects</option>' +
            subs.map(function (s) { return '<option value="' + esc(s.id) + '"' + (s.id === glossSubject ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") +
          "</select></label>" +
        "</div>" +
        '<div id="gd-gloss-results">' + glossResultsHTML() + "</div>" +
      "</div>"
    );
  }

  function renderGuides() {
    const store = normaliseSelection(loadStore());
    memory = store;
    return (
      '<div class="page page-guides" id="gd-root">' +
        headHTML(store) +
        '<div class="gd-body" id="gd-body">' + (store.tab === "glossary" ? glossaryPanelHTML() : guidePanelHTML(store)) + "</div>" +
      "</div>"
    );
  }

  /* =====================================================================
     ACTIONS
     ===================================================================== */
  function applyAnswerState() {
    if (typeof document === "undefined") return;
    const card = document.getElementById("gd-guide-card");
    if (!card) return;
    card.querySelectorAll(".gd-ans").forEach(function (el) { el.hidden = !showAnswers; });
    const btn = card.querySelector('[data-action="gd-toggle-ans"]');
    if (btn) {
      btn.setAttribute("aria-pressed", showAnswers ? "true" : "false");
      const label = btn.querySelector(".gd-toggle-label");
      if (label) label.textContent = showAnswers ? "Hide answers" : "Show answers";
    }
  }

  const ACTIONS = {
    "gd-tab": function (ds) {
      const store = loadStore();
      store.tab = ds.tab === "glossary" ? "glossary" : "guide";
      saveStore(store);
      if (store.tab === "guide") showAnswers = false;
      App().refresh();
    },
    "gd-toggle-ans": function () {
      showAnswers = !showAnswers;
      applyAnswerState();
    },
    "gd-shuffle": function () {
      const store = normaliseSelection(loadStore());
      store.seed = (store.seed + 1) % 100000;
      saveStore(store);
      showAnswers = false;
      App().refresh();
    },
    "gd-print": function () {
      const store = normaliseSelection(loadStore());
      const meta = selectedTopic(store);
      if (!meta) { toast("Pick a topic first.", { icon: "info" }); return; }
      openPrint(sheetHTML(store.year, store.subject, store.topicId, { seed: store.seed, count: DEFAULT_COUNT }), meta.name + " — revision sheet");
    },
    "gd-print-run": function () {
      try { if (typeof window.print === "function") window.print(); } catch (e) { toast("Printing is not available here.", { icon: "info" }); }
    },
    "gd-open-guide": function (ds) {
      const parsed = parseGuideKey(ds.key);
      if (!parsed) return;
      const next = normaliseSelection({ year: parsed.year, subject: parsed.subject, topicId: parsed.topicId, tab: "guide", seed: 0 });
      saveStore(next);
      showAnswers = false;
      App().refresh();
      try { const sc = document.getElementById("view-scroll"); if (sc && sc.scrollTo) sc.scrollTo(0, 0); } catch (e) { /* noop */ }
    },
    "gd-gloss-clear": function () {
      glossQuery = "";
      glossSubject = "";
      const input = typeof document !== "undefined" ? document.getElementById("gd-gloss-q") : null;
      const sel = typeof document !== "undefined" ? document.getElementById("gd-gloss-subject") : null;
      if (input) input.value = "";
      if (sel) sel.value = "";
      updateGlossResults();
      if (input && typeof input.focus === "function") input.focus();
    },
    "gd-play": function (ds) {
      const store = normaliseSelection(loadStore());
      const Session = window.RevoraSession;
      if (!Session || typeof Session.start !== "function") { toast("Sessions are not available right now.", { icon: "info" }); return; }
      const mode = ds.mode || "sprint";
      if (mode === "smart") Session.start({ mode: "sprint", smart: true, year: store.year, subject: store.subject });
      else if (mode === "boss") Session.start({ mode: "boss", smart: false, year: store.year, subject: store.subject, topicId: store.topicId });
      else if (mode === "exam") Session.start({ mode: "exam", smart: false, year: store.year, subject: store.subject, topicId: store.topicId });
      else Session.start({ mode: "sprint", smart: false, year: store.year, subject: store.subject, topicId: store.topicId });
    }
  };

  function updateGlossResults() {
    if (typeof document === "undefined") return;
    const box = document.getElementById("gd-gloss-results");
    if (!box) return;
    box.innerHTML = glossResultsHTML();
  }

  /* ---------- DOM listeners (own elements only) ---------- */
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("change", function (e) {
      const el = e.target;
      if (!el || !el.getAttribute) return;
      const pick = el.getAttribute("data-gd-pick");
      if (pick) {
        const store = normaliseSelection(loadStore());
        if (pick === "year") { store.year = Number(el.value) || 7; store.subject = ""; store.topicId = ""; }
        else if (pick === "subject") { store.subject = String(el.value || ""); store.topicId = ""; }
        else if (pick === "topic") { store.topicId = String(el.value || ""); }
        saveStore(normaliseSelection(store));
        showAnswers = false;
        App().refresh();
        return;
      }
      if (el.id === "gd-gloss-subject") {
        glossSubject = String(el.value || "");
        updateGlossResults();
      }
    });
    document.addEventListener("input", function (e) {
      const el = e.target;
      if (!el || el.id !== "gd-gloss-q") return;
      glossQuery = String(el.value || "").slice(0, 80);
      updateGlossResults();
    });
  }

  /* ---------- registration ---------- */
  if (window.RevoraPlus) {
    Plus.registerView("guides", "Revision guides", renderGuides);
    Plus.registerNav([{ route: "guides", label: "Revision guides", icon: "bookOpen", desc: "Key facts, quick checks and a glossary for every topic." }]);
    Plus.registerActions(ACTIONS);
    Plus.onAfterRender(function (route) {
      /* Leaving the page resets the temporary view state (answers hidden, empty glossary search). */
      if (route !== "guides") { showAnswers = false; glossQuery = ""; glossSubject = ""; }
    });
    Plus.onReset(function () { clearStore(); showAnswers = false; glossQuery = ""; glossSubject = ""; });
  }

  /* ---------- public API + test hooks ---------- */
  window.RevoraGuides = {
    _test: {
      KEY: KEY, DEFAULT_COUNT: DEFAULT_COUNT, GLOSS_LIMIT: GLOSS_LIMIT, TABS: TABS, PLAY_MODES: PLAY_MODES,
      defaultStore: defaultStore, sanitizeStore: sanitizeStore, loadStore: loadStore, saveStore: saveStore, clearStore: clearStore,
      normaliseSelection: normaliseSelection, guideKey: guideKey, parseGuideKey: parseGuideKey,
      subjectsFor: subjectsFor, topicsFor: topicsFor, factsFor: factsFor, rawTopic: rawTopic,
      glossaryEntries: glossaryEntries, uniqueTermCount: uniqueTermCount, filterGlossary: filterGlossary,
      pickQuickCheck: pickQuickCheck, answerFor: answerFor, sheetHTML: sheetHTML,
      renderGuides: renderGuides, ACTIONS: ACTIONS, resetViewState: function () { showAnswers = false; glossQuery = ""; glossSubject = ""; }
    }
  };
})();
