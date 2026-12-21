#!/usr/bin/env node
/* Check Revora's flashcard scheduler, stats, import validation and queue maths without a browser.
   Usage: node scripts/check-flashcards.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");

globalThis.window = globalThis;
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => { store.set(k, String(v)); },
  removeItem: (k) => { store.delete(k); }
};
globalThis.document = {
  addEventListener() {},
  getElementById() { return null; },
  querySelector() { return null; }
};
let resetHook = null;
globalThis.RevoraPlus = {
  registerView() {}, registerActions() {}, registerNav() {},
  onBoot() {}, onApply() {}, onAfterRender() {}, onChrome() {},
  onReset(fn) { resetHook = fn; },
  safe(fn, fallback) { try { return fn(); } catch (e) { return fallback; } }
};

vm.runInThisContext(fs.readFileSync(path.join(jsDir, "flashcards.js"), "utf8"));
const FC = globalThis.RevoraFlashcards;
if (!FC || !FC._test) {
  console.error("RevoraFlashcards did not load.");
  process.exit(1);
}
const T = FC._test;

const DAY = 86400000;
const MIN = 60000;
const NOW = 1800000000000;

let failures = 0;
let passes = 0;
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) { passes++; return; }
  failures++;
  console.error(`FAIL ${name}\n  got:      ${JSON.stringify(actual)}\n  expected: ${JSON.stringify(expected)}`);
}
function card(over) {
  return Object.assign({ id: "c1", front: "F", back: "B", hint: "", due: NOW, ease: 2.5, interval: 0, reps: 0, lapses: 0, lastReview: null, createdAt: NOW - DAY }, over || {});
}
function sched(over, rating, now) {
  const r = T.scheduleCard(card(over), rating, now == null ? NOW : now);
  return { ease: r.ease, interval: r.interval, reps: r.reps, lapses: r.lapses, dueInDays: Math.round((r.due - (now == null ? NOW : now)) / DAY), dueMin: Math.round((r.due - (now == null ? NOW : now)) / MIN), lastReview: r.lastReview };
}

/* 1. New card transitions */
check("new + again", sched({}, "again"), { ease: 2.3, interval: 0, reps: 0, lapses: 1, dueInDays: 0, dueMin: 10, lastReview: NOW });
check("new + hard", sched({}, "hard"), { ease: 2.35, interval: 1, reps: 1, lapses: 0, dueInDays: 1, dueMin: 1440, lastReview: NOW });
check("new + good", sched({}, "good"), { ease: 2.5, interval: 1, reps: 1, lapses: 0, dueInDays: 1, dueMin: 1440, lastReview: NOW });
check("new + easy", sched({}, "easy"), { ease: 2.65, interval: 4, reps: 1, lapses: 0, dueInDays: 4, dueMin: 5760, lastReview: NOW });

/* 2. Second success (reps 1) */
check("reps1 + hard", sched({ reps: 1, interval: 1 }, "hard"), { ease: 2.35, interval: 1, reps: 2, lapses: 0, dueInDays: 1, dueMin: 1440, lastReview: NOW });
check("reps1 + good", sched({ reps: 1, interval: 1 }, "good"), { ease: 2.5, interval: 6, reps: 2, lapses: 0, dueInDays: 6, dueMin: 8640, lastReview: NOW });
check("reps1 + easy (min 8 days)", sched({ reps: 1, interval: 1, ease: 2.5 }, "easy"), { ease: 2.65, interval: 8, reps: 2, lapses: 0, dueInDays: 8, dueMin: 11520, lastReview: NOW });
check("reps1 easy uses pre-rating ease", sched({ reps: 1, interval: 4, ease: 2.65 }, "easy"), { ease: 2.8, interval: 14, reps: 2, lapses: 0, dueInDays: 14, dueMin: 20160, lastReview: NOW });
check("reps1 hard scales interval", sched({ reps: 1, interval: 4, ease: 2.65 }, "hard"), { ease: 2.5, interval: 5, reps: 2, lapses: 0, dueInDays: 5, dueMin: 7200, lastReview: NOW });

/* 3. Later successes (reps 2+) */
check("reps2 + hard", sched({ reps: 2, interval: 6 }, "hard"), { ease: 2.35, interval: 7, reps: 3, lapses: 0, dueInDays: 7, dueMin: 10080, lastReview: NOW });
check("reps2 + good", sched({ reps: 2, interval: 6 }, "good"), { ease: 2.5, interval: 15, reps: 3, lapses: 0, dueInDays: 15, dueMin: 21600, lastReview: NOW });
check("reps2 + easy", sched({ reps: 2, interval: 6 }, "easy"), { ease: 2.65, interval: 20, reps: 3, lapses: 0, dueInDays: 20, dueMin: 28800, lastReview: NOW });
check("reps3 good with higher ease", sched({ reps: 3, interval: 15, ease: 2.65 }, "good"), { ease: 2.65, interval: 40, reps: 4, lapses: 0, dueInDays: 40, dueMin: 57600, lastReview: NOW });
check("reps3 easy with higher ease", sched({ reps: 3, interval: 15, ease: 2.65 }, "easy"), { ease: 2.8, interval: 52, reps: 4, lapses: 0, dueInDays: 52, dueMin: 74880, lastReview: NOW });

/* 4. Caps and ease floor */
check("interval capped at 365 (good)", sched({ reps: 3, interval: 300 }, "good").interval, 365);
check("interval capped at 365 (easy)", sched({ reps: 3, interval: 300 }, "easy").interval, 365);
check("hard scales under cap", sched({ reps: 3, interval: 300 }, "hard").interval, 360);
check("ease floor on hard", sched({ reps: 2, interval: 10, ease: 1.35 }, "hard").ease, 1.3);
check("ease floor on hard at floor", sched({ reps: 2, interval: 10, ease: 1.3 }, "hard").ease, 1.3);
check("ease floor on again", sched({ reps: 2, interval: 10, ease: 1.35 }, "again").ease, 1.3);

/* 5. Again on a reviewed card resets reps and adds a lapse */
check("reviewed + again", sched({ reps: 3, interval: 15, ease: 2.5, lapses: 1 }, "again"), { ease: 2.3, interval: 0, reps: 0, lapses: 2, dueInDays: 0, dueMin: 10, lastReview: NOW });
{
  const c = card({ reps: 2, interval: 6, ease: 2.5 });
  const patch = T.applyReview(c, "good", NOW);
  check("applyReview mutates card", [c.reps, c.interval, c.ease, c.due, c.lastReview], [3, 15, 2.5, NOW + 15 * DAY, NOW]);
  check("applyReview returns patch", patch.interval, 15);
  T.applyReview(c, "good", NOW);
  check("applyReview grows a matured card again", [c.reps, c.interval, c.ease], [4, 38, 2.5]);
}

/* 6. Remembered + stage */
check("remembered good/easy only", ["again", "hard", "good", "easy"].map(T.remembered), [false, false, true, true]);
check("stage new", T.cardStage(card()), "new");
check("stage learning", T.cardStage(card({ lastReview: NOW - DAY, interval: 20 })), "learning");
check("stage mastered at 21 days", T.cardStage(card({ lastReview: NOW - DAY, interval: 21 })), "mastered");
check("stage new wins without lastReview", T.cardStage(card({ interval: 40, lastReview: null })), "new");

/* 7. Retention (30-day window) */
{
  const reviews = [
    { ts: NOW - 5 * DAY, rating: "good" },
    { ts: NOW - 4 * DAY, rating: "easy" },
    { ts: NOW - 3 * DAY, rating: "hard" },
    { ts: NOW - 2 * DAY, rating: "again" },
    { ts: NOW - 31 * DAY, rating: "good" },
    { ts: NOW + DAY, rating: "good" }
  ];
  check("retention 50%", T.retention(reviews, NOW), 50);
  check("retention none", T.retention([], NOW), null);
  check("retention all good", T.retention([{ ts: NOW - DAY, rating: "good" }, { ts: NOW - 2 * DAY, rating: "easy" }], NOW), 100);
}

/* 8. Review streak */
{
  const noon = (offset) => { const d = new Date(2026, 11, 20, 12, 0, 0, 0); d.setDate(d.getDate() + offset); return d.getTime(); };
  const now = noon(0);
  const rs = (offsets) => T.reviewStreak(offsets.map((o) => ({ ts: noon(o), rating: "good" })), now);
  check("streak 3 days ending today", rs([0, -1, -2]), 3);
  check("streak 2 days ending yesterday", rs([-1, -2]), 2);
  check("streak broken before yesterday", rs([-2, -3]), 0);
  check("streak counts one per day", rs([0, 0, 0, -1]), 2);
  check("streak gap today", rs([0, -2, -3]), 1);
  check("streak empty", rs([]), 0);
}

/* 9. computeStats + new card cap */
{
  const mk = (front, over) => Object.assign({ id: "c-" + front, front: front, back: "B" + front, hint: "", due: NOW, ease: 2.5, interval: 0, reps: 0, lapses: 0, lastReview: null, createdAt: NOW }, over || {});
  const data = T.normalizeDb({
    settings: { newCap: 1 },
    decks: [{
      id: "d1", name: "Deck", cards: [
        mk("n1"), mk("n2"), mk("n3"),
        mk("l1", { lastReview: NOW - 4 * DAY, interval: 3, reps: 2, due: NOW - 1000 }),
        mk("l2", { lastReview: NOW - DAY, interval: 3, reps: 2, due: NOW + DAY }),
        mk("m1", { lastReview: NOW - 10 * DAY, interval: 30, reps: 4, due: NOW + 5 * DAY })
      ]
    }]
  });
  const s1 = T.computeStats(data, NOW);
  check("stats counts", [s1.total, s1.newCards, s1.learning, s1.mastered, s1.dueReview, s1.due], [6, 3, 2, 1, 1, 2]);
  check("stats retention/streak empty", [s1.retention, s1.streak, s1.reviewsToday], [null, 0, 0]);
  data.settings.newCap = 20;
  const s2 = T.computeStats(data, NOW);
  check("stats due with cap 20", s2.due, 4);
  data.settings.newCap = 0;
  check("cap 0 falls back to 20", T.computeStats(data, NOW).due, 4);
  data.settings.newCap = 2;
  check("cap 2", T.computeStats(data, NOW).due, 3);
  data.reviews = [{ ts: NOW - 1000, deckId: "d1", cardId: "c-n1", rating: "good" }, { ts: NOW - 2000, deckId: "d1", cardId: "c-n2", rating: "again" }];
  const s3 = T.computeStats(data, NOW);
  check("stats reviews today", s3.reviewsToday, 2);
  check("stats retention 50", s3.retention, 50);
  check("stats streak today", s3.streak, 1);
}

/* 10. normalizeDb robustness */
{
  const e = T.normalizeDb(null);
  check("normalize null", [e.decks.length, e.reviews.length, e.settings.mode, e.settings.shuffle, e.settings.newCap], [0, 0, "flip", true, 20]);
  const n = T.normalizeDb({ settings: { mode: "bogus", newCap: 999, shuffle: false, reverse: 1 }, decks: [{ name: "", cards: [] }, { name: "Ok", cards: [{ front: "f", back: "b" }, { front: "", back: "x" }] }] });
  check("normalize settings", [n.settings.mode, n.settings.newCap, n.settings.shuffle, n.settings.reverse], ["flip", 50, false, true]);
  check("normalize decks", [n.decks.length, n.decks[0].name, n.decks[0].cards.length], [1, "Ok", 1]);
  check("normalize card defaults", [n.decks[0].cards[0].ease, n.decks[0].cards[0].interval, n.decks[0].cards[0].reps, n.decks[0].cards[0].lastReview], [2.5, 0, 0, null]);
}

/* 11. validateImport */
{
  const one = { name: "My deck", desc: "Desc", cards: [{ front: "Q", back: "A" }, { front: "Q2", back: "A2", hint: "H" }] };
  const r1 = T.validateImport(one);
  check("import single deck", [r1.decks.length, r1.errors.length, r1.decks[0].cards.length], [1, 0, 2]);
  const r2 = T.validateImport([one, one]);
  check("import array of decks", [r2.decks.length, r2.errors.length], [2, 0]);
  const r3 = T.validateImport({ decks: [one] });
  check("import wrapped decks", [r3.decks.length, r3.errors.length], [1, 0]);
  const r4 = T.validateImport([{ name: "", cards: [{ front: "a", back: "b" }] }, { name: "No cards", cards: [] }, { name: "Bad card", cards: [{ front: "a", back: "" }] }]);
  check("import rejects invalid decks", [r4.decks.length, r4.errors.length], [0, 4]);
  check("import rejects non-object", T.validateImport("hello").errors.length, 1);
  check("import rejects number", T.validateImport(42).errors.length, 1);
  check("import caps deck size", T.validateImport({ name: "Big", cards: Array.from({ length: 501 }, (_, i) => ({ front: "f" + i, back: "b" + i })) }).errors.length, 1);
  const r5 = T.validateImport({ name: "Mixed", cards: [{ front: "ok", back: "yes" }, { front: "", back: "no" }] });
  check("import keeps valid cards and reports skips", [r5.decks.length, r5.decks[0].cards.length, r5.errors.length], [1, 1, 1]);
}

/* 12. buildCardsFromQuestions */
{
  const answerText = (q) => (q.type === "mcq" ? q.options[q.correct] : q.answer);
  const questions = [
    { q: "Q1", why: "W1", type: "mcq", options: ["a", "b"], correct: 1 },
    { q: "Q1", why: "dup", type: "mcq", options: ["a", "b"], correct: 0 },
    { q: "Q2", why: "W2", type: "input", answer: "42" },
    { q: "", why: "empty", type: "input", answer: "x" },
    { q: "Q3", why: "no answer", type: "input" }
  ];
  check("topic cards", T.buildCardsFromQuestions(questions, answerText, NOW, 40), [
    { front: "Q1", back: "b", hint: "W1" },
    { front: "Q2", back: "42", hint: "W2" }
  ]);
  const many = Array.from({ length: 10 }, (_, i) => ({ q: "Qu " + i, why: "", type: "input", answer: "A" + i }));
  check("topic cards cap", T.buildCardsFromQuestions(many, answerText, NOW, 4).length, 4);
  check("topic cards default cap 40", T.buildCardsFromQuestions(Array.from({ length: 60 }, (_, i) => ({ q: "Q " + i, answer: "A" })), answerText, NOW).length, 40);
}

/* 13. Module API: import, dueCount, stats, reset, onReset hook */
{
  FC.reset();
  check("reset clears decks", [FC.decks().length, FC.dueCount()], [0, 0]);
  T.setDb(T.emptyDb());
  const res = T.importDecks([{ name: "D", cards: [{ front: "a", back: "b" }, { front: "c", back: "d" }] }, { name: "", cards: [] }]);
  check("importDecks result", [res.added, res.errors.length], [1, 1]);
  const decks = FC.decks();
  check("importDecks stored", [decks.length, decks[0].name, decks[0].cards, decks[0].due], [1, "D", 2, 2]);
  const stored = JSON.parse(store.get("revora_flashcards_v1") || "null");
  check("importDecks saved", !!stored && stored.decks.length === 1, true);
  const c0 = stored.decks[0].cards[0];
  check("imported card fresh", [c0.reps, c0.ease, c0.interval, c0.lastReview], [0, 2.5, 0, null]);

  /* Real current time is used here because dueCount()/stats() read the clock. */
  const realNow = Date.now();
  const mkDeck = {
    settings: { newCap: 2 },
    decks: [{
      id: "d1", name: "Deck", cards: [
        { id: "n1", front: "n1", back: "b1", due: realNow - 1000, ease: 2.5, interval: 0, reps: 0, lapses: 0, lastReview: null, createdAt: realNow - 1000 },
        { id: "n2", front: "n2", back: "b2", due: realNow - 1000, ease: 2.5, interval: 0, reps: 0, lapses: 0, lastReview: null, createdAt: realNow - 1000 },
        { id: "n3", front: "n3", back: "b3", due: realNow - 1000, ease: 2.5, interval: 0, reps: 0, lapses: 0, lastReview: null, createdAt: realNow - 1000 },
        { id: "l1", front: "l1", back: "b4", due: realNow - 1000, ease: 2.5, interval: 3, reps: 2, lapses: 0, lastReview: realNow - 4 * DAY, createdAt: realNow - 5 * DAY },
        { id: "l2", front: "l2", back: "b5", due: realNow - 1000, ease: 2.5, interval: 3, reps: 2, lapses: 0, lastReview: realNow - 4 * DAY, createdAt: realNow - 5 * DAY },
        { id: "m1", front: "m1", back: "b6", due: realNow + DAY, ease: 2.5, interval: 30, reps: 4, lapses: 0, lastReview: realNow - DAY, createdAt: realNow - 31 * DAY }
      ]
    }]
  };
  T.setDb(mkDeck);
  check("dueCount respects new cap", FC.dueCount(), 4);
  const st = FC.stats();
  check("stats API shape", [st.total, st.newCards, st.learning, st.mastered, st.due], [6, 3, 2, 1, 4]);
  store.set("revora_flashcards_v1", "not json");
  check("reset hook clears storage", typeof resetHook, "function");
  resetHook();
  check("after reset hook", [FC.decks().length, store.has("revora_flashcards_v1")], [0, false]);
}

/* 14. formatDue */
{
  check("formatDue now", T.formatDue(NOW - 1, NOW), "due now");
  check("formatDue minutes", T.formatDue(NOW + 5 * MIN, NOW), "in 5 min");
  check("formatDue hours", T.formatDue(NOW + 2 * 3600000, NOW), "in 2 h");
  check("formatDue days", T.formatDue(NOW + 3 * DAY, NOW), "in 3 days");
  check("formatDue one day", T.formatDue(NOW + DAY, NOW), "in 1 day");
}

if (failures) {
  console.error(`\n${failures} flashcard check(s) failed (${passes} passed).`);
  process.exit(1);
}
console.log(`All ${passes} flashcard checks passed.`);
