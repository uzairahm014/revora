/* Revora question-bank core: registry, deterministic generators and builder. */
(function () {
  "use strict";

  const GLOBAL = typeof window !== "undefined" ? window : globalThis;
  const YEARS = [7, 8, 9, 10, 11];
  const DIFFS = ["foundation", "core", "stretch"];

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function normalizeText(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .replace(/[“”„«»"'’‘]/g, "")
      .replace(/[–—−]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function makeRng(seedString) {
    const next = mulberry32(hashString(String(seedString)));
    const rng = {
      next,
      chance(p) {
        return next() < p;
      },
      int(min, max) {
        return Math.floor(next() * (max - min + 1)) + min;
      },
      pick(list) {
        return list[Math.floor(next() * list.length)];
      },
      shuffle(list) {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          const tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
        }
        return arr;
      },
      sample(list, count) {
        return rng.shuffle(list).slice(0, count);
      }
    };
    return rng;
  }

  /* Helpers used inside numeric / procedural generators. Each returns a raw question. */
  const Helpers = {
    mcq(q, correct, wrongs, why, opts) {
      const o = typeof opts === "string" ? { diff: opts } : (opts || {});
      return {
        kind: "mcq",
        q: String(q),
        correct: String(correct),
        wrongs: (wrongs || []).map(String),
        why: String(why || ""),
        diff: DIFFS.includes(o.diff) ? o.diff : "core"
      };
    },
    input(q, answer, why, opts) {
      const o = opts || {};
      const accepted = [answer].concat(o.accept || []).map(function (v) { return String(v); });
      const numeric = o.numeric != null
        ? !!o.numeric
        : (typeof answer === "number" || (String(answer).trim() !== "" && Number.isFinite(Number(answer))));
      return {
        kind: "input",
        q: String(q),
        answer: String(answer),
        accept: accepted,
        numeric,
        tolerance: o.tolerance != null ? Number(o.tolerance) : 0.0001,
        why: String(why || ""),
        diff: DIFFS.includes(o.diff) ? o.diff : "core"
      };
    },
    round(value, dp) {
      const f = Math.pow(10, dp == null ? 2 : dp);
      return Math.round((Number(value) + Number.EPSILON) * f) / f;
    },
    gcd(a, b) {
      a = Math.abs(a); b = Math.abs(b);
      while (b) { const t = b; b = a % b; a = t; }
      return a;
    },
    lcm(a, b) {
      return Math.abs(a * b) / Helpers.gcd(a, b);
    },
    simplifyFraction(n, d) {
      const g = Helpers.gcd(n, d) || 1;
      return [n / g, d / g];
    }
  };

  const Bank = {
    years: YEARS.slice(),
    diffs: DIFFS.slice(),
    subjects: {},
    subjectOrder: [],
    generators: {},
    topics: [],
    topicsByKey: {},
    topicsByYearSubject: {},
    allQuestions: [],
    errors: [],
    built: false,
    helpers: Helpers,
    makeRng: makeRng,
    normalizeText: normalizeText,
    registerSubject(def) {
      if (!def || !def.id) throw new Error("registerSubject needs an id");
      if (!this.subjects[def.id]) this.subjectOrder.push(def.id);
      this.subjects[def.id] = def;
    },
    registerGenerator(name, fn) {
      this.generators[name] = fn;
    },
    reset() {
      this.subjects = {};
      this.subjectOrder = [];
      this.generators = {};
      this.topics = [];
      this.topicsByKey = {};
      this.topicsByYearSubject = {};
      this.allQuestions = [];
      this.errors = [];
      this.built = false;
    },
    /* Build final question objects from facts, authored extras and generators. */
    build() {
      this.topics = [];
      this.topicsByKey = {};
      this.topicsByYearSubject = {};
      this.allQuestions = [];
      this.errors = [];
      const self = this;

      this.subjectOrder.forEach(function (subjectId) {
        const subject = self.subjects[subjectId];
        if (!subject || !Array.isArray(subject.topics)) {
          self.errors.push("Subject " + subjectId + " has no topics");
          return;
        }
        const sorted = subject.topics
          .map(function (t, index) { return { t: t, index: index }; })
          .sort(function (a, b) {
            return (a.t.year - b.t.year) || (a.index - b.index);
          })
          .map(function (x) { return x.t; });

        sorted.forEach(function (topic) {
          const year = Number(topic.year);
          const key = subjectId + ":" + year + ":" + topic.id;
          if (!topic.id || !topic.name || !YEARS.includes(year)) {
            self.errors.push("Bad topic metadata in " + subjectId + ": " + JSON.stringify({ id: topic.id, year: topic.year }));
            return;
          }
          if (self.topicsByKey[key]) {
            self.errors.push("Duplicate topic key: " + key);
            return;
          }

          const baseSeed = subjectId + "|" + year + "|" + topic.id;
          const factRng = makeRng(baseSeed + "|facts");
          const extraRng = makeRng(baseSeed + "|extras");
          const raw = [];
          const facts = Array.isArray(topic.facts) ? topic.facts : [];

          /* Every fact pair creates two retrieval questions, in both directions. */
          facts.forEach(function (pair, idx) {
            if (!Array.isArray(pair) || pair.length < 2) return;
            const term = String(pair[0]);
            const detail = String(pair[1]);
            const otherDetails = facts
              .filter(function (_, j) { return j !== idx; })
              .map(function (p) { return String(p[1]); })
              .filter(function (d) { return normalizeText(d) !== normalizeText(detail); });
            const otherTerms = facts
              .filter(function (_, j) { return j !== idx; })
              .map(function (p) { return String(p[0]); })
              .filter(function (t) { return normalizeText(t) !== normalizeText(term); });

            const fwdTemplates = [
              "Which option best matches “" + term + "”?",
              "What does “" + term + "” refer to?",
              "Which description fits “" + term + "”?"
            ];
            const revTemplates = [
              "Which term matches this description? “" + detail + "”",
              "What is being described here? “" + detail + "”",
              "Which key term or fact fits? “" + detail + "”"
            ];
            if (otherDetails.length >= 3) {
              raw.push({
                kind: "mcq",
                q: factRng.pick(fwdTemplates),
                correct: detail,
                wrongs: factRng.sample(otherDetails, 3),
                why: term + " — " + detail,
                diff: idx % 5 === 4 ? "stretch" : (idx % 2 === 0 ? "foundation" : "core"),
                source: "facts"
              });
            }
            if (otherTerms.length >= 3) {
              raw.push({
                kind: "mcq",
                q: factRng.pick(revTemplates),
                correct: term,
                wrongs: factRng.sample(otherTerms, 3),
                why: detail + " — " + term,
                diff: idx % 4 === 3 ? "stretch" : "core",
                source: "facts"
              });
            }
          });

          /* Authored multiple-choice extras: [question, correct, [3 wrongs], why, diff]. */
          (Array.isArray(topic.extras) ? topic.extras : []).forEach(function (ex) {
            if (!Array.isArray(ex) || ex.length < 4) {
              self.errors.push("Bad extra in " + key);
              return;
            }
            raw.push({
              kind: "mcq",
              q: String(ex[0]),
              correct: String(ex[1]),
              wrongs: Array.isArray(ex[2]) ? ex[2].map(String) : [],
              why: String(ex[3]),
              diff: DIFFS.includes(ex[4]) ? ex[4] : "core",
              source: "authored"
            });
          });

          /* Optional procedural/calculation generator. */
          if (topic.gen) {
            const fn = self.generators[topic.gen];
            if (typeof fn !== "function") {
              self.errors.push("Missing generator " + topic.gen + " for " + key);
            } else {
              try {
                const generated = fn(makeRng(baseSeed + "|gen"), Helpers) || [];
                generated.forEach(function (item) {
                  if (item && typeof item === "object") {
                    if (!item.source) item.source = "generated";
                    raw.push(item);
                  }
                });
              } catch (err) {
                self.errors.push("Generator " + topic.gen + " failed for " + key + ": " + err.message);
              }
            }
          }

          const seen = new Set();
          const questions = [];
          raw.forEach(function (item) {
            let finalQ = null;
            if (item.kind === "mcq") {
              const correct = String(item.correct);
              const wrongs = (item.wrongs || []).map(String);
              const seenOpts = new Set();
              const options = [];
              [correct].concat(wrongs).forEach(function (opt) {
                const n = normalizeText(opt);
                if (!n || seenOpts.has(n)) return;
                seenOpts.add(n);
                options.push(opt);
              });
              if (options.length < 4) {
                self.errors.push("MCQ needs 4 unique options in " + key + ": " + item.q);
                return;
              }
              const four = options.slice(0, 4);
              const shuffled = extraRng.shuffle(four);
              finalQ = {
                type: "mcq",
                q: String(item.q),
                options: shuffled,
                correct: shuffled.indexOf(correct),
                why: String(item.why || ""),
                diff: DIFFS.includes(item.diff) ? item.diff : "core",
                source: item.source || "authored"
              };
            } else if (item.kind === "input") {
              const accept = [];
              const seenAcc = new Set();
              [item.answer].concat(item.accept || []).map(String).forEach(function (a) {
                const n = normalizeText(a);
                if (!n || seenAcc.has(n)) return;
                seenAcc.add(n);
                accept.push(a);
              });
              finalQ = {
                type: "input",
                q: String(item.q),
                answer: String(item.answer),
                accept: accept,
                numeric: !!item.numeric,
                tolerance: item.tolerance != null ? Number(item.tolerance) : 0.0001,
                why: String(item.why || ""),
                diff: DIFFS.includes(item.diff) ? item.diff : "core",
                source: item.source || "generated"
              };
            } else {
              return;
            }

            const nq = normalizeText(finalQ.q);
            if (!nq || seen.has(nq)) return;
            if (!finalQ.why) self.errors.push("Empty explanation in " + key + ": " + finalQ.q);
            seen.add(nq);
            const n = questions.length;
            finalQ.id = subjectId + "-y" + year + "-" + topic.id + "-" + String(n + 1).padStart(3, "0");
            finalQ.subject = subjectId;
            finalQ.subjectName = subject.name;
            finalQ.year = year;
            finalQ.topicId = topic.id;
            finalQ.topicName = topic.name;
            finalQ.unit = topic.unit || subject.name;
            questions.push(finalQ);
          });

          const diffCounts = { foundation: 0, core: 0, stretch: 0 };
          const typeCounts = { mcq: 0, input: 0 };
          questions.forEach(function (q) {
            diffCounts[q.diff]++;
            typeCounts[q.type]++;
          });

          const meta = {
            key: key,
            id: topic.id,
            subject: subjectId,
            subjectName: subject.name,
            year: year,
            name: topic.name,
            unit: topic.unit || subject.name,
            blurb: topic.blurb || "",
            count: questions.length,
            diffCounts: diffCounts,
            typeCounts: typeCounts,
            questions: questions
          };
          self.topics.push(meta);
          self.topicsByKey[key] = meta;
          const ysKey = year + ":" + subjectId;
          if (!self.topicsByYearSubject[ysKey]) self.topicsByYearSubject[ysKey] = [];
          self.topicsByYearSubject[ysKey].push(meta);
        });
      });

      this.topics.forEach(function (t) {
        for (let i = 0; i < t.questions.length; i++) self.allQuestions.push(t.questions[i]);
      });
      this.built = true;

      const bySubject = {};
      const byYear = {};
      this.subjectOrder.forEach(function (id) { bySubject[id] = 0; });
      YEARS.forEach(function (y) { byYear[y] = 0; });
      this.allQuestions.forEach(function (q) {
        bySubject[q.subject] = (bySubject[q.subject] || 0) + 1;
        byYear[q.year] = (byYear[q.year] || 0) + 1;
      });
      this.stats = {
        totalQuestions: this.allQuestions.length,
        totalTopics: this.topics.length,
        totalSubjects: this.subjectOrder.length,
        bySubject: bySubject,
        byYear: byYear
      };
      return this.stats;
    },
    getTopics(year, subjectId) {
      return this.topicsByYearSubject[year + ":" + subjectId] || [];
    },
    getTopic(year, subjectId, topicId) {
      return this.topicsByKey[subjectId + ":" + year + ":" + topicId] || null;
    },
    getQuestions(year, subjectId, topicId) {
      const t = this.getTopic(year, subjectId, topicId);
      return t ? t.questions : [];
    },
    searchTopics(query) {
      const q = normalizeText(query);
      if (!q) return [];
      return this.topics.filter(function (t) {
        return normalizeText(t.name + " " + t.unit + " " + t.subjectName + " year " + t.year).includes(q);
      }).slice(0, 12);
    }
  };

  GLOBAL.RevoraBank = Bank;
})();
