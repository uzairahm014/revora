/* Revora Advanced Learning: stretch pathways, briefing notes, challenge quizzes and Revora certificates. */
(function () {
  "use strict";

  const Plus = window.RevoraPlus;
  const DATA = window.RevoraAdvancedData;
  if (!Plus || !DATA) return;

  const KEY = "revora_advanced_v1";
  const PASS_NUM = 4;   /* score / total >= 4 / 5  (8 out of 10) */
  const PASS_DEN = 5;
  const LEVELS = { "Advanced": 1, "Expert": 1, "Olympiad": 1, "University preparation": 1 };
  const LETTERS = ["A", "B", "C", "D"];

  function UI() { return window.RevoraUI; }
  function S() { return window.RevoraState; }
  function App() { return window.RevoraApp; }
  function ICON(name, size) { const U = UI(); return U && U.icon ? U.icon(name, size || 20, "") : ""; }
  function esc(v) { const U = UI(); return U && U.esc ? U.esc(v) : String(v == null ? "" : v); }

  /* ---------- storage ---------- */
  let memory = null;

  function defaultDb() { return { progress: {}, certificates: [] }; }

  function clampScore(v) {
    const n = Math.round(Number(v) || 0);
    return Math.max(0, Math.min(10, n));
  }

  function hydrate(raw) {
    const out = defaultDb();
    if (!raw || typeof raw !== "object") return out;
    const prog = raw.progress && typeof raw.progress === "object" ? raw.progress : {};
    Object.keys(prog).forEach(function (id) {
      const p = prog[id];
      if (!p || typeof p !== "object") return;
      out.progress[id] = {
        best: clampScore(p.best),
        attempts: Math.max(0, Math.round(Number(p.attempts) || 0)),
        lastScore: clampScore(p.lastScore),
        completedAt: typeof p.completedAt === "string" && p.completedAt ? p.completedAt : null
      };
    });
    (Array.isArray(raw.certificates) ? raw.certificates : []).forEach(function (c) {
      if (!c || !c.id || !c.pathwayId) return;
      out.certificates.push({
        id: String(c.id),
        pathwayId: String(c.pathwayId),
        title: String(c.title || "Revora pathway"),
        name: String(c.name || "Revora learner").slice(0, 40),
        date: String(c.date || ""),
        score: clampScore(c.score),
        total: 10
      });
    });
    return out;
  }

  function load() {
    let raw = null;
    try {
      const s = localStorage.getItem(KEY);
      if (s) raw = JSON.parse(s);
    } catch (e) { raw = null; }
    if (raw) memory = hydrate(raw);
    else if (!memory) memory = defaultDb();
    return memory;
  }

  function save(db) {
    memory = db;
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* in-memory only */ }
  }

  function clear() {
    memory = defaultDb();
    try { localStorage.removeItem(KEY); } catch (e) { /* noop */ }
  }

  /* ---------- helpers ---------- */
  function pathwayById(id) {
    return (DATA.pathways || []).find(function (p) { return p.id === id; }) || null;
  }
  function progressFor(db, id) {
    return db.progress[id] || { best: 0, attempts: 0, lastScore: 0, completedAt: null };
  }
  function certFor(db, pathwayId) {
    return db.certificates.find(function (c) { return c.pathwayId === pathwayId; }) || null;
  }
  function scoreAttempt(score, total) {
    return Math.round((score / Math.max(1, total)) * 100);
  }
  /* Pass mark is 8 out of 10 (80%). Integer maths avoids floating-point edge cases. */
  function eligible(score, total) {
    return total > 0 && score * PASS_DEN >= total * PASS_NUM;
  }
  function themeFor(p) {
    const st = S();
    const themes = (st && st.THEMES) || {};
    return themes[p.theme] || { bg: "#DDF7A5", soft: "#F0FBD3", strong: "#C8F65A", ink: "#111713" };
  }
  function themeVars(p) {
    const t = themeFor(p);
    return "--adv-bg:" + t.bg + ";--adv-soft:" + t.soft + ";--adv-strong:" + t.strong + ";--adv-ink:" + t.ink + ";";
  }
  function formatDate(key) {
    const st = S();
    if (st && typeof st.fromKey === "function") {
      try {
        const d = st.fromKey(key);
        if (d && !isNaN(d.getTime())) return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      } catch (e) { /* fall through */ }
    }
    return String(key || "");
  }
  function todayKey() {
    const st = S();
    if (st && typeof st.todayKey === "function") return st.todayKey();
    return new Date().toISOString().slice(0, 10);
  }

  /* ---------- view state ---------- */
  let view = { mode: "catalogue", pathwayId: null };

  function currentPathway() {
    return view.pathwayId ? pathwayById(view.pathwayId) : null;
  }
  function currentQuestion() {
    const p = currentPathway();
    if (!p || view.mode !== "quiz") return null;
    return p.questions[view.index] || null;
  }

  function refresh(toTop) {
    const a = App();
    if (a && typeof a.refresh === "function") a.refresh();
    if (toTop && typeof document !== "undefined") {
      const sc = document.getElementById("view-scroll");
      if (sc) sc.scrollTop = 0;
    }
  }

  function startQuiz(pathwayId) {
    const p = pathwayById(pathwayId);
    if (!p) return;
    view = { mode: "quiz", pathwayId: p.id, index: 0, graded: false, currentCorrect: false, selected: null, inputValue: "", showHint: false, log: [] };
    refresh(true);
  }

  /* ---------- quiz flow ---------- */
  function submitAnswer(raw) {
    const q = currentQuestion();
    if (!q || view.mode !== "quiz" || view.graded) return;
    const st = S();
    if (!st || st.isResponseEmpty(q, raw)) {
      UI().toast(q.type === "mcq" ? "Choose an option first." : "Type an answer first.", { icon: "info" });
      return;
    }
    const correct = st.gradeQuestion(q, raw);
    view.graded = true;
    view.currentCorrect = correct;
    view.selected = q.type === "mcq" ? raw : null;
    if (q.type === "input") view.inputValue = String(raw);
    view.log.push({ id: q.id, response: raw, correct: correct });
    UI().sound(correct ? "correct" : "wrong");
    refresh(false);
  }

  function nextQuestion() {
    const p = currentPathway();
    if (!p || view.mode !== "quiz" || !view.graded) return;
    if (view.index + 1 >= p.questions.length) { finishQuiz(p); return; }
    view.index += 1;
    view.graded = false;
    view.currentCorrect = false;
    view.selected = null;
    view.inputValue = "";
    view.showHint = false;
    refresh(true);
  }

  function finishQuiz(p) {
    const total = p.questions.length;
    const score = view.log.filter(function (a) { return a.correct; }).length;
    const db = load();
    const prog = progressFor(db, p.id);
    const next = {
      best: Math.max(prog.best || 0, score),
      attempts: (prog.attempts || 0) + 1,
      lastScore: score,
      completedAt: prog.completedAt || null
    };
    let cert = null;
    const passed = eligible(score, total);
    if (passed) {
      if (!next.completedAt) next.completedAt = todayKey();
      if (!certFor(db, p.id)) {
        const st = S();
        let name = "Revora learner";
        try { if (st && st.loadState) name = String((st.loadState().profile || {}).name || "").trim() || name; } catch (e) { /* default */ }
        cert = {
          id: "cert-" + p.id, pathwayId: p.id, title: p.title, name: name.slice(0, 40),
          date: todayKey(), score: score, total: total
        };
        db.certificates.push(cert);
      }
    }
    db.progress[p.id] = next;
    save(db);

    view = { mode: "results", pathwayId: p.id, score: score, total: total, pct: scoreAttempt(score, total), log: view.log };
    refresh(true);

    if (passed) {
      try { UI().confetti(); } catch (e) { /* optional */ }
      UI().sound("finish");
    }
    if (cert) {
      if (window.RevoraNotify && typeof window.RevoraNotify.push === "function") {
        window.RevoraNotify.push({
          id: "adv-cert-" + p.id, kind: "achievement",
          title: "Revora certificate earned",
          body: "You earned a Revora certificate in " + p.title + ".",
          route: "advanced"
        });
      }
      openCertificate(cert);
    }
  }

  /* ---------- certificate ---------- */
  function certHTML(c) {
    return '<div class="adv-cert" id="adv-cert">' +
      '<div class="adv-cert-border">' +
        '<div class="adv-cert-top">' +
          '<span class="adv-cert-mark">' + ICON("logo", 22) + '</span>' +
          '<span class="adv-cert-kicker">Revora Advanced Learning</span>' +
        '</div>' +
        '<div class="adv-cert-seal" aria-hidden="true">' + ICON("sparkles", 30) + '</div>' +
        '<h2 class="adv-cert-title">Certificate of Completion</h2>' +
        '<p class="adv-cert-lead">This certifies that</p>' +
        '<strong class="adv-cert-name">' + esc(c.name) + '</strong>' +
        '<p class="adv-cert-body">has completed the <strong>' + esc(c.title) + '</strong> challenge with a score of <strong>' + c.score + ' / ' + (c.total || 10) + '</strong>.</p>' +
        '<div class="adv-cert-meta"><span>Awarded ' + esc(formatDate(c.date)) + '</span><span>Revora internal award</span></div>' +
        '<p class="adv-cert-note">This is a Revora achievement certificate. It is not an official qualification, exam result or credit from any school, university or exam board.</p>' +
      '</div>' +
    '</div>' +
    '<div class="adv-cert-actions">' +
      '<button type="button" class="btn btn-primary" data-action="adv-print">' + ICON("download", 16) + ' Print / Save as PDF</button>' +
      '<button type="button" class="btn btn-ghost" data-action="adv-close-cert">Close</button>' +
    '</div>';
  }

  function openCertificate(cert) {
    if (!cert) return;
    UI().openModal({ className: "adv-cert-modal", label: "Revora Certificate of Completion", html: certHTML(cert) });
  }

  /* ---------- rendering: catalogue ---------- */
  function renderCatalogue() {
    const db = load();
    const pathways = DATA.pathways || [];
    const attempts = pathways.filter(function (p) {
      const pr = db.progress[p.id];
      return pr && pr.attempts > 0;
    }).length;
    const totalQ = pathways.reduce(function (a, p) { return a + p.questions.length; }, 0);

    const cards = pathways.map(function (p) {
      const pr = progressFor(db, p.id);
      const cert = certFor(db, p.id);
      const pct = scoreAttempt(pr.best, 10);
      return '<article class="adv-card" style="' + themeVars(p) + '">' +
        '<div class="adv-card-top">' +
          '<span class="adv-card-ic">' + ICON(p.icon || "star", 24) + '</span>' +
          '<span class="adv-level">' + esc(p.level) + '</span>' +
        '</div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="adv-card-tag">' + esc(p.tagline) + '</p>' +
        '<p class="adv-card-blurb">' + esc(p.blurb) + '</p>' +
        '<div class="adv-card-meta"><span>' + ICON("bookOpen", 15) + " 4 briefing notes</span><span>" + ICON("target", 15) + " 10 challenges</span></div>" +
        '<div class="adv-card-prog">' +
          '<div class="adv-prog-top"><span>Best score</span><strong>' + (pr.attempts ? pr.best + " / 10" : "Not started") + '</strong></div>' +
          '<div class="bar bar-thin adv-bar"><span style="width:' + pct + '%"></span></div>' +
        '</div>' +
        '<div class="adv-card-actions">' +
          '<button type="button" class="btn btn-primary" data-action="adv-open" data-pathway="' + esc(p.id) + '">' + (pr.attempts ? "Open pathway" : "Explore pathway") + " " + ICON("arrow-right", 16) + '</button>' +
          (cert ? '<span class="adv-cert-chip">' + ICON("medal", 15) + " Certificate earned</span>" : "") +
        '</div>' +
      '</article>';
    }).join("");

    const certs = db.certificates.length
      ? '<div class="adv-cert-grid">' + db.certificates.map(function (c) {
          return '<div class="adv-cert-item">' +
            '<span class="adv-cert-item-ic">' + ICON("medal", 22) + '</span>' +
            '<div class="adv-cert-item-text"><strong>' + esc(c.title) + '</strong><small>Certificate of Completion · ' + esc(formatDate(c.date)) + " · " + c.score + ' / 10</small></div>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="adv-cert-view" data-cert="' + esc(c.id) + '">View</button>' +
          '</div>';
        }).join("") + '</div>'
      : '<div class="adv-empty"><span class="adv-empty-ic">' + ICON("medal", 24) + '</span><div><strong>No certificates yet</strong><p>Score 8 out of 10 or more in any pathway challenge to earn a Revora Certificate of Completion. Certificates are Revora awards, not official qualifications.</p></div></div>';

    return '<div class="page page-advanced" id="adv-root">' +
      '<div class="page-head">' +
        '<div><span class="kicker">Advanced Learning</span><h1>Go further than the syllabus.</h1>' +
          '<p>Original Revora challenges for students who want to work above their school year, from Olympiad-style problems to university preparation.</p></div>' +
        '<div class="head-stat"><span class="head-stat-ic">' + ICON("star", 22) + '</span><div><strong>' + db.certificates.length + " / " + pathways.length + ' certificates</strong><small>' + attempts + " of " + pathways.length + " pathways started · " + totalQ + ' challenges</small></div></div>' +
      '</div>' +
      '<section class="adv-intro">' +
        '<div class="adv-intro-main">' +
          '<span class="adv-intro-badge">' + ICON("sparkles", 15) + ' Stretch programme</span>' +
          '<h2>Learn something hard. Then prove you can do it.</h2>' +
          '<p>Every pathway gives you short briefing notes, a challenge of 10 questions and full worked solutions. There is no timer, and you can study any pathway whatever your school year.</p>' +
        '</div>' +
        '<ol class="adv-steps">' +
          '<li><span>1</span><div><strong>Read the briefing</strong><small>Key ideas and worked examples.</small></div></li>' +
          '<li><span>2</span><div><strong>Take the challenge</strong><small>Score 8/10 or more to pass.</small></div></li>' +
          '<li><span>3</span><div><strong>Earn a certificate</strong><small>A Revora award you can print.</small></div></li>' +
        '</ol>' +
      '</section>' +
      '<section class="adv-section">' +
        '<div class="adv-sec-head"><div><span class="kicker">Pathways</span><h2>Choose your challenge</h2></div>' +
          '<span class="adv-sec-note">Open to every year group. Pick by curiosity, not by age.</span></div>' +
        '<div class="adv-grid">' + cards + '</div>' +
      '</section>' +
      '<section class="adv-section adv-panel">' +
        '<div class="adv-sec-head"><div><span class="kicker">Your certificates</span><h2>Revora awards</h2></div>' +
          '<span class="adv-sec-note">Revora internal awards. Not official qualifications.</span></div>' +
        certs +
      '</section>' +
      '<p class="adv-footnote">All questions here are original Revora challenge questions written for stretch and enrichment. They are not official exam questions, past papers, or endorsed by any exam board. Advanced challenges track their own progress and certificates; they do not change your points or XP.</p>' +
    '</div>';
  }

  /* ---------- rendering: pathway ---------- */
  function renderPathway(p) {
    const db = load();
    const pr = progressFor(db, p.id);
    const cert = certFor(db, p.id);
    const briefs = p.briefing.map(function (b, i) {
      return '<article class="adv-brief"><span class="adv-brief-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<h3>' + esc(b.heading) + '</h3><p>' + esc(b.body) + '</p></article>';
    }).join("");

    return '<div class="page page-advanced" id="adv-root">' +
      '<button type="button" class="btn btn-ghost btn-sm adv-back" data-action="adv-back">' + ICON("arrow-left", 16) + ' All pathways</button>' +
      '<section class="adv-phero" style="' + themeVars(p) + '">' +
        '<div class="adv-phero-top">' +
          '<span class="adv-phero-ic">' + ICON(p.icon || "star", 30) + '</span>' +
          '<div><span class="adv-level">' + esc(p.level) + '</span><h1>' + esc(p.title) + '</h1>' +
            '<p class="adv-phero-tag">' + esc(p.tagline) + '</p></div>' +
        '</div>' +
        '<p class="adv-phero-blurb">' + esc(p.blurb) + '</p>' +
        '<div class="adv-phero-meta">' +
          '<span>' + ICON("bookOpen", 15) + ' 4 briefing notes</span>' +
          '<span>' + ICON("target", 15) + ' 10 challenges</span>' +
          '<span>' + ICON("clock", 15) + ' No timer</span>' +
          '<span>' + ICON("trophy", 15) + ' Best: ' + (pr.attempts ? pr.best + " / 10" : "not attempted yet") + '</span>' +
        '</div>' +
        '<div class="adv-phero-actions">' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="adv-start" data-pathway="' + esc(p.id) + '">' + ICON("play", 17) + " " + (pr.attempts ? "Try the challenge again" : "Start the challenge") + '</button>' +
          (cert ? '<button type="button" class="btn btn-outline btn-lg" data-action="adv-cert-view" data-cert="' + esc(cert.id) + '">' + ICON("medal", 17) + ' View certificate</button>' : "") +
        '</div>' +
        (pr.attempts && !cert ? '<p class="adv-phero-hint">' + ICON("info", 15) + " Best score so far: " + pr.best + "/10. You need 8/10 to earn the certificate. Read the worked solutions, then try again." + '</p>' : "") +
      '</section>' +
      '<section class="adv-section">' +
        '<div class="adv-sec-head"><div><span class="kicker">Briefing</span><h2>Learn the ideas first</h2></div>' +
          '<span class="adv-sec-note">Four short notes with worked examples.</span></div>' +
        '<div class="adv-brief-grid">' + briefs + '</div>' +
      '</section>' +
      '<section class="adv-project"><span class="adv-project-kicker">' + ICON("spark", 15) + ' Extension project</span><p>' + esc(p.project) + '</p></section>' +
      '<div class="adv-bottom-cta">' +
        '<div><strong>Ready to test yourself?</strong><small>10 questions. Worked solutions after every answer. 8/10 earns a Revora certificate.</small></div>' +
        '<button type="button" class="btn btn-primary btn-lg" data-action="adv-start" data-pathway="' + esc(p.id) + '">' + ICON("play", 17) + ' Start the challenge</button>' +
      '</div>' +
      '<p class="adv-footnote">Original Revora challenge questions and worked solutions, not official examination material.</p>' +
    '</div>';
  }

  /* ---------- rendering: quiz ---------- */
  function renderQuiz(p) {
    const q = p.questions[view.index];
    const total = p.questions.length;
    const pct = Math.round((view.index / total) * 100);
    let area = "";
    let feedback = "";

    if (q.type === "mcq") {
      area = '<div class="adv-options" role="group" aria-label="Answer options">' + q.options.map(function (opt, i) {
        let cls = "adv-opt";
        let mark = "";
        if (view.graded) {
          if (i === q.correct) { cls += " is-correct"; mark = '<span class="adv-opt-mark opt-ok">' + ICON("check", 18) + '</span>'; }
          else if (i === view.selected) { cls += " is-wrong"; mark = '<span class="adv-opt-mark opt-no">' + ICON("x", 18) + '</span>'; }
          else cls += " is-dim";
        }
        return '<button type="button" class="' + cls + '" data-action="adv-option" data-index="' + i + '"' + (view.graded ? " disabled" : "") + '>' +
          '<span class="adv-opt-key">' + LETTERS[i] + '</span><span class="adv-opt-text">' + esc(opt) + '</span>' + mark + '</button>';
      }).join("") + '</div>';
    } else {
      area = '<form class="adv-input-form" id="adv-answer-form" autocomplete="off" novalidate>' +
        '<label class="adv-input-label" for="adv-answer-input">Your answer</label>' +
        '<div class="adv-input-row">' +
          '<input class="text-input adv-input" id="adv-answer-input" type="text" inputmode="' + (q.numeric ? "decimal" : "text") + '" value="' + esc(view.inputValue) + '" placeholder="Type your answer…" autocomplete="off" autocapitalize="off" spellcheck="false"' + (view.graded ? " disabled" : "") + '>' +
          '<button type="submit" class="btn btn-primary" id="adv-check-btn"' + (view.graded ? " disabled" : "") + '>Check answer</button>' +
        '</div>' +
        '<p class="adv-input-help">' + (q.numeric ? "Give a number. Units are not needed." : "Type your answer, then press Enter or Check answer.") + '</p>' +
      '</form>';
    }

    if (view.graded) {
      const last = view.log[view.log.length - 1];
      const ok = !!(last && last.correct);
      feedback = '<div class="adv-feedback ' + (ok ? "ok" : "no") + '" role="status" aria-live="polite">' +
        '<div class="adv-fb-head"><span class="adv-fb-ic">' + ICON(ok ? "check" : "x", 20) + '</span><strong>' + (ok ? "Correct — well done." : "Not quite.") + '</strong></div>' +
        (!ok ? '<p class="adv-fb-answer"><strong>Correct answer:</strong> ' + esc(S().correctAnswerText(q)) + '</p>' : "") +
        '<div class="adv-fb-why"><span class="adv-fb-why-label">Worked solution</span><p>' + esc(q.why) + '</p></div>' +
      '</div>';
    }

    const isLast = view.index + 1 >= total;
    return '<div class="page page-advanced" id="adv-root">' +
      '<div class="adv-quiz">' +
        '<div class="adv-quiz-top">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="adv-back">' + ICON("x", 16) + ' Leave challenge</button>' +
          '<span class="adv-quiz-title">' + esc(p.title) + '</span>' +
          '<span class="adv-quiz-count">Question ' + (view.index + 1) + ' of ' + total + '</span>' +
        '</div>' +
        '<div class="bar adv-qbar" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="' + view.index + '" aria-label="Challenge progress"><span style="width:' + pct + '%"></span></div>' +
        '<div class="adv-qcard">' +
          '<div class="adv-qmeta"><span class="adv-level">' + esc(q.level) + '</span><span class="adv-qtag">Original Revora challenge</span></div>' +
          '<h2 class="adv-qtext" id="adv-qtext">' + esc(q.q) + '</h2>' +
          area +
          (q.hint && !view.graded
            ? '<div class="adv-hint-row"><button type="button" class="btn btn-ghost btn-sm adv-hint-btn" data-action="adv-hint">' + ICON("sparkles", 15) + " " + (view.showHint ? "Hide hint" : "Show hint") + '</button>' +
              (view.showHint ? '<p class="adv-hint-text">' + esc(q.hint) + '</p>' : "") + '</div>'
            : "") +
          feedback +
        '</div>' +
        (view.graded
          ? '<div class="adv-next-row"><button type="button" class="btn btn-primary btn-lg" data-action="adv-next" id="adv-next-btn">' + (isLast ? "See results" : "Next question") + " " + ICON("arrow-right", 17) + '</button></div>'
          : '<p class="adv-quiz-note">' + ICON("info", 14) + ' No timer. If you are stuck, use the hint.</p>') +
      '</div>' +
    '</div>';
  }

  /* ---------- rendering: results ---------- */
  function renderResults(p) {
    const score = view.score;
    const total = view.total;
    const pct = view.pct;
    const db = load();
    const cert = certFor(db, p.id);
    const passed = eligible(score, total);
    let title, sub;
    if (pct === 100) {
      title = "Flawless victory!";
      sub = "Every answer correct. That is serious focus.";
    } else if (passed) {
      title = "Certificate earned!";
      sub = "Strong work. " + score + " out of " + total + " is a confident pass.";
    } else if (pct >= 50) {
      title = "Good effort.";
      sub = "You scored " + score + " out of " + total + ". You need 8 out of 10 for the certificate. Review the worked solutions and try again.";
    } else {
      title = "Keep going.";
      sub = "You scored " + score + " out of " + total + ". Read the briefing notes again, then retry. 8 out of 10 earns the certificate.";
    }
    const dots = p.questions.map(function (q, i) {
      const a = (view.log || [])[i];
      const ok = !!(a && a.correct);
      return '<span class="adv-dot ' + (ok ? "ok" : "no") + '" title="Question ' + (i + 1) + ": " + (ok ? "correct" : "incorrect") + '"></span>';
    }).join("");

    return '<div class="page page-advanced" id="adv-root">' +
      '<div class="adv-result" style="' + themeVars(p) + '">' +
        '<span class="adv-result-kicker">' + ICON("star", 15) + " " + esc(p.title) + " · Challenge results</span>" +
        '<div class="adv-ring" style="--adv-pct:' + pct + '%"><div class="adv-ring-in"><strong>' + pct + '%</strong><small>' + score + " / " + total + " correct</small></div></div>" +
        '<h1>' + esc(title) + '</h1>' +
        '<p class="adv-result-sub">' + esc(sub) + '</p>' +
        '<div class="adv-dots" aria-label="Question results">' + dots + '</div>' +
        '<div class="adv-result-actions">' +
          (cert ? '<button type="button" class="btn btn-primary btn-lg" data-action="adv-cert-view" data-cert="' + esc(cert.id) + '">' + ICON("medal", 17) + ' View certificate</button>' : "") +
          '<button type="button" class="btn ' + (cert ? "btn-outline" : "btn-primary") + ' btn-lg" data-action="adv-retry">' + ICON("rotate", 17) + ' Try again</button>' +
          '<button type="button" class="btn btn-ghost btn-lg" data-action="adv-back">' + ICON("arrow-left", 17) + ' Back to pathways</button>' +
        '</div>' +
        (passed && cert
          ? '<p class="adv-result-note">' + ICON("info", 15) + " Your Revora certificate is stored on this device. It is a Revora internal award, not an official qualification." + '</p>'
          : '<p class="adv-result-note">' + ICON("info", 15) + ' Tip: re-read the briefing notes for this pathway, then try the challenge again. Questions stay the same so you can track your improvement.' + '</p>') +
      '</div>' +
      '<div class="adv-review-link"><button type="button" class="btn btn-outline" data-action="adv-open" data-pathway="' + esc(p.id) + '">' + ICON("bookOpen", 16) + ' Re-read the briefing and project</button></div>' +
    '</div>';
  }

  function renderAdvanced() {
    let p = currentPathway();
    if (!p && view.mode !== "catalogue") { view = { mode: "catalogue", pathwayId: null }; }
    if (view.mode === "pathway") return renderPathway(p);
    if (view.mode === "quiz") return renderQuiz(p);
    if (view.mode === "results") return renderResults(p);
    return renderCatalogue();
  }

  /* ---------- actions ---------- */
  Plus.registerActions({
    "adv-open": function (ds) {
      const p = pathwayById(ds.pathway);
      if (!p) return;
      view = { mode: "pathway", pathwayId: p.id };
      refresh(true);
    },
    "adv-start": function (ds) { startQuiz(ds.pathway || view.pathwayId); },
    "adv-back": function () {
      if (view.mode === "quiz" && view.log && view.log.length) {
        UI().confirmDialog({
          title: "Leave this challenge?",
          text: "Your answers in this attempt will not be saved. You can start again at any time.",
          confirmLabel: "Leave challenge", cancelLabel: "Keep going", danger: true, icon: "x",
          onConfirm: function () { view = { mode: "catalogue", pathwayId: null }; refresh(true); }
        });
        return;
      }
      view = { mode: "catalogue", pathwayId: null };
      refresh(true);
    },
    "adv-option": function (ds) {
      const q = currentQuestion();
      if (!q || view.graded || q.type !== "mcq") return;
      const idx = Number(ds.index);
      if (!(idx >= 0 && idx < q.options.length)) return;
      submitAnswer(idx);
    },
    "adv-check": function () {
      const q = currentQuestion();
      if (!q || view.graded || q.type !== "input") return;
      const input = UI().$("#adv-answer-input");
      const value = input && typeof input.value === "string" ? input.value : view.inputValue;
      view.inputValue = value;
      submitAnswer(value);
    },
    "adv-hint": function () {
      if (view.mode !== "quiz" || view.graded) return;
      view.showHint = !view.showHint;
      refresh(false);
    },
    "adv-next": function () { nextQuestion(); },
    "adv-retry": function () { startQuiz(view.pathwayId); },
    "adv-cert-view": function (ds) {
      const db = load();
      const cert = db.certificates.find(function (c) { return c.id === ds.cert; }) || certFor(db, ds.cert);
      openCertificate(cert);
    },
    "adv-print": function () {
      try { window.print(); } catch (e) { UI().toast("Printing is not available in this browser.", { icon: "info" }); }
    },
    "adv-close-cert": function () { UI().closeModal(); }
  });

  /* ---------- bindings ---------- */
  function bindAdvanced() {
    const U = UI();
    if (!U) return;
    const form = U.$("#adv-answer-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const input = U.$("#adv-answer-input");
        const value = input && typeof input.value === "string" ? input.value : view.inputValue;
        view.inputValue = value;
        submitAnswer(value);
      });
    }
    const input = U.$("#adv-answer-input");
    if (input) {
      input.addEventListener("input", function () { view.inputValue = input.value; });
      if (!view.graded && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
        setTimeout(function () {
          try {
            const live = U.$("#adv-answer-input");
            if (live && !live.disabled && view.mode === "quiz" && !view.graded) live.focus({ preventScroll: true });
          } catch (err) { /* noop */ }
        }, 40);
      }
    }
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("keydown", function (e) {
      const a = App();
      if (!a || !a.route || a.route.name !== "advanced" || view.mode !== "quiz") return;
      const U = UI();
      if (U && typeof U.isModalOpen === "function" && U.isModalOpen()) return;
      const q = currentQuestion();
      if (!q) return;
      const t = e.target || {};
      const tag = t.tagName ? String(t.tagName).toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const onButton = t.closest ? t.closest("button, a") : null;
      if (view.graded) {
        if (e.key === "Enter" && !onButton) { e.preventDefault(); nextQuestion(); }
        return;
      }
      if (q.type === "mcq" && !onButton) {
        const k = String(e.key).toLowerCase();
        let idx = -1;
        if (["1", "2", "3", "4"].indexOf(k) >= 0) idx = Number(k) - 1;
        if (["a", "b", "c", "d"].indexOf(k) >= 0) idx = k.charCodeAt(0) - 97;
        if (idx >= 0 && idx < q.options.length) { e.preventDefault(); submitAnswer(idx); }
      }
    });
  }

  /* ---------- registration ---------- */
  Plus.registerView("advanced", "Advanced Learning", renderAdvanced);
  Plus.registerNav([{ route: "advanced", label: "Advanced", icon: "star", desc: "Olympiad-style, expert and university-prep challenges." }]);
  Plus.onAfterRender(function (routeName) { if (routeName === "advanced") bindAdvanced(); });
  Plus.onReset(function () { clear(); view = { mode: "catalogue", pathwayId: null }; });

  window.RevoraAdvanced = {
    data: DATA,
    getState: load,
    getView: function () { return view; },
    startQuiz: startQuiz,
    openCertificate: openCertificate,
    reset: function () { clear(); view = { mode: "catalogue", pathwayId: null }; },
    _test: {
      hydrate: hydrate, defaultDb: defaultDb, clear: clear, eligible: eligible, scoreAttempt: scoreAttempt,
      pathwayById: pathwayById, formatDate: formatDate, certHTML: certHTML, levels: LEVELS
    }
  };
})();
