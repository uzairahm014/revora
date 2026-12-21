#!/usr/bin/env node
/* Check Revora's session scoring rules without a browser. Usage: node scripts/check-scoring.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");

globalThis.window = globalThis;
const store = new Map();
try {
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); }
  };
} catch (err) { /* Node with a read-only localStorage: saveState fails softly */ }

function load(file) {
  const full = path.join(jsDir, file);
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}

load("bank-core.js");
for (const f of ["bank-maths.js", "bank-english.js", "bank-science.js", "bank-history.js", "bank-geography.js", "bank-computing.js", "bank-french.js"]) load(f);
load("rewards-data.js");
load("state.js");

const B = globalThis.RevoraBank;
B.build();
const S = globalThis.RevoraState;
const WELCOME = globalThis.RevoraRewards.welcomeCoins;

const topic = B.topics.find((t) => t.questions.length >= 20) || B.topics[0];
const qs = topic.questions.slice(0, 20);
const meta = {
  smart: false, key: topic.key, year: topic.year, subject: topic.subject, topicId: topic.id,
  name: topic.name, subjectName: B.subjects[topic.subject].name
};

/* Multiple-choice responses are option indexes; typed responses are strings. */
function rightResponse(q) {
  return q.type === "mcq" ? q.correct : S.correctAnswerText(q);
}
function wrongResponse(q) {
  if (q.type === "mcq") return (q.correct + 1) % q.options.length;
  return "__wrong_answer__";
}
function answersFor(count, correctCount, from) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const q = qs[(from || 0) + i];
    const right = i < correctCount;
    out.push({
      q: q,
      response: right ? rightResponse(q) : wrongResponse(q),
      correct: right,
      usedHint: false
    });
  }
  return out;
}
/* An exam always holds 20 slots; unanswered slots have a null response. */
function examAnswers(answeredCount, correctCount) {
  const out = [];
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    if (i >= answeredCount) { out.push({ q: q, response: null, correct: false, usedHint: false }); continue; }
    const right = i < correctCount;
    out.push({ q: q, response: right ? rightResponse(q) : wrongResponse(q), correct: right, usedHint: false });
  }
  return out;
}
function run(modeId, answers, extra) {
  /* Every check starts from a brand-new learner so results never stack. */
  const st = JSON.parse(JSON.stringify(S.defaultState()));
  st.profile.onboarded = true;
  const res = S.finishSession(st, Object.assign({
    meta: meta, mode: S.MODES[modeId], answers: answers, durationSec: 60, bestCombo: 0
  }, extra || {}));
  const day = S.getDaily(st);
  return {
    st: st, res: res, day: day,
    topicSeen: (st.topics[topic.key] && st.topics[topic.key].seen) || 0,
    topicCorrect: (st.topics[topic.key] && st.topics[topic.key].correct) || 0,
    qStatCount: Object.keys(st.qStats).length,
    bonusLabels: res.bonusLines.map((b) => b.label),
    bonusTotal: res.bonusLines.reduce((a, b) => a + b.value, 0)
  };
}

let failures = 0;
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) {
    failures += 1;
    console.error(`FAIL ${name}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
  } else {
    console.log(`ok   ${name}`);
  }
}
function bonus(res, label) {
  const line = res.bonusLines.find((b) => b.label === label);
  return line ? line.value : 0;
}

/* 1. Blank exam: nothing earned, no session, no streak, no badges, no history. */
{
  const r = run("exam", examAnswers(0, 0));
  check("blank exam coins", r.st.coins, WELCOME);
  check("blank exam coinsEarned", r.st.coinsEarned, WELCOME);
  check("blank exam xp", r.st.xp, 0);
  check("blank exam res.coinsEarned", r.res.coinsEarned, 0);
  check("blank exam res.xpEarned", r.res.xpEarned, 0);
  check("blank exam res.answered", r.res.answered, 0);
  check("blank exam res.total", r.res.total, 20);
  check("blank exam bonus lines", r.bonusLabels, []);
  check("blank exam totals.answered", r.st.totals.answered, 0);
  check("blank exam totals.sessions", r.st.totals.sessions, 0);
  check("blank exam day.questions", r.day.questions, 0);
  check("blank exam day.sessions", r.day.sessions, 0);
  check("blank exam day.xp", r.day.xp, 0);
  check("blank exam streak", r.st.streak.count, 0);
  check("blank exam streak lastDay", r.st.streak.lastDay, null);
  check("blank exam badges", r.st.badges, []);
  check("blank exam history", r.st.sessions.length, 0);
  check("blank exam lastTopic", r.st.lastTopic, null);
  check("blank exam topic stats untouched", [r.topicSeen, r.topicCorrect, r.qStatCount], [0, 0, 0]);
}

/* 2. Partial exam: correct answers pay, but no completion bonus and no streak-less credit. */
{
  const r = run("exam", examAnswers(12, 6));
  check("partial exam coins", r.st.coins, WELCOME + 6 * 10);
  check("partial exam xp", r.st.xp, 6 * 12);
  check("partial exam no bonuses", r.bonusLabels, []);
  check("partial exam totals.answered", r.st.totals.answered, 12);
  check("partial exam totals.correct", r.st.totals.correct, 6);
  check("partial exam totals.sessions", r.st.totals.sessions, 1);
  check("partial exam day.questions", r.day.questions, 12);
  check("partial exam streak", r.st.streak.count, 1);
  check("partial exam topic seen only answered", [r.topicSeen, r.topicCorrect], [12, 6]);
  check("partial exam qStats only answered", r.qStatCount, 12);
  check("partial exam record answered", r.st.sessions[0].answered, 12);
}

/* 2b. A partial exam never marks the day sharp or earns the Sharp shooter badge. */
{
  const partial = run("exam", examAnswers(18, 18), {});
  check("partial exam 18/18 not sharp", !!partial.day.sharp, false);
  check("partial exam 18/18 no sharp-shooter badge", partial.st.badges.includes("sharp-shooter"), false);
  check("partial exam 18/18 no flawless badge", partial.st.badges.includes("flawless"), false);
  const full = run("exam", examAnswers(20, 19), {});
  check("full exam 19/20 is sharp", !!full.day.sharp, true);
  check("full exam 19/20 has sharp-shooter badge", full.st.badges.includes("sharp-shooter"), true);
}

/* 3. Full exam, all correct: completion bonus + flawless bonus. */
{
  const r = run("exam", examAnswers(20, 20));
  check("full perfect exam coins", r.st.coins, WELCOME + 200 + 30 + 50);
  check("full perfect exam xp", r.st.xp, 240 + 25);
  check("full perfect exam bonuses", [bonus(r.res, "Paper finished"), bonus(r.res, "Flawless bonus")], [30, 50]);
  check("full perfect exam totals.answered", r.st.totals.answered, 20);
  check("full perfect exam streak", r.st.streak.count, 1);
  check("full perfect exam has first-steps badge", r.st.badges.includes("first-steps"), true);
  check("full perfect exam topic seen", [r.topicSeen, r.topicCorrect], [20, 20]);
}

/* 4. Full exam with misses: completion bonus only. */
{
  const r = run("exam", examAnswers(20, 15));
  check("full exam coins", r.st.coins, WELCOME + 150 + 30);
  check("full exam xp", r.st.xp, 180 + 25);
  check("full exam bonuses", [bonus(r.res, "Paper finished"), bonus(r.res, "Flawless bonus")], [30, 0]);
}

/* 5. Boss loss: only per-correct rewards, never the win or XP bonus. */
{
  const r = run("boss", answersFor(6, 4), { bossWon: false });
  check("boss loss coins", r.st.coins, WELCOME + 4 * 14);
  check("boss loss xp", r.res.xpEarned, 4 * 16);
  check("boss loss st.xp", r.st.xp, 4 * 16);
  check("boss loss bonus lines", r.bonusLabels, []);
  check("boss loss bossWins", r.st.totals.bossWins, 0);
  check("boss loss day.bossWins", r.day.bossWins || 0, 0);
  check("boss loss sessions counted once", r.st.totals.sessions, 1);
  check("boss loss no boss-slayer badge", r.st.badges.includes("boss-slayer"), false);
}

/* 6. Boss loss with zero answers: nothing at all. */
{
  const r = run("boss", [], { bossWon: false });
  check("empty boss loss coins", r.st.coins, WELCOME);
  check("empty boss loss xp", r.st.xp, 0);
  check("empty boss loss sessions", r.st.totals.sessions, 0);
  check("empty boss loss streak", r.st.streak.count, 0);
  check("empty boss loss badges", r.st.badges, []);
  check("empty boss loss history", r.st.sessions.length, 0);
}

/* 6b. Boss timeout: a timeout uses a life, so it counts as an answered miss. */
{
  const timeouts = qs.slice(0, 3).map((q) => ({ q: q, response: null, correct: false, usedHint: false, timedOut: true }));
  const r = run("boss", timeouts, { bossWon: false });
  check("timeout boss loss coins", r.st.coins, WELCOME);
  check("timeout boss loss xp", r.st.xp, 0);
  check("timeout boss loss answered", r.res.answered, 3);
  check("timeout boss loss totals.answered", r.st.totals.answered, 3);
  check("timeout boss loss sessions", r.st.totals.sessions, 1);
  check("timeout boss loss streak", r.st.streak.count, 1);
  check("timeout boss loss history", r.st.sessions.length, 1);
  check("timeout boss loss topic seen as misses", [r.topicSeen, r.topicCorrect], [3, 0]);
  check("timeout boss loss first-steps badge", r.st.badges.includes("first-steps"), true);
  check("timeout boss loss no bonus lines", r.bonusLabels, []);
}

/* 7. Boss win: win bonus, flawless bonus and +30 XP. */
{
  const r = run("boss", answersFor(8, 8), { bossWon: true });
  check("boss win coins", r.st.coins, WELCOME + 8 * 14 + 60 + 40);
  check("boss win xp", r.res.xpEarned, 8 * 16 + 30);
  check("boss win bonuses", [bonus(r.res, "Boss defeated"), bonus(r.res, "Flawless bonus")], [60, 40]);
  check("boss win bossWins", r.st.totals.bossWins, 1);
  check("boss win badge", r.st.badges.includes("boss-slayer"), true);
}

/* 8. Sprint: completion bonus and +20 XP only when all 10 are answered. */
{
  const full = run("sprint", answersFor(10, 8));
  check("sprint full coins", full.st.coins, WELCOME + 80 + 30);
  check("sprint full xp", full.res.xpEarned, 96 + 20);
  const perfect = run("sprint", answersFor(10, 10));
  check("sprint perfect coins", perfect.st.coins, WELCOME + 100 + 30 + 40);
  check("sprint perfect xp", perfect.res.xpEarned, 120 + 20);
  const short = run("sprint", answersFor(6, 6));
  check("sprint short coins (no bonus)", short.st.coins, WELCOME + 60);
  check("sprint short xp (no bonus)", short.res.xpEarned, 72);
  const empty = run("sprint", []);
  check("sprint empty adds nothing", [empty.st.coins, empty.st.xp, empty.st.totals.sessions, empty.st.streak.count], [WELCOME, 0, 0, 0]);
}

/* 9. Blitz: per-correct only; zero answers earns nothing and does not count. */
{
  const zero = run("blitz", []);
  check("blitz empty adds nothing", [zero.st.coins, zero.st.xp, zero.st.totals.sessions, zero.st.streak.count, zero.st.sessions.length], [WELCOME, 0, 0, 0, 0]);
  const some = run("blitz", answersFor(3, 2));
  check("blitz coins", some.st.coins, WELCOME + 2 * 8);
  check("blitz xp", some.res.xpEarned, 2 * 8);
  check("blitz answered counted", [some.st.totals.answered, some.st.totals.sessions, some.day.questions], [3, 1, 3]);
  check("blitz streak", some.st.streak.count, 1);
}

/* 10. Smart Practice meta never overwrites lastTopic as a single topic. */
{
  const r = run("sprint", answersFor(10, 5), { meta: Object.assign({}, meta, { smart: true, key: null, name: "Smart Practice" }) });
  check("smart practice keeps lastTopic empty", r.st.lastTopic, null);
  check("smart practice still scores", [r.st.coins, r.res.xpEarned], [WELCOME + 50 + 30, 60 + 20]);
}

if (failures) {
  console.error(`\n${failures} scoring check(s) failed.`);
  process.exit(1);
}
console.log("\nAll scoring checks passed.");
