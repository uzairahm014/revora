/* Revora session engine: Sprint, Blitz, Boss Battle and Exam Paper. */
(function () {
  "use strict";

  const S = window.RevoraState;
  const U = window.RevoraUI;
  const ICON = U.icon;
  const esc = U.esc;
  const fmt = U.fmt;

  const LETTERS = ["A", "B", "C", "D"];
  const DIFF_LABEL = { foundation: "Foundation", core: "Core", stretch: "Stretch" };
  const CORRECT_HEADS = ["Nailed it!", "Sharp!", "That's the one!", "Big brain energy.", "Yes — locked in."];
  const WRONG_HEADS = ["Not quite.", "So close!", "Good try — now you know it.", "Almost had it.", "Shake it off."];

  let SESS = null;

  function app() { return window.RevoraApp; }
  function currentQ() { return SESS.questions[SESS.index % SESS.questions.length]; }
  function rand(list) { return list[Math.floor(Math.random() * list.length)]; }

  function optionIndexFromKey(key) {
    const k = String(key).toLowerCase();
    if (["1", "2", "3", "4"].includes(k)) return Number(k) - 1;
    if (["a", "b", "c", "d"].includes(k)) return k.charCodeAt(0) - 97;
    return -1;
  }

  /* ---------- start / close ---------- */
  function start(opts) {
    const st = app().state;
    const clean = {
      mode: opts.mode || "sprint",
      smart: !!opts.smart,
      year: Number(opts.year),
      subject: opts.smart ? (opts.subject && opts.subject !== "all" ? opts.subject : null) : opts.subject,
      topicId: opts.topicId || null
    };
    const cfg = S.startConfig(st, clean);
    if (!cfg || !cfg.questions.length) {
      U.toast("No questions found for that choice. Try another topic.", { icon: "info" });
      return;
    }
    destroyTimers();
    const mode = cfg.mode;
    /* Extra time from the accessibility centre applies to Exam Paper and Boss Battle. */
    const prefs = window.RevoraPrefs;
    const timeFactor = prefs && (mode.id === "exam" || mode.id === "boss") ? prefs.extraTimeFactor() : 1;
    SESS = {
      opts: clean,
      mode: mode,
      meta: cfg.meta,
      questions: cfg.questions,
      index: 0,
      answers: [],
      examResponses: {},
      graded: false,
      response: null,
      removed: [],
      hintsLeft: mode.hints || 0,
      usedHintOnQ: false,
      hintText: "",
      draft: "",
      combo: 0,
      bestCombo: 0,
      lives: mode.lives || 0,
      bossHp: mode.bossHp || 0,
      bossAnim: null,
      timedOut: false,
      timeFactor: timeFactor,
      timeLeft: mode.seconds ? mode.seconds * timeFactor : 0,
      perQLeft: mode.perQuestion ? Math.round(mode.perQuestion * timeFactor) : 0,
      elapsedMs: 0,
      startedAt: Date.now(),
      lastNow: performance.now(),
      timerRunning: false,
      paused: false,
      tickHandle: null,
      autoNextHandle: null,
      phase: "playing",
      finished: false,
      result: null
    };
    document.body.classList.add("session-open");
    U.lockScroll(true);
    SESS.lastNow = performance.now();
    SESS.timerRunning = mode.id !== "sprint";
    renderSession();
    if (mode.id !== "sprint") SESS.tickHandle = setInterval(tick, 100);
  }

  function destroyTimers() {
    if (!SESS) return;
    if (SESS.tickHandle) clearInterval(SESS.tickHandle);
    if (SESS.autoNextHandle) clearTimeout(SESS.autoNextHandle);
    SESS.tickHandle = null;
    SESS.autoNextHandle = null;
  }

  function close() {
    const wasOpen = !!SESS;
    destroyTimers();
    SESS = null;
    const root = U.$("#session-root");
    if (root) { root.innerHTML = ""; root.classList.remove("is-open"); }
    document.body.classList.remove("session-open");
    if (!U.isModalOpen()) U.lockScroll(false);
    if (wasOpen) notifySessionClosed();
  }

  /* Tell PC sync that the quiz or exam overlay is closed, so it can load data that waited. */
  function notifySessionClosed() {
    try {
      const P = window.RevoraPcSync;
      if (P && typeof P.onSessionClosed === "function") P.onSessionClosed();
    } catch (e) { /* PC sync must never stop a quiz or exam from closing */ }
  }

  function isOpen() { return !!SESS; }

  function requestClose() {
    if (!SESS) return;
    if (SESS.phase === "results") { closeSessionAndRefresh(); return; }
    const hasWork = SESS.answers.length > 0 || Object.keys(SESS.examResponses).length > 0;
    if (!hasWork && SESS.index === 0) { closeSessionAndRefresh(); return; }
    const resume = pauseForModal();
    U.confirmDialog({
      title: "Leave this session?",
      text: "Your progress in this session will not be saved. Points are only added when you finish.",
      confirmLabel: "Leave session", cancelLabel: "Keep playing",
      danger: true, icon: "x",
      onConfirm: function () { close(); if (SESS) SESS = null; refreshChrome(); },
      onCancel: resume
    });
  }

  function closeSessionAndRefresh() {
    close();
    app().refresh();
  }
  function refreshChrome() {
    const a = app();
    if (a && a.onSessionFinished) a.onSessionFinished();
  }

  function pauseForModal() {
    if (!SESS) return function () {};
    const wasPaused = SESS.paused;
    const wasRunning = SESS.timerRunning;
    SESS.paused = true;
    SESS.lastNow = performance.now();
    return function () {
      if (!SESS) return;
      SESS.paused = wasPaused;
      SESS.timerRunning = wasRunning;
      SESS.lastNow = performance.now();
    };
  }

  /* ---------- timers ---------- */
  function tick() {
    if (!SESS || SESS.phase !== "playing" || SESS.finished) return;
    const now = performance.now();
    if (SESS.paused || !SESS.timerRunning) { SESS.lastNow = now; return; }
    const dt = Math.min(2, Math.max(0, (now - SESS.lastNow) / 1000));
    SESS.lastNow = now;
    SESS.elapsedMs += dt * 1000;
    const mode = SESS.mode;
    if (mode.id === "blitz" || mode.id === "exam") {
      SESS.timeLeft -= dt;
      updateTimeDom();
      if (SESS.timeLeft <= 0) {
        SESS.timeLeft = 0;
        updateTimeDom();
        finish();
      }
    } else if (mode.id === "boss") {
      if (SESS.graded) return;
      SESS.perQLeft -= dt;
      updateBossTimeDom();
      if (SESS.perQLeft <= 0) {
        SESS.perQLeft = 0;
        updateBossTimeDom();
        timeoutCurrent();
      }
    }
  }

  function updateTimeDom() {
    if (!SESS) return;
    const mode = SESS.mode;
    const text = U.$("#timer-text");
    if (text) text.textContent = U.clock(SESS.timeLeft);
    const bar = U.$("#timer-bar");
    if (bar) {
      const denom = mode.id === "exam" ? mode.seconds * (SESS.timeFactor || 1) : 60;
      bar.style.width = Math.max(0, Math.min(100, (SESS.timeLeft / denom) * 100)) + "%";
    }
    const hud = U.$("#hud-timer");
    if (hud) hud.classList.toggle("low", SESS.timeLeft <= (mode.id === "blitz" ? 10 : 60));
  }

  function updateBossTimeDom() {
    if (!SESS) return;
    const mode = SESS.mode;
    const text = U.$("#q-timer-text");
    if (text) text.textContent = Math.max(0, Math.ceil(SESS.perQLeft)) + "s";
    const bar = U.$("#q-timer-bar");
    if (bar) bar.style.width = Math.max(0, Math.min(100, (SESS.perQLeft / (mode.perQuestion * (SESS.timeFactor || 1))) * 100)) + "%";
    const wrap = U.$(".boss-timer-wrap");
    if (wrap) wrap.classList.toggle("low", SESS.perQLeft <= 7);
  }

  /* ---------- grading & actions ---------- */
  function submitResponse(response) {
    if (!SESS || SESS.phase !== "playing" || SESS.graded) return;
    const mode = SESS.mode;
    if (mode.id === "exam") return;
    const q = currentQ();
    if (S.isResponseEmpty(q, response)) return;
    const correct = S.gradeQuestion(q, response);
    SESS.graded = true;
    SESS.response = response;
    SESS.timedOut = false;
    SESS.timerRunning = false;
    if (correct) { SESS.combo += 1; SESS.bestCombo = Math.max(SESS.bestCombo, SESS.combo); }
    else SESS.combo = 0;
    SESS.answers.push({ q: q, response: response, correct: correct, usedHint: SESS.usedHintOnQ });
    if (mode.id === "boss") {
      if (correct) { SESS.bossHp = Math.max(0, SESS.bossHp - 1); SESS.bossAnim = "hit"; }
      else { SESS.lives = Math.max(0, SESS.lives - 1); SESS.bossAnim = "miss"; }
    }
    onGraded(correct);
  }

  function submitInput() {
    if (!SESS || SESS.graded) return;
    const q = currentQ();
    const input = U.$("#answer-input");
    const value = input ? input.value : SESS.draft;
    if (S.isResponseEmpty(q, value)) {
      const wrap = U.$(".answer-input-wrap");
      if (wrap) { wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake"); }
      if (input) input.focus();
      return;
    }
    SESS.draft = value;
    submitResponse(String(value).trim());
  }

  function timeoutCurrent() {
    if (!SESS || SESS.graded || SESS.phase !== "playing") return;
    const mode = SESS.mode;
    const q = currentQ();
    SESS.graded = true;
    SESS.response = null;
    SESS.timedOut = true;
    SESS.timerRunning = false;
    SESS.combo = 0;
    SESS.answers.push({ q: q, response: null, correct: false, usedHint: SESS.usedHintOnQ, timedOut: true });
    if (mode.id === "boss") {
      SESS.lives = Math.max(0, SESS.lives - 1);
      SESS.bossAnim = "miss";
    }
    onGraded(false);
  }

  function onGraded(correct) {
    const mode = SESS.mode;
    if (mode.id === "blitz") {
      if (correct) SESS.timeLeft = Math.min(120, SESS.timeLeft + (mode.secondsPerCorrect || 0));
      updateTimeDom();
    }
    U.sound(mode.id === "boss" && !correct ? "boss" : (correct ? "correct" : "wrong"));
    U.vibrate(correct ? 12 : [18, 35, 18]);
    renderSession();
    if (mode.id === "blitz") {
      if (SESS.timeLeft <= 0) { finish(); return; }
      SESS.autoNextHandle = setTimeout(function () {
        if (SESS && SESS.phase === "playing" && SESS.graded) advance();
      }, 700);
    }
  }

  function nextLabel() {
    const mode = SESS.mode;
    if (mode.id === "boss") {
      if (SESS.bossHp <= 0) return "Claim victory";
      if (SESS.lives <= 0) return "See results";
      return "Next question";
    }
    if (SESS.index + 1 >= SESS.questions.length) return "See results";
    return "Next question";
  }

  function advance() {
    if (!SESS || SESS.phase !== "playing") return;
    if (SESS.autoNextHandle) { clearTimeout(SESS.autoNextHandle); SESS.autoNextHandle = null; }
    const mode = SESS.mode;
    if (mode.id === "boss") {
      if (SESS.bossHp <= 0 || SESS.lives <= 0) { finish(); return; }
      if (SESS.index + 1 >= SESS.questions.length) { finish(); return; }
    } else if (mode.id !== "blitz") {
      if (SESS.index + 1 >= SESS.questions.length) { finish(); return; }
    } else if (SESS.timeLeft <= 0) {
      finish(); return;
    }
    SESS.index += 1;
    resetQuestionState();
    if (mode.id === "boss") SESS.perQLeft = mode.perQuestion * (SESS.timeFactor || 1);
    SESS.timerRunning = (mode.id === "boss" || mode.id === "blitz");
    SESS.lastNow = performance.now();
    renderSession();
  }

  function resetQuestionState() {
    SESS.graded = false;
    SESS.response = null;
    SESS.removed = [];
    SESS.usedHintOnQ = false;
    SESS.hintText = "";
    SESS.draft = "";
    SESS.timedOut = false;
    SESS.bossAnim = null;
  }

  function useHint() {
    if (!SESS || SESS.graded || SESS.phase !== "playing") return;
    const mode = SESS.mode;
    if (!mode.instant || !mode.hints || SESS.hintsLeft <= 0) return;
    const q = currentQ();
    SESS.usedHintOnQ = true;
    SESS.hintsLeft -= 1;
    if (q.type === "mcq") {
      const wrongs = [];
      for (let i = 0; i < q.options.length; i++) if (i !== q.correct && !SESS.removed.includes(i)) wrongs.push(i);
      const shuffled = wrongs.sort(function () { return Math.random() - 0.5; });
      SESS.removed = SESS.removed.concat(shuffled.slice(0, 2));
    } else {
      const raw = String(q.answer);
      const n = Math.max(1, Math.min(3, Math.ceil(raw.length * 0.3)));
      SESS.hintText = "Starts with “" + raw.slice(0, n) + "…”";
    }
    renderSession();
  }

  /* ---------- exam actions ---------- */
  function examValue(index) {
    const q = SESS.questions[index];
    return S.isResponseEmpty(q, SESS.examResponses[index]) ? null : SESS.examResponses[index];
  }
  function examAnsweredCount() {
    let n = 0;
    for (let i = 0; i < SESS.questions.length; i++) if (examValue(i) !== null) n++;
    return n;
  }
  function selectExamOption(i) {
    if (!SESS || SESS.phase !== "playing" || SESS.graded) return;
    SESS.examResponses[SESS.index] = i;
    SESS.draft = "";
    U.$$(".option", U.$("#session-root")).forEach(function (btn) {
      const on = Number(btn.getAttribute("data-option")) === i;
      btn.classList.toggle("is-selected", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    updateExamFooter();
  }
  function updateExamFooter() {
    if (!SESS) return;
    const root = U.$("#session-root");
    if (!root) return;
    U.$$(".exam-dot", root).forEach(function (dot, i) {
      dot.classList.toggle("answered", examValue(i) !== null);
      dot.classList.toggle("current", i === SESS.index);
    });
    const next = U.$("#exam-next", root);
    if (next) {
      const isLast = SESS.index >= SESS.questions.length - 1;
      const hasAns = examValue(SESS.index) !== null;
      next.innerHTML = (isLast ? "Finish paper" : (hasAns ? "Next question" : "Skip question")) + " " + ICON("arrow-right", 16);
    }
    const prev = U.$("#exam-prev", root);
    if (prev) prev.disabled = SESS.index === 0;
  }
  function examNext() {
    if (!SESS || SESS.phase !== "playing") return;
    const input = U.$("#answer-input");
    if (input) SESS.examResponses[SESS.index] = input.value;
    if (SESS.index >= SESS.questions.length - 1) { requestFinishExam(); return; }
    SESS.index += 1;
    resetQuestionState();
    renderSession();
  }
  function examPrev() {
    if (!SESS || SESS.phase !== "playing" || SESS.index <= 0) return;
    SESS.index -= 1;
    resetQuestionState();
    renderSession();
  }
  function requestFinishExam() {
    if (!SESS) return;
    const resume = pauseForModal();
    SESS.timerRunning = false;
    SESS.paused = true;
    const total = SESS.questions.length;
    const unanswered = total - examAnsweredCount();
    function finishNow() {
      if (!SESS) return;
      finish();
    }
    if (unanswered > 0) {
      U.confirmDialog({
        title: "Finish the paper?",
        text: "You still have " + unanswered + " unanswered " + U.plural(unanswered, "question") + ". Unanswered questions score zero and earn no paper bonus. Answer all " + total + " to earn it. You can go back and change any answer before finishing.",
        confirmLabel: "Finish paper", cancelLabel: "Keep going", icon: "flag",
        onConfirm: finishNow,
        onCancel: function () {
          if (!SESS) return;
          SESS.timerRunning = true;
          resume();
        }
      });
    } else finishNow();
  }

  /* ---------- finish ---------- */
  function finish() {
    if (!SESS || SESS.finished) return;
    SESS.finished = true;
    SESS.phase = "results";
    SESS.timerRunning = false;
    destroyTimers();
    const st = app().state;
    const meta = SESS.meta;
    const mode = SESS.mode;
    /* Scoring and bonus rules live in state.js finishSession; here we only
       collect the answers and say whether the Boss was beaten. Unanswered
       exam slots keep a null response. */
    let answers, bossWon = false;
    if (mode.id === "exam") {
      answers = SESS.questions.map(function (q, i) {
        const resp = SESS.examResponses[i];
        const valid = !S.isResponseEmpty(q, resp);
        return { q: q, response: valid ? resp : null, correct: valid && S.gradeQuestion(q, resp), usedHint: false };
      });
    } else {
      answers = SESS.answers.slice();
      if (mode.id === "boss") bossWon = SESS.bossHp <= 0 && SESS.lives > 0;
    }
    const durationSec = mode.id === "sprint" ? (Date.now() - SESS.startedAt) / 1000 : (SESS.elapsedMs || 0) / 1000;
    const beforeLevel = S.levelInfo(st.xp).level;
    const result = S.finishSession(st, {
      meta: meta, mode: mode, answers: answers, durationSec: durationSec,
      bestCombo: SESS.bestCombo, bossWon: bossWon
    });
    result.leveledUp = result.level.level > beforeLevel;
    SESS.answers = answers;
    SESS.result = result;
    SESS.bossWon = bossWon;
    renderSession();
    refreshChrome();
    if (mode.id === "boss" && !bossWon) {
      U.sound("wrong");
    } else {
      U.sound("finish");
      if (result.accuracy >= 50 || bossWon) U.confetti();
    }
  }

  /* ---------- rendering: playing ---------- */
  function heartsHTML(lives, max) {
    let out = "";
    for (let i = 0; i < max; i++) out += ICON("heart-fill", 19, i < lives ? "heart-on" : "heart-off");
    return out;
  }

  function bossMood() {
    if (SESS.bossHp <= 0) return "ko";
    if (SESS.bossHp <= 3) return "low";
    if (SESS.bossHp <= 6) return "mid";
    return "full";
  }
  function bossQuote() {
    const mood = bossMood();
    if (mood === "ko") return "Defeated! The topic is yours.";
    if (mood === "low") return "Okay, okay — I'm impressed.";
    if (mood === "mid") return "Ow. Not bad for a human.";
    return "Think you can take me down? Prove it.";
  }
  function bossArtSVG() {
    const mood = bossMood();
    const mouth = mood === "ko"
      ? '<path d="M52 87q18 4 36 0" fill="none" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/>'
      : (mood === "low"
        ? '<path d="M52 88q18 8 36 0" fill="none" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/>'
        : '<path d="M50 85q20 16 40 0" fill="none" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/><path d="M58 89l3 5M70 92v5M82 89l-3 5" stroke="#111713" stroke-width="2.5" stroke-linecap="round"/>');
    const eyes = mood === "ko"
      ? '<path d="M46 56l14 10M60 56l-14 10M76 56l14 10M90 56l-14 10" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/>'
      : '<circle cx="54" cy="59" r="9" fill="#fff" stroke="#111713" stroke-width="3"/><circle cx="86" cy="59" r="9" fill="#fff" stroke="#111713" stroke-width="3"/><circle cx="' + (mood === "low" ? "58" : "56") + '" cy="' + (mood === "low" ? "62" : "60") + '" r="4" fill="#111713"/><circle cx="' + (mood === "low" ? "90" : "88") + '" cy="' + (mood === "low" ? "62" : "60") + '" r="4" fill="#111713"/>';
    const brows = mood === "low" || mood === "mid"
      ? '<path d="M43 45l18 5M97 45l-18 5" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/>'
      : '<path d="M43 48l18-5M97 48l-18-5" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 140 120" aria-hidden="true">' +
      '<path d="M28 43 16 14l28 15Z" fill="#FFD05B" stroke="#111713" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M112 43 124 14l-28 15Z" fill="#FFD05B" stroke="#111713" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="70" cy="68" rx="48" ry="42" fill="#FF7A59" stroke="#111713" stroke-width="3.5"/>' +
      '<path d="M33 82c-8 6-3 18 7 18M107 82c8 6 3 18-7 18" fill="#FF7A59" stroke="#111713" stroke-width="3.5" stroke-linecap="round"/>' +
      eyes + brows + mouth +
      '<circle cx="36" cy="74" r="5" fill="#FFD05B" opacity=".75"/><circle cx="104" cy="74" r="5" fill="#FFD05B" opacity=".75"/>' +
      '<path d="M64 28l6-7 6 7" fill="none" stroke="#111713" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";
  }

  function cleanWhy(q) {
    const ans = String(S.correctAnswerText(q) || "").trim();
    let why = String(q.why || "").trim();
    if (!why) return "";
    if (ans) {
      const seps = [" — ", " – ", " - ", ": "];
      for (let i = 0; i < seps.length; i++) {
        const suffix = seps[i] + ans;
        if (why.toLowerCase().endsWith(suffix.toLowerCase())) {
          why = why.slice(0, why.length - suffix.length).trim();
          break;
        }
      }
      if (why.toLowerCase() === ans.toLowerCase()) why = "";
    }
    if (!why) return "";
    if (!/[.!?…]$/.test(why)) why += ".";
    return why;
  }

  function feedbackHTML(q) {
    const mode = SESS.mode;
    const last = SESS.answers[SESS.answers.length - 1];
    const correct = last ? last.correct : false;
    const combo = SESS.combo;
    let head;
    if (SESS.timedOut) head = "Time's up!";
    else if (correct) {
      if (mode.id === "boss") head = "Direct hit!";
      else if (combo >= 3) head = "On fire! " + combo + " in a row.";
      else head = rand(CORRECT_HEADS);
    } else {
      head = mode.id === "boss" ? "The Titan strikes back." : rand(WRONG_HEADS);
    }
    const why = cleanWhy(q);
    const answerLine = !correct
      ? "<b>Correct answer:</b> " + esc(S.correctAnswerText(q)) + ". "
      : "";
    const earn = correct
      ? ICON("coin", 15) + " +" + mode.coinsPerCorrect + " pts <i>·</i> " + ICON("bolt", 14) + " +" + mode.xpPerCorrect + " XP"
      : (mode.id === "boss" ? "A life was lost — shake it off." : "No points for this one. Now you know it.");
    const action = mode.id === "blitz"
      ? '<span class="fb-auto">' + ICON("bolt", 14) + " Next question…</span>"
      : '<button type="button" class="btn btn-primary" id="next-btn">' + nextLabel() + " " + ICON("arrow-right", 16) + "</button>";
    return (
      '<div class="feedback ' + (correct ? "ok" : "no") + '" role="status" aria-live="polite">' +
        '<div class="fb-main">' +
          '<span class="fb-ic">' + ICON(correct ? "check" : "x", 22) + "</span>" +
          '<div class="fb-copy"><strong>' + esc(head) + "</strong><p>" + answerLine + esc(why) + "</p></div>" +
        "</div>" +
        '<div class="fb-foot"><span class="fb-earn">' + earn + "</span>" + action + "</div>" +
      "</div>"
    );
  }

  function questionAreaHTML(q) {
    const mode = SESS.mode;
    const isExam = mode.id === "exam";
    const graded = SESS.graded;
    let html = "";
    if (q.type === "mcq") {
      const selected = isExam ? SESS.examResponses[SESS.index] : SESS.response;
      html += '<div class="options" role="group" aria-label="Answer options">' + q.options.map(function (opt, i) {
        let cls = "option";
        if (SESS.removed.includes(i)) cls += " is-removed";
        if (isExam) {
          if (selected === i) cls += " is-selected";
        } else if (graded) {
          if (i === q.correct) cls += " is-correct";
          else if (i === selected) cls += " is-wrong";
          else cls += " is-dim";
        }
        const disabled = graded || SESS.removed.includes(i);
        let mark = "";
        if (!isExam && graded) {
          if (i === q.correct) mark = '<span class="opt-mark opt-ok">' + ICON("check", 18) + "</span>";
          else if (i === selected) mark = '<span class="opt-mark opt-no">' + ICON("x", 18) + "</span>";
        }
        const pressed = isExam ? (selected === i) : (graded && selected === i);
        return '<button type="button" class="' + cls + '" data-option="' + i + '"' + (disabled ? " disabled" : "") + (isExam ? ' aria-pressed="' + !!pressed + '"' : "") + ">" +
          '<span class="opt-key">' + LETTERS[i] + '</span><span class="opt-text">' + esc(opt) + "</span>" + mark +
        "</button>";
      }).join("") + "</div>";
    } else {
      const val = isExam ? (SESS.examResponses[SESS.index] || "") : (SESS.draft || (graded && SESS.response != null ? SESS.response : ""));
      const placeholder = "Type your answer…";
      const sttOn = !isExam && !graded && window.RevoraPrefs && window.RevoraPrefs.get().stt && window.RevoraPrefs.sttSupported && window.RevoraPrefs.sttSupported();
      const micBtn = sttOn ? '<button type="button" class="icon-btn mic-btn" id="mic-btn" aria-label="Speak your answer" title="Speak your answer" aria-pressed="false">' + ICON("mic", 17) + "</button>" : "";
      if (isExam) {
        html += '<div class="answer-form"><div class="answer-input-wrap"><input class="answer-input" id="answer-input" type="text" inputmode="' + (q.numeric ? "decimal" : "text") + '" placeholder="' + placeholder + '" value="' + esc(val) + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><span class="input-key">Enter ↵</span></div><p class="answer-help">' + (q.numeric ? "Give a number — units are optional." : "Type your answer, then press Enter or Next.") + "</p></div>";
      } else {
        html += '<form class="answer-form" id="answer-form" autocomplete="off" novalidate><div class="answer-input-wrap"><input class="answer-input" id="answer-input" type="text" inputmode="' + (q.numeric ? "decimal" : "text") + '" placeholder="' + placeholder + '" value="' + esc(val) + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"' + (graded ? " disabled" : "") + '>' + micBtn + '<button type="submit" class="btn btn-primary btn-lg answer-submit"' + (graded ? " disabled" : "") + ">Check answer</button></div>" +
          '<p class="answer-help">' + (q.numeric ? "Give a number — units are optional." : "Spelling and accents are checked kindly.") + "</p></form>";
      }
      if (SESS.hintText && !graded) html += '<div class="hint-line">' + ICON("sparkles", 15) + " <span>" + esc(SESS.hintText) + "</span></div>";
    }
    if (graded) html += feedbackHTML(q);
    if (isExam) {
      html += '<div class="exam-bar">' +
        '<button type="button" class="btn btn-ghost" id="exam-prev"' + (SESS.index === 0 ? " disabled" : "") + ">" + ICON("arrow-left", 16) + " Previous</button>" +
        '<div class="exam-dots" id="exam-dots" aria-hidden="true">' + SESS.questions.map(function (_, i) {
          const done = examValue(i) !== null;
          return '<span class="exam-dot ' + (done ? "answered " : "") + (i === SESS.index ? "current" : "") + '"></span>';
        }).join("") + "</div>" +
        '<button type="button" class="btn btn-primary" id="exam-next"></button>' +
      "</div>";
    }
    return html;
  }

  function renderSession() {
    const root = U.$("#session-root");
    if (!root) return;
    if (!SESS) { root.innerHTML = ""; root.classList.remove("is-open"); return; }
    if (SESS.phase === "results") { renderResults(); return; }
    const mode = SESS.mode;
    const meta = SESS.meta;
    const q = currentQ();
    const isExam = mode.id === "exam";
    const isBlitz = mode.id === "blitz";
    const total = SESS.questions.length;
    const answeredCount = SESS.answers.length;
    const coinsSoFar = SESS.answers.reduce(function (a, item) { return a + (item.correct ? mode.coinsPerCorrect : 0); }, 0);
    const qNumber = isBlitz ? answeredCount + 1 : SESS.index + 1;
    let progressPct;
    if (isBlitz) progressPct = Math.min(100, (SESS.timeLeft / 60) * 100);
    else if (isExam) progressPct = (SESS.index + 1) / total * 100;
    else progressPct = ((SESS.index + (SESS.graded ? 1 : 0)) / total) * 100;

    let hud = "";
    if (mode.id === "boss") hud += '<div class="hud-hearts" title="Lives">' + heartsHTML(SESS.lives, mode.lives) + "</div>";
    if (isBlitz || isExam) hud += '<div class="hud-timer" id="hud-timer">' + ICON("timer", 17) + ' <span id="timer-text">' + U.clock(SESS.timeLeft) + "</span></div>";
    if (mode.id === "sprint") hud += '<div class="hud-combo ' + (SESS.combo >= 2 ? "on" : "") + '">' + ICON("flame", 16) + " <span>" + SESS.combo + " streak</span></div>";
    if (isBlitz) hud += '<div class="hud-score" title="Questions answered">' + ICON("check", 16) + " <span>" + answeredCount + "</span></div>";
    if (!isExam) hud += '<div class="hud-coins" title="Points earned so far">' + ICON("coin", 16) + " <span>+" + coinsSoFar + "</span></div>";

    let boss = "";
    if (mode.id === "boss") {
      const hpPct = (SESS.bossHp / mode.bossHp) * 100;
      const timerPct = (SESS.perQLeft / (mode.perQuestion * (SESS.timeFactor || 1))) * 100;
      const animCls = SESS.bossAnim === "hit" ? " is-hit" : (SESS.bossAnim === "miss" ? " is-happy" : "");
      boss = '<div class="boss-zone">' +
        '<div class="boss-art mood-' + bossMood() + animCls + '">' + bossArtSVG() + "</div>" +
        '<div class="boss-info">' +
          '<div class="boss-name-row"><strong>The Topic Titan</strong><span>' + SESS.bossHp + " / " + mode.bossHp + " HP</span></div>" +
          '<div class="boss-hp-bar"><span style="width:' + hpPct + '%"></span></div>' +
          '<div class="boss-quote">' + esc(bossQuote()) + "</div>" +
        "</div>" +
        '<div class="boss-timer-wrap">' +
          '<span class="boss-timer-label">' + ICON("timer", 15) + ' <span id="q-timer-text">' + Math.max(0, Math.ceil(SESS.perQLeft)) + "s</span></span>" +
          '<div class="bar"><span id="q-timer-bar" style="width:' + timerPct + '%"></span></div>' +
        "</div>" +
      "</div>";
    }

    const ttsOn = !!(window.RevoraPrefs && window.RevoraPrefs.get().tts && window.RevoraPrefs.speechSupported && window.RevoraPrefs.speechSupported());
    const ttsUI = ttsOn ? '<button type="button" class="icon-btn q-tts" id="q-tts" aria-label="Read the question aloud" title="Read aloud">' + ICON("volume", 17) + "</button>" : "";
    const hintUI = (!isExam && mode.hints > 0 && !SESS.graded)
      ? (SESS.hintsLeft > 0
        ? '<button type="button" class="hint-btn" id="hint-btn">' + ICON("sparkles", 15) + " " + (q.type === "mcq" ? "50:50" : "Hint") + ' <span>' + SESS.hintsLeft + "</span></button>"
        : '<span class="hint-used">' + ICON("sparkles", 14) + " No hints left</span>")
      : "";

    root.innerHTML =
      '<div class="session-overlay mode-' + mode.id + '" style="' + themeStyle(meta.theme) + '">' +
        '<div class="session-shell">' +
          '<header class="session-top">' +
            '<button type="button" class="icon-btn session-close" data-session-close aria-label="Leave session">' + ICON("x", 20) + "</button>" +
            '<div class="session-title">' +
              '<span class="st-ic">' + ICON(meta.icon || "book", 20) + "</span>" +
              '<div class="st-text"><strong>' + esc(meta.name) + '</strong><small>' + esc(meta.subjectName) + " · " + esc(mode.label) + (meta.smart ? " · Smart mix" : "") + "</small></div>" +
            "</div>" +
            '<div class="session-hud">' + hud + "</div>" +
          "</header>" +
          '<div class="session-progress"><div class="bar bar-session">' + (isBlitz ? '<span id="timer-bar" style="width:' + Math.min(100, progressPct) + '%"></span>' : '<span style="width:' + progressPct + '%"></span>') + "</div></div>" +
          boss +
          '<main class="session-main">' +
            '<div class="q-card ' + (SESS.graded ? "is-graded" : "") + '" id="q-card">' +
              '<div class="q-meta">' +
                '<div class="q-meta-left"><span class="q-pill">' + (q.type === "mcq" ? "Multiple choice" : "Type your answer") + '</span><span class="q-pill q-diff diff-' + q.diff + '">' + (DIFF_LABEL[q.diff] || "Core") + "</span></div>" +
                '<div class="q-meta-right"><span class="q-index">Question <strong>' + qNumber + "</strong>" + (isBlitz ? "" : " of " + total) + "</span>" + ttsUI + hintUI + "</div>" +
              "</div>" +
              '<h2 class="q-text" id="q-text">' + esc(q.q) + "</h2>" +
              questionAreaHTML(q) +
            "</div>" +
          "</main>" +
        "</div>" +
      "</div>";

    root.classList.add("is-open");
    U.$("#session-root").scrollTop = 0;
    bindPlaying();
  }

  function themeStyle(themeName) {
    const t = S.THEMES[themeName] || S.THEMES.lime;
    return "--t-bg:" + t.bg + ";--t-soft:" + t.soft + ";--t-strong:" + t.strong + ";--t-ink:" + t.ink + ";";
  }

  function bindPlaying() {
    const root = U.$("#session-root");
    const mode = SESS.mode;
    const closeBtn = U.$("[data-session-close]", root);
    if (closeBtn) closeBtn.addEventListener("click", requestClose);

    U.$$(".option", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = Number(btn.getAttribute("data-option"));
        if (mode.id === "exam") selectExamOption(i);
        else submitResponse(i);
      });
    });

    const form = U.$("#answer-form", root);
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); submitInput(); });
    const input = U.$("#answer-input", root);
    if (input) {
      input.addEventListener("input", function () {
        if (mode.id === "exam") { SESS.examResponses[SESS.index] = input.value; updateExamFooter(); }
        else SESS.draft = input.value;
      });
      if (!SESS.graded && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
        setTimeout(function () {
          try {
            const live = U.$("#answer-input");
            if (!live || live.disabled || !SESS || SESS.graded) return;
            live.focus({ preventScroll: true });
            live.setSelectionRange(live.value.length, live.value.length);
          } catch (e) { /* noop */ }
        }, 50);
      }
    }
    const ttsBtn = U.$("#q-tts", root);
    if (ttsBtn) ttsBtn.addEventListener("click", function () {
      if (!SESS) return;
      const qq = currentQ();
      let text = qq.q + ".";
      if (qq.type === "mcq") text += " " + qq.options.map(function (o, i) { return LETTERS[i] + ": " + o + "."; }).join(" ");
      if (window.RevoraPrefs && window.RevoraPrefs.speak) window.RevoraPrefs.speak(text);
    });
    const micBtn = U.$("#mic-btn", root);
    if (micBtn) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      micBtn.addEventListener("click", function () {
        if (!SESS || SESS.graded || !SR) return;
        const rec = new SR();
        rec.lang = "en-GB"; rec.interimResults = false; rec.maxAlternatives = 1;
        micBtn.classList.add("is-listening");
        micBtn.setAttribute("aria-pressed", "true");
        rec.onresult = function (ev) {
          let said = "";
          try { said = ev.results[0][0].transcript || ""; } catch (err) { said = ""; }
          const live = U.$("#answer-input");
          if (live && said) {
            live.value = (live.value ? live.value.replace(/\s+$/, "") + " " : "") + said.trim();
            live.dispatchEvent(new Event("input", { bubbles: true }));
            live.focus();
          }
        };
        rec.onerror = function () { U.toast("Could not hear that. Try again.", { icon: "info" }); };
        rec.onend = function () { micBtn.classList.remove("is-listening"); micBtn.setAttribute("aria-pressed", "false"); };
        try { rec.start(); } catch (err) { micBtn.classList.remove("is-listening"); micBtn.setAttribute("aria-pressed", "false"); }
      });
    }
    const hintBtn = U.$("#hint-btn", root);
    if (hintBtn) hintBtn.addEventListener("click", useHint);
    const nextBtn = U.$("#next-btn", root);
    if (nextBtn) nextBtn.addEventListener("click", advance);
    const examPrevBtn = U.$("#exam-prev", root);
    if (examPrevBtn) examPrevBtn.addEventListener("click", examPrev);
    const examNextBtn = U.$("#exam-next", root);
    if (examNextBtn) examNextBtn.addEventListener("click", examNext);
    if (mode.id === "exam") updateExamFooter();
  }

  /* ---------- keyboard ---------- */
  function handleKey(e) {
    if (!SESS) return;
    if (SESS.phase === "results") {
      if (e.key === "Escape") { e.preventDefault(); closeSessionAndRefresh(); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); requestClose(); return; }
    const mode = SESS.mode;
    const q = currentQ();
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    const isTyping = tag === "input" || tag === "textarea" || tag === "select";
    const onButton = e.target && e.target.closest ? e.target.closest("button") : null;

    if (mode.id === "exam") {
      if (isTyping) {
        if (e.key === "Enter") { e.preventDefault(); examNext(); }
        return;
      }
      if (onButton && e.key === "Enter") return;
      const idx = optionIndexFromKey(e.key);
      if (q.type === "mcq" && idx >= 0 && idx < q.options.length) { e.preventDefault(); selectExamOption(idx); return; }
      if (e.key === "Enter") { e.preventDefault(); examNext(); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); examPrev(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); examNext(); return; }
      return;
    }

    if (SESS.graded) {
      const k = String(e.key).toLowerCase();
      if (mode.id !== "blitz" && (e.key === "Enter" || e.key === " " || k === "n")) {
        if (onButton && onButton.id !== "next-btn") return;
        e.preventDefault();
        advance();
      }
      return;
    }

    if (q.type === "mcq") {
      if (onButton && e.key === "Enter") return;
      const idx = optionIndexFromKey(e.key);
      if (idx >= 0 && idx < q.options.length && !SESS.removed.includes(idx)) {
        e.preventDefault(); submitResponse(idx); return;
      }
      if (e.key === "?" || String(e.key).toLowerCase() === "h") { e.preventDefault(); useHint(); return; }
      if (e.key === "Enter") {
        e.preventDefault();
        if (onButton) {
          const i = Number(onButton.getAttribute("data-option"));
          if (i >= 0 && !SESS.removed.includes(i)) submitResponse(i);
        }
      }
    } else {
      if (isTyping) return;
      if (e.key === "Enter") { e.preventDefault(); submitInput(); return; }
      if (e.key === "?" || String(e.key).toLowerCase() === "h") { e.preventDefault(); useHint(); return; }
    }
  }

  /* ---------- rendering: results ---------- */
  function resultRing(pct) {
    const r = 66, c = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(100, pct || 0));
    const off = c * (1 - p / 100);
    return '<svg class="res-ring" viewBox="0 0 160 160" aria-hidden="true">' +
      '<circle class="res-ring-track" cx="80" cy="80" r="' + r + '"/>' +
      '<circle class="res-ring-fill" cx="80" cy="80" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
    "</svg>";
  }

  function resultCopy(res) {
    const mode = SESS.mode;
    const accuracy = res.accuracy;
    let title, sub;
    if (mode.id === "boss") {
      if (res.bossWon) {
        title = "Boss defeated!";
        sub = "You took down the Topic Titan with " + res.correct + " clean hits. That crown is yours.";
      } else {
        title = "The Titan held on.";
        sub = "It had " + SESS.bossHp + " HP left. Review the misses below and take it down next time.";
      }
    } else if (mode.id === "blitz") {
      if (res.total === 0) {
        title = "Time's up!";
        sub = "No answers this round. Hit Play again and get the first one.";
      } else {
        title = "Time's up — nice rush!";
        sub = "You answered " + res.total + " " + U.plural(res.total, "question") + " in 60 seconds and kept " + res.correct + " correct.";
      }
    } else if (mode.id === "exam") {
      if (res.answered === 0) {
        title = "Blank paper.";
        sub = "No answers were recorded, so no points, XP or streak were added. Try the paper again when you are ready.";
      } else if (res.answered < res.total) {
        title = "Paper finished early.";
        sub = "You answered " + res.answered + " of " + res.total + " questions. Unanswered questions score zero, so the paper bonus and flawless bonus did not apply. Answer all " + res.total + " next time to earn them.";
      } else if (accuracy >= 80) {
        title = "Strong paper!";
        sub = "A really strong paper — " + accuracy + "% is excellent going.";
      } else if (accuracy >= 50) {
        title = "Paper complete.";
        sub = "Paper complete. Review the misses and you'll be even sharper next time.";
      } else {
        title = "Paper done.";
        sub = "The review below is where the real gains are. Go through each explanation.";
      }
    } else {
      title = accuracy === 100 ? "Flawless victory!" : (accuracy >= 80 ? "Brilliant session!" : (accuracy >= 50 ? "Solid effort!" : "Good effort."));
      sub = accuracy === 100 ? "Every single answer correct and no hints needed. Clean sweep." : (accuracy >= 80 ? "Super sharp. You're building real mastery." : (accuracy >= 50 ? "A solid session — review the misses and go again." : "Every attempt is progress. The explanations below will help it stick."));
    }
    return { title: title, sub: sub };
  }

  function reviewHTML() {
    return SESS.answers.map(function (a, i) {
      const q = a.q;
      const given = S.answerText(q, a.response);
      const empty = S.isResponseEmpty(q, a.response) && !a.timedOut;
      const yourText = a.timedOut ? "Timed out" : (empty ? "Not answered" : (given || "Not answered"));
      const status = a.correct ? "Correct" : (a.timedOut ? "Timed out" : (empty ? "Not answered" : "Incorrect"));
      return '<div class="review-item ' + (a.correct ? "ok" : "no") + '">' +
        '<div class="ri-head"><span class="ri-ic">' + ICON(a.correct ? "check" : "x", 15) + '</span><span class="ri-num">Question ' + (i + 1) + '</span><span class="ri-status">' + status + "</span>" +
          (a.usedHint ? '<span class="ri-hint">Hint used</span>' : "") + "</div>" +
        '<p class="ri-q">' + esc(q.q) + "</p>" +
        '<div class="ri-ans">' +
          '<div class="ri-ans-col"><small>Your answer</small><strong class="' + (a.correct ? "good" : (empty ? "muted" : "bad")) + '">' + esc(yourText) + "</strong></div>" +
          (!a.correct ? '<div class="ri-ans-col"><small>Correct answer</small><strong class="good">' + esc(S.correctAnswerText(q)) + "</strong></div>" : "") +
        "</div>" +
        '<p class="ri-why"><strong>Why:</strong> ' + esc(cleanWhy(q) || q.why) + "</p>" +
      "</div>";
    }).join("");
  }

  function reportDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    if (s < 60) return s + "s";
    const m = Math.floor(s / 60), r = s % 60;
    return m + "m" + (r ? " " + r + "s" : "");
  }

  /* Mock exam report: topic breakdown, timing and next steps from the real answers. */
  function examReportHTML(res) {
    const mode = SESS.mode;
    const groups = {};
    SESS.answers.forEach(function (a) {
      const k = a.q.subject + ":" + a.q.year + ":" + a.q.topicId;
      if (!groups[k]) groups[k] = { name: a.q.topicName, year: a.q.year, subject: a.q.subject, topicId: a.q.topicId, total: 0, answered: 0, correct: 0 };
      const g = groups[k];
      g.total += 1;
      if (!S.isResponseEmpty(a.q, a.response)) g.answered += 1;
      if (a.correct) g.correct += 1;
    });
    const rows = Object.keys(groups).map(function (k) { return groups[k]; });
    rows.forEach(function (g) { g.pct = g.total ? Math.round((g.correct / g.total) * 100) : 0; });
    rows.sort(function (a, b) { return a.pct - b.pct; });
    const weakest = rows[0] || null;
    const strongest = rows[rows.length - 1] || null;
    const usedSec = Math.round(res.durationSec || 0);
    const allowedSec = Math.round((mode.seconds || 0) * (SESS.timeFactor || 1));
    const avgSec = res.answered ? Math.round(usedSec / res.answered) : 0;
    const targetSec = Math.round(allowedSec / Math.max(1, res.total));
    const timeNote = usedSec <= 0 ? "No timing recorded"
      : (usedSec >= allowedSec - 1
        ? "You used the full " + reportDuration(allowedSec) + "."
        : "You used " + reportDuration(usedSec) + " of " + reportDuration(allowedSec) + (res.answered ? " · about " + avgSec + "s per answered question" : " · no answers") + ".");

    const rowsHTML = rows.map(function (g) {
      return '<div class="rep-row">' +
        '<div class="rep-top"><strong>' + esc(g.name) + '<small>Year ' + g.year + '</small></strong><span>' + g.correct + " / " + g.total + " · " + g.pct + '%</span></div>' +
        '<div class="bar bar-thin"><span style="width:' + g.pct + '%"></span></div>' +
      "</div>";
    }).join("");

    const tips = [];
    if (weakest && weakest.pct < 100) tips.push("Revise " + weakest.name + " first. It is the lowest-scoring topic in this paper.");
    if (res.answered < res.total) tips.push((res.total - res.answered) + " questions were left unanswered. Answer all " + res.total + " to earn the paper bonus and qualify for the flawless bonus.");
    if (avgSec > targetSec + 5) tips.push("Pace check: you averaged " + avgSec + "s per question. Aim for about " + targetSec + "s per question so you finish with time to check.");
    else if (res.answered > 0 && res.answered === res.total && usedSec > 0 && usedSec < allowedSec * 0.45) tips.push("You finished with plenty of time left. Use it to re-read longer questions and check working.");
    tips.push("Next mock: " + (weakest && weakest.pct < 60 ? "warm up with a Sprint on " + weakest.name + ", then try the full paper again." : "try a full 20-question paper again and aim to beat " + res.accuracy + "%."));

    return '<section class="rep-card" aria-label="Mock exam report">' +
      '<div class="rep-head"><div><span class="kicker">Mock exam report</span><h2>Where your marks came from</h2></div>' +
        '<span class="rep-time">' + ICON("timer", 15) + " <span>" + esc(timeNote) + "</span></span></div>" +
      '<div class="rep-rows">' + rowsHTML + "</div>" +
      '<div class="rep-insights">' +
        (strongest && rows.length > 1 ? "<p><strong>Strongest topic:</strong> " + esc(strongest.name) + " (" + strongest.pct + "%).</p>" : "") +
        tips.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      "</div>" +
      (weakest ? '<div class="rep-actions"><button type="button" class="btn btn-primary btn-sm rep-practice" data-rep-year="' + weakest.year + '" data-rep-subject="' + esc(weakest.subject) + '" data-rep-topic="' + esc(weakest.topicId) + '">' + ICON("bolt", 15) + " Sprint " + esc(weakest.name) + "</button></div>" : "") +
    "</section>";
  }

  /* PC sync note on the results screen when data from the PC is waiting to load. */
  function pcWaitNoteHTML() {
    try {
      const P = window.RevoraPcSync;
      const n = P && typeof P.waitingFromPc === "function" ? P.waitingFromPc() : 0;
      if (!n) return "";
      return ICON("monitor", 16) + " <span>New data is on the PC. It will load when you close this screen.</span>";
    } catch (e) { return ""; }
  }
  function refreshPcWaitNote() {
    if (!SESS || SESS.phase !== "results") return;
    const slot = U.$("#res-pc-note");
    if (slot) slot.innerHTML = pcWaitNoteHTML();
  }

  function renderResults() {
    const root = U.$("#session-root");
    if (!root || !SESS) return;
    const res = SESS.result;
    const mode = SESS.mode;
    const meta = SESS.meta;
    const copy = resultCopy(res);
    const breakdown = '<div class="bd-row"><span>Correct answers <small>' + res.correct + " × " + mode.coinsPerCorrect + ' pts</small></span><strong>+' + res.baseCoins + " pts</strong></div>" +
      res.bonusLines.map(function (b) {
        return '<div class="bd-row"><span>' + esc(b.label) + "</span><strong>+" + b.value + " pts</strong></div>";
      }).join("") +
      (mode.id === "exam" && res.answered < res.total
        ? '<div class="bd-row"><span>Paper bonus <small>answer all ' + res.total + " questions to earn +" + mode.completeBonus + " pts</small></span><strong>+0 pts</strong></div>"
        : "") +
      '<div class="bd-row bd-total"><span>Total points earned</span><strong>+' + res.coinsEarned + " pts</strong></div>";

    const badges = res.newBadges.length ? (
      '<div class="new-badges">' +
        '<span class="nb-kicker">' + ICON("sparkles", 15) + " " + (res.newBadges.length > 1 ? "New badges unlocked" : "New badge unlocked") + "</span>" +
        '<div class="nb-list">' + res.newBadges.map(function (b) {
          const t = S.THEMES[b.theme] || S.THEMES.lime;
          return '<span class="nb-item"><i style="background:' + t.bg + ';color:' + t.ink + '">' + ICON(b.icon, 19) + '</i><span><strong>' + esc(b.name) + "</strong><small>" + esc(b.desc) + "</small></span></span>";
        }).join("") + "</div>" +
      "</div>"
    ) : "";

    const levelup = res.leveledUp ? '<div class="levelup-banner">' + ICON("bolt", 17) + " <span>Level up! You reached <strong>Level " + res.level.level + " · " + esc(res.level.title) + "</strong>.</span></div>" : "";

    const againLabel = meta.smart ? "New smart mix" : "Play again";
    const smartLabel = meta.smart ? (meta.subject === "all" ? "Practice weakest subject" : "New smart mix") : "Smart Practice";
    const smartSubject = meta.smart ? (meta.subject === "all" ? app().state.learn.subject : meta.subject) : meta.subject;

    root.innerHTML =
      '<div class="session-overlay results-overlay mode-' + mode.id + '" style="' + themeStyle(meta.theme) + '">' +
        '<div class="results-wrap">' +
          '<div class="results-card">' +
            '<button type="button" class="icon-btn results-close" data-res-close aria-label="Close results">' + ICON("x", 20) + "</button>" +
            '<div class="res-hero">' +
              '<span class="res-eyebrow">' + ICON(mode.icon, 15) + " " + esc(mode.label) + " · " + esc(meta.name) + " · Year " + meta.year + "</span>" +
              '<div class="res-ring-wrap">' + resultRing(res.accuracy) + '<div class="res-ring-center"><strong>' + res.accuracy + '%</strong><small>' + res.correct + " / " + res.total + " correct</small></div></div>" +
              "<h1>" + esc(copy.title) + "</h1>" +
              '<p class="res-sub">' + esc(copy.sub) + "</p>" +
              '<p id="res-pc-note" class="res-pc-note" role="status" aria-live="polite">' + pcWaitNoteHTML() + "</p>" +
            "</div>" +
            levelup + badges +
            '<div class="res-stats">' +
              '<div class="res-stat"><span class="rs-ic rs-ic-xp">' + ICON("bolt", 20) + "</span><strong>+" + fmt(res.xpEarned) + "</strong><small>XP earned</small></div>" +
              '<div class="res-stat res-stat-coins"><span class="rs-ic">' + ICON("coin", 20) + "</span><strong>+" + fmt(res.coinsEarned) + "</strong><small>points earned</small></div>" +
              '<div class="res-stat"><span class="rs-ic rs-ic-score">' + ICON("target", 20) + "</span><strong>" + res.correct + "/" + res.total + "</strong><small>correct answers</small></div>" +
              '<div class="res-stat"><span class="rs-ic rs-ic-combo">' + ICON("flame", 20) + "</span><strong>" + res.bestCombo + "</strong><small>best answer streak</small></div>" +
            "</div>" +
            '<div class="res-breakdown">' + breakdown + "</div>" +
            (mode.id === "exam" ? examReportHTML(res) : "") +
            '<div class="res-actions">' +
              '<button type="button" class="btn btn-primary btn-lg" data-res-again>' + ICON("rotate", 17) + " " + againLabel + "</button>" +
              '<button type="button" class="btn btn-outline btn-lg" data-res-smart>' + ICON("sparkles", 17) + " " + smartLabel + "</button>" +
              '<button type="button" class="btn btn-ghost btn-lg" data-res-back>' + ICON("arrow-left", 17) + " Back to topics</button>" +
            "</div>" +
            '<div class="res-review">' +
              '<div class="res-review-head"><div><span class="kicker">Learn from every answer</span><h2>Review your answers</h2></div><span class="section-note">' + res.correct + " correct · " + (res.total - res.correct) + " to review</span></div>" +
              '<div class="review-list">' + reviewHTML() + "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>";
    root.classList.add("is-open");
    root.scrollTop = 0;
    bindResults(smartSubject);
  }

  function bindResults(smartSubject) {
    const root = U.$("#session-root");
    if (!root || !SESS) return;
    const meta = SESS.meta;
    /* These buttons replace the results screen, so close it first: PC sync then starts any waiting load. */
    const again = U.$("[data-res-again]", root);
    if (again) again.addEventListener("click", function () {
      const opts = SESS.opts;
      close();
      start(opts);
    });
    const smart = U.$("[data-res-smart]", root);
    if (smart) smart.addEventListener("click", function () {
      const opts = { mode: "sprint", smart: true, year: meta.year, subject: smartSubject };
      close();
      start(opts);
    });
    const back = U.$("[data-res-back]", root);
    if (back) back.addEventListener("click", function () {
      const subj = meta.smart ? (meta.subject === "all" ? app().state.learn.subject : meta.subject) : meta.subject;
      const year = meta.year;
      close();
      app().go("learn?year=" + year + "&subject=" + subj);
    });
    const closeBtn = U.$("[data-res-close]", root);
    if (closeBtn) closeBtn.addEventListener("click", closeSessionAndRefresh);
    U.$$(".rep-practice", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        const ds = btn.dataset;
        const opts = { mode: "sprint", smart: false, year: Number(ds.repYear), subject: ds.repSubject, topicId: ds.repTopic };
        close();
        start(opts);
      });
    });
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("revora:pcsync-waiting", refreshPcWaitNote);
  }

  window.RevoraSession = {
    start: start, close: close, isOpen: isOpen, handleKey: handleKey, requestClose: requestClose
  };
})();
