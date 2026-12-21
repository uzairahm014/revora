#!/usr/bin/env node
/* Validate Revora's question bank. Usage: node scripts/validate-bank.mjs [bank-file.js ...] */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsDir = path.join(root, "assets", "js");
const allFiles = [
  "bank-maths.js",
  "bank-english.js",
  "bank-science.js",
  "bank-history.js",
  "bank-geography.js",
  "bank-computing.js",
  "bank-french.js"
];
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const files = args.length ? args : allFiles;

globalThis.window = globalThis;
function load(file) {
  const full = path.isAbsolute(file) ? file : path.join(jsDir, file);
  if (!fs.existsSync(full)) throw new Error("Missing bank file: " + full);
  vm.runInThisContext(fs.readFileSync(full, "utf8"), { filename: full });
}
load("bank-core.js");
for (const f of files) load(f);

const B = globalThis.RevoraBank;
const stats = B.build();
const errors = [...B.errors];
const expectedTopics = {
  maths: 25, english: 25, science: 26, history: 25, geography: 25, computing: 25, french: 25
};
const subjectMinimums = { maths: 1100, english: 800, science: 900, history: 800, geography: 800, computing: 800, french: 800 };
const yearNames = [7, 8, 9, 10, 11];

for (const sid of B.subjectOrder) {
  const subject = B.subjects[sid];
  const topics = B.topics.filter((t) => t.subject === sid);
  const blank = ["", "undefined", "TBD", "TODO", "lorem ipsum"];
  if (expectedTopics[sid] && topics.length !== expectedTopics[sid]) {
    errors.push(`${sid}: expected ${expectedTopics[sid]} topics, found ${topics.length}`);
  }
  for (const y of yearNames) {
    const count = topics.filter((t) => t.year === y).length;
    if (count === 0) errors.push(`${sid}: no topics in Year ${y}`);
  }
  const seenIds = new Set();
  for (const t of topics) {
    if (seenIds.has(t.id)) errors.push(`${sid}: duplicate topic id ${t.id}`);
    seenIds.add(t.id);
    if (t.count < 26) errors.push(`${t.key}: only ${t.count} questions (need at least 26)`);
    if (!t.blurb) errors.push(`${t.key}: missing blurb`);
    const hasFactsAuto = t.questions.filter((q) => q.source === "facts").length;
    if (hasFactsAuto < 16) errors.push(`${t.key}: needs at least 10 fact pairs (8+ unique facts)`);
    for (const q of t.questions) {
      if (!q.q || !q.why) errors.push(`${t.key}/${q.id}: empty question or explanation`);
      for (const bad of blank) {
        if (q.q.toLowerCase().includes(bad) && bad !== "") errors.push(`${t.key}/${q.id}: placeholder text in question`);
        if (q.why.toLowerCase().includes(bad) && bad !== "") errors.push(`${t.key}/${q.id}: placeholder text in explanation`);
      }
      if (q.type === "mcq") {
        const uniq = new Set(q.options.map((o) => B.normalizeText(o)));
        if (q.options.length !== 4) errors.push(`${t.key}/${q.id}: MCQ has ${q.options.length} options`);
        if (uniq.size !== 4) errors.push(`${t.key}/${q.id}: duplicate MCQ options`);
        if (!(q.correct >= 0 && q.correct < q.options.length)) errors.push(`${t.key}/${q.id}: bad correct index`);
        if (q.options.some((o) => !String(o).trim() || ["undefined", "NaN", "null"].includes(String(o)))) {
          errors.push(`${t.key}/${q.id}: bad option text`);
        }
      } else if (q.type === "input") {
        if (!q.answer) errors.push(`${t.key}/${q.id}: missing answer`);
        if (!Array.isArray(q.accept) || !q.accept.length) errors.push(`${t.key}/${q.id}: missing accept list`);
        if (q.numeric && !Number.isFinite(Number(q.answer))) errors.push(`${t.key}/${q.id}: numeric answer is not a number`);
      } else {
        errors.push(`${t.key}/${q.id}: unknown type ${q.type}`);
      }
    }
  }
  if (subjectMinimums[sid] && stats.bySubject[sid] < subjectMinimums[sid]) {
    errors.push(`${sid}: ${stats.bySubject[sid]} questions (target at least ${subjectMinimums[sid]})`);
  }
  console.log(`\n${subject.name} (${sid}): ${stats.bySubject[sid] || 0} questions across ${topics.length} topics`);
  for (const y of yearNames) {
    const yt = topics.filter((t) => t.year === y);
    if (!yt.length) continue;
    console.log(`  Year ${y}: ` + yt.map((t) => `${t.id}=${t.count}`).join(", "));
  }
}

console.log(`\nTOTAL: ${stats.totalQuestions} questions, ${stats.totalTopics} topics, ${stats.totalSubjects} subjects`);
console.log("By year: " + yearNames.map((y) => `Y${y}=${stats.byYear[y] || 0}`).join(", "));
if (files.length === allFiles.length && stats.totalQuestions < 6000) {
  errors.push(`Whole bank has ${stats.totalQuestions} questions; target is at least 6000`);
}

if (errors.length) {
  console.error(`\n${errors.length} issue(s):`);
  for (const e of errors.slice(0, 80)) console.error(" - " + e);
  if (errors.length > 80) console.error(` ... and ${errors.length - 80} more`);
  process.exit(1);
}
console.log("\nAll checks passed.");
