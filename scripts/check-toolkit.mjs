#!/usr/bin/env node
/* Check the Revora Study Toolkit logic without a browser. Usage: node scripts/check-toolkit.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsFile = path.join(root, "assets", "js", "toolkit.js");

globalThis.window = globalThis;
const storeMap = new Map();
try {
  globalThis.localStorage = {
    getItem: (k) => (storeMap.has(k) ? storeMap.get(k) : null),
    setItem: (k, v) => { storeMap.set(k, String(v)); },
    removeItem: (k) => { storeMap.delete(k); }
  };
} catch (e) { /* ignore */ }

const reg = { views: {}, actions: {}, nav: [], reset: [], afterRender: [] };
globalThis.RevoraPlus = {
  registerView(route, title, fn) { reg.views[route] = { title, fn }; },
  registerActions(map) { Object.assign(reg.actions, map); },
  registerNav(items) { items.forEach((i) => reg.nav.push(i)); },
  onBoot() {},
  onApply() {},
  onAfterRender(fn) { reg.afterRender.push(fn); },
  onReset(fn) { reg.reset.push(fn); },
  onChrome() {}
};

const code = fs.readFileSync(jsFile, "utf8");
vm.runInThisContext(code, { filename: jsFile });
const T = globalThis.RevoraToolkit && globalThis.RevoraToolkit._test;
if (!T) { console.error("RevoraToolkit did not load"); process.exit(1); }

let failures = 0;
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) { failures += 1; console.error(`FAIL ${name}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`); }
  else console.log(`ok   ${name}`);
}
function approx(name, actual, expected, tol = 1e-9) {
  const ok = typeof actual === "number" && Math.abs(actual - expected) <= tol;
  if (!ok) { failures += 1; console.error(`FAIL ${name}: got ${JSON.stringify(actual)}, expected ~${expected}`); }
  else console.log(`ok   ${name}`);
}
function evalOk(expr, mode, expected, tol = 1e-7) {
  const r = T.evaluateExpression(expr, mode || "DEG");
  approx("calc " + expr + " (" + (mode || "DEG") + ")", r.ok ? r.value : NaN, expected, tol);
}
function evalErr(expr, mode, needle) {
  const r = T.evaluateExpression(expr, mode || "DEG");
  const ok = r.ok === false && typeof r.error === "string" && r.error.toLowerCase().includes(needle.toLowerCase());
  if (!ok) { failures += 1; console.error(`FAIL error for ${JSON.stringify(expr)}: got ${JSON.stringify(r)}, expected error containing ${JSON.stringify(needle)}`); }
  else console.log("ok   calc error " + JSON.stringify(expr));
}

/* ---------- registration + render ---------- */
check("view registered", !!(reg.views.tools && typeof reg.views.tools.fn === "function"), true);
check("view title", reg.views.tools.title, "Study tools");
check("nav registered", reg.nav.map((n) => n.route), ["tools"]);
check("reset hook registered", reg.reset.length >= 1, true);
["tk-tab", "tk-focus-preset", "tk-focus-start", "tk-focus-pause", "tk-focus-reset", "tk-note-new", "tk-note-select", "tk-note-delete", "tk-formula-cat", "tk-element", "tk-conv-cat", "tk-conv-swap", "tk-calc-key", "tk-calc-eval", "tk-calc-angle", "tk-calc-use", "tk-quad-solve"].forEach((a) => {
  check("action " + a, typeof reg.actions[a], "function");
});
const html = reg.views.tools.fn();
["id=\"tk-root\"", "Study toolkit", "Focus", "Notes", "Formulas", "Periodic table", "Converter", "Calculator", "tk-focus-time", "tk-focus-ring"].forEach((needle) => {
  check("render contains " + needle, html.includes(needle), true);
});
check("render tab count", (html.match(/data-action="tk-tab"/g) || []).length, 6);

/* ---------- calculator ---------- */
evalOk("1+2*3", "DEG", 7);
evalOk("(1+2)*3", "DEG", 9);
evalOk("10-4-3", "DEG", 3);
evalOk("10/4", "DEG", 2.5);
evalOk("-2^2", "DEG", -4);
evalOk("(-2)^2", "DEG", 4);
evalOk("2^3^2", "DEG", 512);
evalOk("2^-2", "DEG", 0.25);
evalOk("2(3+4)", "DEG", 14);
evalOk("(1+2)(3+4)", "DEG", 21);
evalOk("2pi", "DEG", Math.PI * 2);
evalOk("3sin(30)", "DEG", 1.5);
evalOk("sin(30)", "DEG", 0.5);
evalOk("cos(60)+tan(45)", "DEG", 1.5);
evalOk("sin(pi/2)", "RAD", 1);
evalOk("asin(1)", "DEG", 90);
evalOk("sqrt(16)+abs(-2)", "DEG", 6);
evalOk("sqrt(2)^2", "DEG", 2);
evalOk("5!", "DEG", 120);
evalOk("0!", "DEG", 1);
evalOk("3!+2", "DEG", 8);
evalOk("ln(e)", "DEG", 1);
evalOk("log(1000)", "DEG", 3);
evalOk("cbrt(27)", "DEG", 3);
evalOk("1e3+1", "DEG", 1001);
evalOk("2.5e-1*4", "DEG", 1);
evalOk("round(2.6)+floor(2.9)+ceil(2.1)", "DEG", 8);
evalErr("1/0", "DEG", "divide");
evalErr("0/0", "DEG", "divide");
evalErr("sqrt(-4)", "DEG", "square root");
evalErr("tan(90)", "DEG", "undefined");
evalErr("log(0)", "DEG", "positive");
evalErr("ln(-1)", "DEG", "positive");
evalErr("asin(2)", "DEG", "−1");
evalErr("2+", "DEG", "check");
evalErr("", "DEG", "type an expression");
evalErr("foo(2)", "DEG", "unknown name");
evalErr("3..2", "DEG", "check");
evalErr("2 + )", "DEG", "check");
evalErr("5.5!", "DEG", "whole number");
evalErr("(-1)^0.5", "DEG", "power");

/* ---------- number formatting ---------- */
check("format 0.1+0.2", T.formatNumber(0.1 + 0.2), "0.3");
check("format zero", T.formatNumber(-0), "0");
check("format NaN", T.formatNumber(NaN), "");
check("format big", T.formatNumber(1.5e15), "1.5e15");
check("format small", T.formatNumber(0.0000002), "2e-7");
check("format 2.54", T.formatNumber(2.5400000000000005), "2.54");
check("format integer", T.formatNumber(123457000), "123457000");

/* ---------- quadratic solver ---------- */
{
  const r = T.solveQuadratic(1, -5, 6);
  check("quad two roots ok", [r.ok, r.kind, r.roots.length], [true, "two", 2]);
  approx("quad root 1", r.roots[0], 3);
  approx("quad root 2", r.roots[1], 2);
  check("quad D", r.discriminant, 1);
  check("quad steps", r.steps.length >= 5 && r.steps.some((s) => s.includes("Discriminant")) && r.steps.some((s) => s.includes("√1 = 1")), true);
  check("quad step mentions roots", r.steps[r.steps.length - 1].includes("x₁ = 3") && r.steps[r.steps.length - 1].includes("x₂ = 2"), true);
}
{
  const r = T.solveQuadratic(1, 2, 1);
  check("quad repeated", [r.ok, r.kind, r.roots.length], [true, "one", 1]);
  approx("quad repeated root", r.roots[0], -1);
}
{
  const r = T.solveQuadratic(1, 0, 1);
  check("quad no real roots", [r.ok, r.kind, r.roots.length], [true, "none", 0]);
  check("quad negative D message", r.steps.some((s) => s.includes("no real roots")), true);
}
{
  const r = T.solveQuadratic(1, 0, -4);
  check("quad surd roots", [r.ok, r.kind], [true, "two"]);
  approx("quad surd root +", r.roots[0], 2);
  approx("quad surd root -", r.roots[1], -2);
  check("quad perfect square line", r.steps.some((s) => s.includes("√16 = 4")), true);
  const r2 = T.solveQuadratic(1, -2, -1);
  approx("quad irrational root +", r2.roots[0], 1 + Math.sqrt(2));
  approx("quad irrational root -", r2.roots[1], 1 - Math.sqrt(2));
}
{
  const r = T.solveQuadratic(0, 2, -4);
  check("quad linear", [r.ok, r.kind, r.roots.length], [true, "linear", 1]);
  approx("quad linear root", r.roots[0], 2);
  check("quad a=b=0 no solution", T.solveQuadratic(0, 0, 5).ok, false);
  check("quad a=b=c=0 all", T.solveQuadratic(0, 0, 0).kind, "all");
  check("quad invalid text", T.solveQuadratic("x", 1, 1).ok, false);
  check("quad empty", T.solveQuadratic("", 1, 1).ok, false);
  const neg = T.solveQuadratic(-1, 0, 4);
  approx("quad negative a root +", neg.roots[0], -2);
  approx("quad negative a root -", neg.roots[1], 2);
  approx("quad decimal", T.solveQuadratic(2, -7, 3).roots.slice().sort((a, b) => a - b)[0], 0.5);
  approx("quad decimal 2", T.solveQuadratic(2, -7, 3).roots.slice().sort((a, b) => a - b)[1], 3);
}

/* ---------- converter ---------- */
approx("conv 1 km to m", T.convert("length", 1, "km", "m"), 1000);
approx("conv 1 in to cm", T.convert("length", 1, "in", "cm"), 2.54);
approx("conv 1 mi to km", T.convert("length", 1, "mi", "km"), 1.609344);
approx("conv 36 kmh to ms", T.convert("speed", 36, "kmh", "ms"), 10);
approx("conv 1 kg to g", T.convert("mass", 1, "kg", "g"), 1000);
approx("conv 1 lb to g", T.convert("mass", 1, "lb", "g"), 453.59237);
approx("conv 1 l to ml", T.convert("volume", 1, "l", "ml"), 1000);
approx("conv 1 gal to l", T.convert("volume", 1, "gal", "l"), 4.54609);
approx("conv 1 ha to m2", T.convert("area", 1, "ha", "m2"), 10000);
approx("conv 1 acre to m2", T.convert("area", 1, "ac", "m2"), 4046.8564224);
approx("conv 1 kB to B", T.convert("data", 1, "kB", "B"), 1000);
approx("conv 1 KiB to B", T.convert("data", 1, "KiB", "B"), 1024);
approx("conv 1 GiB to MiB", T.convert("data", 1, "GiB", "MiB"), 1024);
approx("conv 1 GB to bit", T.convert("data", 1, "GB", "bit"), 8e9);
approx("conv 1 h to s", T.convert("time", 1, "h", "s"), 3600);
approx("conv 1 day to min", T.convert("time", 1, "day", "min"), 1440);
approx("conv 0 C to F", T.convert("temperature", 0, "C", "F"), 32);
approx("conv 100 C to F", T.convert("temperature", 100, "C", "F"), 212);
approx("conv 100 C to K", T.convert("temperature", 100, "C", "K"), 373.15);
approx("conv 32 F to C", T.convert("temperature", 32, "F", "C"), 0);
approx("conv 0 K to C", T.convert("temperature", 0, "K", "C"), -273.15);
approx("conv 212 F to K", T.convert("temperature", 212, "F", "K"), 373.15);
approx("conv round trip", T.convert("length", T.convert("length", 7, "m", "ft"), "ft", "m"), 7, 1e-9);
check("conv empty value", Number.isNaN(T.convert("length", "", "m", "km")), true);
check("conv bad unit", Number.isNaN(T.convert("length", 1, "m", "zz")), true);
check("conv bad category", Number.isNaN(T.convert("nope", 1, "m", "km")), true);
check("conv categories", T.CONV_ORDER.length, 8);
check("conv length unit count", T.CONV.length.units.length, 8);

/* ---------- periodic table ---------- */
check("elements length", T.ELEMENTS.length, 118);
check("element Z sequence", T.ELEMENTS.every((e, i) => e.z === i + 1), true);
check("element symbols unique", new Set(T.ELEMENTS.map((e) => e.symbol)).size, 118);
check("element names unique", new Set(T.ELEMENTS.map((e) => e.name)).size, 118);
check("element categories valid", T.ELEMENTS.every((e) => !!T.CATEGORY_META[e.cat]), true);
const expectedMasses = { H: 1.008, He: 4.0026, C: 12.011, N: 14.007, O: 15.999, Na: 22.99, Cl: 35.45, Fe: 55.845, Cu: 63.546, Au: 196.97, U: 238.03 };
Object.keys(expectedMasses).forEach((sym) => {
  const e = T.ELEMENTS.find((x) => x.symbol === sym);
  check("mass " + sym, e ? e.mass : null, expectedMasses[sym]);
});
check("element 118 name", T.ELEMENTS[117].name, "Oganesson");
check("element 79 name", T.ELEMENTS[78].name, "Gold");
check("lanthanides count", T.ELEMENTS.filter((e) => e.cat === "lanthanide").length, 15);
check("actinides count", T.ELEMENTS.filter((e) => e.cat === "actinide").length, 15);
check("main group elements positioned", T.ELEMENTS.every((e) => e.cat === "lanthanide" || e.cat === "actinide" ? e.group === 0 : (e.group >= 1 && e.group <= 18 && e.period >= 1 && e.period <= 7)), true);
check("f-block rows", T.ELEMENTS.filter((e) => e.cat === "lanthanide" || e.cat === "actinide").every((e) => (e.cat === "lanthanide" ? e.period === 6 : e.period === 7)), true);
check("H position", [T.ELEMENTS[0].group, T.ELEMENTS[0].period], [1, 1]);
check("He position", [T.ELEMENTS[1].group, T.ELEMENTS[1].period], [18, 1]);
check("Fe position", [T.ELEMENTS[25].group, T.ELEMENTS[25].period], [8, 4]);
check("Og position", [T.ELEMENTS[117].group, T.ELEMENTS[117].period], [18, 7]);

/* ---------- formulas ---------- */
check("formula count at least 40", T.FORMULAS.length >= 40, true);
check("formula categories", T.FORMULA_CATS.map((c) => c.id), ["all", "maths", "physics", "chemistry"]);
check("formulas complete", T.FORMULAS.every((f) => f.cat && ["maths", "physics", "chemistry"].includes(f.cat) && f.name && f.formula && f.vars && f.note), true);
check("formula names unique", new Set(T.FORMULAS.map((f) => f.name)).size, T.FORMULAS.length);
const qf = T.FORMULAS.find((f) => f.name === "Quadratic formula");
check("quadratic formula present", !!qf && qf.formula.includes("√(b² − 4ac)"), true);
const ohms = T.FORMULAS.find((f) => f.name === "Ohm's law");
check("ohm's law present", !!ohms && ohms.formula === "V = I R", true);
const moles = T.FORMULAS.find((f) => f.name === "Amount of substance (moles)");
check("moles formula present", !!moles && moles.formula === "n = m / Mr", true);

/* ---------- store: notes + focus ---------- */
{
  const s = T.sanitizeStore({
    notes: [
      { id: "a", title: "x".repeat(120), body: "y".repeat(40000), subjectId: "maths", updatedAt: 123 },
      null, "junk",
      { id: "b", title: "Kept", body: "Hello world", updatedAt: 456 }
    ],
    focus: {
      "2026-01-02": { minutes: -5, sessions: 2.4 },
      "2026-01-03": { minutes: 25.6, sessions: -1 },
      "bad-key": { minutes: 10, sessions: 1 }
    }
  });
  check("store notes count", s.notes.length, 2);
  check("store title clamped", s.notes[0].title.length, 80);
  check("store body clamped", s.notes[0].body.length, 30000);
  check("store focus clamped", s.focus["2026-01-02"], { minutes: 0, sessions: 2 });
  check("store focus rounded", s.focus["2026-01-03"], { minutes: 26, sessions: 0 });
  check("store invalid day dropped", s.focus["bad-key"], undefined);
  check("sanitize non-object", T.sanitizeStore(null), T.defaultStore());
}
check("word count", [T.wordCount(""), T.wordCount("one two  three"), T.wordCount("  hello ")], [0, 3, 1]);
{
  T.resetStore();
  check("focus starts empty", T.todayFocus(), { minutes: 0, sessions: 0 });
  T.recordFocus(25);
  T.recordFocus(15);
  check("focus recorded", T.todayFocus(), { minutes: 40, sessions: 2 });
  const week = T.weekFocus();
  check("week length", week.length, 7);
  check("week last is today", [week[6].today, week[6].minutes, week[0].today], [true, 40, false]);
  check("week day keys consecutive", week.every((w, i) => i === 0 || T.addDaysKey(week[i - 1].key, 1) === w.key), true);
  T.resetStore();
  check("focus cleared on reset", T.todayFocus(), { minutes: 0, sessions: 0 });
  check("preset classic", T.presetById("classic").focus, 25);
  check("preset unknown falls back", T.presetById("nope").id, "classic");
  check("tabs", T.TABS.map((t) => t.id), ["focus", "notes", "formulas", "periodic", "converter", "calculator"]);
}

if (failures) {
  console.error(`\n${failures} toolkit check(s) failed.`);
  process.exit(1);
}
console.log("\nAll toolkit checks passed.");
