/* Revora Flashcards: decks, SM-2 style spaced repetition, study sessions and import/export. */
(function () {
  "use strict";

  const KEY = "revora_flashcards_v1";
  const DAY_MS = 86400000;
  const MIN_MS = 60000;
  const AGAIN_MS = 10 * MIN_MS;
  const MASTERED_DAYS = 21;
  const MAX_INTERVAL = 365;
  const MAX_REVIEWS = 2000;
  const RATINGS = ["again", "hard", "good", "easy"];
  const RATING_LABEL = { again: "Again", hard: "Hard", good: "Good", easy: "Easy" };
  const RATING_HINT = { again: "Forgot it", hard: "Tricky", good: "Got it", easy: "Too easy" };
  const MODES = { flip: "Flip & rate", choice: "Multiple choice", write: "Type the answer" };
  const LETTERS = ["A", "B", "C", "D"];

  let memory = null;   /* fallback copy when localStorage is unavailable */
  let db = null;       /* current database */
  let active = null;   /* study session */
  const view = { screen: "library", deckId: null };

  /* ---------- tiny helpers ---------- */
  function ui() { return window.RevoraUI; }
  function icon(name, size, cls) { const U = ui(); return U ? U.icon(name, size, cls) : ""; }
  function esc(v) { const U = ui(); return U ? U.esc(v) : String(v == null ? "" : v); }
  function toast(msg, opts) { const U = ui(); if (U && U.toast) U.toast(msg, opts); }

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function pad(n) { return String(n).padStart(2, "0"); }
  function uid(prefix) {
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function normKey(s) { return String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " "); }
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function scrollTop() { const U = ui(); if (U && typeof U.scrollTop === "function") U.scrollTop(); }

  /* ---------- dates ---------- */
  function dateKeyOf(ts) {
    const d = new Date(ts);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function shiftDayKey(key, delta) {
    const parts = String(key).split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
    d.setDate(d.getDate() + delta);
    return dateKeyOf(d.getTime());
  }
  function formatDays(days) {
    const d = Math.max(1, Math.round(days));
    return d + (d === 1 ? " day" : " days");
  }
  function formatDue(ts, now) {
    now = typeof now === "number" ? now : Date.now();
    const diff = ts - now;
    if (diff <= 0) return "due now";
    const mins = Math.ceil(diff / MIN_MS);
    if (mins < 60) return "in " + mins + " min";
    if (diff < DAY_MS) return "in " + Math.max(1, Math.round(mins / 60)) + " h";
    const days = Math.round(diff / DAY_MS);
    if (days < 14) return "in " + days + " " + (days === 1 ? "day" : "days");
    return "on " + new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }

  /* ---------- spaced repetition (SM-2 style) ---------- */
  function remembered(rating) { return rating === "good" || rating === "easy"; }

  /*
   * Rating map: Again = quality 0, Hard = 2, Good = 4, Easy = 5.
   * - Again: reps back to 0, interval 0, due in 10 minutes, ease - 0.2 (floor 1.3), lapses + 1.
   * - Hard / Good / Easy: interval uses the ease held before this rating (standard SM-2),
   *   then ease moves by -0.15 / 0 / +0.15 (floor 1.3).
   * - New card (reps 0): Hard 1 day, Good 1 day, Easy 4 days.
   * - Second success (reps 1): Hard max(1, round(interval * 1.2)), Good 6 days,
   *   Easy max(8, round(interval * ease * 1.3)).
   * - Later successes (reps 2+): Hard max(1, round(interval * 1.2)), Good round(interval * ease),
   *   Easy round(interval * ease * 1.3).
   * - Intervals are capped at 365 days.
   */
  function scheduleCard(card, rating, now) {
    now = typeof now === "number" ? now : Date.now();
    if (RATINGS.indexOf(rating) < 0) rating = "again";
    const ease0 = Number.isFinite(card && card.ease) ? card.ease : 2.5;
    const interval0 = Number.isFinite(card && card.interval) ? Math.max(0, card.interval) : 0;
    const reps0 = Number.isFinite(card && card.reps) ? Math.max(0, card.reps) : 0;
    const lapses0 = Number.isFinite(card && card.lapses) ? card.lapses : 0;

    if (rating === "again") {
      return {
        ease: Math.max(1.3, round2(ease0 - 0.2)),
        interval: 0,
        reps: 0,
        lapses: lapses0 + 1,
        due: now + AGAIN_MS,
        lastReview: now
      };
    }

    let days;
    if (reps0 === 0) {
      days = rating === "easy" ? 4 : 1;
    } else if (reps0 === 1) {
      if (rating === "hard") days = Math.max(1, Math.round(interval0 * 1.2));
      else if (rating === "good") days = 6;
      else days = Math.max(8, Math.round(interval0 * ease0 * 1.3));
    } else {
      if (rating === "hard") days = Math.max(1, Math.round(interval0 * 1.2));
      else if (rating === "good") days = Math.round(interval0 * ease0);
      else days = Math.round(interval0 * ease0 * 1.3);
    }
    days = clamp(days || 1, 1, MAX_INTERVAL);

    let ease = ease0;
    if (rating === "hard") ease = Math.max(1.3, round2(ease0 - 0.15));
    else if (rating === "easy") ease = round2(ease0 + 0.15);
    else ease = round2(ease0);

    return {
      ease: ease,
      interval: days,
      reps: reps0 + 1,
      lapses: lapses0,
      due: now + days * DAY_MS,
      lastReview: now
    };
  }

  function applyReview(card, rating, now) {
    const patch = scheduleCard(card, rating, now);
    card.ease = patch.ease;
    card.interval = patch.interval;
    card.reps = patch.reps;
    card.lapses = patch.lapses;
    card.due = patch.due;
    card.lastReview = patch.lastReview;
    return patch;
  }

  function cardStage(card) {
    if (!card || card.lastReview == null) return "new";
    return (card.interval || 0) >= MASTERED_DAYS ? "mastered" : "learning";
  }

  /* ---------- analytics ---------- */
  function retention(reviews, now) {
    now = typeof now === "number" ? now : Date.now();
    const cutoff = now - 30 * DAY_MS;
    let total = 0, kept = 0;
    (reviews || []).forEach(function (r) {
      if (!r || !Number.isFinite(r.ts)) return;
      if (r.ts >= cutoff && r.ts <= now) { total++; if (remembered(r.rating)) kept++; }
    });
    return total ? Math.round((kept / total) * 100) : null;
  }

  function reviewStreak(reviews, now) {
    now = typeof now === "number" ? now : Date.now();
    const days = {};
    (reviews || []).forEach(function (r) { if (r && Number.isFinite(r.ts)) days[dateKeyOf(r.ts)] = true; });
    let day = dateKeyOf(now);
    if (!days[day]) day = shiftDayKey(day, -1);
    let streak = 0;
    while (days[day]) { streak++; day = shiftDayKey(day, -1); }
    return streak;
  }

  function capOf(value) {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? clamp(Math.round(n), 1, 50) : 20;
  }
  function newCapOf(data) {
    return capOf(data && data.settings ? data.settings.newCap : 20);
  }

  function computeStats(data, now) {
    now = typeof now === "number" ? now : Date.now();
    const cap = newCapOf(data);
    let total = 0, fresh = 0, freshDue = 0, learning = 0, mastered = 0, dueReview = 0;
    (data.decks || []).forEach(function (deck) {
      (deck.cards || []).forEach(function (c) {
        total++;
        const stage = cardStage(c);
        if (stage === "new") {
          fresh++;
          if ((c.due || 0) <= now) freshDue++;
        } else {
          if (stage === "mastered") mastered++; else learning++;
          if ((c.due || 0) <= now) dueReview++;
        }
      });
    });
    return {
      total: total, newCards: fresh, learning: learning, mastered: mastered,
      dueReview: dueReview, newDue: freshDue,
      due: dueReview + Math.min(freshDue, cap),
      retention: retention(data.reviews, now),
      streak: reviewStreak(data.reviews, now),
      reviewsToday: (data.reviews || []).filter(function (r) { return r && dateKeyOf(r.ts) === dateKeyOf(now); }).length
    };
  }

  function nextDueAt(data, now) {
    now = typeof now === "number" ? now : Date.now();
    let best = null;
    (data.decks || []).forEach(function (deck) {
      (deck.cards || []).forEach(function (c) {
        if (typeof c.due === "number" && c.due > now && (best == null || c.due < best)) best = c.due;
      });
    });
    return best;
  }

  /* ---------- database ---------- */
  function emptyDb() {
    return { version: 1, decks: [], reviews: [], settings: { mode: "flip", reverse: false, shuffle: true, newCap: 20 } };
  }

  function makeCard(data, now) {
    now = typeof now === "number" ? now : Date.now();
    return {
      id: uid("c"),
      front: String(data && data.front != null ? data.front : "").trim().slice(0, 600),
      back: String(data && data.back != null ? data.back : "").trim().slice(0, 1200),
      hint: String(data && data.hint != null ? data.hint : "").trim().slice(0, 600),
      due: now, interval: 0, ease: 2.5, reps: 0, lapses: 0, lastReview: null, createdAt: now
    };
  }

  function normalizeCard(raw, now) {
    if (!raw || typeof raw !== "object") return null;
    const front = String(raw.front != null ? raw.front : "").trim().slice(0, 600);
    const back = String(raw.back != null ? raw.back : "").trim().slice(0, 1200);
    if (!front || !back) return null;
    const ease = Number.isFinite(raw.ease) ? Math.max(1.3, Math.min(6, raw.ease)) : 2.5;
    const interval = Number.isFinite(raw.interval) ? clamp(Math.round(raw.interval), 0, MAX_INTERVAL) : 0;
    const reps = Number.isFinite(raw.reps) ? Math.max(0, Math.round(raw.reps)) : 0;
    const lapses = Number.isFinite(raw.lapses) ? Math.max(0, Math.round(raw.lapses)) : 0;
    const lastReview = Number.isFinite(raw.lastReview) ? raw.lastReview : null;
    return {
      id: String(raw.id || uid("c")),
      front: front, back: back,
      hint: String(raw.hint != null ? raw.hint : "").trim().slice(0, 600),
      due: Number.isFinite(raw.due) ? raw.due : (lastReview != null ? lastReview : now),
      interval: interval, ease: ease, reps: reps, lapses: lapses, lastReview: lastReview,
      createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : now
    };
  }

  function normalizeDb(raw) {
    const base = emptyDb();
    if (!raw || typeof raw !== "object") return base;
    const now = Date.now();
    const rawSettings = raw.settings && typeof raw.settings === "object" ? raw.settings : {};
    const s = Object.assign({}, base.settings, rawSettings);
    s.mode = MODES[s.mode] ? s.mode : "flip";
    s.reverse = !!s.reverse;
    s.shuffle = s.shuffle === false ? false : true;
    s.newCap = capOf(s.newCap);
    base.settings = s;

    if (Array.isArray(raw.decks)) {
      raw.decks.forEach(function (d) {
        if (!d || typeof d !== "object") return;
        const name = String(d.name || "").trim().slice(0, 80);
        if (!name) return;
        const cards = [];
        (Array.isArray(d.cards) ? d.cards : []).forEach(function (c) {
          const card = normalizeCard(c, now);
          if (card) cards.push(card);
        });
        base.decks.push({
          id: String(d.id || uid("d")),
          name: name,
          desc: String(d.desc || "").trim().slice(0, 200),
          topicKey: d.topicKey ? String(d.topicKey) : null,
          subject: d.subject ? String(d.subject) : null,
          subjectName: d.subjectName ? String(d.subjectName) : null,
          year: Number.isFinite(Number(d.year)) && Number(d.year) ? Number(d.year) : null,
          topicId: d.topicId ? String(d.topicId) : null,
          masteredNotified: !!d.masteredNotified,
          createdAt: Number.isFinite(d.createdAt) ? d.createdAt : now,
          cards: cards
        });
      });
    }
    if (Array.isArray(raw.reviews)) {
      base.reviews = raw.reviews.filter(function (r) {
        return r && Number.isFinite(r.ts) && RATINGS.indexOf(r.rating) >= 0;
      }).slice(-MAX_REVIEWS).map(function (r) {
        return { ts: r.ts, deckId: String(r.deckId || ""), cardId: String(r.cardId || ""), rating: r.rating, remembered: remembered(r.rating) };
      });
    }
    return base;
  }

  function loadDb() {
    try {
      if (window.localStorage) {
        const raw = window.localStorage.getItem(KEY);
        if (raw) return normalizeDb(JSON.parse(raw));
      }
    } catch (e) { /* fall through to memory */ }
    return normalizeDb(memory);
  }

  function saveDb() {
    memory = db;
    try { if (window.localStorage) window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* memory only */ }
  }

  function findDeck(id) {
    if (!db) return null;
    return db.decks.find(function (d) { return d.id === id; }) || null;
  }

  /* ---------- import / export shapes ---------- */
  function validateImport(raw) {
    const errors = [];
    const decks = [];
    let list;
    if (Array.isArray(raw)) list = raw;
    else if (raw && typeof raw === "object" && Array.isArray(raw.decks)) list = raw.decks;
    else if (raw && typeof raw === "object" && Array.isArray(raw.cards)) list = [raw];
    else return { decks: [], errors: ["That JSON does not look like a Revora deck. It needs a name and a cards list."] };

    list.forEach(function (item, i) {
      if (!item || typeof item !== "object") { errors.push("Deck " + (i + 1) + " is not an object."); return; }
      const name = String(item.name || "").trim().slice(0, 80);
      if (!name) { errors.push("Deck " + (i + 1) + " has no name."); return; }
      if (!Array.isArray(item.cards) || !item.cards.length) { errors.push("Deck \"" + name + "\" has no cards."); return; }
      if (item.cards.length > 500) { errors.push("Deck \"" + name + "\" has more than 500 cards."); return; }
      const cards = [];
      item.cards.forEach(function (c, j) {
        const front = String(c && c.front != null ? c.front : "").trim().slice(0, 600);
        const back = String(c && c.back != null ? c.back : "").trim().slice(0, 1200);
        if (!front || !back) { errors.push("Deck \"" + name + "\" card " + (j + 1) + " needs both a front and a back."); return; }
        cards.push({ front: front, back: back, hint: String(c.hint != null ? c.hint : "").trim().slice(0, 600) });
      });
      if (!cards.length) { errors.push("Deck \"" + name + "\" has no valid cards."); return; }
      if (decks.length >= 50) { errors.push("Only 50 decks can be imported at once."); return; }
      decks.push({ name: name, desc: String(item.desc || "").trim().slice(0, 200), cards: cards });
    });
    if (!decks.length && !errors.length) errors.push("No decks found in that JSON.");
    return { decks: decks, errors: errors };
  }

  function deckToExport(deck) {
    return {
      format: "revora-deck-v1",
      name: deck.name,
      desc: deck.desc || "",
      cards: deck.cards.map(function (c) { return { front: c.front, back: c.back, hint: c.hint || "" }; })
    };
  }

  function buildCardsFromQuestions(questions, answerText, now, limit) {
    const max = limit || 40;
    const seen = {};
    const out = [];
    (questions || []).forEach(function (q) {
      if (out.length >= max) return;
      const front = String(q && q.q != null ? q.q : "").trim();
      const rawBack = answerText ? answerText(q) : "";
      const back = String(rawBack == null ? "" : rawBack).trim();
      if (!front || !back) return;
      const k = normKey(front);
      if (seen[k]) return;
      seen[k] = true;
      out.push({ front: front.slice(0, 600), back: back.slice(0, 1200), hint: String(q.why || "").trim().slice(0, 600) });
    });
    return out;
  }

  function importDecks(raw) {
    if (!db) db = loadDb();
    const res = validateImport(raw);
    const now = Date.now();
    res.decks.forEach(function (d) {
      db.decks.unshift({
        id: uid("d"), name: d.name, desc: d.desc || "", topicKey: null,
        subject: null, subjectName: null, year: null, topicId: null,
        masteredNotified: false, createdAt: now,
        cards: d.cards.map(function (c) { return makeCard(c, now); })
      });
    });
    saveDb();
    return { added: res.decks.length, errors: res.errors };
  }

  /* ---------- per-deck maths ---------- */
  function deckDue(deck, now) {
    now = typeof now === "number" ? now : Date.now();
    const cap = newCapOf(db);
    let review = 0, fresh = 0;
    deck.cards.forEach(function (c) {
      if ((c.due || 0) > now) return;
      if (cardStage(c) === "new") fresh++; else review++;
    });
    return review + Math.min(fresh, cap);
  }

  function nextDueInDeck(deck, now) {
    let best = null;
    deck.cards.forEach(function (c) { if (typeof c.due === "number" && c.due > now && (best == null || c.due < best)) best = c.due; });
    return best == null ? "not scheduled yet" : formatDue(best, now);
  }

  function formatNextDue(now) {
    const next = nextDueAt(db, now);
    return next == null ? "when you add cards" : formatDue(next, now);
  }

  /* ---------- public API ---------- */
  function stats() {
    if (!db) db = loadDb();
    return computeStats(db, Date.now());
  }
  function dueCount() { return stats().due; }
  function deckSummaries() {
    if (!db) db = loadDb();
    const now = Date.now();
    return db.decks.map(function (deck) {
      return { id: deck.id, name: deck.name, desc: deck.desc || "", cards: deck.cards.length, due: deckDue(deck, now) };
    });
  }
  function reset() {
    try { if (window.localStorage) window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    memory = null;
    db = emptyDb();
    active = null;
    view.screen = "library";
    view.deckId = null;
  }

  /* ---------- study session ---------- */
  function beginCard() {
    if (!active) return;
    active.readyIndex = active.idx;
    active.revealed = false;
    active.graded = null;
    active.input = "";
    active.options = null;
    active.answerSide = "";
    const cur = currentItem();
    if (!cur) return;
    active.answerSide = active.reverse ? cur.card.front : cur.card.back;
    if (active.mode === "choice") active.options = choiceOptions(cur);
  }

  function choiceOptions(cur) {
    const answerSide = active.answerSide;
    const seen = {};
    seen[normKey(answerSide)] = true;
    /* Collect distinct answer sides from every card in scope (excluding this card). */
    const pool = [];
    const decks = active.deckId ? [cur.deck] : db.decks;
    decks.forEach(function (deck) {
      deck.cards.forEach(function (c) {
        if (deck.id === cur.deck.id && c.id === cur.card.id) return;
        const val = active.reverse ? c.front : c.back;
        const k = normKey(val);
        if (val && !seen[k]) { seen[k] = true; pool.push(val); }
      });
    });
    const picks = shuffle(pool).slice(0, 3);
    return shuffle(picks.concat([answerSide]));
  }

  function currentItem() {
    if (!active || active.finished) return null;
    const item = active.queue[active.idx];
    if (!item) return null;
    const deck = findDeck(item.deckId);
    const card = deck ? deck.cards.find(function (c) { return c.id === item.cardId; }) : null;
    if (!card) return null;
    return { item: item, deck: deck, card: card };
  }

  function startStudy(opts) {
    if (!db) db = loadDb();
    opts = opts || {};
    const settings = db.settings;
    let decks;
    if (opts.deckId) {
      const deck = findDeck(opts.deckId);
      decks = deck ? [deck] : [];
    } else {
      decks = db.decks.slice();
    }
    if (!decks.length) {
      toast("That deck no longer exists.", { icon: "info" });
      view.screen = "library"; view.deckId = null; paint();
      return;
    }
    const now = Date.now();
    const dueItems = [];
    const newItems = [];
    decks.forEach(function (deck) {
      deck.cards.forEach(function (card) {
        if ((card.due || 0) > now) return;
        if (card.lastReview == null) newItems.push({ deckId: deck.id, cardId: card.id });
        else dueItems.push({ deckId: deck.id, cardId: card.id });
      });
    });
    dueItems.sort(function (a, b) {
      const da = (findDeck(a.deckId).cards.find(function (c) { return c.id === a.cardId; }) || {}).due || 0;
      const dbb = (findDeck(b.deckId).cards.find(function (c) { return c.id === b.cardId; }) || {}).due || 0;
      return da - dbb;
    });
    const cap = newCapOf(db);
    let pickedNew = newItems;
    const newCapped = newItems.length > cap;
    if (newCapped) pickedNew = newItems.slice(0, cap);

    const queue = settings.shuffle
      ? shuffle(dueItems).concat(shuffle(pickedNew))
      : dueItems.concat(pickedNew);

    let mode = MODES[settings.mode] ? settings.mode : "flip";
    let fallback = false;
    if (mode === "choice") {
      /* Multiple choice needs at least two different answers in scope. */
      const answers = {};
      decks.forEach(function (deck) {
        deck.cards.forEach(function (c) { const k = normKey(settings.reverse ? c.front : c.back); if (k) answers[k] = true; });
      });
      if (Object.keys(answers).length < 2) { mode = "flip"; fallback = true; }
    }

    active = {
      deckId: opts.deckId || null,
      title: opts.deckId ? decks[0].name : "Due review",
      queue: queue, idx: 0, readyIndex: -1,
      mode: mode, reverse: !!settings.reverse,
      revealed: false, graded: null, options: null, answerSide: "", input: "",
      reviewed: 0, remembered: 0, newCapped: newCapped, fallback: fallback,
      finished: false, empty: queue.length === 0
    };
    view.screen = "study";
    paint();
  }

  function revealCard() {
    if (!active || active.finished || active.mode !== "flip" || active.revealed) return;
    active.revealed = true;
    paint();
  }

  function applyAndSave(item, rating) {
    const deck = findDeck(item.deckId);
    const card = deck ? deck.cards.find(function (c) { return c.id === item.cardId; }) : null;
    if (!card) return;
    const now = Date.now();
    applyReview(card, rating, now);
    db.reviews.push({ ts: now, deckId: deck.id, cardId: card.id, rating: rating, remembered: remembered(rating) });
    if (db.reviews.length > MAX_REVIEWS) db.reviews = db.reviews.slice(-MAX_REVIEWS);
    if (deck.cards.length && !deck.masteredNotified && deck.cards.every(function (c) { return (c.interval || 0) >= MASTERED_DAYS; })) {
      deck.masteredNotified = true;
      if (window.RevoraNotify && typeof window.RevoraNotify.push === "function") {
        window.RevoraNotify.push({
          id: "fc-mastered-" + deck.id, kind: "achievement",
          title: "Deck mastered",
          body: "You mastered all " + deck.cards.length + " cards in \"" + deck.name + "\".",
          route: "flashcards"
        });
      }
    }
    saveDb();
  }

  function rateCard(rating) {
    if (!active || active.finished || active.empty || active.mode !== "flip" || !active.revealed) return;
    if (RATINGS.indexOf(rating) < 0) return;
    const cur = currentItem();
    if (!cur) { advanceCard(); return; }
    applyAndSave(active.queue[active.idx], rating);
    active.reviewed++;
    if (remembered(rating)) active.remembered++;
    advanceCard();
  }

  function chooseOption(index) {
    if (!active || active.finished || active.empty || active.mode !== "choice" || active.graded) return;
    if (!active.options || index < 0 || index >= active.options.length) return;
    const cur = currentItem();
    if (!cur) return;
    const chosen = active.options[index];
    const correct = normKey(chosen) === normKey(active.answerSide);
    applyAndSave(active.queue[active.idx], correct ? "good" : "again");
    active.reviewed++;
    if (correct) active.remembered++;
    active.graded = { correct: correct, chosen: chosen, given: chosen };
    paint();
  }

  function gradeWrite(value) {
    if (!active || active.finished || active.empty || active.mode !== "write" || active.graded) return;
    const cur = currentItem();
    if (!cur) return;
    const S = window.RevoraState;
    const given = String(value == null ? "" : value).trim();
    if (!given) { toast("Type an answer first.", { icon: "info" }); return; }
    let correct = false;
    if (S && typeof S.normTight === "function") correct = S.normTight(given) === S.normTight(active.answerSide);
    else correct = normKey(given) === normKey(active.answerSide);
    active.input = given;
    applyAndSave(active.queue[active.idx], correct ? "good" : "again");
    active.reviewed++;
    if (correct) active.remembered++;
    active.graded = { correct: correct, given: given };
    paint();
  }

  function advanceCard() {
    if (!active) return;
    active.idx++;
    if (active.idx >= active.queue.length) {
      active.finished = true;
      active.finishedAt = Date.now();
      paint();
      return;
    }
    paint();
  }

  function endStudy() {
    const did = active ? active.deckId : null;
    active = null;
    if (did && findDeck(did)) { view.screen = "deck"; view.deckId = did; } else { view.screen = "library"; view.deckId = null; }
    paint();
    scrollTop();
  }

  function goLibrary() {
    active = null;
    view.screen = "library";
    view.deckId = null;
    paint();
    scrollTop();
  }

  /* ---------- rendering ---------- */
  function paint() {
    const el = document.getElementById("fc-root");
    if (!el) return;
    if (!db) db = loadDb();
    if (active && view.screen === "study") {
      let cur = currentItem();
      while (!active.empty && !active.finished && !cur) {
        active.idx++;
        if (active.idx >= active.queue.length) { active.finished = true; active.finishedAt = Date.now(); break; }
        cur = currentItem();
      }
      if (!active.empty && !active.finished && active.readyIndex !== active.idx) beginCard();
      el.innerHTML = studyHTML();
      if (!active.finished && !active.empty && active.mode === "write" && !active.graded) focusWriteInput();
      return;
    }
    if (view.screen === "deck") {
      const deck = findDeck(view.deckId);
      if (deck) { el.innerHTML = deckHTML(deck); return; }
      view.screen = "library"; view.deckId = null;
    }
    el.innerHTML = libraryHTML();
  }

  function focusWriteInput() {
    setTimeout(function () {
      const input = document.getElementById("fc-write-input");
      if (input && active && active.mode === "write" && !active.graded) {
        try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
      }
    }, 30);
  }

  function settingsHTML() {
    const s = db.settings;
    return (
      '<div class="fc-settings" role="group" aria-label="Study settings">' +
        '<label class="fc-field"><span>Study mode</span><select class="fc-input fc-input-sm" data-fc-setting="mode">' +
          Object.keys(MODES).map(function (m) {
            return '<option value="' + m + '"' + (s.mode === m ? " selected" : "") + ">" + esc(MODES[m]) + "</option>";
          }).join("") +
        "</select></label>" +
        '<label class="fc-check"><input type="checkbox" data-fc-setting="reverse"' + (s.reverse ? " checked" : "") + "><span>Reverse question and answer</span></label>" +
        '<label class="fc-check"><input type="checkbox" data-fc-setting="shuffle"' + (s.shuffle ? " checked" : "") + "><span>Shuffle cards</span></label>" +
        '<label class="fc-field fc-field-narrow"><span>New cards per session</span><input class="fc-input fc-input-sm" type="number" min="1" max="50" step="1" inputmode="numeric" data-fc-setting="newcap" value="' + esc(String(s.newCap)) + '"></label>' +
        '<small class="fc-settings-note">Applies to every deck and to due reviews. Saved on this device.</small>' +
      "</div>"
    );
  }

  function libraryHTML() {
    const now = Date.now();
    const st = computeStats(db, now);
    const decks = db.decks;
    const statDefs = [
      { label: "Due now", value: st.due, ic: "clock" },
      { label: "New cards", value: st.newCards, ic: "sparkles" },
      { label: "Learning", value: st.learning, ic: "bookOpen" },
      { label: "Mastered", value: st.mastered, ic: "trophy" },
      { label: "Retention · 30 days", value: st.retention == null ? "—" : st.retention + "%", ic: "target" },
      { label: "Review streak", value: st.streak + (st.streak === 1 ? " day" : " days"), ic: "flame" }
    ];
    const statCards = statDefs.map(function (s) {
      return '<div class="fc-stat"><span class="fc-stat-ic">' + icon(s.ic, 18) + "</span><div><strong>" + esc(String(s.value)) + "</strong><small>" + esc(s.label) + "</small></div></div>";
    }).join("");

    const deckCards = decks.map(function (deck) {
      const due = deckDue(deck, now);
      const mastered = deck.cards.filter(function (c) { return cardStage(c) === "mastered"; }).length;
      const pct = deck.cards.length ? Math.round((mastered / deck.cards.length) * 100) : 0;
      const bits = [deck.cards.length + (deck.cards.length === 1 ? " card" : " cards"), due + " due"];
      if (deck.year) bits.push("Year " + deck.year);
      if (deck.subjectName) bits.push(deck.subjectName);
      return (
        '<article class="fc-deck">' +
          '<div class="fc-deck-top"><span class="fc-deck-ic">' + icon(deck.topicKey ? "bookOpen" : "layers", 20) + '</span><div class="fc-deck-title"><h3>' + esc(deck.name) + "</h3><small>" + esc(bits.join(" · ")) + "</small></div></div>" +
          (deck.desc ? '<p class="fc-deck-desc">' + esc(deck.desc) + "</p>" : "") +
          '<div class="fc-deck-progress"><div class="bar bar-thin"><span style="width:' + pct + '%"></span></div><small>' + mastered + " of " + deck.cards.length + " mastered" + (deck.cards.length ? " · " + pct + "%" : "") + "</small></div>" +
          '<div class="fc-deck-foot">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="fc-study-deck" data-deck="' + esc(deck.id) + '"' + (due ? "" : " disabled") + ">" + (due ? "Study " + due + " due" : "Nothing due") + "</button>" +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="fc-open-deck" data-deck="' + esc(deck.id) + '">Open deck</button>' +
          "</div>" +
        "</article>"
      );
    }).join("");

    const empty = (
      '<div class="fc-empty">' +
        '<span class="fc-empty-ic">' + icon("layers", 28) + "</span>" +
        "<h3>No decks yet</h3>" +
        "<p>Start with a deck built from any Revora topic, or make a blank deck for your own cards. Everything is saved on this device.</p>" +
        '<div class="fc-empty-actions"><button type="button" class="btn btn-primary" data-action="fc-new-topic">' + icon("bookOpen", 16) + ' Make a deck from a topic</button><button type="button" class="btn btn-outline" data-action="fc-new-deck">New blank deck</button></div>' +
      "</div>"
    );

    return (
      '<div class="page-head fc-head">' +
        '<div><span class="kicker">Flashcards</span><h1>Remember more with less effort.</h1><p>Spaced repetition brings each card back right before you would forget it. Rate how it felt and the schedule adapts to you.</p></div>' +
        '<div class="fc-head-stat"><span class="fc-head-ic">' + icon("layers", 22) + '</span><div><strong>' + st.due + " due today</strong><small>" + st.total + " cards in " + decks.length + " " + (decks.length === 1 ? "deck" : "decks") + "</small></div></div>" +
      "</div>" +
      '<div class="fc-stats">' + statCards + "</div>" +
      '<div class="fc-toolbar">' +
        '<button type="button" class="btn btn-primary btn-lg" data-action="fc-study-due"' + (st.due ? "" : " disabled") + ">" + icon("play", 16) + " " + (st.due ? "Review " + st.due + " due" : "Nothing due right now") + "</button>" +
        '<button type="button" class="btn btn-outline" data-action="fc-new-topic">' + icon("bookOpen", 16) + " Deck from a topic</button>" +
        '<button type="button" class="btn btn-outline" data-action="fc-new-deck">' + icon("layers", 16) + " New blank deck</button>" +
        '<button type="button" class="btn btn-ghost" data-action="fc-import">' + icon("copy", 16) + " Import</button>" +
        '<button type="button" class="btn btn-ghost" data-action="fc-export-all"' + (decks.length ? "" : " disabled") + ">" + icon("download", 16) + " Export all</button>" +
      "</div>" +
      settingsHTML() +
      (decks.length ? '<section class="fc-library" aria-label="Your decks">' + deckCards + "</section>" : empty) +
      '<p class="fc-foot-note">' + icon("info", 14) + " Cards rated Again return in 10 minutes. Good cards return in 1 day, then 6 days, then longer gaps. A card counts as mastered after an interval of 21 days or more.</p>"
    );
  }

  function deckHTML(deck) {
    const now = Date.now();
    const due = deckDue(deck, now);
    const mastered = deck.cards.filter(function (c) { return cardStage(c) === "mastered"; }).length;
    const bits = [deck.cards.length + (deck.cards.length === 1 ? " card" : " cards"), due + " due", mastered + " mastered"];
    if (deck.year) bits.push("Year " + deck.year);
    if (deck.subjectName) bits.push(deck.subjectName);

    const rows = deck.cards.length ? deck.cards.map(function (card) {
      const stage = cardStage(card);
      const stageLabel = stage === "new" ? "New" : stage === "mastered" ? "Mastered" : "Learning";
      const sched = stage === "new" ? "Not studied yet" : "Next review " + formatDue(card.due, now) + " · every " + formatDays(card.interval);
      return (
        '<div class="fc-cardrow">' +
          '<div class="fc-cardrow-main"><strong>' + esc(card.front) + "</strong><p>" + esc(card.back) + "</p>" + (card.hint ? '<small class="fc-cardrow-hint">' + esc(card.hint) + "</small>" : "") + "</div>" +
          '<div class="fc-cardrow-side"><span class="fc-pill fc-pill-' + stage + '">' + stageLabel + "</span><small>" + esc(sched) + "</small>" +
            '<div class="fc-cardrow-actions">' +
              '<button type="button" class="icon-btn" data-action="fc-edit-card" data-card="' + esc(card.id) + '" aria-label="Edit card" title="Edit card">' + icon("edit", 16) + "</button>" +
              '<button type="button" class="icon-btn" data-action="fc-delete-card" data-card="' + esc(card.id) + '" aria-label="Delete card" title="Delete card">' + icon("trash", 16) + "</button>" +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("") : '<div class="fc-empty fc-empty-sm"><span class="fc-empty-ic">' + icon("edit", 26) + "</span><h3>No cards in this deck yet</h3><p>Add your first card with the form above. Each card needs a front and a back.</p></div>";

    return (
      '<div class="fc-deckhead">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="fc-library">' + icon("arrow-left", 16) + " All decks</button>" +
        '<div class="fc-deckhead-row">' +
          "<div><span class=\"kicker\">" + (deck.topicKey ? "Topic deck" : "Deck") + "</span><h1>" + esc(deck.name) + "</h1><p>" + esc(deck.desc || bits.join(" · ")) + "</p>" + (deck.desc ? '<small class="fc-deckhead-meta">' + esc(bits.join(" · ")) + "</small>" : "") + "</div>" +
          '<button type="button" class="btn btn-primary btn-lg" data-action="fc-study-deck" data-deck="' + esc(deck.id) + '"' + (due ? "" : " disabled") + ">" + icon("play", 16) + " " + (due ? "Study " + due + " due" : "Nothing due right now") + "</button>" +
        "</div>" +
        '<div class="fc-deckhead-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="fc-rename-deck">' + icon("edit", 15) + " Rename</button>" +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="fc-deck-export">' + icon("download", 15) + " Export</button>" +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="fc-deck-share">' + icon("copy", 15) + " Share as text</button>" +
          '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="fc-delete-deck">' + icon("trash", 15) + " Delete deck</button>" +
        "</div>" +
        (due ? "" : '<p class="fc-nextdue">' + icon("clock", 14) + " Next card in this deck: " + esc(nextDueInDeck(deck, now)) + "</p>") +
      "</div>" +
      settingsHTML() +
      '<section class="fc-addcard" aria-label="Add a card">' +
        "<h3>Add a card</h3>" +
        '<div class="fc-addgrid">' +
          '<label class="fc-field"><span>Front (question)</span><input class="fc-input" id="fc-add-front" type="text" maxlength="600" placeholder="e.g. What is the formula for speed?" autocomplete="off"></label>' +
          '<label class="fc-field"><span>Back (answer)</span><input class="fc-input" id="fc-add-back" type="text" maxlength="1200" placeholder="e.g. speed = distance ÷ time" autocomplete="off"></label>' +
          '<label class="fc-field"><span>Hint (optional)</span><input class="fc-input" id="fc-add-hint" type="text" maxlength="600" placeholder="A nudge or explanation" autocomplete="off"></label>' +
        "</div>" +
        '<button type="button" class="btn btn-primary" data-action="fc-add-card">' + icon("check", 16) + " Add card</button>" +
      "</section>" +
      '<section class="fc-cardlist" aria-label="Cards in this deck">' +
        '<div class="fc-cardlist-head"><h3>' + deck.cards.length + " " + (deck.cards.length === 1 ? "card" : "cards") + '</h3><span class="fc-pill">Created ' + esc(new Date(deck.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })) + "</span></div>" +
        rows +
      "</section>"
    );
  }

  function feedbackHTML(g, aText, card) {
    const last = active.idx + 1 >= active.queue.length;
    return (
      '<div class="fc-feedback ' + (g.correct ? "ok" : "no") + '" role="status">' +
        '<div class="fc-feedback-head"><span class="fc-fb-ic">' + icon(g.correct ? "check" : "x", 18) + "</span><strong>" + (g.correct ? "Correct — well remembered!" : "Not quite. The schedule will bring this one back.") + "</strong></div>" +
        (!g.correct ? '<p class="fc-feedback-answer"><strong>Answer:</strong> ' + esc(aText) + "</p>" : "") +
        (card.hint ? '<p class="fc-feedback-hint">' + esc(card.hint) + "</p>" : "") +
        '<button type="button" class="btn btn-primary" data-action="fc-continue">' + (last ? "See summary" : "Next card") + " " + icon("arrow-right", 16) + "</button>" +
      "</div>"
    );
  }

  function studyHTML() {
    const now = Date.now();
    const total = active.queue.length;
    const pos = Math.min(active.idx + 1, Math.max(1, total));
    let html =
      '<div class="fc-study-top">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="fc-end-study">' + icon("arrow-left", 16) + " Back</button>" +
        '<div class="fc-study-title"><strong>' + esc(active.title) + "</strong><small>" + esc(MODES[active.mode]) + (total ? " · Card " + pos + " of " + total : "") + "</small></div>" +
        '<span class="fc-pill">' + icon("layers", 14) + " " + active.reviewed + " reviewed</span>" +
      "</div>";
    if (total) html += '<div class="bar bar-thin fc-study-bar"><span style="width:' + (total ? Math.min(100, (active.idx / total) * 100).toFixed(1) : 0) + '%"></span></div>';

    if (active.empty) {
      return html +
        '<div class="fc-summary fc-summary-empty">' +
          '<span class="fc-summary-ic">' + icon("check", 28) + "</span>" +
          '<span class="kicker">All caught up</span>' +
          "<h2>Nothing due right now</h2>" +
          "<p>Next card is due " + esc(formatNextDue(now)) + ". Come back then, or add more cards to a deck.</p>" +
          '<div class="fc-summary-actions"><button type="button" class="btn btn-primary" data-action="fc-library">Back to decks</button></div>' +
        "</div>";
    }

    if (active.finished) {
      const pct = active.reviewed ? Math.round((active.remembered / active.reviewed) * 100) : 0;
      const heading = active.reviewed ? (pct >= 80 ? "Strong recall!" : pct >= 50 ? "Good work — keep going." : "Every review helps.") : "Session complete";
      return html +
        '<div class="fc-summary">' +
          '<span class="fc-summary-ic">' + icon("trophy", 30) + "</span>" +
          '<span class="kicker">Session complete</span>' +
          "<h2>" + esc(heading) + "</h2>" +
          '<div class="fc-summary-stats">' +
            "<div><strong>" + active.reviewed + "</strong><small>cards reviewed</small></div>" +
            "<div><strong>" + pct + "%</strong><small>remembered</small></div>" +
            "<div><strong>" + esc(formatNextDue(now)) + "</strong><small>next card due</small></div>" +
          "</div>" +
          (active.newCapped ? '<p class="fc-summary-note">' + icon("info", 14) + " More new cards are waiting. Raise “New cards per session” in settings to study more at once.</p>" : "") +
          (active.fallback ? '<p class="fc-summary-note">' + icon("info", 14) + " Multiple choice needs at least two cards with different answers, so this session used Flip & rate.</p>" : "") +
          '<div class="fc-summary-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="fc-study-again">' + icon("rotate", 17) + " Study again</button>" +
            '<button type="button" class="btn btn-outline btn-lg" data-action="fc-end-study">' + icon("arrow-left", 17) + " Back</button>" +
          "</div>" +
        "</div>";
    }

    const cur = currentItem();
    if (!cur) return html + '<div class="fc-summary"><p>Something changed. Press Back to return to your decks.</p></div>';
    const qText = active.reverse ? cur.card.back : cur.card.front;
    const aText = active.answerSide || (active.reverse ? cur.card.front : cur.card.back);
    const stage = cardStage(cur.card);
    const stageLabel = stage === "new" ? "New card" : stage === "mastered" ? "Review" : "Learning";

    let cardHtml =
      '<div class="fc-study-card">' +
        '<div class="fc-card-meta"><span class="fc-pill">' + esc(cur.deck.name) + '</span><span class="fc-pill fc-pill-' + stage + '">' + stageLabel + "</span>" + (active.reverse ? '<span class="fc-pill">Reversed</span>' : "") + "</div>" +
        '<div class="fc-study-face"><small>' + (active.reverse ? "What is the question?" : "Question") + '</small><h2 class="fc-study-front">' + esc(qText) + "</h2></div>";

    if (active.mode === "flip") {
      if (!active.revealed) {
        cardHtml +=
          '<div class="fc-study-actions"><button type="button" class="btn btn-primary btn-lg" data-action="fc-reveal">Show answer ' + icon("arrow-right", 17) + "</button></div>" +
          '<p class="fc-keyhint">Keyboard: Space or Enter shows the answer. Then press 1–4 to rate it.</p>';
      } else {
        cardHtml +=
          '<div class="fc-answer" role="status"><small>Answer</small><p class="fc-answer-text">' + esc(aText) + "</p>" +
            (cur.card.hint ? '<p class="fc-answer-hint"><strong>Why:</strong> ' + esc(cur.card.hint) + "</p>" : "") +
          "</div>" +
          '<div class="fc-rate-row">' + RATINGS.map(function (r, i) {
            const preview = scheduleCard(cur.card, r, now);
            const when = r === "again" ? "10 min" : formatDays(preview.interval);
            return (
              '<button type="button" class="fc-rate fc-rate-' + r + '" data-action="fc-rate" data-rating="' + r + '">' +
                '<span class="fc-rate-k">' + (i + 1) + "</span>" +
                '<span class="fc-rate-text"><strong>' + RATING_LABEL[r] + "</strong><small>" + RATING_HINT[r] + " · " + when + "</small></span>" +
              "</button>"
            );
          }).join("") + "</div>" +
          '<p class="fc-keyhint">Be honest — the next review time adapts to how this felt.</p>';
      }
    } else if (active.mode === "choice") {
      const opts = active.options || [];
      cardHtml +=
        '<div class="fc-options" role="group" aria-label="Answer options">' + opts.map(function (opt, i) {
          let cls = "fc-option";
          if (active.graded) {
            if (normKey(opt) === normKey(aText)) cls += " is-correct";
            else if (active.graded.chosen === opt) cls += " is-wrong";
            else cls += " is-dim";
          }
          return '<button type="button" class="' + cls + '" data-action="fc-choice" data-index="' + i + '"' + (active.graded ? " disabled" : "") + '><span class="fc-option-key">' + LETTERS[i] + "</span><span>" + esc(opt) + "</span></button>";
        }).join("") + "</div>";
      if (active.graded) cardHtml += feedbackHTML(active.graded, aText, cur.card);
      else cardHtml += '<p class="fc-keyhint">Pick the answer. Keys 1–4 work too.</p>';
    } else {
      if (!active.graded) {
        cardHtml +=
          '<form class="fc-write" data-fc-form="write" autocomplete="off" novalidate>' +
            '<label class="fc-sr" for="fc-write-input">Your answer</label>' +
            '<input id="fc-write-input" class="fc-input fc-write-input" type="text" placeholder="Type your answer…" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(active.input || "") + '">' +
            '<button type="submit" class="btn btn-primary btn-lg">Check answer</button>' +
          "</form>" +
          '<p class="fc-keyhint">Capital letters, accents and end punctuation are ignored when marking.</p>';
      } else {
        cardHtml +=
          '<div class="fc-write-given"><small>Your answer</small><p>' + esc(active.graded.given || "(blank)") + "</p></div>" +
          feedbackHTML(active.graded, aText, cur.card);
      }
    }
    cardHtml += "</div>";
    return html + cardHtml;
  }

  /* ---------- root events (change + submit) ---------- */
  let rootEl = null;

  function onChange(e) {
    const el = e.target;
    if (!el || !rootEl || !rootEl.contains(el)) return;
    const key = el.getAttribute("data-fc-setting");
    if (!key) return;
    if (!db) db = loadDb();
    if (key === "mode" && MODES[el.value]) { db.settings.mode = el.value; saveDb(); }
    else if (key === "reverse") { db.settings.reverse = !!el.checked; saveDb(); }
    else if (key === "shuffle") { db.settings.shuffle = !!el.checked; saveDb(); }
    else if (key === "newcap") {
      const v = capOf(el.value);
      db.settings.newCap = v;
      el.value = String(v);
      saveDb();
    }
  }

  function onSubmit(e) {
    const form = e.target;
    if (!form || !rootEl || !rootEl.contains(form)) return;
    if (form.getAttribute("data-fc-form") === "write") {
      e.preventDefault();
      const input = document.getElementById("fc-write-input");
      gradeWrite(input ? input.value : "");
    }
  }

  /* ---------- keyboard shortcuts while studying ---------- */
  function onKeyDown(e) {
    if (!active || view.screen !== "study" || !document.getElementById("fc-root")) return;
    if (window.RevoraUI && typeof window.RevoraUI.isModalOpen === "function" && window.RevoraUI.isModalOpen()) return;
    const target = e.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if (e.key === "Escape") { e.preventDefault(); endStudy(); return; }
    if (active.finished || active.empty) return;
    const onBtn = target && target.closest ? target.closest("button") : null;

    if (active.mode === "flip") {
      if (typing) return;
      if (!active.revealed && (e.key === " " || e.key === "Enter")) {
        if (onBtn && e.key === "Enter") return; /* let the native button click work */
        e.preventDefault();
        revealCard();
        return;
      }
      if (active.revealed && ["1", "2", "3", "4"].indexOf(e.key) >= 0) {
        e.preventDefault();
        rateCard(RATINGS[Number(e.key) - 1]);
      }
    } else if (active.mode === "choice") {
      if (active.graded) {
        if ((e.key === "Enter" || e.key === " ") && !onBtn) { e.preventDefault(); advanceCard(); }
        return;
      }
      if (["1", "2", "3", "4"].indexOf(e.key) >= 0) {
        const i = Number(e.key) - 1;
        if (active.options && i < active.options.length) { e.preventDefault(); chooseOption(i); }
      }
    } else if (active.mode === "write") {
      if (active.graded && (e.key === "Enter" || e.key === " ") && !onBtn) { e.preventDefault(); advanceCard(); }
    }
  }

  /* ---------- files ---------- */
  function downloadText(filename, text) {
    try {
      if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) return false;
      const blob = new Blob([text], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 2000);
      return true;
    } catch (e) { return false; }
  }
  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "revora-deck";
  }
  function showExportFallback(text) {
    const U = ui();
    U.openModal({
      className: "modal-sm", label: "Copy deck JSON",
      html: '<div class="fc-modal"><span class="kicker">Export</span><h3>Copy your deck JSON</h3><p>Your browser blocked the download. Select the text below and copy it into a file ending in <code>.json</code>.</p>' +
        '<textarea class="fc-input fc-textarea" id="fc-m-export" rows="8" readonly>' + esc(text) + "</textarea>" +
        '<div class="fc-modal-actions"><button type="button" class="btn btn-primary" data-action="fc-cancel-modal">Done</button></div></div>'
    });
  }
  function exportCurrentDeck() {
    const deck = findDeck(view.deckId);
    if (!deck) return;
    const text = JSON.stringify(deckToExport(deck), null, 2);
    if (downloadText(slug(deck.name) + ".revora-deck.json", text)) toast("Deck exported as " + slug(deck.name) + ".revora-deck.json", { icon: "download" });
    else showExportFallback(text);
  }
  function exportAllDecks() {
    if (!db) db = loadDb();
    const text = JSON.stringify({ format: "revora-decks-v1", exportedAt: new Date().toISOString(), decks: db.decks.map(deckToExport) }, null, 2);
    if (downloadText("revora-all-decks.json", text)) toast("All decks exported as revora-all-decks.json", { icon: "download" });
    else showExportFallback(text);
  }
  function shareCurrentDeck() {
    const deck = findDeck(view.deckId);
    if (!deck) return;
    const text = JSON.stringify(deckToExport(deck));
    if (window.RevoraApp && typeof window.RevoraApp.copyCode === "function") { window.RevoraApp.copyCode(text); return; }
    showExportFallback(text);
  }

  /* ---------- modals & deck actions ---------- */
  function openTopicModal() {
    const U = ui();
    const S = window.RevoraState, B = window.RevoraBank;
    const st = S && typeof S.loadState === "function" ? S.loadState() : { profile: { year: 9 }, learn: { subject: "maths" } };
    const year = S.YEARS.indexOf(Number(st.profile.year)) >= 0 ? Number(st.profile.year) : 9;
    const subject = B.subjects[st.learn && st.learn.subject] && st.learn.subject !== "all" ? st.learn.subject : (B.subjectOrder[0] || "maths");
    U.openModal({
      className: "modal-sm", label: "Make a deck from a topic",
      html:
        '<div class="fc-modal"><span class="kicker">New deck</span><h3>Make a deck from a topic</h3>' +
        "<p>Revora turns the topic's questions into two-sided cards: the question on the front, the answer on the back, and the explanation as a hint. Up to 40 cards.</p>" +
        '<label class="fc-label" for="fc-m-year">Year</label><select id="fc-m-year" class="fc-input">' +
          S.YEARS.map(function (y) { return '<option value="' + y + '"' + (y === year ? " selected" : "") + ">Year " + y + " · " + esc(S.YEAR_INFO[y].stage) + "</option>"; }).join("") +
        "</select>" +
        '<label class="fc-label" for="fc-m-subject">Subject</label><select id="fc-m-subject" class="fc-input">' +
          B.subjectOrder.map(function (sid) { return '<option value="' + esc(sid) + '"' + (sid === subject ? " selected" : "") + ">" + esc(B.subjects[sid].name) + "</option>"; }).join("") +
        "</select>" +
        '<label class="fc-label" for="fc-m-topic">Topic</label><select id="fc-m-topic" class="fc-input"></select>' +
        '<div class="fc-modal-actions"><button type="button" class="btn btn-ghost" data-action="fc-cancel-modal">Cancel</button><button type="button" class="btn btn-primary" data-action="fc-create-topic-deck">Create deck</button></div></div>',
      onMount: function (dialog) {
        const ySel = U.$("#fc-m-year", dialog), sSel = U.$("#fc-m-subject", dialog), tSel = U.$("#fc-m-topic", dialog);
        if (!ySel || !sSel || !tSel) return;
        function refresh() {
          const list = B.getTopics(Number(ySel.value), sSel.value);
          tSel.innerHTML = list.length
            ? list.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.name) + " · " + t.count + " Qs</option>"; }).join("")
            : '<option value="">No topics</option>';
        }
        ySel.addEventListener("change", refresh);
        sSel.addEventListener("change", refresh);
        refresh();
      }
    });
  }

  function createTopicDeck() {
    const U = ui();
    const B = window.RevoraBank, S = window.RevoraState;
    const ySel = document.getElementById("fc-m-year"), sSel = document.getElementById("fc-m-subject"), tSel = document.getElementById("fc-m-topic");
    if (!ySel || !sSel || !tSel) return;
    const year = Number(ySel.value), subjectId = sSel.value, topicId = tSel.value;
    const topic = B.getTopic(year, subjectId, topicId);
    if (!topic) { U.toast("Pick a topic first.", { icon: "info" }); return; }
    if (!db) db = loadDb();
    const existing = db.decks.find(function (d) { return d.topicKey === topic.key; });
    U.closeModal();
    if (existing) {
      active = null; view.screen = "deck"; view.deckId = existing.id; paint();
      U.toast("You already have a deck for this topic.", { icon: "info" });
      scrollTop();
      return;
    }
    const now = Date.now();
    const built = buildCardsFromQuestions(topic.questions, function (q) { return S.correctAnswerText(q); }, now, 40);
    if (!built.length) { U.toast("That topic has no questions to turn into cards.", { icon: "info" }); return; }
    const subj = B.subjects[subjectId] || {};
    const deck = {
      id: uid("d"), name: topic.name, topicKey: topic.key,
      desc: "Year " + year + " " + (subj.name || topic.subjectName) + " · " + built.length + " cards from this topic's questions.",
      subject: subjectId, subjectName: subj.name || topic.subjectName, year: year, topicId: topic.id,
      masteredNotified: false, createdAt: now,
      cards: built.map(function (c) { return makeCard(c, now); })
    };
    db.decks.unshift(deck);
    saveDb();
    active = null; view.screen = "deck"; view.deckId = deck.id; paint();
    U.toast("Deck created with " + deck.cards.length + " cards.", { icon: "check" });
    scrollTop();
  }

  function openNewDeckModal() {
    const U = ui();
    U.openModal({
      className: "modal-sm", label: "New blank deck",
      html:
        '<div class="fc-modal"><span class="kicker">New deck</span><h3>Make a blank deck</h3><p>Add your own cards after you name the deck.</p>' +
        '<label class="fc-label" for="fc-m-name">Deck name</label><input id="fc-m-name" class="fc-input" type="text" maxlength="60" placeholder="e.g. French café phrases" autocomplete="off">' +
        '<label class="fc-label" for="fc-m-desc">Description (optional)</label><input id="fc-m-desc" class="fc-input" type="text" maxlength="160" placeholder="What is this deck for?" autocomplete="off">' +
        '<div class="fc-modal-actions"><button type="button" class="btn btn-ghost" data-action="fc-cancel-modal">Cancel</button><button type="button" class="btn btn-primary" data-action="fc-create-deck">Create deck</button></div></div>'
    });
    setTimeout(function () { const el = document.getElementById("fc-m-name"); if (el) el.focus(); }, 40);
  }

  function createManualDeck() {
    const U = ui();
    const nameEl = document.getElementById("fc-m-name"), descEl = document.getElementById("fc-m-desc");
    const name = nameEl ? nameEl.value.trim().slice(0, 60) : "";
    if (!name) { U.toast("Give the deck a name first.", { icon: "info" }); if (nameEl) nameEl.focus(); return; }
    if (!db) db = loadDb();
    const now = Date.now();
    const deck = {
      id: uid("d"), name: name, desc: descEl ? descEl.value.trim().slice(0, 160) : "",
      topicKey: null, subject: null, subjectName: null, year: null, topicId: null,
      masteredNotified: false, createdAt: now, cards: []
    };
    db.decks.unshift(deck);
    saveDb();
    U.closeModal();
    active = null; view.screen = "deck"; view.deckId = deck.id; paint();
    U.toast("Deck created. Add your first card.", { icon: "check" });
    setTimeout(function () { const el = document.getElementById("fc-add-front"); if (el) el.focus(); }, 60);
  }

  function openRenameModal() {
    const deck = findDeck(view.deckId);
    if (!deck) return;
    const U = ui();
    U.openModal({
      className: "modal-sm", label: "Rename deck",
      html:
        '<div class="fc-modal"><span class="kicker">Deck details</span><h3>Rename this deck</h3>' +
        '<label class="fc-label" for="fc-m-name">Deck name</label><input id="fc-m-name" class="fc-input" type="text" maxlength="60" value="' + esc(deck.name) + '" autocomplete="off">' +
        '<label class="fc-label" for="fc-m-desc">Description</label><input id="fc-m-desc" class="fc-input" type="text" maxlength="160" value="' + esc(deck.desc || "") + '" autocomplete="off">' +
        '<div class="fc-modal-actions"><button type="button" class="btn btn-ghost" data-action="fc-cancel-modal">Cancel</button><button type="button" class="btn btn-primary" data-action="fc-save-rename">Save changes</button></div></div>'
    });
  }

  function saveRename() {
    const deck = findDeck(view.deckId);
    if (!deck) return;
    const U = ui();
    const nameEl = document.getElementById("fc-m-name"), descEl = document.getElementById("fc-m-desc");
    const name = nameEl ? nameEl.value.trim().slice(0, 60) : "";
    if (!name) { U.toast("A deck needs a name.", { icon: "info" }); if (nameEl) nameEl.focus(); return; }
    deck.name = name;
    deck.desc = descEl ? descEl.value.trim().slice(0, 160) : "";
    saveDb();
    U.closeModal();
    paint();
    U.toast("Deck updated.", { icon: "check" });
  }

  function askDeleteDeck() {
    const deck = findDeck(view.deckId);
    if (!deck) return;
    const U = ui();
    U.confirmDialog({
      title: "Delete this deck?",
      text: "This removes \u201c" + deck.name + "\u201d and its " + deck.cards.length + " " + (deck.cards.length === 1 ? "card" : "cards") + " from this device. Past reviews still count in your retention figure.",
      confirmLabel: "Delete deck", cancelLabel: "Keep deck", danger: true, icon: "trash",
      onConfirm: function () {
        db.decks = db.decks.filter(function (d) { return d.id !== deck.id; });
        if (active && active.deckId === deck.id) active = null;
        view.screen = "library"; view.deckId = null;
        saveDb();
        paint();
        U.toast("Deck deleted.", { icon: "trash" });
      }
    });
  }

  function addCardFromForm() {
    const deck = findDeck(view.deckId);
    if (!deck) return;
    const U = ui();
    const fEl = document.getElementById("fc-add-front"), bEl = document.getElementById("fc-add-back"), hEl = document.getElementById("fc-add-hint");
    const front = fEl ? fEl.value.trim() : "", back = bEl ? bEl.value.trim() : "";
    if (!front || !back) {
      U.toast("A card needs both a front and a back.", { icon: "info" });
      if (!front && fEl) fEl.focus(); else if (bEl) bEl.focus();
      return;
    }
    if (deck.cards.some(function (c) { return normKey(c.front) === normKey(front); })) {
      U.toast("That card is already in this deck.", { icon: "info" });
      return;
    }
    deck.cards.push(makeCard({ front: front, back: back, hint: hEl ? hEl.value.trim() : "" }, Date.now()));
    deck.masteredNotified = false;
    saveDb();
    paint();
    U.toast("Card added.", { icon: "check" });
    setTimeout(function () { const el = document.getElementById("fc-add-front"); if (el) el.focus(); }, 40);
  }

  function openEditCardModal(cardId) {
    const deck = findDeck(view.deckId);
    const card = deck ? deck.cards.find(function (c) { return c.id === cardId; }) : null;
    if (!card) return;
    const U = ui();
    U.openModal({
      className: "modal-sm", label: "Edit card",
      html:
        '<div class="fc-modal"><span class="kicker">Edit card</span><h3>Change this card</h3>' +
        '<label class="fc-label" for="fc-m-front">Front (question)</label><input id="fc-m-front" class="fc-input" type="text" maxlength="600" value="' + esc(card.front) + '" autocomplete="off">' +
        '<label class="fc-label" for="fc-m-back">Back (answer)</label><input id="fc-m-back" class="fc-input" type="text" maxlength="1200" value="' + esc(card.back) + '" autocomplete="off">' +
        '<label class="fc-label" for="fc-m-hint">Hint (optional)</label><input id="fc-m-hint" class="fc-input" type="text" maxlength="600" value="' + esc(card.hint || "") + '" autocomplete="off">' +
        '<p class="fc-modal-hint">The review schedule for this card stays the same.</p>' +
        '<div class="fc-modal-actions"><button type="button" class="btn btn-ghost" data-action="fc-cancel-modal">Cancel</button><button type="button" class="btn btn-primary" data-action="fc-save-card" data-card="' + esc(card.id) + '">Save card</button></div></div>'
    });
  }

  function saveEditedCard(cardId) {
    const deck = findDeck(view.deckId);
    const card = deck ? deck.cards.find(function (c) { return c.id === cardId; }) : null;
    if (!card) return;
    const U = ui();
    const fEl = document.getElementById("fc-m-front"), bEl = document.getElementById("fc-m-back"), hEl = document.getElementById("fc-m-hint");
    const front = fEl ? fEl.value.trim().slice(0, 600) : "", back = bEl ? bEl.value.trim().slice(0, 1200) : "";
    if (!front || !back) { U.toast("A card needs both a front and a back.", { icon: "info" }); return; }
    if (deck.cards.some(function (c) { return c.id !== card.id && normKey(c.front) === normKey(front); })) {
      U.toast("Another card in this deck already uses that front.", { icon: "info" });
      return;
    }
    card.front = front;
    card.back = back;
    card.hint = hEl ? hEl.value.trim().slice(0, 600) : "";
    deck.masteredNotified = false;
    saveDb();
    U.closeModal();
    paint();
    U.toast("Card updated.", { icon: "check" });
  }

  function askDeleteCard(cardId) {
    const deck = findDeck(view.deckId);
    const card = deck ? deck.cards.find(function (c) { return c.id === cardId; }) : null;
    if (!card) return;
    const U = ui();
    U.confirmDialog({
      title: "Remove this card?",
      text: card.front.slice(0, 140) + (card.front.length > 140 ? "…" : ""),
      confirmLabel: "Remove card", cancelLabel: "Keep card", danger: true, icon: "trash",
      onConfirm: function () {
        deck.cards = deck.cards.filter(function (c) { return c.id !== card.id; });
        if (!deck.cards.length) deck.masteredNotified = false;
        saveDb();
        paint();
        U.toast("Card removed.", { icon: "trash" });
      }
    });
  }

  function openImportModal() {
    const U = ui();
    U.openModal({
      className: "modal-sm", label: "Import decks",
      html:
        '<div class="fc-modal"><span class="kicker">Import</span><h3>Import decks</h3>' +
        "<p>Paste deck JSON or choose a <code>.json</code> file exported from Revora. Imported decks are added as new copies with fresh review schedules.</p>" +
        '<label class="fc-label" for="fc-m-import-file">Choose a JSON file</label><input id="fc-m-import-file" class="fc-input fc-file" type="file" accept=".json,application/json">' +
        '<label class="fc-label" for="fc-m-import-text">Or paste JSON</label><textarea id="fc-m-import-text" class="fc-input fc-textarea" rows="7" placeholder=\'[{"name":"My deck","cards":[{"front":"Question","back":"Answer"}]}]\' spellcheck="false"></textarea>' +
        '<p class="fc-modal-hint">A deck needs a <code>name</code> and a <code>cards</code> list. Each card needs <code>front</code> and <code>back</code>; <code>hint</code> is optional.</p>' +
        '<div class="fc-modal-actions"><button type="button" class="btn btn-ghost" data-action="fc-cancel-modal">Cancel</button><button type="button" class="btn btn-primary" data-action="fc-import-run">Import decks</button></div></div>',
      onMount: function (dialog) {
        const file = U.$("#fc-m-import-file", dialog), area = U.$("#fc-m-import-text", dialog);
        if (!file || !area) return;
        file.addEventListener("change", function () {
          const f = file.files && file.files[0];
          if (!f) return;
          if (f.size > 500 * 1024) { U.toast("That file is too large. Decks should be under 500 KB.", { icon: "info" }); file.value = ""; return; }
          const reader = new FileReader();
          reader.onload = function () { area.value = String(reader.result || ""); U.toast("File loaded. Press Import decks to add it.", { icon: "info" }); };
          reader.onerror = function () { U.toast("Could not read that file.", { icon: "info" }); };
          reader.readAsText(f);
        });
      }
    });
  }

  function runImport() {
    const U = ui();
    const area = document.getElementById("fc-m-import-text");
    const text = area ? area.value.trim() : "";
    if (!text) { U.toast("Paste deck JSON or choose a file first.", { icon: "info" }); return; }
    let raw;
    try { raw = JSON.parse(text); } catch (e) { U.toast("That is not valid JSON. Check the text and try again.", { icon: "info" }); return; }
    const result = importDecks(raw);
    if (!result.added) { U.toast(result.errors[0] || "No decks found in that JSON.", { icon: "info" }); return; }
    saveDb();
    U.closeModal();
    active = null; view.screen = "library"; view.deckId = null;
    paint();
    U.toast("Imported " + result.added + " " + (result.added === 1 ? "deck" : "decks") + (result.errors.length ? " · " + result.errors.length + " skipped" : "") + ".", { icon: "check" });
  }

  /* ---------- registration ---------- */
  if (window.RevoraPlus) {
    window.RevoraPlus.registerView("flashcards", "Flashcards", function () {
      return '<div class="page page-flashcards" id="fc-root"></div>';
    });
    window.RevoraPlus.registerNav([{
      route: "flashcards", label: "Flashcards", icon: "layers",
      desc: "Spaced-repetition cards, decks and a daily review queue."
    }]);
    window.RevoraPlus.registerActions({
      "fc-reveal": function () { revealCard(); },
      "fc-rate": function (ds) { rateCard(ds.rating); },
      "fc-choice": function (ds) { chooseOption(Number(ds.index)); },
      "fc-continue": function () { advanceCard(); },
      "fc-end-study": function () { endStudy(); },
      "fc-library": function () { goLibrary(); },
      "fc-study-due": function () { startStudy({ deckId: null }); },
      "fc-study-deck": function (ds) { startStudy({ deckId: ds.deck }); },
      "fc-study-again": function () { const d = active ? active.deckId : null; startStudy({ deckId: d || null }); },
      "fc-open-deck": function (ds) { active = null; view.screen = "deck"; view.deckId = ds.deck; paint(); scrollTop(); },
      "fc-new-topic": function () { openTopicModal(); },
      "fc-new-deck": function () { openNewDeckModal(); },
      "fc-cancel-modal": function () { const U = ui(); if (U) U.closeModal(); },
      "fc-create-topic-deck": function () { createTopicDeck(); },
      "fc-create-deck": function () { createManualDeck(); },
      "fc-rename-deck": function () { openRenameModal(); },
      "fc-save-rename": function () { saveRename(); },
      "fc-delete-deck": function () { askDeleteDeck(); },
      "fc-export-all": function () { exportAllDecks(); },
      "fc-deck-export": function () { exportCurrentDeck(); },
      "fc-deck-share": function () { shareCurrentDeck(); },
      "fc-import": function () { openImportModal(); },
      "fc-import-run": function () { runImport(); },
      "fc-add-card": function () { addCardFromForm(); },
      "fc-edit-card": function (ds) { openEditCardModal(ds.card); },
      "fc-save-card": function (ds) { saveEditedCard(ds.card); },
      "fc-delete-card": function (ds) { askDeleteCard(ds.card); }
    });
    window.RevoraPlus.onAfterRender(function (routeName) {
      if (routeName === "flashcards") {
        const el = document.getElementById("fc-root");
        if (!el) return;
        rootEl = el;
        if (!db) db = loadDb();
        if (!rootEl._fcBound) {
          rootEl._fcBound = true;
          rootEl.addEventListener("change", onChange);
          rootEl.addEventListener("submit", onSubmit);
        }
        paint();
      } else {
        if (active) { active = null; view.screen = "library"; view.deckId = null; }
        rootEl = null;
      }
    });
    window.RevoraPlus.onReset(function () { reset(); });
  }
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("keydown", onKeyDown);
  }

  window.RevoraFlashcards = {
    dueCount: dueCount,
    stats: stats,
    decks: deckSummaries,
    reset: reset,
    _test: {
      scheduleCard: scheduleCard,
      applyReview: applyReview,
      remembered: remembered,
      cardStage: cardStage,
      computeStats: computeStats,
      retention: retention,
      reviewStreak: reviewStreak,
      validateImport: validateImport,
      formatDue: formatDue,
      buildCardsFromQuestions: buildCardsFromQuestions,
      importDecks: importDecks,
      normalizeDb: normalizeDb,
      emptyDb: emptyDb,
      makeCard: makeCard,
      setDb: function (raw) { db = normalizeDb(raw); memory = db; },
      getDb: function () { return db; }
    }
  };
})();
