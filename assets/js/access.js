/* Revora Accessibility & SEND centre: one calm place for reading, focus, sensory, timing and appearance options. */
(function () {
  "use strict";

  const P = window.RevoraPrefs;
  const Plus = window.RevoraPlus;
  if (!P || !Plus) return;

  function U() { return window.RevoraUI; }
  function ICON(name, size) { return U().icon(name, size || 20, ""); }
  function esc(v) { return U().esc(v); }
  function app() { return window.RevoraApp; }
  function cur() { return P.get(); }

  const ACCENT_META = [
    { id: "lime", label: "Lime", color: "#c8f65a" },
    { id: "sky", label: "Sky", color: "#7fcdf2" },
    { id: "coral", label: "Coral", color: "#ff9b80" },
    { id: "amber", label: "Amber", color: "#ffd45f" },
    { id: "mint", label: "Mint", color: "#86e0bf" },
    { id: "lilac", label: "Lilac", color: "#bcaaff" },
    { id: "rose", label: "Rose", color: "#ffadc5" }
  ];
  const OVERLAY_META = [
    { id: "none", label: "None", color: "transparent" },
    { id: "cream", label: "Cream", color: "#ffe0a0" },
    { id: "blue", label: "Blue", color: "#a8d4ff" },
    { id: "rose", label: "Rose", color: "#ffc6da" },
    { id: "mint", label: "Mint", color: "#b2e8cc" }
  ];

  function coreReduceMotion() {
    const a = app();
    return !!(a && a.state && a.state.settings && a.state.settings.reduceMotion);
  }

  function setCoreReduceMotion(on) {
    const a = app();
    if (!a || !a.state || !a.state.settings) return;
    a.state.settings.reduceMotion = !!on;
    if (window.RevoraState) window.RevoraState.saveState(a.state);
    if (typeof a.applySettings === "function") a.applySettings();
  }

  function activeCount(c) {
    const prefs = c || cur();
    let n = 0;
    ["easyRead", "dyslexia", "ruler", "highContrast", "reduceClutter", "simplify", "tts", "stt", "focusMode"].forEach(function (k) {
      if (prefs[k]) n += 1;
    });
    if (prefs.theme !== "system") n += 1;
    if (prefs.accent !== "lime") n += 1;
    if (prefs.overlay !== "none") n += 1;
    if (prefs.fontScale !== 100) n += 1;
    if (prefs.extraTime !== 0) n += 1;
    if (prefs.lineSpacing !== P.DEFAULTS.lineSpacing) n += 1;
    if (prefs.letterSpacing !== 0) n += 1;
    if (prefs.readingSpeed !== 1) n += 1;
    if (coreReduceMotion()) n += 1;
    return n;
  }

  function formatRange(key, value) {
    const n = Number(value);
    if (key === "fontScale") return Math.round(n) + "%";
    if (key === "lineSpacing") return n.toFixed(1) + "×";
    if (key === "letterSpacing") return n.toFixed(2) + "em";
    if (key === "readingSpeed") return n.toFixed(1) + "×";
    return String(value);
  }

  function activeLabel(n) {
    return n + (n === 1 ? " adjustment on" : " adjustments on");
  }

  function panelHead(icon, headingId, title, sub) {
    return '<div class="pk-head"><span class="pk-head-ic">' + ICON(icon, 20) + '</span><div><h2 id="' + headingId + '">' + esc(title) + "</h2><p>" + esc(sub) + "</p></div></div>";
  }

  function toggleRow(key, label, desc, opts) {
    const o = opts || {};
    const on = o.core ? coreReduceMotion() : !!cur()[key];
    const attrs = o.core
      ? ' data-pk-core-motion data-action="pk-core-motion"'
      : ' data-pk-toggle="' + key + '" data-action="pk-toggle" data-key="' + key + '"';
    const note = o.unsupported ? " <em>Not supported in this browser.</em>" : "";
    return '<div class="pk-row"><div class="pk-row-text"><strong>' + esc(label) + "</strong><small>" + esc(desc) + note + "</small></div>" +
      '<button type="button" class="toggle ' + (on ? "on" : "") + '" role="switch" aria-checked="' + (on ? "true" : "false") + '" aria-label="' + esc(label) + '"' + attrs + (o.disabled ? " disabled" : "") + "><span></span></button></div>";
  }

  function sliderRow(key, label, desc, min, max, step) {
    const value = cur()[key];
    return '<div class="pk-row pk-row-stack"><div class="pk-row-text"><strong>' + esc(label) + "</strong><small>" + esc(desc) + "</small></div>" +
      '<div class="pk-slider-row"><input class="pk-slider" id="pk-slider-' + key + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '" data-pk-range="' + key + '" aria-label="' + esc(label) + '">' +
      '<output class="pk-slider-val" id="pk-out-' + key + '">' + formatRange(key, value) + "</output></div></div>";
  }

  function choiceBtn(action, group, value, label, isOn, extra) {
    return '<button type="button" class="pk-choice" data-action="' + action + '" data-pk-choice="' + group + '" data-value="' + esc(value) + '" aria-pressed="' + (isOn ? "true" : "false") + '">' + (extra || "") + esc(label) + "</button>";
  }

  function buildHTML() {
    const c = cur();
    const ttsOk = P.speechSupported();
    const sttOk = P.sttSupported();

    const themeChoices = [
      { v: "light", l: "Light", i: "sun" },
      { v: "dark", l: "Dark", i: "moon" },
      { v: "system", l: "Follow device", i: "monitor" }
    ].map(function (t) {
      return choiceBtn("pk-theme", "theme", t.v, t.l, c.theme === t.v, ICON(t.i, 15));
    }).join("");

    const swatches = ACCENT_META.map(function (a) {
      const on = c.accent === a.id;
      return '<button type="button" class="pk-swatch" data-action="pk-accent" data-pk-choice="accent" data-value="' + a.id + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(a.label) + ' accent" title="' + esc(a.label) + '" style="background:' + a.color + '">' + (on ? ICON("check", 16) : "") + "</button>";
    }).join("");

    const overlays = OVERLAY_META.map(function (o) {
      const dot = o.id === "none" ? "" : '<span class="pk-dot" style="background:' + o.color + '"></span>';
      return choiceBtn("pk-overlay", "overlay", o.id, o.label, c.overlay === o.id, dot);
    }).join("");

    const extras = [
      { v: "0", l: "No extra time" },
      { v: "25", l: "+25% time" },
      { v: "50", l: "+50% time" }
    ].map(function (x) {
      return choiceBtn("pk-extra", "extra", x.v, x.l, String(c.extraTime) === x.v);
    }).join("");

    const appearance =
      '<section class="pk-panel" aria-labelledby="pk-h-appearance">' +
        panelHead("sun", "pk-h-appearance", "Appearance", "Light or dark, plus an accent colour you like.") +
        '<div class="pk-field"><span class="pk-field-label">Theme</span><div class="pk-choices">' + themeChoices + "</div></div>" +
        '<div class="pk-field"><span class="pk-field-label">Accent colour</span><div class="pk-swatches" role="group" aria-label="Accent colour">' + swatches + "</div></div>" +
        toggleRow("highContrast", "High contrast", "Stronger borders, darker labels and clearer focus rings.") +
      "</section>";

    const reading =
      '<section class="pk-panel" aria-labelledby="pk-h-reading">' +
        panelHead("bookOpen", "pk-h-reading", "Reading comfort", "For dyslexia, visual stress or any time text feels hard to read.") +
        toggleRow("easyRead", "Easy-read font", "Switches Revora to Atkinson Hyperlegible, a clear font with distinct letter shapes.") +
        sliderRow("fontScale", "Text size", "Makes questions, answers, results and main page text bigger.", 90, 150, 5) +
        sliderRow("lineSpacing", "Line spacing", "Adds more room between lines of text.", 1.3, 2.2, 0.1) +
        sliderRow("letterSpacing", "Letter spacing", "Spreads letters slightly apart.", 0, 0.12, 0.01) +
        toggleRow("dyslexia", "Dyslexia-friendly spacing", "Adds extra word spacing and letterspacing to reading text.") +
        toggleRow("ruler", "Reading ruler", "A highlighted strip follows your pointer so your eyes keep their place.") +
        '<div class="pk-field"><span class="pk-field-label">Colour overlay</span><div class="pk-choices" role="group" aria-label="Colour overlay">' + overlays + "</div></div>" +
      "</section>";

    const focus =
      '<section class="pk-panel" aria-labelledby="pk-h-focus">' +
        panelHead("target", "pk-h-focus", "Focus & attention", "Helpful for ADHD, autism and busy days.") +
        toggleRow("reduceClutter", "Reduce visual clutter", "Hides decorations, side widgets and heavy shadows.") +
        toggleRow("focusMode", "Focus mode", "Hides the top search bar and footer so only your work is on screen.") +
        toggleRow("simplify", "Simplified questions", "Hides extra labels and helper text around each question.") +
        toggleRow("breakReminders", "Break reminders", "The focus timer prompts you to take a short break when a session ends.") +
        '<div class="pk-links">' +
          '<button type="button" class="btn btn-outline btn-sm" data-route="tools">' + ICON("timer", 15) + " Open focus timer</button>" +
          '<button type="button" class="btn btn-outline btn-sm" data-route="learn">' + ICON("bolt", 15) + " Pick a topic for a short session</button>" +
        "</div>" +
      "</section>";

    const sensory =
      '<section class="pk-panel" aria-labelledby="pk-h-sensory">' +
        panelHead("volume", "pk-h-sensory", "Sensory, motion & voice", "Control movement, sound and how text is read aloud.") +
        toggleRow("", "Reduce motion", "Turns off extra animation, confetti and smooth scrolling. This is the same setting as in Settings.", { core: true }) +
        toggleRow("tts", "Read aloud", "Adds a speaker button to questions so Revora can read them to you.", { disabled: !ttsOk, unsupported: !ttsOk }) +
        sliderRow("readingSpeed", "Reading speed", "Changes how fast the read-aloud voice speaks.", 0.6, 1.6, 0.1) +
        '<div class="pk-links">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="pk-voice-test"' + (ttsOk ? "" : " disabled") + ">" + ICON("volume", 15) + " Hear a sample</button>" +
        "</div>" +
        toggleRow("stt", "Speak your answer", "Adds a microphone button to typed questions so you can dictate instead of typing.", { disabled: !sttOk, unsupported: !sttOk }) +
      "</section>";

    const timing =
      '<section class="pk-panel" aria-labelledby="pk-h-timing">' +
        panelHead("timer", "pk-h-timing", "Timing & support", "More time to think, and a reminder of the keyboard controls.") +
        '<div class="pk-field"><span class="pk-field-label" id="pk-extra-label">Extra working time</span>' +
          '<div class="pk-choices" role="group" aria-labelledby="pk-extra-label">' + extras + "</div>" +
          '<small class="pk-copy">Extra time is added to Boss Battle questions and Exam Paper practice. Blitz stays at 60 seconds. It is for practice in Revora only, not a replacement for formal access arrangements in official exams.</small>' +
        "</div>" +
        '<span class="pk-sub">Keyboard shortcuts</span>' +
        '<div class="pk-keys">' +
          "<kbd>A–D</kbd><span>Choose a multiple-choice answer</span>" +
          "<kbd>1–4</kbd><span>Choose an answer by number</span>" +
          "<kbd>Enter</kbd><span>Submit an answer or go to the next question</span>" +
          "<kbd>H</kbd><span>Use a hint (or 50:50)</span>" +
          "<kbd>← →</kbd><span>Move between questions in an Exam Paper</span>" +
          "<kbd>Esc</kbd><span>Leave a session (Revora asks first)</span>" +
          "<kbd>Ctrl / ⌘ + K</kbd><span>Search for a topic</span>" +
        "</div>" +
      "</section>";

    const maths =
      '<section class="pk-panel" aria-labelledby="pk-h-maths">' +
        panelHead("calculator", "pk-h-maths", "Maths & working out", "Support for dyscalculia and anyone who finds numbers stressful.") +
        '<p class="pk-copy">Every Revora question shows the correct answer and why. These options help you slow down and see each step.</p>' +
        '<ul class="pk-list">' +
          "<li><strong>Simplified questions</strong> removes extra labels so the task is clear.</li>" +
          "<li><strong>Read aloud</strong> reads numbers, symbols and units to you.</li>" +
          "<li><strong>Extra working time</strong> gives more room to work through calculations.</li>" +
          "<li><strong>Spacing options</strong> keep lines of numbers easier to track.</li>" +
        "</ul>" +
        '<div class="pk-links">' +
          '<button type="button" class="btn btn-outline btn-sm" data-route="tools">' + ICON("calculator", 15) + " Study tools</button>" +
          '<button type="button" class="btn btn-outline btn-sm" data-route="timetable">' + ICON("calendar", 15) + " Plan short sessions</button>" +
        "</div>" +
      "</section>";

    return (
      '<div class="page page-access" id="pk-root">' +
        '<div class="page-head">' +
          "<div><span class=\"kicker\">Accessibility &amp; SEND</span><h1>Learn your way.</h1>" +
          "<p>Pick what helps you read, focus and show what you know. Every option is free, applies straight away and stays on this device.</p></div>" +
          '<div class="head-stat"><span class="head-stat-ic">' + ICON("sliders", 22) + '</span><div><strong id="pk-active-count">' + activeLabel(activeCount(c)) + "</strong><small>Saved automatically</small></div></div>" +
        "</div>" +
        '<div class="pk-note">' + ICON("info", 17) + "<span><strong>You are in charge.</strong> There is no right combination. Try something, and if it does not help, turn it off. Reading, focus and timing support are free for everyone and are never locked behind a paid plan.</span></div>" +
        '<div class="pk-grid">' + appearance + reading + focus + sensory + timing + maths + "</div>" +
        '<div class="pk-foot"><div class="pk-foot-copy">' + ICON("rotate", 15) + " <span>Preferences are stored on this device only and follow your device theme when set to Follow device.</span></div>" +
          '<button type="button" class="btn btn-ghost" data-action="pk-reset">' + ICON("rotate", 16) + " Reset accessibility &amp; appearance</button></div>" +
      "</div>"
    );
  }

  function renderAccess() { return buildHTML(); }

  function syncControls() {
    const root = document.getElementById("pk-root");
    if (!root || !window.RevoraUI) return;
    const U0 = window.RevoraUI;
    const c = P.get();

    U0.$$("[data-pk-toggle]", root).forEach(function (btn) {
      const key = btn.getAttribute("data-pk-toggle");
      const on = !!c[key];
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });

    U0.$$("[data-pk-core-motion]", root).forEach(function (btn) {
      const on = coreReduceMotion();
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });

    U0.$$("[data-pk-choice]", root).forEach(function (btn) {
      const group = btn.getAttribute("data-pk-choice");
      const val = btn.getAttribute("data-value");
      let on = false;
      if (group === "theme") on = String(c.theme) === val;
      else if (group === "accent") on = String(c.accent) === val;
      else if (group === "overlay") on = String(c.overlay) === val;
      else if (group === "extra") on = String(c.extraTime) === val;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    U0.$$("[data-pk-range]", root).forEach(function (input) {
      const key = input.getAttribute("data-pk-range");
      if (document.activeElement !== input) input.value = c[key];
      const out = U0.$("#pk-out-" + key, root);
      if (out) out.textContent = formatRange(key, Number(input.value));
    });

    const count = U0.$("#pk-active-count", root);
    if (count) count.textContent = activeLabel(activeCount(c));

    const voiceBtn = U0.$('[data-action="pk-voice-test"]', root);
    if (voiceBtn) voiceBtn.disabled = !P.speechSupported();
  }

  /* ---------- actions ---------- */
  const actions = {
    "open-access": function () {
      const ui = U();
      if (ui && typeof ui.isModalOpen === "function" && ui.isModalOpen() && typeof ui.closeModal === "function") ui.closeModal();
      if (app() && typeof app().go === "function") app().go("access");
    },
    "pk-toggle": function (ds) {
      const key = ds.key;
      if (!key || !(key in cur())) return;
      const patch = {};
      patch[key] = !cur()[key];
      P.set(patch);
      syncControls();
    },
    "pk-core-motion": function () {
      setCoreReduceMotion(!coreReduceMotion());
      syncControls();
    },
    "pk-theme": function (ds) {
      P.set({ theme: ds.value });
      syncControls();
    },
    "pk-accent": function (ds) {
      P.set({ accent: ds.value });
      syncControls();
    },
    "pk-overlay": function (ds) {
      P.set({ overlay: ds.value });
      syncControls();
    },
    "pk-extra": function (ds) {
      P.set({ extraTime: Number(ds.value) || 0 });
      syncControls();
    },
    "pk-voice-test": function () {
      if (!P.speak("Here is how Revora sounds at this reading speed. You can change the speed whenever you like.")) {
        U().toast("Read aloud is not supported in this browser.", { icon: "info" });
      }
    },
    "pk-reset": function () {
      U().confirmDialog({
        title: "Reset accessibility settings?",
        icon: "rotate",
        text: "This puts theme, accent colour, reading, focus and timing options back to their defaults. Your progress, points and notes are not touched.",
        confirmLabel: "Reset settings",
        cancelLabel: "Keep my settings",
        onConfirm: function () {
          P.reset();
          setCoreReduceMotion(false);
          syncControls();
          U().toast("Accessibility settings reset.", { icon: "check" });
        }
      });
    }
  };

  /* Sliders apply as you drag, without re-rendering the view (keeps focus). */
  document.addEventListener("input", function (e) {
    const el = e.target;
    if (!el || !el.getAttribute) return;
    const key = el.getAttribute("data-pk-range");
    if (!key) return;
    const patch = {};
    patch[key] = Number(el.value);
    P.set(patch);
    syncControls();
  });

  Plus.registerView("access", "Accessibility & SEND", renderAccess);
  Plus.registerNav([{
    route: "access",
    label: "Accessibility",
    icon: "sliders",
    desc: "Reading comfort, focus, read-aloud, extra time, themes and SEND support."
  }]);
  Plus.registerActions(actions);
  Plus.onAfterRender(function (routeName) {
    if (routeName === "access") syncControls();
  });
  Plus.onApply(function () {
    P.apply();
    syncControls();
  });

  window.RevoraAccess = {
    renderAccess: renderAccess,
    syncControls: syncControls,
    activeCount: activeCount,
    _test: { activeCount: activeCount, formatRange: formatRange, activeLabel: activeLabel }
  };
})();
