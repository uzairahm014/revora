/* Revora Study Toolkit: focus timer, notes, formula sheets, periodic table, unit converter and calculator. */
(function () {
  "use strict";

  const KEY = "revora_tools_v1";
  const TABS = [
    { id: "focus", label: "Focus", icon: "timer" },
    { id: "notes", label: "Notes", icon: "edit" },
    { id: "formulas", label: "Formulas", icon: "bookOpen" },
    { id: "periodic", label: "Periodic table", icon: "table" },
    { id: "converter", label: "Converter", icon: "scale" },
    { id: "calculator", label: "Calculator", icon: "calculator" }
  ];
  const FOCUS_PRESETS = [
    { id: "quick", label: "Quick", focus: 15, brk: 3 },
    { id: "classic", label: "Classic", focus: 25, brk: 5 },
    { id: "deep", label: "Deep", focus: 45, brk: 10 }
  ];
  const NOTE_BODY_MAX = 30000;

  function Plus() { return window.RevoraPlus; }
  function UI() { return window.RevoraUI; }
  function App() { return window.RevoraApp; }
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
  function sound(kind) {
    const u = UI();
    if (u && typeof u.sound === "function") u.sound(kind);
  }
  function notify(payload) {
    if (window.RevoraNotify && typeof window.RevoraNotify.push === "function") window.RevoraNotify.push(payload);
  }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function cssEsc(v) { return String(v).replace(/["\\]/g, "\\$&"); }
  function uid(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* ---------- date helpers ---------- */
  function toKey(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function todayKey() { return toKey(new Date()); }
  function fromKey(key) {
    const p = String(key == null ? "" : key).split("-").map(Number);
    if (p.length !== 3 || !p.every(Number.isFinite)) return null;
    const d = new Date(p[0], p[1] - 1, p[2], 12, 0, 0, 0);
    if (d.getFullYear() !== p[0] || d.getMonth() !== p[1] - 1 || d.getDate() !== p[2]) return null;
    return d;
  }
  function addDaysKey(key, n) {
    const d = fromKey(key);
    if (!d) return key;
    d.setDate(d.getDate() + Number(n || 0));
    return toKey(d);
  }
  function weekdayShort(key) {
    const d = fromKey(key);
    return d ? d.toLocaleDateString("en-GB", { weekday: "short" }).slice(0, 2) : "";
  }

  /* ---------- storage ---------- */
  let memory = null;

  function defaultStore() { return { notes: [], focus: {} }; }
  function sanitizeStore(raw) {
    const out = defaultStore();
    if (!raw || typeof raw !== "object") return out;
    (Array.isArray(raw.notes) ? raw.notes : []).forEach(function (n, i) {
      if (!n || typeof n !== "object") return;
      out.notes.push({
        id: String(n.id || ("n" + i + "-" + Date.now())).slice(0, 40),
        title: String(n.title == null ? "" : n.title).slice(0, 80),
        subjectId: String(n.subjectId == null ? "" : n.subjectId).slice(0, 24),
        body: String(n.body == null ? "" : n.body).slice(0, NOTE_BODY_MAX),
        createdAt: Number(n.createdAt) || Date.now(),
        updatedAt: Number(n.updatedAt) || Number(n.createdAt) || Date.now()
      });
    });
    if (raw.focus && typeof raw.focus === "object") {
      Object.keys(raw.focus).forEach(function (k) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
        const v = raw.focus[k];
        if (!v || typeof v !== "object") return;
        out.focus[k] = {
          minutes: Math.max(0, Math.round(Number(v.minutes) || 0)),
          sessions: Math.max(0, Math.round(Number(v.sessions) || 0))
        };
      });
    }
    return out;
  }
  function loadStore() {
    if (memory) return memory;
    let raw = null;
    try {
      if (window.localStorage) raw = JSON.parse(window.localStorage.getItem(KEY) || "null");
    } catch (e) { raw = null; }
    memory = sanitizeStore(raw);
    return memory;
  }
  function persist() {
    try {
      if (window.localStorage) window.localStorage.setItem(KEY, JSON.stringify(loadStore()));
    } catch (e) { /* private mode: keep in memory only */ }
  }

  /* ---------- module view state ---------- */
  let activeTab = "focus";
  let notesEditingId = null;
  let noteSearch = "";
  let noteSaveTimer = null;
  let formulaCategory = "all";
  let formulaQuery = "";
  let selectedElement = 1;
  let conv = { cat: "length", from: "m", to: "km", a: "1", b: "0.001" };
  let calcExpr = "";
  let calcAngle = "DEG";
  let calcOut = { ok: null, text: "" };
  let calcHistory = [];
  let quadA = "1", quadB = "-5", quadC = "6";
  let convInternal = false;

  /* ---------- focus timer runtime ---------- */
  const focusRt = {
    preset: "classic",
    phase: "focus",
    running: false,
    endsAt: 0,
    remainingMs: 25 * 60000,
    tickHandle: null
  };
  function presetById(id) { return FOCUS_PRESETS.find(function (p) { return p.id === id; }) || FOCUS_PRESETS[1]; }
  function focusPhaseMs() {
    const p = presetById(focusRt.preset);
    return (focusRt.phase === "focus" ? p.focus : p.brk) * 60000;
  }
  function todayFocus() {
    const store = loadStore();
    const d = store.focus[todayKey()];
    return d ? { minutes: d.minutes, sessions: d.sessions } : { minutes: 0, sessions: 0 };
  }
  function weekFocus() {
    const store = loadStore();
    const today = todayKey();
    const out = [];
    for (let i = 6; i >= 0; i--) {
      const k = addDaysKey(today, -i);
      const d = store.focus[k];
      out.push({ key: k, label: weekdayShort(k), minutes: d ? d.minutes : 0, sessions: d ? d.sessions : 0, today: k === today });
    }
    return out;
  }
  function recordFocus(minutes) {
    const store = loadStore();
    const k = todayKey();
    const cur = store.focus[k] || { minutes: 0, sessions: 0 };
    cur.minutes += Math.max(0, Math.round(minutes || 0));
    cur.sessions += 1;
    store.focus[k] = cur;
    persist();
    return cur;
  }
  function ensureTicker() {
    if (focusRt.tickHandle) return;
    focusRt.tickHandle = setInterval(focusTick, 250);
  }
  function stopTicker() {
    if (focusRt.tickHandle) { clearInterval(focusRt.tickHandle); focusRt.tickHandle = null; }
  }
  function startFocus() {
    if (focusRt.running) return;
    if (focusRt.remainingMs <= 0) focusRt.remainingMs = focusPhaseMs();
    focusRt.running = true;
    focusRt.endsAt = Date.now() + focusRt.remainingMs;
    ensureTicker();
    syncFocusDom();
  }
  function pauseFocus() {
    if (!focusRt.running) return;
    focusRt.remainingMs = Math.max(0, focusRt.endsAt - Date.now());
    focusRt.running = false;
    stopTicker();
    syncFocusDom();
  }
  function resetFocus(silent) {
    focusRt.running = false;
    focusRt.phase = "focus";
    focusRt.remainingMs = presetById(focusRt.preset).focus * 60000;
    focusRt.endsAt = 0;
    stopTicker();
    if (!silent) syncFocusDom();
  }
  function setFocusPreset(id) {
    if (!FOCUS_PRESETS.some(function (p) { return p.id === id; })) return;
    if (focusRt.running) { toast("Pause or reset the timer before changing the preset.", { icon: "info" }); return; }
    focusRt.preset = id;
    focusRt.phase = "focus";
    focusRt.remainingMs = presetById(id).focus * 60000;
    syncFocusDom();
  }
  function focusTick() {
    if (!focusRt.running) { stopTicker(); return; }
    const now = Date.now();
    const remaining = focusRt.endsAt - now;
    if (remaining > 0) {
      focusRt.remainingMs = remaining;
      syncFocusDom();
      return;
    }
    const finished = focusRt.phase;
    const p = presetById(focusRt.preset);
    if (finished === "focus") {
      recordFocus(p.focus);
      focusRt.phase = "break";
      focusRt.remainingMs = p.brk * 60000;
      focusRt.endsAt = now + focusRt.remainingMs;
      focusRt.running = true;
      sound("finish");
      toast("Focus session complete. Take a short break.", { icon: "check" });
      notify({ id: "focus-" + now, kind: "focus", title: "Focus session complete", body: "Well done — take a short break.", route: "tools" });
    } else {
      focusRt.phase = "focus";
      focusRt.running = false;
      focusRt.remainingMs = p.focus * 60000;
      focusRt.endsAt = 0;
      stopTicker();
      sound("correct");
      toast("Break over — ready for another round?", { icon: "timer" });
    }
    if (activeTab === "focus" && typeof document !== "undefined" && document.getElementById("tk-root")) refreshView();
    else syncFocusDom();
  }
  function syncFocusDom() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("tk-root");
    if (!root) return;
    const total = focusPhaseMs();
    const remaining = focusRt.running ? Math.max(0, focusRt.endsAt - Date.now()) : Math.max(0, focusRt.remainingMs);
    const secs = Math.max(0, Math.ceil(remaining / 1000));
    const timeEl = document.getElementById("tk-focus-time");
    if (timeEl) timeEl.textContent = pad2(Math.floor(secs / 60)) + ":" + pad2(secs % 60);
    const phaseEl = document.getElementById("tk-focus-phase");
    if (phaseEl) {
      phaseEl.textContent = focusRt.phase === "break"
        ? (focusRt.running ? "Break" : "Break ready")
        : (focusRt.running ? "Focusing" : (remaining < total ? "Paused" : "Ready"));
    }
    const card = root.querySelector(".tk-focus-card");
    if (card) {
      card.classList.toggle("is-break", focusRt.phase === "break");
      card.classList.toggle("is-running", focusRt.running);
    }
    const ring = document.getElementById("tk-focus-ring");
    if (ring) {
      const C = 2 * Math.PI * 54;
      const frac = total > 0 ? clampNum(remaining / total, 0, 1) : 1;
      ring.style.strokeDasharray = C.toFixed(2);
      ring.style.strokeDashoffset = (C * frac).toFixed(2);
    }
    const startB = document.getElementById("tk-focus-start");
    if (startB) startB.disabled = focusRt.running;
    const pauseB = document.getElementById("tk-focus-pause");
    if (pauseB) pauseB.disabled = !focusRt.running;
    root.querySelectorAll("[data-action='tk-focus-preset']").forEach(function (b) {
      const on = b.getAttribute("data-preset") === focusRt.preset;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.disabled = focusRt.running;
    });
    const tm = document.getElementById("tk-focus-today");
    if (tm) tm.textContent = String(todayFocus().minutes);
    const ts = document.getElementById("tk-focus-sessions");
    if (ts) ts.textContent = String(todayFocus().sessions);
  }

  /* ---------- notes logic ---------- */
  function wordCount(text) {
    const t = String(text == null ? "" : text).trim();
    return t ? t.split(/\s+/).length : 0;
  }
  function sortedNotes() {
    return loadStore().notes.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  }
  function currentNote() {
    const store = loadStore();
    if (!store.notes.length) { notesEditingId = null; return null; }
    let n = store.notes.find(function (x) { return x.id === notesEditingId; });
    if (!n) { n = sortedNotes()[0]; notesEditingId = n.id; }
    return n;
  }
  function createNote() {
    captureNoteEditor();
    flushNoteSave();
    const note = { id: uid("n"), title: "Untitled note", subjectId: "", body: "", createdAt: Date.now(), updatedAt: Date.now() };
    loadStore().notes.unshift(note);
    notesEditingId = note.id;
    persist();
    return note;
  }
  function deleteNote(id) {
    const store = loadStore();
    const idx = store.notes.findIndex(function (n) { return n.id === id; });
    if (idx < 0) return false;
    store.notes.splice(idx, 1);
    if (notesEditingId === id) notesEditingId = null;
    persist();
    return true;
  }
  function captureNoteEditor() {
    if (typeof document === "undefined") return;
    const note = currentNote();
    if (!note) return;
    const t = document.getElementById("tk-note-title");
    const b = document.getElementById("tk-note-body");
    const s = document.getElementById("tk-note-subject");
    if (t) note.title = t.value.slice(0, 80);
    if (b) note.body = b.value.slice(0, NOTE_BODY_MAX);
    if (s) note.subjectId = s.value;
  }
  function markNoteDirty() {
    if (typeof document !== "undefined") {
      const st = document.getElementById("tk-note-status");
      if (st) { st.textContent = "Saving…"; st.classList.remove("is-saved"); }
    }
    if (noteSaveTimer) clearTimeout(noteSaveTimer);
    noteSaveTimer = setTimeout(function () {
      noteSaveTimer = null;
      persist();
      if (typeof document !== "undefined") {
        const st = document.getElementById("tk-note-status");
        if (st) { st.textContent = "Saved"; st.classList.add("is-saved"); }
      }
    }, 400);
  }
  function flushNoteSave() {
    if (!noteSaveTimer) return;
    clearTimeout(noteSaveTimer);
    noteSaveTimer = null;
    captureNoteEditor();
    persist();
    if (typeof document !== "undefined") {
      const st = document.getElementById("tk-note-status");
      if (st) { st.textContent = "Saved"; st.classList.add("is-saved"); }
    }
  }
  function speechOn() {
    return !!(window.RevoraPrefs && typeof window.RevoraPrefs.speechSupported === "function" && window.RevoraPrefs.speechSupported());
  }
  function refreshView() {
    const a = App();
    if (a && typeof a.refresh === "function") { a.refresh(); return; }
    if (typeof document !== "undefined") {
      const view = document.getElementById("view");
      if (view) view.innerHTML = renderTools();
      syncFocusDom();
    }
  }
  function resetStore() {
    if (noteSaveTimer) { clearTimeout(noteSaveTimer); noteSaveTimer = null; }
    memory = defaultStore();
    notesEditingId = null;
    noteSearch = "";
    quadA = "1"; quadB = "-5"; quadC = "6";
    calcExpr = ""; calcOut = { ok: null, text: "" }; calcHistory = [];
    resetFocus(true);
    persist();
  }

  /* ---------- formula sheet data ---------- */
  const FORMULA_CATS = [{ id: "all", label: "All" }, { id: "maths", label: "Maths" }, { id: "physics", label: "Physics" }, { id: "chemistry", label: "Chemistry" }];
  const FORMULAS = [
    { cat: "maths", name: "Quadratic formula", formula: "x = (−b ± √(b² − 4ac)) / 2a", vars: "a, b and c are the coefficients in ax² + bx + c = 0 (a ≠ 0).", note: "Solve the part under the square root first (the discriminant)." },
    { cat: "maths", name: "Discriminant", formula: "D = b² − 4ac", vars: "From ax² + bx + c = 0.", note: "D > 0: two real roots · D = 0: one repeated root · D < 0: no real roots." },
    { cat: "maths", name: "Pythagoras' theorem", formula: "a² + b² = c²", vars: "c is the hypotenuse (the side opposite the right angle).", note: "Rearrange to find a shorter side: a² = c² − b²." },
    { cat: "maths", name: "Area of a circle", formula: "A = πr²", vars: "r = radius.", note: "Give answers in square units (cm², m²)." },
    { cat: "maths", name: "Circumference of a circle", formula: "C = 2πr = πd", vars: "r = radius, d = diameter.", note: "d = 2r." },
    { cat: "maths", name: "Trigonometry ratios", formula: "sin θ = O / H · cos θ = A / H · tan θ = O / A", vars: "O = opposite, A = adjacent, H = hypotenuse (right-angled triangles).", note: "Remember SOH CAH TOA. Check your calculator is in degrees." },
    { cat: "maths", name: "Sine rule", formula: "a / sin A = b / sin B = c / sin C", vars: "a, b, c are sides opposite angles A, B, C in any triangle.", note: "Use for non-right-angled triangles when you know a side and its opposite angle." },
    { cat: "maths", name: "Cosine rule", formula: "a² = b² + c² − 2bc cos A", vars: "a is the side opposite angle A.", note: "Rearranged for an angle: cos A = (b² + c² − a²) / 2bc." },
    { cat: "maths", name: "Area of a triangle (sine)", formula: "Area = ½ab sin C", vars: "a and b are two sides, C is the angle between them.", note: "Any pair of sides works as long as you use the angle between them." },
    { cat: "maths", name: "Area of a trapezium", formula: "Area = ½(a + b)h", vars: "a and b are the parallel sides, h is the perpendicular height.", note: "Add the parallel sides, multiply by the height, then halve." },
    { cat: "maths", name: "Compound interest", formula: "A = P(1 + r/100)ⁿ", vars: "P = starting amount, r = annual rate in %, n = number of years.", note: "For depreciation use (1 − r/100)ⁿ instead." },
    { cat: "maths", name: "nth term of an arithmetic sequence", formula: "nth term = a + (n − 1)d", vars: "a = first term, d = common difference.", note: "Check n = 1 gives the first term." },
    { cat: "maths", name: "nth term of a geometric sequence", formula: "nth term = arⁿ⁻¹", vars: "a = first term, r = common ratio.", note: "r is what you multiply by each time." },
    { cat: "maths", name: "Probability: AND / OR", formula: "P(A and B) = P(A) × P(B) · P(A or B) = P(A) + P(B) − P(A and B)", vars: "The AND rule needs independent events.", note: "For mutually exclusive events P(A and B) = 0." },
    { cat: "maths", name: "Volume of a sphere", formula: "V = 4/3 πr³", vars: "r = radius.", note: "Surface area of the same sphere is 4πr²." },
    { cat: "maths", name: "Volume of a cylinder", formula: "V = πr²h", vars: "r = radius of the circular face, h = height.", note: "Total surface area = 2πr² + 2πrh." },
    { cat: "maths", name: "Volume of a cone", formula: "V = 1/3 πr²h", vars: "r = base radius, h = perpendicular height.", note: "Curved surface area = πrl, where l is the slant height." },
    { cat: "physics", name: "Speed", formula: "v = s / t", vars: "v = speed (m/s), s = distance (m), t = time (s).", note: "Distance–time graph gradient = speed." },
    { cat: "physics", name: "Acceleration", formula: "a = Δv / t", vars: "a = acceleration (m/s²), Δv = change in velocity (m/s), t = time (s).", note: "Deceleration is a negative acceleration." },
    { cat: "physics", name: "Resultant force", formula: "F = m a", vars: "F = force (N), m = mass (kg), a = acceleration (m/s²).", note: "Use the resultant (net) force, not a single applied force." },
    { cat: "physics", name: "Weight", formula: "W = m g", vars: "W = weight (N), m = mass (kg), g ≈ 9.8 N/kg on Earth.", note: "Mass stays the same everywhere; weight changes with gravity." },
    { cat: "physics", name: "Kinetic energy", formula: "Eₖ = ½ m v²", vars: "Eₖ = kinetic energy (J), m = mass (kg), v = speed (m/s).", note: "Doubling speed gives four times the kinetic energy." },
    { cat: "physics", name: "Gravitational potential energy", formula: "Eₚ = m g h", vars: "Eₚ = energy (J), m = mass (kg), g ≈ 9.8 N/kg, h = height gained (m).", note: "On Earth, use g = 9.8 N/kg unless your question says 10 N/kg." },
    { cat: "physics", name: "Power", formula: "P = E / t = W / t", vars: "P = power (W), E = energy transferred (J), W = work done (J), t = time (s).", note: "1 W = 1 J of energy transferred per second." },
    { cat: "physics", name: "Efficiency", formula: "efficiency = useful output energy / total input energy × 100%", vars: "Use the same energy unit on top and bottom.", note: "Efficiency is never more than 100%." },
    { cat: "physics", name: "Charge", formula: "Q = I t", vars: "Q = charge (C), I = current (A), t = time (s).", note: "Convert minutes to seconds before calculating." },
    { cat: "physics", name: "Potential difference", formula: "V = W / Q", vars: "V = potential difference (V), W = energy transferred (J), Q = charge (C).", note: "Also written as V = E / Q." },
    { cat: "physics", name: "Ohm's law", formula: "V = I R", vars: "V = potential difference (V), I = current (A), R = resistance (Ω).", note: "Resistance = V / I; current = V / R." },
    { cat: "physics", name: "Electrical power", formula: "P = V I = I² R", vars: "P = power (W), V = potential difference (V), I = current (A), R = resistance (Ω).", note: "Energy transferred: E = P t." },
    { cat: "physics", name: "Density", formula: "ρ = m / V", vars: "ρ = density (kg/m³ or g/cm³), m = mass, V = volume.", note: "1 g/cm³ = 1000 kg/m³. Water is about 1 g/cm³." },
    { cat: "physics", name: "Pressure", formula: "p = F / A", vars: "p = pressure (Pa or N/m²), F = force (N), A = area (m²).", note: "Pressure on a surface also equals height × density × g for a liquid." },
    { cat: "physics", name: "Wave speed", formula: "v = f λ", vars: "v = wave speed (m/s), f = frequency (Hz), λ = wavelength (m).", note: "Also v = distance / time for any wave." },
    { cat: "physics", name: "Magnification", formula: "magnification = image height / object height", vars: "Both heights in the same unit.", note: "No units for magnification. Greater than 1 means enlarged." },
    { cat: "chemistry", name: "Amount of substance (moles)", formula: "n = m / Mr", vars: "n = moles (mol), m = mass (g), Mr = relative formula mass (g/mol).", note: "n = m ÷ Mr; rearrange to find mass: m = n × Mr." },
    { cat: "chemistry", name: "Concentration", formula: "c = n / V", vars: "c = concentration (mol/dm³), n = moles (mol), V = volume (dm³).", note: "Convert cm³ to dm³ by dividing by 1000." },
    { cat: "chemistry", name: "Atom economy", formula: "atom economy = Mr of desired products / Mr of all reactants × 100%", vars: "Mr = relative formula mass (use the balanced equation).", note: "A higher atom economy means less waste." },
    { cat: "chemistry", name: "Percentage yield", formula: "percentage yield = actual mass / theoretical mass × 100%", vars: "Use the same unit for both masses.", note: "Yield is never more than 100% in a real reaction." },
    { cat: "chemistry", name: "Relative formula mass", formula: "Mr = sum of (Ar × number of atoms)", vars: "Ar = relative atomic mass from the periodic table.", note: "Example: Mr of H₂O = (2 × 1) + 16 = 18." },
    { cat: "chemistry", name: "Gas volume at room temperature and pressure", formula: "volume = moles × 24 dm³", vars: "Measured at room temperature and pressure (RTP), about 20 °C and 1 atm.", note: "At RTP, 1 mol of any gas occupies 24 dm³ (24,000 cm³)." },
    { cat: "chemistry", name: "Avogadro constant", formula: "Nₐ = 6.02 × 10²³ per mol", vars: "Number of particles (atoms, molecules or ions) in one mole.", note: "Particles = moles × 6.02 × 10²³." },
    { cat: "chemistry", name: "Percentage mass of an element", formula: "(Ar × number of atoms / Mr) × 100%", vars: "From the compound's formula.", note: "Example: % oxygen in H₂O = (16 / 18) × 100% ≈ 88.9%." },
    { cat: "chemistry", name: "Rf value (chromatography)", formula: "Rf = distance moved by substance / distance moved by solvent front", vars: "Measure both distances from the baseline (start line), in the same unit.", note: "Rf is always between 0 and 1." }
  ];
  function filteredFormulas() {
    const q = formulaQuery.trim().toLowerCase();
    return FORMULAS.filter(function (f) {
      if (formulaCategory !== "all" && f.cat !== formulaCategory) return false;
      if (!q) return true;
      return (f.name + " " + f.formula + " " + f.vars + " " + f.note).toLowerCase().indexOf(q) >= 0;
    });
  }

  /* ---------- periodic table data: [Z, symbol, name, mass, category, group, period, fact?] ---------- */
  const CATEGORY_META = {
    alkali: { label: "Alkali metal", color: "#FF9E7D" },
    alkaline: { label: "Alkaline earth metal", color: "#FFC65C" },
    transition: { label: "Transition metal", color: "#C3B2FF" },
    post: { label: "Post-transition metal", color: "#A9C7D9" },
    metalloid: { label: "Metalloid", color: "#8CDCB8" },
    nonmetal: { label: "Reactive non-metal", color: "#8FD3F4" },
    halogen: { label: "Halogen", color: "#F3E07E" },
    noble: { label: "Noble gas", color: "#FFA3C7" },
    lanthanide: { label: "Lanthanide", color: "#F4B56A" },
    actinide: { label: "Actinide", color: "#E88A9A" }
  };
  const ELEMENT_ROWS = [
    [1, "H", "Hydrogen", 1.008, "nonmetal", 1, 1, "The most abundant element in the universe."],
    [2, "He", "Helium", 4.0026, "noble", 18, 1, "A noble gas, lighter than air, used in balloons and to cool MRI scanners."],
    [3, "Li", "Lithium", 6.94, "alkali", 1, 2, "The lightest metal; used in rechargeable batteries."],
    [4, "Be", "Beryllium", 9.0122, "alkaline", 2, 2, "Used in strong, light alloys and X-ray windows."],
    [5, "B", "Boron", 10.81, "metalloid", 13, 2, "Used in heat-resistant borosilicate glass."],
    [6, "C", "Carbon", 12.011, "nonmetal", 14, 2, "Diamond and graphite are both made of carbon only."],
    [7, "N", "Nitrogen", 14.007, "nonmetal", 15, 2, "Makes up about 78% of the air you breathe."],
    [8, "O", "Oxygen", 15.999, "nonmetal", 16, 2, "Makes up about 21% of the air and is needed for burning and respiration."],
    [9, "F", "Fluorine", 18.998, "halogen", 17, 2, "The most reactive non-metal; fluoride compounds are added to toothpaste."],
    [10, "Ne", "Neon", 20.180, "noble", 18, 2, "Glows orange-red in low-pressure discharge tubes."],
    [11, "Na", "Sodium", 22.990, "alkali", 1, 3, "A soft metal that reacts vigorously with water; found with chlorine in table salt."],
    [12, "Mg", "Magnesium", 24.305, "alkaline", 2, 3, "Burns with a brilliant white flame; used in light alloys."],
    [13, "Al", "Aluminium", 26.982, "post", 13, 3, "The most abundant metal in the Earth's crust; light and corrosion-resistant."],
    [14, "Si", "Silicon", 28.085, "metalloid", 14, 3, "The main element in computer chips and in most sand."],
    [15, "P", "Phosphorus", 30.974, "nonmetal", 15, 3, "White phosphorus glows in the dark and ignites in air."],
    [16, "S", "Sulfur", 32.06, "nonmetal", 16, 3, "Used to make sulfuric acid; found in proteins."],
    [17, "Cl", "Chlorine", 35.45, "halogen", 17, 3, "A green-yellow gas used to disinfect drinking water and swimming pools."],
    [18, "Ar", "Argon", 39.948, "noble", 18, 3, "The most common noble gas in air; used in welding and light bulbs."],
    [19, "K", "Potassium", 39.098, "alkali", 1, 4, "Essential for nerve function; potassium compounds are used in fertilisers."],
    [20, "Ca", "Calcium", 40.078, "alkaline", 2, 4, "Found in bones, teeth and limestone (calcium carbonate)."],
    [21, "Sc", "Scandium", 44.956, "transition", 3, 4], [22, "Ti", "Titanium", 47.867, "transition", 4, 4, "Strong, light and corrosion-resistant; used in aircraft and medical implants."],
    [23, "V", "Vanadium", 50.942, "transition", 5, 4, "Used in tough steel alloys and vanadium flow batteries."], [24, "Cr", "Chromium", 51.996, "transition", 6, 4, "Used in stainless steel and gives rubies their red colour."],
    [25, "Mn", "Manganese", 54.938, "transition", 7, 4, "Used in steelmaking and needed in small amounts for healthy bones."], [26, "Fe", "Iron", 55.845, "transition", 8, 4, "The main element in steel; iron compounds give blood its red colour."],
    [27, "Co", "Cobalt", 58.933, "transition", 9, 4, "Used in magnets and superalloys; part of vitamin B12."], [28, "Ni", "Nickel", 58.693, "transition", 10, 4, "Used in stainless steel, coins and rechargeable batteries."],
    [29, "Cu", "Copper", 63.546, "transition", 11, 4, "A very good conductor, used in electrical wiring and plumbing."], [30, "Zn", "Zinc", 65.38, "transition", 12, 4, "Used to coat iron to stop it rusting (galvanising)."],
    [31, "Ga", "Gallium", 69.723, "post", 13, 4, "Melts at about 30 °C, so it can melt in your hand."], [32, "Ge", "Germanium", 72.630, "metalloid", 14, 4, "Used in fibre-optic cables and infrared optics."],
    [33, "As", "Arsenic", 74.922, "metalloid", 15, 4, "Highly toxic; used in some semiconductors."], [34, "Se", "Selenium", 78.971, "nonmetal", 16, 4, "Used in photocopiers and anti-dandruff shampoo."],
    [35, "Br", "Bromine", 79.904, "halogen", 17, 4, "The only non-metal that is liquid at room temperature."], [36, "Kr", "Krypton", 83.798, "noble", 18, 4, "Used in high-performance lamps and some lasers."],
    [37, "Rb", "Rubidium", 85.468, "alkali", 1, 5, "Used in atomic clocks and special glass."], [38, "Sr", "Strontium", 87.62, "alkaline", 2, 5, "Strontium compounds give fireworks a bright red colour."],
    [39, "Y", "Yttrium", 88.906, "transition", 3, 5, "Used in LEDs and superconductors."], [40, "Zr", "Zirconium", 91.224, "transition", 4, 5, "Used in nuclear reactors because it absorbs few neutrons."],
    [41, "Nb", "Niobium", 92.906, "transition", 5, 5, "Used in strong superconducting magnets."], [42, "Mo", "Molybdenum", 95.95, "transition", 6, 5, "Used in high-strength steel alloys."],
    [43, "Tc", "Technetium", 98, "transition", 7, 5, "The first element made artificially; used as a tracer in medicine."], [44, "Ru", "Ruthenium", 101.07, "transition", 8, 5, "Used in wear-resistant electrical contacts."],
    [45, "Rh", "Rhodium", 102.91, "transition", 9, 5, "A key metal in car catalytic converters."], [46, "Pd", "Palladium", 106.42, "transition", 10, 5, "Absorbs large amounts of hydrogen; used in catalytic converters."],
    [47, "Ag", "Silver", 107.87, "transition", 11, 5, "The best electrical conductor of all metals."], [48, "Cd", "Cadmium", 112.41, "transition", 12, 5, "Toxic; once common in rechargeable batteries and pigments."],
    [49, "In", "Indium", 114.82, "post", 13, 5, "Used in touchscreens as indium tin oxide."], [50, "Sn", "Tin", 118.71, "post", 14, 5, "Used in solder and as a protective coating for steel cans."],
    [51, "Sb", "Antimony", 121.76, "metalloid", 15, 5, "Used in flame retardants and lead alloys."], [52, "Te", "Tellurium", 127.60, "metalloid", 16, 5, "Used in thin-film solar panels."],
    [53, "I", "Iodine", 126.90, "halogen", 17, 5, "An essential part of thyroid hormones; added to table salt in many countries."], [54, "Xe", "Xenon", 131.29, "noble", 18, 5, "Used in bright lamps and as an anaesthetic."],
    [55, "Cs", "Caesium", 132.91, "alkali", 1, 6, "Used in atomic clocks, which define the second."], [56, "Ba", "Barium", 137.33, "alkaline", 2, 6, "Barium sulfate is swallowed as a contrast agent for X-rays."],
    [57, "La", "Lanthanum", 138.91, "lanthanide", 0, 6], [58, "Ce", "Cerium", 140.12, "lanthanide", 0, 6, "The most abundant rare-earth element."],
    [59, "Pr", "Praseodymium", 140.91, "lanthanide", 0, 6], [60, "Nd", "Neodymium", 144.24, "lanthanide", 0, 6, "Used in the strongest permanent magnets."],
    [61, "Pm", "Promethium", 145, "lanthanide", 0, 6, "Has no stable isotopes; once used in luminous paint."], [62, "Sm", "Samarium", 150.36, "lanthanide", 0, 6],
    [63, "Eu", "Europium", 151.96, "lanthanide", 0, 6, "Used to make red and blue phosphors in screens."], [64, "Gd", "Gadolinium", 157.25, "lanthanide", 0, 6, "Used as a contrast agent in MRI scans."],
    [65, "Tb", "Terbium", 158.93, "lanthanide", 0, 6], [66, "Dy", "Dysprosium", 162.50, "lanthanide", 0, 6],
    [67, "Ho", "Holmium", 164.93, "lanthanide", 0, 6], [68, "Er", "Erbium", 167.26, "lanthanide", 0, 6],
    [69, "Tm", "Thulium", 168.93, "lanthanide", 0, 6], [70, "Yb", "Ytterbium", 173.05, "lanthanide", 0, 6],
    [71, "Lu", "Lutetium", 174.97, "lanthanide", 0, 6], [72, "Hf", "Hafnium", 178.49, "transition", 4, 6, "Used in control rods for nuclear reactors."],
    [73, "Ta", "Tantalum", 180.95, "transition", 5, 6, "Used in small, reliable capacitors in phones."], [74, "W", "Tungsten", 183.84, "transition", 6, 6, "Has the highest melting point of any metal (3,422 °C)."],
    [75, "Re", "Rhenium", 186.21, "transition", 7, 6, "Used in jet engine superalloys."], [76, "Os", "Osmium", 190.23, "transition", 8, 6, "One of the densest elements known."],
    [77, "Ir", "Iridium", 192.22, "transition", 9, 6, "Very corrosion-resistant; found in some meteorites."], [78, "Pt", "Platinum", 195.08, "transition", 10, 6, "A catalyst in car exhausts and a key material in jewellery."],
    [79, "Au", "Gold", 196.97, "transition", 11, 6, "Unreactive and very malleable; used in jewellery and electronics."], [80, "Hg", "Mercury", 200.59, "transition", 12, 6, "The only metal that is liquid at room temperature."],
    [81, "Tl", "Thallium", 204.38, "post", 13, 6, "Highly toxic; once used as rat poison."], [82, "Pb", "Lead", 207.2, "post", 14, 6, "Dense and toxic; once common in pipes and petrol."],
    [83, "Bi", "Bismuth", 208.98, "post", 15, 6, "Forms colourful staircase-shaped crystals."], [84, "Po", "Polonium", 209, "post", 16, 6, "Discovered by Marie and Pierre Curie; intensely radioactive."],
    [85, "At", "Astatine", 210, "halogen", 17, 6, "Extremely rare and radioactive; its name comes from the Greek for 'unstable'."], [86, "Rn", "Radon", 222, "noble", 18, 6, "A radioactive noble gas that can collect in some basements."],
    [87, "Fr", "Francium", 223, "alkali", 1, 7, "Extremely rare and radioactive; only tiny amounts exist at once."], [88, "Ra", "Radium", 226, "alkaline", 2, 7, "Discovered by Marie and Pierre Curie; once used in glowing paint."],
    [89, "Ac", "Actinium", 227, "actinide", 0, 7, "Glows pale blue in the dark because of its radioactivity."], [90, "Th", "Thorium", 232.04, "actinide", 0, 7, "A possible fuel for future nuclear reactors."],
    [91, "Pa", "Protactinium", 231.04, "actinide", 0, 7], [92, "U", "Uranium", 238.03, "actinide", 0, 7, "Fuel for nuclear power stations; the heaviest naturally occurring element in common use."],
    [93, "Np", "Neptunium", 237, "actinide", 0, 7, "The first synthetic transuranium element."], [94, "Pu", "Plutonium", 244, "actinide", 0, 7, "Used in nuclear weapons and as a power source on some spacecraft."],
    [95, "Am", "Americium", 243, "actinide", 0, 7, "Used in tiny amounts in smoke detectors."], [96, "Cm", "Curium", 247, "actinide", 0, 7, "Named after Marie and Pierre Curie."],
    [97, "Bk", "Berkelium", 247, "actinide", 0, 7], [98, "Cf", "Californium", 251, "actinide", 0, 7, "Used as a portable neutron source."],
    [99, "Es", "Einsteinium", 252, "actinide", 0, 7], [100, "Fm", "Fermium", 257, "actinide", 0, 7],
    [101, "Md", "Mendelevium", 258, "actinide", 0, 7], [102, "No", "Nobelium", 259, "actinide", 0, 7],
    [103, "Lr", "Lawrencium", 266, "actinide", 0, 7], [104, "Rf", "Rutherfordium", 267, "transition", 4, 7, "A synthetic superheavy element; half-lives are only seconds or less."],
    [105, "Db", "Dubnium", 268, "transition", 5, 7], [106, "Sg", "Seaborgium", 269, "transition", 6, 7],
    [107, "Bh", "Bohrium", 270, "transition", 7, 7], [108, "Hs", "Hassium", 269, "transition", 8, 7, "One of the densest elements ever made."],
    [109, "Mt", "Meitnerium", 278, "transition", 9, 7], [110, "Ds", "Darmstadtium", 281, "transition", 10, 7],
    [111, "Rg", "Roentgenium", 282, "transition", 11, 7], [112, "Cn", "Copernicium", 285, "transition", 12, 7],
    [113, "Nh", "Nihonium", 286, "post", 13, 7], [114, "Fl", "Flerovium", 289, "post", 14, 7],
    [115, "Mc", "Moscovium", 290, "post", 15, 7], [116, "Lv", "Livermorium", 293, "post", 16, 7],
    [117, "Ts", "Tennessine", 294, "halogen", 17, 7], [118, "Og", "Oganesson", 294, "noble", 18, 7, "The heaviest element ever made; only a few atoms have been created."]
  ];
  const ELEMENTS = ELEMENT_ROWS.map(function (r) {
    return { z: r[0], symbol: r[1], name: r[2], mass: r[3], cat: r[4], group: r[5], period: r[6], fact: r[7] || "" };
  });
  function elementByZ(z) { return ELEMENTS.find(function (e) { return e.z === Number(z); }) || ELEMENTS[0]; }

  /* ---------- unit converter data ---------- */
  const CONV = {
    length: { label: "Length", units: [["mm", "Millimetres (mm)", 0.001], ["cm", "Centimetres (cm)", 0.01], ["m", "Metres (m)", 1], ["km", "Kilometres (km)", 1000], ["in", "Inches (in)", 0.0254], ["ft", "Feet (ft)", 0.3048], ["yd", "Yards (yd)", 0.9144], ["mi", "Miles (mi)", 1609.344]] },
    mass: { label: "Mass", units: [["mg", "Milligrams (mg)", 1e-6], ["g", "Grams (g)", 0.001], ["kg", "Kilograms (kg)", 1], ["t", "Tonnes (t)", 1000], ["oz", "Ounces (oz)", 0.028349523125], ["lb", "Pounds (lb)", 0.45359237], ["st", "Stone (st)", 6.35029318]] },
    volume: { label: "Volume", units: [["ml", "Millilitres (ml)", 0.001], ["cl", "Centilitres (cl)", 0.01], ["l", "Litres (l)", 1], ["m3", "Cubic metres (m³)", 1000], ["tsp", "Teaspoons (US)", 0.00492892159375], ["tbsp", "Tablespoons (US)", 0.01478676478125], ["cup", "Cups (US)", 0.2365882365], ["pt", "Pints (UK)", 0.56826125], ["gal", "Gallons (UK)", 4.54609]] },
    speed: { label: "Speed", units: [["ms", "Metres per second (m/s)", 1], ["kmh", "Kilometres per hour (km/h)", 0.2777777777777778], ["mph", "Miles per hour (mph)", 0.44704], ["kn", "Knots", 0.5144444444444445], ["fts", "Feet per second (ft/s)", 0.3048]] },
    area: { label: "Area", units: [["mm2", "Square millimetres (mm²)", 1e-6], ["cm2", "Square centimetres (cm²)", 1e-4], ["m2", "Square metres (m²)", 1], ["ha", "Hectares (ha)", 10000], ["km2", "Square kilometres (km²)", 1e6], ["in2", "Square inches (in²)", 0.00064516], ["ft2", "Square feet (ft²)", 0.09290304], ["ac", "Acres", 4046.8564224]] },
    data: { label: "Data", units: [["bit", "Bits (b)", 0.125], ["B", "Bytes (B)", 1], ["kB", "Kilobytes (kB = 1,000 B)", 1000], ["MB", "Megabytes (MB = 10⁶ B)", 1e6], ["GB", "Gigabytes (GB = 10⁹ B)", 1e9], ["TB", "Terabytes (TB = 10¹² B)", 1e12], ["KiB", "Kibibytes (KiB = 1,024 B)", 1024], ["MiB", "Mebibytes (MiB = 1,024² B)", 1048576], ["GiB", "Gibibytes (GiB = 1,024³ B)", 1073741824]] },
    time: { label: "Time", units: [["ms", "Milliseconds (ms)", 0.001], ["s", "Seconds (s)", 1], ["min", "Minutes (min)", 60], ["h", "Hours (h)", 3600], ["day", "Days", 86400], ["week", "Weeks", 604800], ["year", "Years (365 days)", 31536000]] },
    temperature: { label: "Temperature", units: [["C", "Celsius (°C)", 1], ["F", "Fahrenheit (°F)", 1], ["K", "Kelvin (K)", 1]] }
  };
  const CONV_ORDER = ["length", "mass", "volume", "speed", "area", "data", "time", "temperature"];
  function convUnitLabel(catId, unitId) {
    const u = (CONV[catId] ? CONV[catId].units : []).find(function (x) { return x[0] === unitId; });
    return u ? u[1] : unitId;
  }
  function convertTemperature(v, from, to) {
    let c;
    if (from === "C") c = v;
    else if (from === "F") c = (v - 32) * 5 / 9;
    else if (from === "K") c = v - 273.15;
    else return NaN;
    if (to === "C") return c;
    if (to === "F") return c * 9 / 5 + 32;
    if (to === "K") return c + 273.15;
    return NaN;
  }
  function convert(category, value, from, to) {
    const n = Number(value);
    if (value === "" || value == null || !Number.isFinite(n)) return NaN;
    const cat = CONV[category];
    if (!cat) return NaN;
    if (category === "temperature") return convertTemperature(n, from, to);
    const uf = cat.units.find(function (u) { return u[0] === from; });
    const ut = cat.units.find(function (u) { return u[0] === to; });
    if (!uf || !ut) return NaN;
    return n * uf[2] / ut[2];
  }

  /* ---------- number formatting ---------- */
  function formatNumber(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "";
    if (n === 0) return "0";
    const abs = Math.abs(n);
    if (abs >= 1e12 || abs < 1e-6) {
      return String(n.toExponential(4)).replace(/\.?0+e/, "e").replace("e+", "e");
    }
    return String(Number(n.toPrecision(6)));
  }

  /* ---------- safe scientific calculator (no eval, recursive descent) ---------- */
  function CalcError(message) { this.message = message; }
  const FUNCS = { sqrt: 1, cbrt: 1, sin: 1, cos: 1, tan: 1, asin: 1, acos: 1, atan: 1, log: 1, ln: 1, abs: 1, round: 1, floor: 1, ceil: 1, exp: 1 };
  function tokenize(src) {
    const s = String(src == null ? "" : src)
      .replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-")
      .replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\s+/g, "");
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/[0-9.]/.test(ch)) {
        let j = i;
        let dots = 0;
        while (j < s.length && /[0-9.]/.test(s[j])) { if (s[j] === ".") dots++; j++; }
        /* Scientific notation such as 1e3 or 2.5e-4. */
        if (j < s.length && (s[j] === "e" || s[j] === "E") && /[0-9]/.test(s[j + 1] || "") || (j + 1 < s.length && (s[j] === "e" || s[j] === "E") && (s[j + 1] === "+" || s[j + 1] === "-") && /[0-9]/.test(s[j + 2] || ""))) {
          j++;
          if (s[j] === "+" || s[j] === "-") j++;
          while (j < s.length && /[0-9]/.test(s[j])) j++;
        }
        const raw = s.slice(i, j);
        if (dots > 1 || raw === ".") throw new CalcError("Check the expression");
        tokens.push({ t: "num", v: Number(raw) });
        i = j;
      } else if (/[a-zA-Z]/.test(ch)) {
        let j = i;
        while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
        tokens.push({ t: "id", v: s.slice(i, j) });
        i = j;
      } else if ("+-*/^!()".indexOf(ch) >= 0) {
        tokens.push({ t: "op", v: ch });
        i++;
      } else {
        throw new CalcError("Check the expression");
      }
    }
    return tokens;
  }
  function factorial(n) {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > 170) {
      throw new CalcError("Factorial needs a whole number from 0 to 170");
    }
    let out = 1;
    for (let i = 2; i <= n; i++) out *= i;
    return out;
  }
  function applyFunc(name, x, mode) {
    const toRad = mode === "DEG" ? x * Math.PI / 180 : x;
    const fromRad = mode === "DEG" ? 180 / Math.PI : 1;
    let v;
    switch (name) {
      case "sqrt":
        if (x < 0) throw new CalcError("The square root of a negative number is not real");
        v = Math.sqrt(x); break;
      case "cbrt": v = Math.cbrt(x); break;
      case "sin": v = Math.sin(toRad); break;
      case "cos": v = Math.cos(toRad); break;
      case "tan":
        if (Math.abs(Math.cos(toRad)) < 1e-12) throw new CalcError("tan is undefined at this angle");
        v = Math.tan(toRad); break;
      case "asin":
        if (x < -1 || x > 1) throw new CalcError("asin needs a value from −1 to 1");
        v = Math.asin(x) * fromRad; break;
      case "acos":
        if (x < -1 || x > 1) throw new CalcError("acos needs a value from −1 to 1");
        v = Math.acos(x) * fromRad; break;
      case "atan": v = Math.atan(x) * fromRad; break;
      case "log":
        if (x <= 0) throw new CalcError("log needs a positive number");
        v = Math.log10(x); break;
      case "ln":
        if (x <= 0) throw new CalcError("ln needs a positive number");
        v = Math.log(x); break;
      case "abs": v = Math.abs(x); break;
      case "round": v = Math.round(x); break;
      case "floor": v = Math.floor(x); break;
      case "ceil": v = Math.ceil(x); break;
      case "exp": v = Math.exp(x); break;
      default: throw new CalcError("Unknown function: " + name);
    }
    if (!Number.isFinite(v)) throw new CalcError("That answer is not a finite number");
    return v;
  }
  function evaluateExpression(src, angleMode) {
    const mode = angleMode === "RAD" ? "RAD" : "DEG";
    try {
      const tokens = tokenize(src);
      if (!tokens.length) throw new CalcError("Type an expression first");
      let pos = 0;
      function peek() { return tokens[pos] || null; }
      function isOp(v) { const tk = peek(); return !!tk && tk.t === "op" && tk.v === v; }
      function expect(v) { if (!isOp(v)) throw new CalcError("Check the expression"); pos++; }
      function startsValue(tk) { return !!tk && (tk.t === "num" || tk.t === "id" || (tk.t === "op" && tk.v === "(")); }
      function parseExpr() {
        let left = parseTerm();
        while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-")) {
          const op = tokens[pos++].v;
          const right = parseTerm();
          left = op === "+" ? left + right : left - right;
        }
        return left;
      }
      function parseTerm() {
        let left = parseUnary();
        for (;;) {
          const tk = peek();
          if (tk && tk.t === "op" && (tk.v === "*" || tk.v === "/")) {
            pos++;
            const right = parseUnary();
            if (tk.v === "/") {
              if (right === 0) throw new CalcError("Cannot divide by zero");
              left = left / right;
            } else left = left * right;
          } else if (startsValue(tk)) {
            left = left * parseUnary();
          } else break;
        }
        return left;
      }
      function parseUnary() {
        if (isOp("-")) { pos++; return -parseUnary(); }
        if (isOp("+")) { pos++; return parseUnary(); }
        return parsePower();
      }
      function parsePower() {
        const base = parsePostfix();
        if (isOp("^")) {
          pos++;
          const exponent = parseUnary();
          const val = Math.pow(base, exponent);
          if (!Number.isFinite(val)) throw new CalcError("That power is not a real number");
          return val;
        }
        return base;
      }
      function parsePostfix() {
        let v = parsePrimary();
        while (isOp("!")) { pos++; v = factorial(v); }
        return v;
      }
      function parsePrimary() {
        const tk = peek();
        if (!tk) throw new CalcError("Check the expression");
        if (tk.t === "num") { pos++; return tk.v; }
        if (tk.t === "op" && tk.v === "(") { pos++; const v = parseExpr(); expect(")"); return v; }
        if (tk.t === "id") {
          pos++;
          const name = tk.v.toLowerCase();
          if (name === "pi") return Math.PI;
          if (name === "e") return Math.E;
          if (Object.prototype.hasOwnProperty.call(FUNCS, name)) {
            if (!isOp("(")) throw new CalcError("Put brackets after " + name + ", like " + name + "(2)");
            pos++;
            const arg = parseExpr();
            expect(")");
            return applyFunc(name, arg, mode);
          }
          throw new CalcError("Unknown name: " + name);
        }
        throw new CalcError("Check the expression");
      }
      const value = parseExpr();
      if (pos < tokens.length) throw new CalcError("Check the expression");
      if (typeof value !== "number" || !Number.isFinite(value)) throw new CalcError("That answer is not a finite number");
      return { ok: true, value: value };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : "Check the expression" };
    }
  }

  /* ---------- quadratic solver with working ---------- */
  function fmtSigned(n) { return (n < 0 ? "− " : "+ ") + formatNumber(Math.abs(n)); }
  function solveQuadratic(aIn, bIn, cIn) {
    const a = Number(aIn), b = Number(bIn), c = Number(cIn);
    if ([aIn, bIn, cIn].some(function (v) { return v === "" || v == null; }) || ![a, b, c].every(Number.isFinite)) {
      return { ok: false, error: "Use numbers for a, b and c.", steps: [], roots: [], kind: "invalid" };
    }
    if (a === 0) {
      if (b === 0) {
        if (c === 0) return { ok: true, kind: "all", roots: [], discriminant: NaN, steps: ["a = 0 and b = 0, so 0 = 0. Every value of x works."] };
        return { ok: false, kind: "none", error: "With a = 0 and b = 0 there is no x to solve for.", roots: [], steps: ["a = 0 and b = 0, so the statement " + formatNumber(c) + " = 0 is never true."] };
      }
      const r = -c / b;
      return {
        ok: true, kind: "linear", roots: [r], discriminant: NaN,
        steps: [
          "a = 0, so this is a linear equation: " + formatNumber(b) + "x " + fmtSigned(c) + " = 0",
          "x = −c ÷ b = " + formatNumber(-c) + " ÷ " + formatNumber(b) + " = " + formatNumber(r)
        ]
      };
    }
    const D = b * b - 4 * a * c;
    const steps = [];
    steps.push("a = " + formatNumber(a) + ", b = " + formatNumber(b) + ", c = " + formatNumber(c));
    steps.push("Discriminant: D = b² − 4ac = (" + formatNumber(b) + ")² − 4 × " + formatNumber(a) + " × (" + formatNumber(c) + ") = " + formatNumber(D));
    if (D < 0) {
      steps.push("D < 0, so there are no real roots.");
      return { ok: true, kind: "none", roots: [], discriminant: D, steps: steps };
    }
    if (D === 0) {
      const r = -b / (2 * a);
      steps.push("D = 0, so there is one repeated root.");
      steps.push("x = −b ÷ 2a = " + formatNumber(-b) + " ÷ " + formatNumber(2 * a) + " = " + formatNumber(r));
      return { ok: true, kind: "one", roots: [r], discriminant: D, steps: steps };
    }
    const sq = Math.sqrt(D);
    const r1 = (-b + sq) / (2 * a);
    const r2 = (-b - sq) / (2 * a);
    steps.push("D > 0, so there are two different real roots.");
    steps.push("x = (−b ± √D) ÷ 2a = (" + formatNumber(-b) + " ± √" + formatNumber(D) + ") ÷ " + formatNumber(2 * a));
    if (Math.abs(sq - Math.round(sq)) < 1e-10) steps.push("√" + formatNumber(D) + " = " + formatNumber(sq));
    steps.push("x₁ = " + formatNumber(r1) + " and x₂ = " + formatNumber(r2));
    return { ok: true, kind: "two", roots: [r1, r2], discriminant: D, steps: steps };
  }

  /* ---------- small UI helpers ---------- */
  function subjectList() {
    const B = window.RevoraBank;
    if (!B || !B.subjectOrder || !B.subjects) return [];
    return B.subjectOrder.map(function (id) { return { id: id, name: B.subjects[id] ? B.subjects[id].name : id }; });
  }
  function subjectName(id) {
    if (!id) return "";
    const hit = subjectList().find(function (s) { return s.id === id; });
    return hit ? hit.name : "";
  }
  function subjectOptions(selected) {
    return '<option value="">No subject</option>' + subjectList().map(function (s) {
      return '<option value="' + esc(s.id) + '"' + (s.id === selected ? " selected" : "") + ">" + esc(s.name) + "</option>";
    }).join("");
  }
  function relDate(ts) {
    const d = new Date(Number(ts) || Date.now());
    const key = toKey(d);
    const today = todayKey();
    if (key === today) return "Today";
    if (key === addDaysKey(today, -1)) return "Yesterday";
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }

  /* ---------- tab: focus ---------- */
  function focusTabHTML() {
    const p = presetById(focusRt.preset);
    const t = todayFocus();
    const week = weekFocus();
    const maxMin = Math.max(15, ...week.map(function (w) { return w.minutes; }));
    const bars = week.map(function (w) {
      const h = w.minutes ? Math.max(8, Math.round((w.minutes / maxMin) * 100)) : 3;
      return '<div class="tk-bar-col' + (w.today ? " is-today" : "") + '" title="' + esc(w.label + ": " + w.minutes + " min") + '">' +
        '<span class="tk-bar-val">' + (w.minutes ? w.minutes : "") + '</span>' +
        '<div class="tk-bar-track"><div class="tk-bar-fill" style="height:' + h + '%"></div></div>' +
        '<small>' + esc(w.label) + "</small></div>";
    }).join("");
    const presets = FOCUS_PRESETS.map(function (x) {
      const on = x.id === focusRt.preset;
      return '<button type="button" class="tk-preset' + (on ? " is-active" : "") + '" data-action="tk-focus-preset" data-preset="' + x.id + '" aria-pressed="' + on + '">' +
        "<strong>" + esc(x.label) + "</strong><small>" + x.focus + " min + " + x.brk + " min break</small></button>";
    }).join("");
    return '<div class="tk-grid tk-grid-focus">' +
      '<section class="tk-card tk-focus-card' + (focusRt.phase === "break" ? " is-break" : "") + (focusRt.running ? " is-running" : "") + '">' +
        '<div class="tk-focus-main">' +
          '<div class="tk-ring-wrap">' +
            '<svg class="tk-ring" viewBox="0 0 128 128" aria-hidden="true"><circle class="tk-ring-track" cx="64" cy="64" r="54"/><circle class="tk-ring-bar" id="tk-focus-ring" cx="64" cy="64" r="54"/></svg>' +
            '<div class="tk-ring-center"><span class="tk-ring-phase" id="tk-focus-phase">Ready</span><strong class="tk-ring-time" id="tk-focus-time" role="timer">' + pad2(p.focus) + ':00</strong><small>' + esc(p.label) + " preset</small></div>" +
          "</div>" +
          '<div class="tk-focus-copy">' +
            '<span class="kicker">Focus timer</span><h2>One session at a time.</h2>' +
            "<p>Pick a length, press start and give one task your full attention. When the timer rings, take the break. Your focus minutes are saved on this device.</p>" +
            '<div class="tk-presets" role="group" aria-label="Timer preset">' + presets + "</div>" +
            '<div class="tk-focus-controls">' +
              '<button type="button" class="btn btn-primary btn-lg" id="tk-focus-start" data-action="tk-focus-start">' + icon("play", 16) + " Start focus</button>" +
              '<button type="button" class="btn btn-outline btn-lg" id="tk-focus-pause" data-action="tk-focus-pause">Pause</button>' +
              '<button type="button" class="btn btn-ghost btn-lg" data-action="tk-focus-reset">' + icon("rotate", 16) + " Reset</button>" +
            "</div>" +
            '<p class="tk-focus-tip">' + icon("info", 14) + " A finished focus session sends a notification if you have turned notifications on in Settings.</p>" +
          "</div>" +
        "</div>" +
      "</section>" +
      '<section class="tk-card tk-focus-stats">' +
        '<div class="tk-stats-top"><div><span class="kicker">Today</span><h2>Focus log</h2></div>' + icon("timer", 22) + "</div>" +
        '<div class="tk-stat-pair">' +
          '<div class="tk-stat"><strong id="tk-focus-today">' + t.minutes + '</strong><small>minutes focused today</small></div>' +
          '<div class="tk-stat"><strong id="tk-focus-sessions">' + t.sessions + '</strong><small>sessions completed</small></div>' +
        "</div>" +
        '<div class="tk-bars" role="img" aria-label="Focus minutes over the last 7 days">' + bars + "</div>" +
        '<p class="tk-note">' + icon("info", 14) + " Short sessions beat long marathons. 25 minutes at a time is plenty.</p>" +
      "</section>" +
    "</div>";
  }

  /* ---------- tab: notes ---------- */
  function notesListHTML() {
    const notes = sortedNotes();
    if (!notes.length) {
      return '<div class="tk-empty"><span class="tk-empty-ic">' + icon("edit", 24) + '</span><strong>No notes yet</strong><p>Create your first note and it saves as you type.</p></div>';
    }
    const q = noteSearch.trim().toLowerCase();
    const shown = notes.filter(function (n) { return !q || (n.title + " " + n.body).toLowerCase().indexOf(q) >= 0; });
    if (!shown.length) {
      return '<div class="tk-empty"><span class="tk-empty-ic">' + icon("search", 22) + '</span><strong>No notes match</strong><p>Try a different word.</p></div>';
    }
    const cur = currentNote();
    return shown.map(function (n) {
      const subj = subjectName(n.subjectId);
      const words = wordCount(n.body);
      const snippet = n.body.trim() ? n.body.trim().replace(/\s+/g, " ").slice(0, 64) : "No text yet";
      return '<button type="button" class="tk-note-item' + (cur && n.id === cur.id ? " is-active" : "") + '" data-action="tk-note-select" data-note="' + esc(n.id) + '">' +
        '<span class="tk-note-item-top"><strong data-note-title="' + esc(n.id) + '">' + esc(n.title || "Untitled note") + "</strong>" + (subj ? "<em>" + esc(subj) + "</em>" : "") + "</span>" +
        "<small>" + esc(snippet) + "</small>" +
        '<span class="tk-note-item-meta">' + words + " " + (words === 1 ? "word" : "words") + " · " + esc(relDate(n.updatedAt)) + "</span>" +
      "</button>";
    }).join("");
  }
  function noteEditorHTML() {
    const n = currentNote();
    if (!n) {
      return '<div class="tk-empty tk-empty-lg"><span class="tk-empty-ic">' + icon("edit", 28) + '</span><h3>Start your first note</h3><p>Notes are great for definitions, quotes, formulas and mistakes to review.</p><button type="button" class="btn btn-primary" data-action="tk-note-new">' + icon("edit", 16) + " Create a note</button></div>";
    }
    const words = wordCount(n.body);
    return '<div class="tk-note-tools">' +
        '<span class="tk-note-status is-saved" id="tk-note-status" role="status">Saved</span>' +
        (speechOn()
          ? '<button type="button" class="btn btn-ghost btn-sm" data-action="tk-note-speak" title="Read this note aloud">' + icon("volume", 15) + ' Read aloud</button><button type="button" class="btn btn-ghost btn-sm" data-action="tk-note-stop" title="Stop reading">' + icon("volume-off", 15) + " Stop</button>"
          : "") +
        '<button type="button" class="icon-btn tk-del" data-action="tk-note-delete" data-note="' + esc(n.id) + '" aria-label="Delete note" title="Delete note">' + icon("trash", 17) + "</button>" +
      "</div>" +
      '<input type="text" class="tk-note-title" id="tk-note-title" maxlength="80" placeholder="Note title" aria-label="Note title" value="' + esc(n.title) + '" autocomplete="off">' +
      '<div class="tk-note-row"><label class="tk-note-label" for="tk-note-subject">Subject</label><select id="tk-note-subject" class="tk-select">' + subjectOptions(n.subjectId) + '</select><span class="tk-note-foot" id="tk-note-words">' + words + " " + (words === 1 ? "word" : "words") + "</span></div>" +
      '<textarea class="tk-note-body" id="tk-note-body" placeholder="Start typing your notes…" aria-label="Note text" spellcheck="true">' + esc(n.body) + "</textarea>" +
      '<p class="tk-note-hint">' + icon("info", 14) + " Saved on this device only. Read-aloud uses your browser voice at the speed set in Accessibility.</p>";
  }
  function notesTabHTML() {
    return '<div class="tk-notes">' +
      '<section class="tk-card tk-notes-side">' +
        '<div class="tk-notes-head"><h2>Your notes</h2><button type="button" class="btn btn-primary btn-sm" data-action="tk-note-new">' + icon("edit", 15) + " New note</button></div>" +
        '<div class="tk-search">' + icon("search", 16) + '<input type="search" id="tk-note-search" placeholder="Search notes…" autocomplete="off" aria-label="Search notes" value="' + esc(noteSearch) + '"></div>' +
        '<div class="tk-notes-list" id="tk-notes-list">' + notesListHTML() + "</div>" +
      "</section>" +
      '<section class="tk-card tk-note-editor" id="tk-note-editor">' + noteEditorHTML() + "</section>" +
    "</div>";
  }

  /* ---------- tab: formulas ---------- */
  function formulaListHTML() {
    const list = filteredFormulas();
    if (!list.length) {
      return '<div class="tk-empty tk-empty-lg"><span class="tk-empty-ic">' + icon("search", 24) + '</span><strong>No formula matches</strong><p>Try a shorter search or choose All.</p></div>';
    }
    const catLabel = { maths: "Maths", physics: "Physics", chemistry: "Chemistry" };
    return list.map(function (f) {
      return '<article class="tk-formula tk-formula-' + f.cat + '">' +
        '<div class="tk-formula-top"><span class="tk-formula-tag">' + esc(catLabel[f.cat] || f.cat) + "</span><h3>" + esc(f.name) + "</h3></div>" +
        '<code class="tk-formula-code">' + esc(f.formula) + "</code>" +
        '<p class="tk-formula-vars">' + esc(f.vars) + "</p>" +
        '<p class="tk-formula-note">' + icon("info", 13) + " " + esc(f.note) + "</p>" +
      "</article>";
    }).join("");
  }
  function formulasTabHTML() {
    return '<section class="tk-card">' +
      '<div class="tk-formula-head"><div><h2>Formula sheet</h2><p>Search or filter the formulas you need. Each card explains the symbols and units.</p></div>' +
        '<div class="tk-search">' + icon("search", 16) + '<input type="search" id="tk-formula-search" placeholder="Search formulas…" autocomplete="off" aria-label="Search formulas" value="' + esc(formulaQuery) + '"></div></div>' +
      '<div class="tk-chips" role="group" aria-label="Formula subject">' + FORMULA_CATS.map(function (c) {
        const on = formulaCategory === c.id;
        return '<button type="button" class="tk-chip' + (on ? " is-active" : "") + '" data-action="tk-formula-cat" data-cat="' + c.id + '" aria-pressed="' + on + '">' + esc(c.label) + "</button>";
      }).join("") + "</div>" +
      '<div class="tk-formula-grid" id="tk-formula-list">' + formulaListHTML() + "</div>" +
    "</section>";
  }

  /* ---------- tab: periodic table ---------- */
  function elementDetailHTML(z) {
    const e = elementByZ(z);
    const meta = CATEGORY_META[e.cat] || { label: e.cat, color: "#d9d4c7" };
    const groupText = e.cat === "lanthanide" ? "Lanthanide series" : (e.cat === "actinide" ? "Actinide series" : "Group " + e.group);
    return '<div class="tk-el-tile" style="background:' + meta.color + '"><small>' + e.z + "</small><strong>" + esc(e.symbol) + "</strong><span>" + esc(e.name) + "</span></div>" +
      '<div class="tk-el-info">' +
        "<h3>" + esc(e.name) + " <span>(" + esc(e.symbol) + ")</span></h3>" +
        '<div class="tk-el-facts">' +
          "<span><small>Atomic number</small><strong>" + e.z + "</strong></span>" +
          "<span><small>Atomic mass</small><strong>" + esc(String(e.mass)) + "</strong></span>" +
          "<span><small>" + esc(groupText) + "</small><strong>Period " + e.period + "</strong></span>" +
          "<span><small>Category</small><strong>" + esc(meta.label) + "</strong></span>" +
        "</div>" +
        (e.fact ? '<p class="tk-el-note">' + icon("sparkles", 14) + " " + esc(e.fact) + "</p>" : "") +
        '<p class="tk-el-small">Atomic masses are in atomic mass units (u). Whole-number values are approximate masses for radioactive elements.</p>' +
      "</div>";
  }
  function periodicTabHTML() {
    const cells = ELEMENTS.map(function (e) {
      let col = e.group, row = e.period;
      if (e.cat === "lanthanide") { col = 3 + (e.z - 57); row = 9; }
      if (e.cat === "actinide") { col = 3 + (e.z - 89); row = 10; }
      return '<button type="button" class="tk-el tk-cat-' + e.cat + (e.z === selectedElement ? " is-selected" : "") + '" style="grid-column:' + col + ";grid-row:" + row + '" data-action="tk-element" data-z="' + e.z + '" aria-label="' + esc(e.name + ", symbol " + e.symbol + ", atomic number " + e.z) + '" title="' + esc(e.name) + '"><small>' + e.z + "</small><strong>" + esc(e.symbol) + "</strong></button>";
    }).join("");
    const legend = Object.keys(CATEGORY_META).map(function (k) {
      return '<span class="tk-legend-item"><i style="background:' + CATEGORY_META[k].color + '"></i>' + esc(CATEGORY_META[k].label) + "</span>";
    }).join("");
    return '<section class="tk-card tk-pt-card">' +
      '<div class="tk-pt-head"><div><h2>Periodic table</h2><p>Tap any element to see its key facts. Scroll sideways on a small screen.</p></div></div>' +
      '<div class="tk-pt-scroll" tabindex="0" aria-label="Periodic table grid">' +
        '<div class="tk-pt-grid" role="group" aria-label="Periodic table of elements">' + cells +
          '<span class="tk-pt-series" style="grid-column:1 / span 2;grid-row:9">Lanthanides</span>' +
          '<span class="tk-pt-series" style="grid-column:1 / span 2;grid-row:10">Actinides</span>' +
        "</div>" +
      "</div>" +
      '<div class="tk-pt-legend" aria-label="Colour key">' + legend + "</div>" +
      '<div id="tk-pt-detail" class="tk-pt-detail" aria-live="polite">' + elementDetailHTML(selectedElement) + "</div>" +
    "</section>";
  }

  /* ---------- tab: converter ---------- */
  function convHint() {
    if (conv.cat === "temperature") {
      if (conv.from === conv.to) return "Pick two different scales to convert.";
      return "°F = °C × 9/5 + 32  ·  K = °C + 273.15";
    }
    const v = convert(conv.cat, 1, conv.from, conv.to);
    if (!Number.isFinite(v)) return "";
    return "1 " + conv.from + " = " + formatNumber(v) + " " + conv.to;
  }
  function converterTabHTML() {
    const cat = CONV[conv.cat] || CONV.length;
    function opts(sel) {
      return cat.units.map(function (u) {
        return '<option value="' + esc(u[0]) + '"' + (u[0] === sel ? " selected" : "") + ">" + esc(u[1]) + "</option>";
      }).join("");
    }
    const chips = CONV_ORDER.map(function (id) {
      const on = conv.cat === id;
      return '<button type="button" class="tk-chip' + (on ? " is-active" : "") + '" data-action="tk-conv-cat" data-cat="' + id + '" aria-pressed="' + on + '">' + esc(CONV[id].label) + "</button>";
    }).join("");
    return '<section class="tk-card tk-conv-card">' +
      '<div class="tk-conv-head"><div><h2>Unit converter</h2><p>Type in either box and the other side updates straight away.</p></div></div>' +
      '<div class="tk-chips" role="group" aria-label="Conversion type">' + chips + "</div>" +
      '<div class="tk-conv-grid">' +
        '<div class="tk-conv-field"><label for="tk-conv-a">From</label><div class="tk-conv-inputrow"><input type="number" id="tk-conv-a" step="any" inputmode="decimal" value="' + esc(conv.a) + '" aria-label="Value to convert"><select id="tk-conv-from" aria-label="Convert from unit">' + opts(conv.from) + "</select></div></div>" +
        '<button type="button" class="icon-btn tk-conv-swap" data-action="tk-conv-swap" aria-label="Swap units" title="Swap units">' + icon("shuffle", 18) + "</button>" +
        '<div class="tk-conv-field"><label for="tk-conv-b">To</label><div class="tk-conv-inputrow"><input type="number" id="tk-conv-b" step="any" inputmode="decimal" value="' + esc(conv.b) + '" aria-label="Converted value"><select id="tk-conv-to" aria-label="Convert to unit">' + opts(conv.to) + "</select></div></div>" +
      "</div>" +
      '<p class="tk-conv-hint" id="tk-conv-hint">' + esc(convHint()) + "</p>" +
      '<p class="tk-note">' + icon("info", 14) + " Data sizes use the SI meanings for kB, MB, GB and TB (powers of 1,000). KiB, MiB and GiB use powers of 1,024.</p>" +
    "</section>";
  }

  /* ---------- tab: calculator ---------- */
  const KEYPAD = [
    [["C", "C", "tk-key-fn"], ["back", "⌫", "tk-key-fn"], ["(", "(", "tk-key-fn"], [")", ")", "tk-key-fn"], ["/", "÷", "tk-key-op"]],
    [["sin(", "sin", "tk-key-fn"], ["cos(", "cos", "tk-key-fn"], ["tan(", "tan", "tk-key-fn"], ["ln(", "ln", "tk-key-fn"], ["log(", "log", "tk-key-fn"]],
    [["7", "7", ""], ["8", "8", ""], ["9", "9", ""], ["sqrt(", "√", "tk-key-fn"], ["^", "^", "tk-key-op"]],
    [["4", "4", ""], ["5", "5", ""], ["6", "6", ""], ["pi", "π", "tk-key-fn"], ["*", "×", "tk-key-op"]],
    [["1", "1", ""], ["2", "2", ""], ["3", "3", ""], ["e", "e", "tk-key-fn"], ["-", "−", "tk-key-op"]],
    [["0", "0", ""], [".", ".", ""], ["!", "!", "tk-key-fn"], ["+", "+", "tk-key-op"], ["=", "=", "tk-key-eq"]]
  ];
  function calcOutHTML() {
    if (calcOut.ok === null) return '<span class="tk-calc-placeholder">The answer will appear here.</span>';
    if (calcOut.ok) return '<small>=</small> <strong id="tk-calc-value">' + esc(calcOut.text) + "</strong>";
    return '<span class="tk-calc-err">' + esc(calcOut.text) + "</span>";
  }
  function calcHistoryHTML() {
    if (!calcHistory.length) return "";
    return "<h3>Recent calculations</h3><ul>" + calcHistory.map(function (h) {
      return '<li><button type="button" class="tk-hist-item" data-action="tk-calc-use" data-expr="' + esc(h.expr) + '"><span>' + esc(h.expr) + "</span><strong>= " + esc(h.result) + "</strong></button></li>";
    }).join("") + "</ul>";
  }
  function quadHTML() {
    const r = solveQuadratic(quadA, quadB, quadC);
    let verdict = "";
    if (!r.ok) verdict = '<p class="tk-quad-verdict is-err">' + esc(r.error || "Check the numbers.") + "</p>";
    else if (r.kind === "two") verdict = '<p class="tk-quad-verdict">Two real roots: <strong>x = ' + esc(formatNumber(r.roots[0])) + "</strong> and <strong>x = " + esc(formatNumber(r.roots[1])) + "</strong></p>";
    else if (r.kind === "one") verdict = '<p class="tk-quad-verdict">One repeated root: <strong>x = ' + esc(formatNumber(r.roots[0])) + "</strong></p>";
    else if (r.kind === "none") verdict = '<p class="tk-quad-verdict">No real roots (the discriminant is negative).</p>';
    else if (r.kind === "linear") verdict = '<p class="tk-quad-verdict">Linear equation: <strong>x = ' + esc(formatNumber(r.roots[0])) + "</strong></p>";
    else if (r.kind === "all") verdict = '<p class="tk-quad-verdict">Every value of x works.</p>';
    const steps = r.steps && r.steps.length ? '<ol class="tk-quad-steps">' + r.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" : "";
    return verdict + steps;
  }
  function calculatorTabHTML() {
    const keys = KEYPAD.map(function (row) {
      return row.map(function (k) {
        const aria = k[0] === "back" ? ' aria-label="Backspace"' : (k[0] === "C" ? ' aria-label="Clear"' : "");
        return '<button type="button" class="tk-key ' + k[2] + '" data-action="tk-calc-key" data-key="' + esc(k[0]) + '"' + aria + ">" + esc(k[1]) + "</button>";
      }).join("");
    }).join("");
    return '<div class="tk-grid tk-grid-calc">' +
      '<section class="tk-card tk-calc-card">' +
        '<div class="tk-calc-top"><div><h2>Scientific calculator</h2><p>Type an expression or use the keys. Brackets, powers, roots, logs and trig are supported.</p></div>' +
          '<div class="tk-angle" role="group" aria-label="Angle unit">' +
            '<button type="button" class="tk-chip' + (calcAngle === "DEG" ? " is-active" : "") + '" data-action="tk-calc-angle" data-mode="DEG" aria-pressed="' + (calcAngle === "DEG") + '">DEG</button>' +
            '<button type="button" class="tk-chip' + (calcAngle === "RAD" ? " is-active" : "") + '" data-action="tk-calc-angle" data-mode="RAD" aria-pressed="' + (calcAngle === "RAD") + '">RAD</button>' +
          "</div></div>" +
        '<form id="tk-calc-form" class="tk-calc-form" novalidate autocomplete="off"><input type="text" id="tk-calc-expr" class="tk-calc-input" placeholder="e.g. sin(30) + sqrt(16)" aria-label="Calculator expression" spellcheck="false" value="' + esc(calcExpr) + '"></form>' +
        '<div class="tk-calc-out' + (calcOut.ok === false ? " is-error" : "") + '" id="tk-calc-out" aria-live="polite">' + calcOutHTML() + "</div>" +
        '<div class="tk-keypad" role="group" aria-label="Calculator keys">' + keys + "</div>" +
        '<div class="tk-calc-history" id="tk-calc-history">' + calcHistoryHTML() + "</div>" +
      "</section>" +
      '<section class="tk-card tk-quad-card">' +
        "<h2>Solve a quadratic</h2><p>For ax² + bx + c = 0. Enter the numbers and see the working.</p>" +
        '<div class="tk-quad-inputs">' +
          '<label><span>a</span><input type="number" step="any" id="tk-quad-a" value="' + esc(quadA) + '" aria-label="Coefficient a"></label>' +
          '<label><span>b</span><input type="number" step="any" id="tk-quad-b" value="' + esc(quadB) + '" aria-label="Coefficient b"></label>' +
          '<label><span>c</span><input type="number" step="any" id="tk-quad-c" value="' + esc(quadC) + '" aria-label="Coefficient c"></label>' +
          '<button type="button" class="btn btn-primary btn-sm tk-quad-go" data-action="tk-quad-solve">' + icon("calculator", 15) + " Solve</button>" +
        "</div>" +
        '<div class="tk-quad-out" id="tk-quad-out" aria-live="polite">' + quadHTML() + "</div>" +
      "</section>" +
    "</div>";
  }

  /* ---------- calculator & quadratic DOM helpers ---------- */
  function syncCalcFromDom() {
    if (typeof document === "undefined") return;
    const inp = document.getElementById("tk-calc-expr");
    if (inp) calcExpr = inp.value;
  }
  function setCalcDom() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("tk-root");
    if (!root) return;
    const inp = document.getElementById("tk-calc-expr");
    if (inp && inp.value !== calcExpr) inp.value = calcExpr;
    const out = document.getElementById("tk-calc-out");
    if (out) { out.classList.toggle("is-error", calcOut.ok === false); out.innerHTML = calcOutHTML(); }
    const hist = document.getElementById("tk-calc-history");
    if (hist) hist.innerHTML = calcHistoryHTML();
    root.querySelectorAll("[data-action='tk-calc-angle']").forEach(function (b) {
      const on = b.getAttribute("data-mode") === calcAngle;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function calcEval() {
    syncCalcFromDom();
    const expr = calcExpr.trim();
    if (!expr) { calcOut = { ok: false, text: "Type an expression first" }; return; }
    const res = evaluateExpression(expr, calcAngle);
    if (res.ok) {
      const text = formatNumber(res.value);
      calcOut = { ok: true, text: text };
      calcHistory.unshift({ expr: expr, result: text });
      calcHistory = calcHistory.slice(0, 8);
    } else {
      calcOut = { ok: false, text: res.error || "Check the expression" };
    }
  }
  function calcKey(key) {
    syncCalcFromDom();
    if (key === "C") { calcExpr = ""; calcOut = { ok: null, text: "" }; return; }
    if (key === "back") { calcExpr = calcExpr.slice(0, -1); return; }
    if (key === "=") { calcEval(); return; }
    calcExpr = (calcExpr + key).slice(0, 120);
  }
  function updateQuadDom() {
    if (typeof document === "undefined") return;
    const out = document.getElementById("tk-quad-out");
    if (out) out.innerHTML = quadHTML();
  }
  function readQuadDom() {
    if (typeof document === "undefined") return;
    const a = document.getElementById("tk-quad-a"), b = document.getElementById("tk-quad-b"), c = document.getElementById("tk-quad-c");
    if (a) quadA = a.value;
    if (b) quadB = b.value;
    if (c) quadC = c.value;
  }

  /* ---------- converter DOM helpers ---------- */
  function convOutText(v) { return Number.isFinite(v) ? formatNumber(v) : ""; }
  function convRecompute(direction) {
    if (direction === "a") {
      conv.b = convOutText(convert(conv.cat, conv.a, conv.from, conv.to));
      if (typeof document !== "undefined") { const bEl = document.getElementById("tk-conv-b"); if (bEl) bEl.value = conv.b; }
    } else {
      conv.a = convOutText(convert(conv.cat, conv.b, conv.to, conv.from));
      if (typeof document !== "undefined") { const aEl = document.getElementById("tk-conv-a"); if (aEl) aEl.value = conv.a; }
    }
    if (typeof document !== "undefined") { const h = document.getElementById("tk-conv-hint"); if (h) h.textContent = convHint(); }
  }

  /* ---------- page render ---------- */
  function tabBodyHTML(tab) {
    switch (tab) {
      case "notes": return notesTabHTML();
      case "formulas": return formulasTabHTML();
      case "periodic": return periodicTabHTML();
      case "converter": return converterTabHTML();
      case "calculator": return calculatorTabHTML();
      default: return focusTabHTML();
    }
  }
  function renderTools() {
    const tab = TABS.some(function (t) { return t.id === activeTab; }) ? activeTab : "focus";
    const tabs = TABS.map(function (t) {
      const on = t.id === tab;
      return '<button type="button" role="tab" id="tk-tab-' + t.id + '" aria-selected="' + on + '" aria-controls="tk-tab-body" class="tk-tab' + (on ? " is-active" : "") + '" data-action="tk-tab" data-tab="' + t.id + '">' + icon(t.icon, 17) + "<span>" + esc(t.label) + "</span></button>";
    }).join("");
    return '<div class="page page-tools" id="tk-root">' +
      '<div class="page-head">' +
        '<div><span class="kicker">Study toolkit</span><h1>Tools that do the heavy lifting.</h1><p>Focus timer, notes, formula sheets, the periodic table, unit converter and a scientific calculator. They work offline and save on this device.</p></div>' +
        '<div class="head-stat"><span class="head-stat-ic">' + icon("grid", 22) + '</span><div><strong>6 study tools</strong><small>Free for everyone</small></div></div>' +
      '</div>' +
      '<div class="tk-tabs" role="tablist" aria-label="Study tools">' + tabs + '</div>' +
      '<div class="tk-body" id="tk-tab-body" role="tabpanel" aria-labelledby="tk-tab-' + tab + '">' + tabBodyHTML(tab) + '</div>' +
    '</div>';
  }

  /* ---------- note field handler (shared by input + change) ---------- */
  function handleNoteField(el) {
    const note = currentNote();
    if (!note) return;
    if (el.id === "tk-note-title") {
      note.title = el.value.slice(0, 80);
      const label = document.querySelector('[data-note-title="' + cssEsc(note.id) + '"]');
      if (label) label.textContent = note.title || "Untitled note";
    } else if (el.id === "tk-note-body") {
      note.body = el.value.slice(0, NOTE_BODY_MAX);
      const words = wordCount(note.body);
      const w = document.getElementById("tk-note-words");
      if (w) w.textContent = words + " " + (words === 1 ? "word" : "words");
    } else if (el.id === "tk-note-subject") {
      note.subjectId = el.value;
    } else return;
    note.updatedAt = Date.now();
    markNoteDirty();
  }

  /* ---------- actions ---------- */
  const ACTIONS = {
    "tk-tab": function (ds) {
      const tab = TABS.find(function (t) { return t.id === ds.tab; });
      if (!tab) return;
      captureNoteEditor();
      flushNoteSave();
      activeTab = tab.id;
      refreshView();
    },
    "tk-focus-preset": function (ds) { setFocusPreset(ds.preset); },
    "tk-focus-start": function () { startFocus(); },
    "tk-focus-pause": function () { pauseFocus(); },
    "tk-focus-reset": function () { resetFocus(false); },

    "tk-note-new": function () {
      captureNoteEditor();
      flushNoteSave();
      createNote();
      noteSearch = "";
      refreshView();
      const t = document.getElementById("tk-note-title");
      if (t) { t.focus(); if (typeof t.select === "function") t.select(); }
    },
    "tk-note-select": function (ds) {
      const note = loadStore().notes.find(function (n) { return n.id === ds.note; });
      if (!note) return;
      captureNoteEditor();
      flushNoteSave();
      notesEditingId = note.id;
      refreshView();
    },
    "tk-note-delete": function (ds) {
      const note = loadStore().notes.find(function (n) { return n.id === ds.note; });
      if (!note) return;
      const u = UI();
      if (!u || typeof u.confirmDialog !== "function") return;
      u.confirmDialog({
        title: "Delete this note?", danger: true, icon: "trash",
        text: "“" + (note.title || "Untitled note") + "” will be removed from this device. This cannot be undone.",
        confirmLabel: "Delete note", cancelLabel: "Keep note",
        onConfirm: function () {
          captureNoteEditor();
          if (noteSaveTimer) { clearTimeout(noteSaveTimer); noteSaveTimer = null; }
          deleteNote(ds.note);
          noteSearch = "";
          refreshView();
          toast("Note deleted.", { icon: "check" });
        }
      });
    },
    "tk-note-speak": function () {
      const prefs = window.RevoraPrefs;
      const n = currentNote();
      if (!n || !prefs || typeof prefs.speak !== "function") { toast("Read-aloud is not available in this browser.", { icon: "info" }); return; }
      const titleEl = document.getElementById("tk-note-title");
      const bodyEl = document.getElementById("tk-note-body");
      const title = titleEl ? titleEl.value : n.title;
      const body = bodyEl ? bodyEl.value : n.body;
      if (!body.trim() && !title.trim()) { toast("Write something first, then press Read aloud.", { icon: "info" }); return; }
      const ok = prefs.speak((title ? title + ". " : "") + body);
      if (ok === false) toast("Read-aloud is not available in this browser.", { icon: "info" });
      else toast("Reading your note aloud…", { icon: "volume" });
    },
    "tk-note-stop": function () { if (window.RevoraPrefs && typeof window.RevoraPrefs.stopSpeaking === "function") window.RevoraPrefs.stopSpeaking(); },

    "tk-formula-cat": function (ds) {
      if (!FORMULA_CATS.some(function (c) { return c.id === ds.cat; })) return;
      formulaCategory = ds.cat;
      if (typeof document === "undefined") return;
      const root = document.getElementById("tk-root");
      if (!root) return;
      root.querySelectorAll("[data-action='tk-formula-cat']").forEach(function (b) {
        const on = b.getAttribute("data-cat") === formulaCategory;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      const list = document.getElementById("tk-formula-list");
      if (list) list.innerHTML = formulaListHTML();
    },

    "tk-element": function (ds) {
      const z = Number(ds.z);
      if (!(z >= 1 && z <= 118)) return;
      selectedElement = z;
      if (typeof document === "undefined") return;
      const root = document.getElementById("tk-root");
      if (!root) return;
      root.querySelectorAll(".tk-el").forEach(function (b) {
        b.classList.toggle("is-selected", Number(b.getAttribute("data-z")) === selectedElement);
      });
      const det = document.getElementById("tk-pt-detail");
      if (det) det.innerHTML = elementDetailHTML(selectedElement);
    },

    "tk-conv-cat": function (ds) {
      if (!CONV[ds.cat]) return;
      if (typeof document !== "undefined") { const aEl = document.getElementById("tk-conv-a"); if (aEl) conv.a = aEl.value; }
      conv.cat = ds.cat;
      const units = CONV[ds.cat].units;
      conv.from = units[0][0];
      conv.to = (units[1] || units[0])[0];
      conv.b = convOutText(convert(conv.cat, conv.a, conv.from, conv.to));
      refreshView();
    },
    "tk-conv-swap": function () {
      if (typeof document !== "undefined") { const aEl = document.getElementById("tk-conv-a"); if (aEl) conv.a = aEl.value; }
      const tmp = conv.from;
      conv.from = conv.to;
      conv.to = tmp;
      conv.b = convOutText(convert(conv.cat, conv.a, conv.from, conv.to));
      refreshView();
    },

    "tk-calc-key": function (ds) {
      if (ds.key == null) return;
      calcKey(String(ds.key));
      setCalcDom();
    },
    "tk-calc-eval": function () { calcEval(); setCalcDom(); },
    "tk-calc-clear": function () { calcExpr = ""; calcOut = { ok: null, text: "" }; setCalcDom(); },
    "tk-calc-angle": function (ds) {
      if (ds.mode !== "DEG" && ds.mode !== "RAD") return;
      calcAngle = ds.mode;
      setCalcDom();
    },
    "tk-calc-use": function (ds) {
      calcExpr = String(ds.expr || "").slice(0, 120);
      calcOut = { ok: null, text: "" };
      setCalcDom();
      const inp = typeof document !== "undefined" ? document.getElementById("tk-calc-expr") : null;
      if (inp && typeof inp.focus === "function") inp.focus();
    },
    "tk-quad-solve": function () {
      readQuadDom();
      updateQuadDom();
    }
  };

  /* ---------- delegated DOM listeners (own elements only) ---------- */
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("input", function (e) {
      const el = e.target;
      if (!el || !el.id) return;
      const root = document.getElementById("tk-root");
      if (root && el !== root && typeof el.closest === "function" && !el.closest("#tk-root")) return;
      const id = el.id;
      if (id === "tk-note-search") {
        noteSearch = el.value;
        const list = document.getElementById("tk-notes-list");
        if (list) list.innerHTML = notesListHTML();
      } else if (id === "tk-note-title" || id === "tk-note-body" || id === "tk-note-subject") {
        handleNoteField(el);
      } else if (id === "tk-formula-search") {
        formulaQuery = el.value;
        const list = document.getElementById("tk-formula-list");
        if (list) list.innerHTML = formulaListHTML();
      } else if (id === "tk-conv-a") {
        conv.a = el.value;
        convRecompute("a");
      } else if (id === "tk-conv-b") {
        conv.b = el.value;
        convRecompute("b");
      } else if (id === "tk-calc-expr") {
        calcExpr = el.value;
      } else if (id === "tk-quad-a" || id === "tk-quad-b" || id === "tk-quad-c") {
        readQuadDom();
        updateQuadDom();
      }
    });
    document.addEventListener("change", function (e) {
      const el = e.target;
      if (!el || !el.id) return;
      if (el.id === "tk-note-subject") { handleNoteField(el); return; }
      if (el.id === "tk-conv-from" || el.id === "tk-conv-to") {
        const aEl = document.getElementById("tk-conv-a");
        if (aEl) conv.a = aEl.value;
        if (el.id === "tk-conv-from") conv.from = el.value; else conv.to = el.value;
        convRecompute("a");
      }
    });
    document.addEventListener("submit", function (e) {
      const form = e.target;
      if (!form || form.id !== "tk-calc-form") return;
      e.preventDefault();
      calcEval();
      setCalcDom();
    });
  }
  if (typeof window.addEventListener === "function") {
    window.addEventListener("beforeunload", function () { if (noteSaveTimer) flushNoteSave(); });
  }

  /* ---------- registration ---------- */
  if (window.RevoraPlus) {
    Plus().registerView("tools", "Study tools", renderTools);
    Plus().registerNav([{ route: "tools", label: "Study tools", icon: "grid", desc: "Focus timer, notes, formulas, periodic table, converter and calculator." }]);
    Plus().registerActions(ACTIONS);
    Plus().onAfterRender(function (route) {
      if (route !== "tools") return;
      syncFocusDom();
      if (focusRt.running) ensureTicker();
    });
    Plus().onReset(function () { resetStore(); });
  }

  /* ---------- public API + test hooks ---------- */
  window.RevoraToolkit = {
    _test: {
      tokenize: tokenize,
      evaluateExpression: evaluateExpression,
      factorial: factorial,
      formatNumber: formatNumber,
      solveQuadratic: solveQuadratic,
      convert: convert,
      convertTemperature: convertTemperature,
      CONV: CONV,
      CONV_ORDER: CONV_ORDER,
      ELEMENTS: ELEMENTS,
      CATEGORY_META: CATEGORY_META,
      FORMULAS: FORMULAS,
      FORMULA_CATS: FORMULA_CATS,
      filteredFormulas: function () { return filteredFormulas(); },
      sanitizeStore: sanitizeStore,
      defaultStore: defaultStore,
      loadStore: loadStore,
      resetStore: resetStore,
      recordFocus: recordFocus,
      todayFocus: todayFocus,
      weekFocus: weekFocus,
      todayKey: todayKey,
      addDaysKey: addDaysKey,
      wordCount: wordCount,
      presetById: presetById,
      FOCUS_PRESETS: FOCUS_PRESETS,
      TABS: TABS,
      KEY: KEY
    }
  };
})();
