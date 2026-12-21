/* Revora — Computer Science bank, Year 7–11 (England-style KS3 / GCSE).
   Contains curated facts, authored exam-style questions and worked generators. */
(function () {
  "use strict";
  const RB = window.RevoraBank;

  function bin(n, bits) { return n.toString(2).padStart(bits, "0"); }
  function range(a, b) { const out = []; for (let i = a; i <= b; i++) out.push(i); return out; }
  function noSpace(s) { return String(s).replace(/\s*,\s*/g, ","); }

  RB.registerGenerator("cs-clock-cycles", function (rng, H) {
    const speeds = rng.shuffle([2.0, 2.4, 2.5, 2.8, 3.0, 3.2, 3.5, 4.0]).slice(0, 8);
    const times = [2, 4, 5, 10, 20];
    return speeds.map(function (g, i) {
      const ms = times[i % times.length];
      const ans = H.round(g * ms * 1000, 3);
      return H.input(
        "A CPU has a clock speed of " + g + " GHz. How many million clock cycles does it complete in " + ms + " ms? (1 GHz = 1,000,000,000 cycles per second)",
        ans,
        "Cycles per second = " + g + " × 10^9. Time = " + ms + " ÷ 1000 = " + ms / 1000 + " s. Cycles = " + g + " × 10^9 × " + (ms / 1000) + " = " + ans + " million.",
        { diff: i < 3 ? "foundation" : "core" }
      );
    });
  });

  RB.registerGenerator("cs-denary-binary", function (rng, H) {
    const out = [];
    rng.sample(range(11, 255), 6).forEach(function (n) {
      const b = bin(n, 8);
      out.push(H.input(
        "Convert denary " + n + " to an 8-bit binary number.",
        b,
        n + " = " + b + " in binary. Use the place values 128, 64, 32, 16, 8, 4, 2, 1.",
        { accept: [b.replace(/^0+/, "") || "0"], diff: "foundation" }
      ));
    });
    rng.sample(range(11, 255), 6).forEach(function (n) {
      const b = bin(n, 8);
      out.push(H.input(
        "Convert the binary number " + b + " to denary.",
        n,
        b + " = 128×" + b[0] + " + 64×" + b[1] + " + 32×" + b[2] + " + 16×" + b[3] + " + 8×" + b[4] + " + 4×" + b[5] + " + 2×" + b[6] + " + 1×" + b[7] + " = " + n + ".",
        { diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("cs-binary-hex", function (rng, H) {
    const out = [];
    rng.sample(range(16, 255), 6).forEach(function (v) {
      const b = bin(v, 8);
      const hex = v.toString(16).toUpperCase();
      out.push(H.input(
        "Convert the 8-bit binary number " + b + " to hexadecimal.",
        hex,
        "Split into nibbles: " + b.slice(0, 4) + " = " + parseInt(b.slice(0, 4), 2).toString(16).toUpperCase() + " and " + b.slice(4) + " = " + parseInt(b.slice(4), 2).toString(16).toUpperCase() + ". Together they give " + hex + ".",
        { accept: [hex, "0x" + hex], diff: "core" }
      ));
    });
    rng.sample(range(16, 255), 6).forEach(function (v) {
      const hex = v.toString(16).toUpperCase();
      const b = bin(v, 8);
      out.push(H.input(
        "Convert hexadecimal " + hex + " to an 8-bit binary number.",
        b,
        hex + " = " + v + " in denary. In 8-bit binary that is " + b + ".",
        { accept: [b.replace(/^0+/, "")], diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("cs-binary-addition", function (rng, H) {
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 8 && guard++ < 400) {
      const a = rng.int(12, 110);
      const b = rng.int(12, 110);
      if (a + b > 255) continue;
      const key = a + "+" + b;
      if (seen.has(key)) continue;
      seen.add(key);
      const sum = a + b;
      out.push(H.input(
        "Add the binary numbers " + bin(a, 8) + " + " + bin(b, 8) + ". Give the answer as an 8-bit binary number.",
        bin(sum, 8),
        bin(a, 8) + " = " + a + " and " + bin(b, 8) + " = " + b + ". " + a + " + " + b + " = " + sum + ", which is " + bin(sum, 8) + " in 8-bit binary.",
        { accept: [bin(sum, 8).replace(/^0+/, "")], diff: "core" }
      ));
    }
    return out;
  });

  RB.registerGenerator("cs-file-size", function (rng, H) {
    const out = [];
    const mb = rng.sample([2, 2.5, 3, 4, 5, 6], 4);
    const kb = rng.sample([1.5, 2, 2.5, 3, 4], 2);
    const gb = rng.sample([1.5, 2, 2.5, 4, 5], 2);
    out.push(H.input("A file is " + mb[0] + " MB. How many KB is that using 1 MB = 1000 KB?", mb[0] * 1000, mb[0] + " MB × 1000 KB/MB = " + mb[0] * 1000 + " KB.", { diff: "foundation" }));
    out.push(H.input("A file is " + mb[1] + " MB. How many KB is that using 1 MB = 1000 KB?", mb[1] * 1000, mb[1] + " MB × 1000 KB/MB = " + mb[1] * 1000 + " KB.", { diff: "foundation" }));
    out.push(H.input("A photo is " + kb[0] + " KB. How many bytes is that using 1 KB = 1000 bytes?", kb[0] * 1000, kb[0] + " KB × 1000 bytes/KB = " + kb[0] * 1000 + " bytes.", { diff: "foundation" }));
    out.push(H.input("A photo is " + kb[1] + " KB. How many bytes is that using 1 KB = 1000 bytes?", kb[1] * 1000, kb[1] + " KB × 1000 bytes/KB = " + kb[1] * 1000 + " bytes.", { diff: "foundation" }));
    out.push(H.input("A download is " + gb[0] + " GB. How many MB is that using 1 GB = 1000 MB?", gb[0] * 1000, gb[0] + " GB × 1000 MB/GB = " + gb[0] * 1000 + " MB.", { diff: "core" }));
    out.push(H.input("A download is " + gb[1] + " GB. How many MB is that using 1 GB = 1000 MB?", gb[1] * 1000, gb[1] + " GB × 1000 MB/GB = " + gb[1] * 1000 + " MB.", { diff: "core" }));
    out.push(H.input("A file is 250 bytes. How many bits is that?", 250 * 8, "1 byte = 8 bits, so 250 × 8 = 2000 bits.", { diff: "foundation" }));
    out.push(H.input("A file is 1200 bytes. How many bits is that?", 1200 * 8, "1 byte = 8 bits, so 1200 × 8 = 9600 bits.", { diff: "core" }));
    out.push(H.input("A file is " + mb[2] + " MB. How many bits is that using 1 MB = 1000 KB, 1 KB = 1000 bytes and 1 byte = 8 bits?", mb[2] * 8000000, mb[2] + " MB = " + mb[2] * 1000000 + " bytes = " + mb[2] * 8000000 + " bits.", { diff: "stretch" }));
    const plan = rng.pick([2, 4, 5, 6]);
    const days = (plan === 2 || plan === 6) ? 4 : 5;
    out.push(H.input("A mobile plan gives " + plan + " GB of data, shared equally over " + days + " days. How many MB is available per day using 1 GB = 1000 MB?", plan * 1000 / days, plan + " GB = " + plan * 1000 + " MB. Divide by " + days + " days = " + plan * 1000 / days + " MB per day.", { diff: "stretch" }));
    out.push(H.input("A " + mb[3] + " MB file is split into 4 equal parts. How many KB is each part using 1 MB = 1000 KB?", mb[3] * 250, mb[3] + " MB = " + mb[3] * 1000 + " KB. Dividing by 4 gives " + mb[3] * 250 + " KB.", { diff: "core" }));
    return out;
  });

  RB.registerGenerator("cs-parity", function (rng, H) {
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 8 && guard++ < 300) {
      const n = rng.int(9, 127);
      if (seen.has(n)) continue;
      seen.add(n);
      const data = bin(n, 7);
      const ones = data.split("").filter(function (c) { return c === "1"; }).length;
      const p = ones % 2 === 0 ? "0" : "1";
      out.push(H.input(
        "Add an even parity bit at the end of the 7-bit data " + data + ". Give the complete 8-bit result.",
        data + p,
        data + " contains " + ones + " ones (" + (ones % 2 === 0 ? "even" : "odd") + "). To make the total number of ones even, the parity bit must be " + p + ", giving " + data + p + ".",
        { diff: "core" }
      ));
    }
    return out;
  });

  RB.registerGenerator("cs-boolean-eval", function (rng, H) {
    const specs = [
      { expr: "NOT A", fn: function (a) { return 1 - a; }, use: "a" },
      { expr: "A AND B", fn: function (a, b) { return a & b; }, use: "ab" },
      { expr: "A OR B", fn: function (a, b) { return a | b; }, use: "ab" },
      { expr: "A XOR B", fn: function (a, b) { return a ^ b; }, use: "ab" },
      { expr: "(A AND B) OR C", fn: function (a, b, c) { return (a & b) | c; }, use: "abc" },
      { expr: "A AND (B OR C)", fn: function (a, b, c) { return a & (b | c); }, use: "abc" },
      { expr: "(A OR B) AND NOT C", fn: function (a, b, c) { return (a | b) & (1 - c); }, use: "abc" },
      { expr: "NOT (A AND B) OR C", fn: function (a, b, c) { return (1 - (a & b)) | c; }, use: "abc" },
      { expr: "(A XOR B) AND C", fn: function (a, b, c) { return (a ^ b) & c; }, use: "abc" },
      { expr: "NOT (A OR B) AND NOT C", fn: function (a, b, c) { return (1 - (a | b)) & (1 - c); }, use: "abc" }
    ];
    return specs.map(function (s, i) {
      const a = rng.int(0, 1);
      const b = rng.int(0, 1);
      const c = rng.int(0, 1);
      let inputs, result;
      if (s.use === "a") { inputs = "A = " + a; result = s.fn(a); }
      else if (s.use === "ab") { inputs = "A = " + a + " and B = " + b; result = s.fn(a, b); }
      else { inputs = "A = " + a + ", B = " + b + " and C = " + c; result = s.fn(a, b, c); }
      return H.input(
        "What is the output (0 or 1) of the Boolean expression " + s.expr + " when " + inputs + "?",
        result,
        "Substitute the inputs: " + inputs + ". Remember NOT flips 0 and 1, AND outputs 1 only when both inputs are 1, OR outputs 1 when at least one input is 1, and XOR outputs 1 when its inputs differ. Evaluating step by step gives " + result + ".",
        { diff: i < 4 ? "foundation" : (i < 8 ? "core" : "stretch") }
      );
    });
  });

  RB.registerGenerator("cs-boolean-gcse", function (rng, H) {
    const specs = [
      { expr: "NOT (A AND B) AND C", fn: function (a, b, c) { return (1 - (a & b)) & c; } },
      { expr: "(A OR B) AND ((NOT B) OR C)", fn: function (a, b, c) { return (a | b) & ((1 - b) | c); } },
      { expr: "(A AND NOT B) OR (B AND C)", fn: function (a, b, c) { return (a & (1 - b)) | (b & c); } },
      { expr: "NOT ((A OR B) AND C)", fn: function (a, b, c) { return 1 - ((a | b) & c); } },
      { expr: "(A XOR B) OR (B XOR C)", fn: function (a, b, c) { return (a ^ b) | (b ^ c); } },
      { expr: "(A AND B) XOR C", fn: function (a, b, c) { return (a & b) ^ c; } },
      { expr: "NOT (A XOR B) AND C", fn: function (a, b, c) { return (1 - (a ^ b)) & c; } },
      { expr: "(A OR C) AND NOT (B AND C)", fn: function (a, b, c) { return (a | c) & (1 - (b & c)); } }
    ];
    const out = [];
    specs.forEach(function (s, i) {
      const a = rng.int(0, 1), b = rng.int(0, 1), c = rng.int(0, 1);
      const result = s.fn(a, b, c);
      out.push(H.input(
        "Evaluate the Boolean expression " + s.expr + " when A = " + a + ", B = " + b + " and C = " + c + ". Give the output as 0 or 1.",
        result,
        "Work from the innermost brackets outwards. NOT flips a value, AND needs both inputs to be 1, OR needs at least one 1, and XOR gives 1 when its inputs differ. With A = " + a + ", B = " + b + " and C = " + c + ", the output is " + result + ".",
        { diff: i < 4 ? "core" : "stretch" }
      ));
    });
    out.push(H.input("How many rows are in a complete truth table for an expression with 3 inputs?", 8, "Each input has 2 possible values, so 3 inputs give 2 × 2 × 2 = 8 rows.", { diff: "foundation" }));
    out.push(H.input("How many rows are in a complete truth table for an expression with 4 inputs?", 16, "Four inputs give 2^4 = 16 possible input combinations, so 16 rows.", { diff: "core" }));
    return out;
  });

  RB.registerGenerator("cs-trace-loops", function (rng, H) {
    const out = [];
    rng.sample([5, 6, 7, 8, 9, 10, 11, 12], 3).forEach(function (n) {
      const ans = n * (n - 1) / 2;
      out.push(H.input(
        "What does this Python program print?\n\ntotal = 0\nfor i in range(1, " + n + "):\n    total = total + i\nprint(total)",
        ans,
        "range(1, " + n + ") gives " + range(1, n - 1).join(", ") + ". Adding them gives " + ans + ".",
        { diff: "core" }
      ));
    });
    rng.sample([3, 4, 5], 2).forEach(function (b) {
      const a = rng.int(2, 9);
      const ans = a + b * b;
      out.push(H.input(
        "What does this Python program print?\n\nx = " + a + "\nfor i in range(" + b + "):\n    x = x + " + b + "\nprint(x)",
        ans,
        "The loop runs " + b + " times and adds " + b + " each time. " + a + " + " + b + " × " + b + " = " + ans + ".",
        { diff: "core" }
      ));
    });
    rng.sample([4, 5, 6, 7], 2).forEach(function (n) {
      const ans = Math.pow(2, n - 1);
      out.push(H.input(
        "What does this Python program print?\n\nresult = 1\nfor i in range(1, " + n + "):\n    result = result * 2\nprint(result)",
        ans,
        "range(1, " + n + ") repeats " + (n - 1) + " times. Starting at 1 and doubling each time gives 2^" + (n - 1) + " = " + ans + ".",
        { diff: "core" }
      ));
    });
    rng.sample([6, 7, 8, 9, 10, 11], 3).forEach(function (n) {
      const m = Math.floor(n / 2);
      const ans = m * (m + 1);
      out.push(H.input(
        "What does this Python program print?\n\ntotal = 0\nfor i in range(1, " + (n + 1) + "):\n    if i % 2 == 0:\n        total = total + i\nprint(total)",
        ans,
        "The loop checks 1 to " + n + " and adds only the even numbers: 2 + 4 + ... + " + (2 * m) + " = " + ans + ".",
        { diff: "stretch" }
      ));
    });
    return out;
  });

  RB.registerGenerator("cs-sql-select", function (rng, H) {
    const table = "The table pupils(name, year, points, club) contains these rows:\nAda | 10 | 82 | Coding\nBen | 9 | 64 | Chess\nCleo | 10 | 75 | Coding\nDev | 11 | 91 | Chess\nEsha | 9 | 58 | Art\nFinn | 10 | 75 | Chess\nGus | 11 | 48 | Coding\nHana | 11 | 88 | Art";
    const specs = [
      { sql: "SELECT COUNT(*) FROM pupils WHERE points >= 80;", a: 3, mode: "num", why: "Three pupils have 80 points or more: Ada (82), Dev (91) and Hana (88)." },
      { sql: "SELECT name FROM pupils WHERE year = 10 AND points > 75;", a: "Ada", mode: "text", why: "Only Ada is in Year 10 with more than 75 points. Cleo and Finn are in Year 10 but have exactly 75." },
      { sql: "SELECT name FROM pupils WHERE club = 'Chess' ORDER BY points DESC;", a: "Dev, Finn, Ben", mode: "text", why: "Chess pupils are Ben (64), Dev (91) and Finn (75). Sorting highest points first gives Dev, Finn, Ben." },
      { sql: "SELECT COUNT(*) FROM pupils WHERE points >= 60 AND points <= 80;", a: 3, mode: "num", why: "Ben (64), Cleo (75) and Finn (75) are between 60 and 80 inclusive. That is 3 rows." },
      { sql: "SELECT name FROM pupils ORDER BY points DESC LIMIT 1;", a: "Dev", mode: "text", why: "Dev has the highest score, 91. LIMIT 1 returns only the first row after sorting." },
      { sql: "SELECT name FROM pupils WHERE name LIKE 'A%';", a: "Ada", mode: "text", why: "LIKE 'A%' matches names that start with A. Only Ada matches." },
      { sql: "SELECT COUNT(*) FROM pupils WHERE points < 60;", a: 2, mode: "num", why: "Esha (58) and Gus (48) have fewer than 60 points, so COUNT(*) returns 2." },
      { sql: "SELECT name FROM pupils WHERE year = 11 AND club = 'Art';", a: "Hana", mode: "text", why: "Hana is the only Year 11 pupil in the Art club." },
      { sql: "SELECT name FROM pupils WHERE points >= 75 AND year <> 11 ORDER BY name ASC;", a: "Ada, Cleo, Finn", mode: "text", why: "Pupils not in Year 11 with at least 75 points are Ada, Cleo and Finn. Alphabetical order is Ada, Cleo, Finn." },
      { sql: "SELECT COUNT(*) FROM pupils WHERE points >= 75;", a: 5, mode: "num", why: "Ada (82), Cleo (75), Dev (91), Finn (75) and Hana (88) qualify, so the count is 5." },
      { sql: "SELECT MAX(points) FROM pupils;", a: 91, mode: "num", why: "MAX returns the largest value in the points column, which is 91 (Dev)." },
      { sql: "SELECT COUNT(*) FROM pupils WHERE year = 9 OR points > 90;", a: 3, mode: "num", why: "Ben and Esha are in Year 9, and Dev has more than 90 points. That gives 3 matching rows." }
    ];
    const picked = rng.shuffle(specs).slice(0, 12);
    return picked.map(function (spec, i) {
      const ask = spec.mode === "num" ? "What single value does this SQL query return?" : "What names does this SQL query return? Give them in the requested order, separated by commas.";
      const opts = { diff: i < 6 ? "foundation" : "core" };
      if (spec.mode === "text") opts.accept = [noSpace(spec.a)];
      return H.input(table + "\n\n" + ask + "\n" + spec.sql, spec.a, spec.why, opts);
    });
  });

  RB.registerGenerator("cs-sql-gcse", function (rng, H) {
    const table = "The table sales(id, rep, region, units, price) contains these rows:\n1 | Ada | North | 4 | 5\n2 | Ben | South | 3 | 8\n3 | Ada | North | 6 | 5\n4 | Cleo | East | 2 | 10\n5 | Ben | South | 5 | 8\n6 | Ada | West | 1 | 12";
    const specs = [
      { sql: "SELECT SUM(units) FROM sales WHERE rep = 'Ada';", a: 11, why: "Ada's rows have 4 + 6 + 1 = 11 units." },
      { sql: "SELECT COUNT(*) FROM sales WHERE price >= 8;", a: 4, why: "Rows 2, 4, 5 and 6 have a price of 8 or more, so the count is 4." },
      { sql: "SELECT AVG(price) FROM sales WHERE region = 'South';", a: 8, why: "The South rows both have price 8. The average is (8 + 8) ÷ 2 = 8." },
      { sql: "SELECT MAX(units * price) FROM sales;", a: 40, why: "The units × price values are 20, 24, 30, 20, 40 and 12. The maximum is 40." },
      { sql: "SELECT rep FROM sales GROUP BY rep ORDER BY SUM(units) DESC LIMIT 1;", a: "Ada", why: "Totals by rep: Ada 11, Ben 8, Cleo 2. Sorting descending puts Ada first." },
      { sql: "SELECT COUNT(DISTINCT rep) FROM sales;", a: 3, why: "The distinct reps are Ada, Ben and Cleo, so the count is 3." },
      { sql: "SELECT SUM(units) FROM sales WHERE price < 10;", a: 18, why: "Rows with price below 10 have 4, 3, 6 and 5 units. Their total is 18." },
      { sql: "SELECT AVG(units) FROM sales WHERE rep = 'Ben';", a: 4, why: "Ben's rows have 3 and 5 units. The average is (3 + 5) ÷ 2 = 4." },
      { sql: "SELECT MIN(price) FROM sales WHERE region = 'North';", a: 5, why: "Both North rows have price 5, so the minimum is 5." },
      { sql: "SELECT SUM(units * price) FROM sales WHERE region = 'South';", a: 64, why: "South rows give 3 × 8 = 24 and 5 × 8 = 40. The sum is 64." },
      { sql: "SELECT COUNT(*) FROM sales WHERE units > 3 AND price <= 8;", a: 3, why: "Row 1 (4 units, price 5), row 3 (6 units, price 5) and row 5 (5 units, price 8) meet both conditions, so the count is 3." },
      { sql: "SELECT rep FROM sales GROUP BY rep HAVING SUM(units) > 9;", a: "Ada", why: "Only Ada has a total above 9 units (11). Ben has 8 and Cleo has 2." }
    ];
    const picked = rng.shuffle(specs).slice(0, 12);
    return picked.map(function (spec, i) {
      const opts = { diff: i < 4 ? "core" : "stretch", numeric: typeof spec.a === "number" };
      return H.input(table + "\n\nWhat does this SQL query return?\n" + spec.sql, spec.a, spec.why, opts);
    });
  });

  RB.registerGenerator("cs-binary-search", function (rng, H) {
    function info(arr, target) {
      let lo = 0, hi = arr.length - 1;
      const checks = [];
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        checks.push(arr[mid]);
        if (arr[mid] === target) return { count: checks.length, checks: checks };
        if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
      }
      return { count: checks.length, checks: checks };
    }
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 6 && guard++ < 400) {
      const arr = rng.sample(range(1, 70), 9).sort(function (a, b) { return a - b; });
      const target = arr[rng.int(0, arr.length - 1)];
      const key = arr.join(",") + "|" + target;
      if (seen.has(key)) continue;
      seen.add(key);
      const r = info(arr, target);
      out.push(H.input(
        "A sorted list is [" + arr.join(", ") + "]. A binary search looks for the target " + target + ". How many comparisons does it make, counting each midpoint checked?",
        r.count,
        "Midpoints checked: " + r.checks.join(", ") + ". The search stops when " + target + " is found, after " + r.count + " comparison(s).",
        { diff: "core" }
      ));
    }
    guard = 0;
    const seenLinear = new Set();
    while (out.length < 10 && guard++ < 400) {
      const arr = rng.sample(range(1, 80), 8);
      const idx = rng.int(3, 7);
      const key = arr.join(",") + "|" + idx;
      if (seenLinear.has(key)) continue;
      seenLinear.add(key);
      const target = arr[idx];
      out.push(H.input(
        "A list is [" + arr.join(", ") + "]. A linear search checks items from the left, one at a time, until it finds " + target + ". How many comparisons does it make?",
        idx + 1,
        target + " is at index " + idx + " (counting from 0), so the search compares " + (idx + 1) + " items including the target.",
        { diff: "foundation" }
      ));
    }
    return out;
  });

  RB.registerGenerator("cs-image-size", function (rng, H) {
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < 10 && guard++ < 500) {
      const w = rng.pick([320, 400, 500, 640, 800, 1024, 1280]);
      const h = rng.pick([240, 300, 400, 480, 600, 720]);
      const d = rng.pick([8, 16, 24, 32]);
      const key = w + "x" + h + "x" + d;
      if (seen.has(key)) continue;
      seen.add(key);
      const bytes = w * h * d / 8;
      out.push(H.input(
        "An uncompressed bitmap is " + w + " pixels wide and " + h + " pixels high, with a colour depth of " + d + " bits per pixel. What is its file size in bytes? Give the number only, without commas.",
        bytes,
        "Total bits = width × height × colour depth = " + w + " × " + h + " × " + d + " = " + (w * h * d) + " bits. Divide by 8 to convert to bytes: " + (w * h * d) + " ÷ 8 = " + bytes + " bytes.",
        { diff: d === 32 ? "stretch" : "core" }
      ));
    }
    return out;
  });

  RB.registerGenerator("cs-python-advanced", function (rng, H) {
    const lists = [];
    const used = new Set();
    let guard = 0;
    while (lists.length < 5 && guard++ < 300) {
      const nums = rng.sample(range(2, 19), 5);
      const key = nums.join(",");
      if (used.has(key)) continue;
      used.add(key);
      lists.push(nums);
    }
    const out = [];
    lists.forEach(function (nums) {
      const s1 = nums.slice(1, 4).join(", ");
      const s2 = nums.filter(function (_, i) { return i % 2 === 0; }).join(", ");
      out.push(H.input(
        "What does this Python code print? Give the values separated by commas.\n\nnums = [" + nums.join(", ") + "]\nprint(nums[1:4])",
        s1,
        "The slice nums[1:4] starts at index 1 (inclusive) and stops before index 4 (exclusive), so it returns indexes 1, 2 and 3: " + s1 + ".",
        { accept: [noSpace(s1)], diff: "core" }
      ));
      out.push(H.input(
        "What does this Python code print? Give the values separated by commas.\n\nnums = [" + nums.join(", ") + "]\nprint(nums[::2])",
        s2,
        "The step of 2 takes every second item starting at index 0, so it selects indexes 0, 2 and 4: " + s2 + ".",
        { accept: [noSpace(s2)], diff: "core" }
      ));
    });
    return out;
  });

  RB.registerGenerator("cs-data-y8", function (rng, H) {
    return RB.generators["cs-binary-hex"](rng, H).concat(RB.generators["cs-binary-addition"](rng, H));
  });

  RB.registerGenerator("cs-data-gcse", function (rng, H) {
    return RB.generators["cs-parity"](rng, H).concat(RB.generators["cs-image-size"](rng, H));
  });

  RB.registerSubject({
    id: "computing",
    name: "Computer Science",
    tagline: "Code, systems and digital thinking.",
    icon: "computing",
    theme: "lilac",
    blurb: "Learn how computers work and how to think like a programmer.",
    topics: [
      {
        id: "computer-systems", year: 7, name: "Computer systems & peripherals", unit: "Computer systems",
        blurb: "Meet the main parts of a computer and what each one does.",
        facts: [
          ["CPU", "The component that carries out instructions and processes data."],
          ["RAM", "Volatile main memory that holds programs and data currently in use."],
          ["ROM", "Non-volatile memory that keeps its contents when the power is turned off."],
          ["Input device", "Hardware used to send data into a computer, such as a keyboard or mouse."],
          ["Output device", "Hardware that presents processed data to the user, such as a monitor or speaker."],
          ["Storage device", "Hardware that keeps data permanently, such as an SSD or hard drive."],
          ["Motherboard", "The main circuit board that connects the components of a computer."],
          ["Power supply", "The unit that converts mains electricity into the low-voltage power a computer needs."],
          ["GPU", "A processor designed to handle graphics and parallel calculations."],
          ["Peripherals", "External devices connected to a computer to add input, output or storage."],
          ["Operating system", "System software that manages hardware, files and application programs."],
          ["Application software", "Programs written to help a user carry out a particular task."],
          ["Embedded system", "A small computer built into another device to control a specific function."]
        ],
        extras: [
          ["Which of these is an input device?", "Microphone", ["Monitor", "Printer", "Speaker"], "A microphone sends sound data into the computer. Monitors, printers and speakers present output.", "foundation"],
          ["Which of these is an output device?", "Plotter", ["Scanner", "Joystick", "Webcam"], "A plotter produces printed drawings, so it is an output device. Scanners, joysticks and webcams send data in.", "foundation"],
          ["Which statement best describes the fetch–decode–execute cycle?", "The CPU fetches an instruction, works out what it means, then carries it out.", ["Data is saved to the hard drive, checked for viruses, then closed.", "The monitor displays a pixel, the mouse clicks it, then the speaker beeps.", "The operating system deletes a file, empties the recycle bin, then restarts."], "The CPU repeats fetch, decode and execute for every instruction in a program.", "core"],
          ["Which of these is an example of an embedded system?", "A washing machine controller", ["A desktop spreadsheet program", "A web browser on a laptop", "A cloud storage account"], "An embedded system is a dedicated computer built into a device to control one function, such as a wash cycle.", "foundation"],
          ["A school wants students to save work so it is still there after the computer is switched off. Which type of component is needed?", "Secondary storage", ["RAM", "CPU cache", "Registers"], "Secondary storage is non-volatile, so files remain when power is off. RAM, cache and registers lose their contents.", "core"],
          ["Which sequence correctly describes what happens when a user runs an application on a general-purpose computer?", "The operating system loads it from storage into RAM, then the CPU runs its instructions.", ["The CPU prints it directly from ROM, then the monitor saves it to SSD.", "RAM stores it permanently, then the power supply executes the code.", "The GPU loads it from the keyboard, then the motherboard deletes it."], "Programs are stored on secondary storage; the operating system loads them into RAM for the CPU to execute.", "stretch"],
          ["Which pair lists one input device and one output device, in that order?", "Touchscreen sensor and speaker", ["Speaker and microphone", "Monitor and printer", "Keyboard and scanner"], "A touchscreen sensor sends input to the computer; a speaker produces output. The other pairs are output–input, output–output, or input–input.", "core"],
          ["Which option is system software?", "Windows 11", ["Microsoft Word", "Google Chrome", "Minecraft"], "Windows 11 is an operating system, which is system software. The others are application software for specific tasks.", "foundation"]
        ]
      },
      {
        id: "algorithms-flowcharts", year: 7, name: "Algorithms & flowcharts", unit: "Algorithms",
        blurb: "Plan clear steps and draw algorithms with the right flowchart symbols.",
        facts: [
          ["Algorithm", "A finite sequence of clear steps for solving a problem or completing a task."],
          ["Flowchart", "A diagram that shows the steps of an algorithm using standard symbols and arrows."],
          ["Pseudocode", "A structured, English-like way of writing an algorithm without the strict rules of a programming language."],
          ["Oval terminator", "The flowchart symbol used to show the start or end of an algorithm."],
          ["Parallelogram", "The flowchart symbol used for input and output."],
          ["Rectangle", "The flowchart symbol used for a process, calculation or instruction."],
          ["Diamond", "The flowchart symbol used for a decision with two or more branches."],
          ["Arrow", "The flowchart symbol that shows the order in which steps happen."],
          ["Sequence", "Putting instructions in order, one after another."],
          ["Selection", "Choosing between different paths using a condition."],
          ["Iteration", "Repeating a set of instructions, also called a loop."],
          ["Decomposition", "Breaking a big problem into smaller, manageable parts."],
          ["Debugging", "Finding and fixing errors in an algorithm or program."]
        ],
        extras: [
          ["Which flowchart symbol should be used for the instruction “Add 5 to score”?", "Rectangle", ["Oval terminator", "Diamond", "Parallelogram"], "Adding 5 is a process or calculation, so it goes in a rectangle.", "core"],
          ["Which flowchart symbol should be used to ask “Is the password correct?”", "Diamond", ["Rectangle", "Parallelogram", "Oval terminator"], "A yes/no question is a decision, which uses a diamond.", "core"],
          ["A recipe says: “While the soup is not hot enough, keep heating it.” Which programming construct is this?", "Iteration", ["Sequence", "Selection", "Decomposition"], "Repeating an action while a condition holds is iteration, or a loop.", "core"],
          ["What is the output of this algorithm?\nSet total = 3\nSet total = total × 4\nAdd 2 to total\nOutput total", "14", ["20", "12", "9"], "3 × 4 = 12, then 12 + 2 = 14.", "foundation"],
          ["What does this algorithm output?\nSet x = 7\nIf x > 5 Then\n  Output “High”\nElse\n  Output “Low”\nEnd If", "High", ["Low", "7", "Nothing"], "7 is greater than 5, so the condition is true and the algorithm outputs High.", "foundation"],
          ["What does this algorithm output?\nSet total = 0\nRepeat 4 times:\n  Add 3 to total\nOutput total", "12", ["7", "4", "3"], "Adding 3 four times gives 3 + 3 + 3 + 3 = 12.", "foundation"],
          ["Why is decomposition useful when designing a large program?", "It splits the problem into smaller parts that are easier to plan, write and test.", ["It removes the need for any testing.", "It makes the program run without a CPU.", "It turns every problem into a single step."], "Smaller subproblems are easier to understand, solve, test and debug separately.", "core"],
          ["An algorithm is meant to find the largest of three numbers, but it always outputs the first number. What type of error is this?", "A logic error", ["A syntax error", "A spelling error in a comment", "A hardware error in the monitor"], "The algorithm still runs, but its reasoning is wrong, so it produces the wrong result. That is a logic error.", "stretch"]
        ]
      },
      {
        id: "binary-data", year: 7, name: "Binary & data representation", unit: "Data representation", gen: "cs-denary-binary",
        blurb: "Discover how computers store numbers, text, images and sound as binary.",
        facts: [
          ["Binary", "A base-2 number system that uses only the digits 0 and 1."],
          ["Bit", "The smallest unit of data in a computer, representing a single 0 or 1."],
          ["Nibble", "A group of 4 bits."],
          ["Byte", "A group of 8 bits."],
          ["Denary", "The base-10 number system used by people in everyday counting."],
          ["Kilobyte (decimal)", "1,000 bytes when using decimal SI prefixes."],
          ["Character set", "An agreed list of characters and the codes used to represent them."],
          ["ASCII", "A common character encoding standard that uses a 7-bit code for each character."],
          ["Pixel", "The smallest single dot in a digital image."],
          ["Resolution", "The number of pixels in an image, usually given as width × height."],
          ["Colour depth", "The number of bits used to store the colour of each pixel."],
          ["Metadata", "Data that describes other data, such as an image’s width and height."],
          ["Lossless compression", "Compression that reduces file size without permanently losing any data."]
        ],
        extras: [
          ["How many different values can be represented by 4 bits?", "16", ["4", "8", "32"], "Each bit has 2 possible values, so 4 bits give 2^4 = 16 patterns.", "core"],
          ["What is the denary value of the binary number 1011?", "11", ["13", "9", "15"], "1011 = 8 + 0 + 2 + 1 = 11.", "foundation"],
          ["What is the 8-bit binary representation of denary 40?", "00101000", ["00100100", "01010000", "00010100"], "40 = 32 + 8, so bits 32 and 8 are 1: 00101000.", "core"],
          ["A pixel uses 1 bit. How many colours can it show?", "2", ["1", "4", "8"], "With 1 bit a pixel can store 0 or 1, giving 2^1 = 2 possible colours.", "foundation"],
          ["An image is 4 pixels wide and 3 pixels high. How many pixels does it contain?", "12", ["7", "16", "24"], "Width × height = 4 × 3 = 12 pixels.", "foundation"],
          ["Which statement about metadata in an image file is true?", "It stores information such as the image width, height and colour depth.", ["It stores only the names of people in the picture.", "It is always larger than the pixel data.", "It replaces the need for binary in the image."], "Metadata describes the image data, for example its dimensions and colour depth.", "core"],
          ["A sound file is compressed with a method that lets the original file be rebuilt exactly. What type of compression is this?", "Lossless compression", ["Lossy compression", "Encryption", "Downsampling"], "Lossless compression reduces size while allowing the original data to be restored exactly.", "stretch"],
          ["How many bytes are in 3 kilobytes using 1 KB = 1,000 bytes?", "3,000 bytes", ["300 bytes", "30,000 bytes", "3,072 bytes"], "3 × 1,000 = 3,000 bytes. The question specifies the decimal definition of KB.", "core"]
        ]
      },
      {
        id: "online-safety", year: 7, name: "Online safety & digital citizenship", unit: "Online safety",
        blurb: "Stay safer online, protect your data and respond well to risk.",
        facts: [
          ["Digital footprint", "The trail of data and posts a person leaves online."],
          ["Phishing", "A scam that tricks people into giving personal details, often through fake emails or websites."],
          ["Malware", "Software designed to damage, disrupt or gain unauthorised access to a computer system."],
          ["Password manager", "A secure tool that stores and fills in login details for many accounts."],
          ["Two-factor authentication", "A login check that needs two different types of evidence, such as a password and a one-time code."],
          ["Cyberbullying", "Using digital technology to repeatedly hurt, threaten or embarrass someone."],
          ["Online grooming", "When someone builds a false trusting relationship with a young person online to exploit or harm them."],
          ["Consent", "Giving clear permission for something to happen, which can be withdrawn at any time."],
          ["Personal data", "Information that can identify a living person, such as a name, address or photo."],
          ["Spoofing", "Making a message, website or call look like it comes from a trusted source."],
          ["Privacy settings", "Controls that decide who can see a person’s profile and posts."],
          ["Reporting", "Using a platform’s tool to tell moderators about harmful or rule-breaking content."],
          ["Social engineering", "Manipulating people into revealing confidential information or taking unsafe actions."],
          ["Copyright", "Legal protection that gives creators control over how their work is copied and shared."]
        ],
        extras: [
          ["A stranger online asks a 12-year-old to keep their chats secret from parents and asks for photos. What is the safest response?", "Stop replying and tell a trusted adult straight away.", ["Send one photo but ask them not to share it.", "Block them but keep the chat secret.", "Arrange to meet them alone to check who they are."], "Secrecy and requests for photos are warning signs. Stop contact, keep evidence if needed, and tell a trusted adult.", "core"],
          ["Which password is the strongest?", "T7#vQ!m2Lp9$w", ["password123", "Sofia2011", "football"], "A long password mixing unrelated letters, numbers and symbols is much harder to guess than names or common words.", "foundation"],
          ["You get an email saying your bank account is locked and asking you to click a link and enter your card details. What is this most likely to be?", "A phishing scam", ["A software update", "A firewall alert", "A backup reminder"], "Urgent messages that push you to click a link and enter financial details are typical phishing attempts.", "foundation"],
          ["Which of these is personal data?", "A photo that shows your face and school uniform", ["The number of days in a week", "The capital city of France", "The boiling point of water"], "A photo and school uniform can help identify a specific person, so they are personal data.", "foundation"],
          ["What does two-factor authentication add to a password login?", "A second, different proof of identity, such as a one-time code.", ["A second copy of the same password.", "A public list of your usernames.", "An option to turn off the password."], "Two-factor authentication combines something you know (a password) with something else you have or are, such as a code or fingerprint.", "core"],
          ["Why should you check the web address carefully before logging in?", "A fake site can copy a real login page to steal your details.", ["Long web addresses are always illegal.", "Only websites ending in .com are safe.", "Web addresses cannot contain numbers."], "Attackers spoof real sites at similar-looking addresses, so checking the domain helps you avoid handing over login details.", "core"],
          ["A post from an account you do not know says “Share this or your account will be deleted in 1 hour.” What is the best description of this message?", "A scam using pressure and fear to make you act quickly.", ["A guaranteed official security alert.", "A harmless poll with no purpose.", "A privacy setting you must enable."], "Urgency and threats are social-engineering tactics. Real platforms do not threaten instant deletion to force shares.", "stretch"],
          ["Which action best protects your digital footprint before you post?", "Think about who might see it now and in the future.", ["Assume deleted posts disappear everywhere instantly.", "Use your full address so friends can find you.", "Share your password with friends so they can check it."], "Posts can be screenshotted and shared, so consider the long-term audience and avoid sharing private details.", "core"],
          ["You download a paid game from a friend’s link without paying. What best describes this?", "Copyright infringement", ["Two-factor authentication", "A firewall rule", "Lossless compression"], "Copying or distributing paid software without permission breaks copyright law.", "foundation"]
        ]
      },
      {
        id: "spreadsheets-modelling", year: 7, name: "Spreadsheets & data modelling", unit: "Data representation",
        blurb: "Use formulas, functions and cell references to build useful models.",
        facts: [
          ["Cell", "A single box in a spreadsheet where a row and column meet."],
          ["Cell reference", "The column letter and row number that identify a cell, such as B4."],
          ["Formula", "A calculation typed into a cell that starts with an equals sign."],
          ["Function", "A built-in spreadsheet operation with a name, such as SUM or AVERAGE."],
          ["Absolute cell reference", "A reference such as $B$4 that does not change when a formula is copied."],
          ["Relative cell reference", "A reference such as B4 that changes when a formula is copied to another cell."],
          ["Range", "A group of cells such as B2:B10."],
          ["COUNT function", "A function that counts how many cells in a range contain numbers."],
          ["COUNTA function", "A function that counts how many cells in a range are not empty."],
          ["AVERAGE function", "A function that adds the values in a range and divides by how many values there are."],
          ["IF function", "A function that returns one value when a condition is true and another when it is false."],
          ["What-if model", "A model used to test how changing an input affects the results."],
          ["Data validation", "A rule that limits what a user can enter into a cell."],
          ["Conditional formatting", "Formatting that automatically changes a cell’s appearance based on its value."]
        ],
        extras: [
          ["Which cell reference refers to column C and row 7?", "C7", ["7C", "CR7", "C-7"], "A cell reference puts the column letter first and the row number second: C7.", "foundation"],
          ["What will the formula =SUM(A1:A4) return if A1=5, A2=10, A3=15 and A4=20?", "50", ["35", "45", "60"], "5 + 10 + 15 + 20 = 50.", "foundation"],
          ["A formula in B2 is =A2*2. It is copied to B3. What will the new formula be?", "=A3*2", ["=A2*2", "=$A$2*2", "=B2*2"], "A2 is a relative reference. Moving down one row changes it to A3.", "core"],
          ["A formula in C2 is =B2*$F$1 and is copied to C3. What will the new formula be?", "=B3*$F$1", ["=B2*$F$1", "=B3*$F$2", "=C2*$F$1"], "B2 changes to B3 because it is relative, while $F$1 stays fixed because it is absolute.", "stretch"],
          ["What is the difference between COUNT and COUNTA?", "COUNT counts numeric entries; COUNTA counts all non-empty entries.", ["COUNT counts text; COUNTA counts numbers only.", "COUNT adds values; COUNTA multiplies values.", "COUNT works only in row 1; COUNTA works only in column A."], "COUNT ignores text and empty cells; COUNTA includes text as well as numbers.", "core"],
          ["Which formula returns “Pass” when the score in A1 is at least 40 and “Fail” otherwise?", "=IF(A1>=40,\"Pass\",\"Fail\")", ["=IF(A1>40,\"Pass\",\"Fail\")", "=SUM(A1>=40,\"Pass\",\"Fail\")", "=COUNT(A1,\"Pass\",\"Fail\")"], "The condition A1>=40 includes 40, and the IF function returns the first text when true and the second when false.", "core"],
          ["A spreadsheet model shows that saving £20 a month for 12 months gives £240. Which feature lets a student test the result with £30 a month?", "Changing the monthly saving input and recalculating.", ["Deleting the output cell.", "Changing the font colour of the result.", "Printing the spreadsheet without saving."], "A what-if model recalculates outputs when an input value is changed.", "core"],
          ["Why is data validation useful when many people fill in an online form linked to a spreadsheet?", "It stops invalid entries, such as a percentage above 100, from being typed in.", ["It makes every answer automatically correct.", "It encrypts every cell with two-factor authentication.", "It deletes the spreadsheet when an error is found."], "Validation rules restrict input to sensible values, reducing errors before data is stored.", "stretch"],
          ["Which function gives the average of B1 to B5?", "=AVERAGE(B1:B5)", ["=SUM(B1:B5)", "=COUNT(B1:B5)", "=AVERAGE(B1,B5)"], "AVERAGE with the range B1:B5 adds all five values and divides by 5.", "foundation"]
        ]
      },
      {
        id: "hardware-storage", year: 8, name: "Hardware & storage", unit: "Computer systems",
        blurb: "Explore CPU components, memory types and the strengths of different storage devices.",
        facts: [
          ["Von Neumann architecture", "A computer design in which instructions and data are stored together in the same memory."],
          ["Program counter", "A register that holds the address of the next instruction to be fetched."],
          ["Arithmetic Logic Unit (ALU)", "The part of the CPU that performs calculations and logical comparisons."],
          ["Control unit", "The part of the CPU that coordinates other components and directs the fetch–decode–execute cycle."],
          ["Register", "A very small, very fast storage location inside the CPU."],
          ["Cache", "Fast memory close to the CPU that holds frequently used data and instructions."],
          ["Clock speed", "The number of clock cycles a CPU performs per second, measured in hertz."],
          ["Core", "An independent processing unit inside a CPU that can execute instructions."],
          ["Solid-state drive (SSD)", "Secondary storage with no moving parts that uses flash memory."],
          ["Magnetic hard disk drive (HDD)", "Secondary storage that stores data magnetically on spinning platters."],
          ["Optical storage", "Secondary storage that reads and writes data using lasers, such as CDs and DVDs."],
          ["Volatile memory", "Memory that loses its contents when the power is switched off."],
          ["Non-volatile memory", "Memory that keeps its contents when the power is switched off."],
          ["Graphics processing unit (GPU)", "A processor with many cores designed for parallel tasks such as rendering images."]
        ],
        extras: [
          ["Which component carries out calculations in the CPU?", "ALU", ["Control unit", "Program counter", "SSD"], "The Arithmetic Logic Unit performs arithmetic and logical operations.", "foundation"],
          ["Why does adding more RAM often make a computer faster when many programs are open?", "More programs and data can be held in fast main memory, so fewer pages must be swapped to storage.", ["It increases the number of pixels on the screen.", "It permanently increases the CPU clock speed.", "It removes the need for an operating system."], "When RAM is full, the operating system swaps pages to slower storage. More RAM reduces this swapping.", "stretch"],
          ["Which storage type has no moving parts and uses flash memory?", "SSD", ["HDD", "CD-ROM", "Magnetic tape"], "A solid-state drive stores data in flash memory and has no spinning platters or moving read-write heads.", "foundation"],
          ["Which of these is volatile?", "RAM", ["ROM", "SSD", "DVD"], "RAM needs power to keep its contents. ROM, SSDs and DVDs are non-volatile.", "foundation"],
          ["A CPU has 4 cores. What does this mean?", "It has four independent processing units that can work on instructions at the same time.", ["It can store four times as much data in RAM.", "It has four monitors connected.", "It runs at exactly 4 GHz."], "Each core can execute its own instruction stream, allowing parallel processing.", "core"],
          ["What is the main role of cache memory?", "To store frequently used instructions and data close to the CPU for fast access.", ["To store files permanently when the power is off.", "To display images on the monitor.", "To connect the computer to the internet."], "Cache is small and very fast, so it reduces the time the CPU waits for data from RAM.", "core"],
          ["Which statement best explains why ROM is used to store firmware such as the boot program?", "ROM is non-volatile, so the instructions remain available when the computer is switched on.", ["ROM is volatile, so it can be rewritten every second.", "ROM is slower than the internet.", "ROM is only used for saving user documents."], "Firmware must be present immediately at startup, so it is stored in non-volatile memory.", "core"],
          ["A student says “An SSD is faster than an HDD because its disk spins more quickly.” What is wrong with this statement?", "An SSD has no spinning disk; it uses electronic flash memory.", ["SSDs do not store data at all.", "Hard disks use flash memory instead.", "SSDs only work when connected to the internet."], "SSDs have no moving parts. Their speed comes from flash memory, not from a faster spinning disk.", "stretch"],
          ["Which unit is used to measure CPU clock speed?", "Hertz (Hz)", ["Bytes", "Pixels", "Watts"], "Clock speed is measured in hertz, where 1 Hz is one cycle per second. Modern CPUs run in gigahertz (GHz).", "foundation"]
        ]
      },
      {
        id: "networks-internet", year: 8, name: "Networks & the internet", unit: "Networks",
        blurb: "Understand how devices connect, share data and find websites across networks.",
        facts: [
          ["Network", "Two or more computers connected so they can share data and resources."],
          ["Local Area Network (LAN)", "A network covering a small geographical area, such as one school or home."],
          ["Wide Area Network (WAN)", "A network covering a large geographical area, often connecting LANs across countries."],
          ["Router", "A device that forwards data packets between different networks."],
          ["Switch", "A device that connects devices in one network and sends frames only to the intended device."],
          ["IP address", "A number assigned to a device on a network so data can be routed to it."],
          ["MAC address", "A unique hardware address assigned to a network interface card by its manufacturer."],
          ["DNS", "The system that translates a domain name into an IP address."],
          ["Internet", "The global network of interconnected networks that uses the TCP/IP protocol suite."],
          ["World Wide Web", "A service on the internet made of web pages linked by hyperlinks."],
          ["Client-server network", "A network where clients request services or files from a central server."],
          ["Peer-to-peer network", "A network where devices share files or services directly with each other without a central server."],
          ["Bandwidth", "The amount of data a connection can transfer in a given time."],
          ["Latency", "The delay between sending a request and receiving a response."]
        ],
        extras: [
          ["A school connects all its classroom computers in one building. What type of network is this?", "LAN", ["WAN", "The World Wide Web", "A peer-to-peer VPN only"], "A LAN covers a small area such as one building, whereas a WAN spans a large geographical area.", "foundation"],
          ["What does DNS do when you type a website address into a browser?", "Finds the IP address linked to the domain name.", ["Encrypts the web page before displaying it.", "Assigns a new MAC address to the router.", "Compresses images on the page."], "DNS stands for Domain Name System. It resolves a readable domain name into the numeric IP address needed for routing.", "core"],
          ["Which device forwards packets between two different networks?", "Router", ["Switch", "Network interface card", "Patch cable"], "A router joins different networks and forwards packets between them using IP addresses.", "core"],
          ["Why does a switch send a frame only to the device that needs it, instead of to every device?", "It learns which MAC address is connected to each port and forwards the frame to the right port.", ["It changes every MAC address into an IP address.", "It stores all frames permanently on the internet.", "It converts the frame into radio waves."], "Switches build a table mapping MAC addresses to ports, so they can forward frames only where they are needed.", "stretch"],
          ["What is the main difference between the internet and the World Wide Web?", "The internet is the global network infrastructure; the Web is a service that runs on it.", ["The Web is hardware; the internet is only software.", "The internet only works by Wi-Fi; the Web only works by cables.", "They are two names for exactly the same thing."], "The internet is the physical and logical network of networks. The Web is one service (web pages and hyperlinks) that uses the internet.", "core"],
          ["Which address is assigned to a network interface by its manufacturer?", "MAC address", ["IP address", "Domain name", "URL"], "A MAC address is a unique hardware address fixed by the manufacturer. IP addresses are assigned by the network.", "foundation"],
          ["A gamer moves from a high-latency connection to a low-latency connection with the same bandwidth. What improves most?", "The delay before responses arrive gets shorter.", ["The screen resolution increases.", "The hard drive gains more storage.", "The game’s copyright rules change."], "Latency is delay, so lower latency means quicker responses. Bandwidth controls how much data can flow per second.", "core"],
          ["What is one advantage of a client-server network over a peer-to-peer network in an office?", "Files and backups can be managed centrally on the server.", ["Every computer must be switched on for any file to be available.", "There is no need for any network hardware.", "Each user has to update security settings alone."], "A central server makes it easier to manage files, permissions, updates and backups consistently.", "core"],
          ["Which cableless connection is commonly used to connect devices in a home LAN over short distances?", "Wi-Fi", ["Fibre-optic cable", "HDMI cable", "USB-C cable"], "Wi-Fi uses radio waves to connect devices wirelessly within a LAN.", "foundation"]
        ]
      },
      {
        id: "programming-basics", year: 8, name: "Programming basics", unit: "Programming", gen: "cs-trace-loops",
        blurb: "Write and trace simple programs using variables, selection, loops and data types.",
        facts: [
          ["Variable", "A named storage location whose value can change while a program runs."],
          ["Constant", "A named value that is set once and cannot be changed while the program runs."],
          ["Assignment", "A statement that stores a value in a variable."],
          ["Sequence", "Program instructions executed one after another in order."],
          ["Selection", "Using an if or elif statement to choose which instructions run."],
          ["Iteration", "Repeating a block of instructions using a loop."],
          ["Syntax error", "An error caused by breaking the rules of the programming language’s grammar."],
          ["Logic error", "An error where the program runs but produces the wrong result because of a mistake in the method."],
          ["Integer", "A whole number data type, such as 42 or -7."],
          ["Float", "A data type used for numbers with a fractional part, such as 3.14."],
          ["Boolean", "A data type with only two possible values: True or False."],
          ["String", "A data type used for text, such as “hello”."],
          ["Casting", "Converting a value from one data type to another, such as int(“5”)."],
          ["Debugging", "Locating and correcting errors in code."]
        ],
        extras: [
          ["What data type is the value 3.5?", "Float", ["Integer", "String", "Boolean"], "3.5 has a fractional part, so it is a float.", "foundation"],
          ["What is the output of:\nprint(3 + 4 * 2)", "11", ["14", "10", "9"], "Multiplication is evaluated before addition, so 4 × 2 = 8, then 3 + 8 = 11.", "foundation"],
          ["What does this code print?\nname = 'Amir'\nprint('Hi ' + name)", "Hi Amir", ["Hi + Amir", "Hi name", "AmirHi"], "The + operator joins two strings. 'Hi ' plus 'Amir' gives 'Hi Amir'.", "foundation"],
          ["What does this code print?\nscore = 10\nscore = score + 5\nscore = score * 2\nprint(score)", "30", ["20", "25", "15"], "10 + 5 = 15, then 15 × 2 = 30. Each assignment replaces the stored value.", "core"],
          ["Which line contains a syntax error?\n1 total = 10\n2 if total > 5\n3     print('big')", "Line 2", ["Line 1", "Line 3", "None of the lines"], "An if statement needs a colon at the end of the condition: if total > 5: . Missing punctuation breaks the grammar rules.", "core"],
          ["A program is meant to add two numbers but it subtracts them instead. It runs without crashing. What kind of error is this?", "Logic error", ["Syntax error", "Hardware error", "Spelling error in a comment"], "The code is valid and runs, but the method gives the wrong result, so it is a logic error.", "core"],
          ["What is the output of:\nprint(int('7') + 3)", "10", ["73", "37", "Error"], "int('7') casts the text to the integer 7, then 7 + 3 = 10.", "stretch"],
          ["Which statement best describes a constant?", "A named value that is assigned once and should not change while the program runs.", ["A value that changes every time it is printed.", "A text-only variable stored on the internet.", "An error caused by bad grammar."], "A constant holds a fixed value, such as pi or a maximum score, throughout the program.", "core"],
          ["What is the output of:\nprint(10 // 3)", "3", ["3.33", "1", "30"], "// is floor division in Python. 10 divided by 3 is 3 remainder 1, so the result is the whole-number part, 3.", "stretch"]
        ]
      },
      {
        id: "binary-hex-data", year: 8, name: "Binary, hexadecimal & data", unit: "Data representation", gen: "cs-data-y8",
        blurb: "Work confidently with hexadecimal, binary shifts, text encoding and digital sound.",
        facts: [
          ["Hexadecimal", "A base-16 number system that uses the digits 0–9 and the letters A–F."],
          ["Nibble", "A group of 4 bits, which can be represented by one hexadecimal digit."],
          ["Most significant bit", "The bit with the largest place value, usually the leftmost bit in a binary number."],
          ["Least significant bit", "The bit with the smallest place value, usually the rightmost bit in a binary number."],
          ["Logical shift left", "Shifting bits left, which multiplies an integer by 2 for each place moved and adds zeros on the right."],
          ["Logical shift right", "Shifting bits right, which divides an integer by 2 for each place moved and adds zeros on the left."],
          ["Character set", "A defined list of characters that a computer can represent."],
          ["ASCII", "A 7-bit character encoding standard covering English letters, digits and common symbols."],
          ["Unicode", "A character encoding standard designed to represent characters from almost all of the world’s writing systems."],
          ["Sampling", "Capturing the amplitude of a sound wave at regular time intervals."],
          ["Sample rate", "The number of sound samples captured each second, measured in hertz."],
          ["Bit depth (sound)", "The number of bits used to store each individual sound sample."],
          ["Metadata", "Extra data stored in a file that describes its contents, such as width, height or duration."],
          ["Vector graphic", "An image stored as a list of drawing instructions for shapes, lines and curves."]
        ],
        extras: [
          ["What is the denary value of hexadecimal 2F?", "47", ["31", "45", "215"], "2F = 2 × 16 + 15 × 1 = 32 + 15 = 47.", "core"],
          ["What is hexadecimal 1A in binary?", "00011010", ["00011001", "00010110", "00101010"], "1 in hex is 0001 and A (10) is 1010, so 1A = 00011010.", "core"],
          ["What is 1010 1111 in hexadecimal?", "AF", ["A9", "FA", "9F"], "Split into nibbles: 1010 = A and 1111 = F, giving AF.", "core"],
          ["Which binary shift turns 0011 0100 (52) into 0110 1000 (104)?", "A shift left by 1 place", ["A shift right by 1 place", "A shift left by 2 places", "A shift right by 2 places"], "Shifting left by 1 multiplies by 2: 52 × 2 = 104, and each bit moves one place left with a 0 added on the right.", "foundation"],
          ["What is the denary result of shifting 0001 1000 (24) two places to the right?", "6", ["12", "48", "96"], "Each right shift divides by 2, so two shifts divide by 4: 24 ÷ 4 = 6.", "core"],
          ["Why is hexadecimal often used to display binary data in computing?", "Each hex digit represents exactly 4 bits, so long binary patterns can be written more briefly and read easily.", ["Hexadecimal makes numbers smaller inside the CPU’s memory.", "Computers process base 16 faster than base 2.", "Hex avoids the need for character encoding."], "Hexadecimal is a compact shorthand for binary: one hex digit maps to one nibble (4 bits).", "stretch"],
          ["In ASCII, uppercase A is 65. What is the denary ASCII code for uppercase C?", "67", ["66", "99", "35"], "Letters are in alphabetical order: A = 65, B = 66, C = 67.", "core"],
          ["A sound is sampled 8,000 times per second. What is its sample rate?", "8,000 Hz", ["8 Hz", "8,000 bits", "64,000 bytes"], "Sample rate is the number of samples per second, measured in hertz, so it is 8,000 Hz.", "foundation"],
          ["Why does a vector graphic stay sharp when enlarged, unlike a bitmap?", "It stores instructions for shapes and lines that can be recalculated at any size.", ["It stores more pixels in every row.", "It uses lossy compression on each pixel.", "It turns the image into a sound file."], "Vector graphics describe shapes mathematically, so they can be redrawn crisply at any scale. Bitmaps become pixelated when enlarged.", "stretch"]
        ]
      },
      {
        id: "cybersecurity-encryption", year: 8, name: "Cybersecurity & encryption", unit: "Online safety",
        blurb: "Learn how encryption, firewalls and smart habits protect data from attacks.",
        facts: [
          ["Firewall", "Hardware or software that filters incoming and outgoing network traffic using rules."],
          ["Antivirus software", "Software that scans files and memory for known malware and suspicious behaviour."],
          ["Encryption", "Scrambling data so only someone with the correct key can read it."],
          ["Decryption", "Turning encrypted data back into readable plaintext using a key."],
          ["Plaintext", "Original readable data before it is encrypted."],
          ["Ciphertext", "The scrambled, unreadable form of data after encryption."],
          ["Symmetric encryption", "Encryption that uses the same secret key to encrypt and decrypt data."],
          ["Asymmetric encryption", "Encryption that uses a public key to encrypt and a matching private key to decrypt."],
          ["Caesar cipher", "A simple substitution cipher that shifts each letter by a fixed number of places in the alphabet."],
          ["Brute-force attack", "Trying every possible password or key until the correct one is found."],
          ["Social engineering", "Manipulating people into giving away confidential information or access."],
          ["Malware", "Malicious software written to harm a system or steal data."],
          ["Spyware", "Malware that secretly monitors a user’s activity and sends information to an attacker."],
          ["Backup", "A copy of data stored separately so it can be restored after loss or damage."]
        ],
        extras: [
          ["Using a Caesar cipher with a shift of 3, what does “CAT” become?", "FDW", ["FDX", "ECW", "DBU"], "Shift each letter forward 3 places: C → F, A → D, T → W, giving FDW.", "core"],
          ["A message encrypted with symmetric encryption needs which key to decrypt it?", "The same secret key used to encrypt it.", ["A different public key only.", "The user’s Wi-Fi password.", "No key at all."], "Symmetric encryption uses one shared secret key for both encryption and decryption.", "core"],
          ["In asymmetric encryption, which key does someone use to send a private message to a website?", "The website’s public key", ["The website’s private key", "The sender’s MAC address", "A Caesar cipher shift of 3"], "The public key can be shared openly and is used to encrypt. Only the matching private key can decrypt.", "stretch"],
          ["What is the main purpose of a firewall?", "To control which network traffic is allowed in or out.", ["To make the CPU run faster.", "To store backup copies of files.", "To convert binary into hexadecimal."], "A firewall checks traffic against rules and blocks connections that are not allowed.", "foundation"],
          ["Which practice gives the strongest protection against a brute-force password attack?", "Using a long password with many possible combinations, plus rate limiting or two-factor authentication.", ["Using your first name followed by 1.", "Reusing one short password everywhere.", "Telling friends your password so they can test it."], "Longer, varied passwords take vastly more attempts to guess. Rate limiting and two-factor authentication add further barriers.", "stretch"],
          ["A student receives a call from someone pretending to be IT support and is asked for their password. What attack is this?", "Social engineering", ["A Caesar cipher", "Lossless compression", "A hardware interrupt"], "The attacker is manipulating a person into revealing confidential information, which is social engineering.", "core"],
          ["Why is encryption important when shopping online?", "It stops other people from reading card details while the data travels across the network.", ["It makes the website load without electricity.", "It guarantees that every product is in stock.", "It turns the payment into a firewall."], "Encryption scrambles payment data in transit, so eavesdroppers cannot read it.", "core"],
          ["A ransomware attack locks a company’s files. Which control matters most for recovering without paying?", "Regular, tested backups kept separate from the main network.", ["A faster CPU clock speed.", "Turning off antivirus software.", "Writing passwords on sticky notes."], "Offline or isolated backups let an organisation restore its data without giving in to the attacker.", "core"],
          ["Plaintext is encrypted using a key. What is the unreadable result called?", "Ciphertext", ["Plaintext", "Metadata", "Firewall"], "Encryption turns readable plaintext into scrambled ciphertext.", "foundation"]
        ]
      },
      {
        id: "boolean-logic", year: 9, name: "Boolean logic & logic gates", unit: "Computer systems", gen: "cs-boolean-eval",
        blurb: "Combine AND, OR and NOT gates and work out outputs with truth tables.",
        facts: [
          ["Boolean value", "A value that is either True or False, often written as 1 or 0."],
          ["Truth table", "A table showing the output of a logic circuit for every possible combination of inputs."],
          ["NOT gate", "A logic gate with one input that outputs the opposite value."],
          ["AND gate", "A logic gate that outputs 1 only when both inputs are 1."],
          ["OR gate", "A logic gate that outputs 1 when at least one of its inputs is 1."],
          ["XOR gate", "A logic gate that outputs 1 when its two inputs are different."],
          ["NAND gate", "A logic gate whose output is 0 only when both inputs are 1."],
          ["NOR gate", "A logic gate whose output is 1 only when both inputs are 0."],
          ["Logic gate", "An electronic component that takes binary inputs and produces a binary output according to a rule."],
          ["A ∧ B", "The Boolean expression for A AND B."],
          ["A ∨ B", "The Boolean expression for A OR B."],
          ["¬A", "The Boolean expression for NOT A."],
          ["Truth table size for n inputs", "2^n rows, because each input can be 0 or 1."]
        ],
        extras: [
          ["What is the output of a NOR gate when both inputs are 0?", "1", ["0", "2", "It is undefined"], "NOR is NOT OR. With inputs 0 and 0, OR gives 0, and NOT flips that to 1.", "foundation"],
          ["Which gate outputs 1 when its inputs are different?", "XOR", ["AND", "OR", "NOT"], "XOR means exclusive OR. It outputs 1 for inputs 0,1 or 1,0 and 0 when the inputs are the same.", "foundation"],
          ["A two-input AND gate has inputs A = 1 and B = 0. What is the output?", "0", ["1", "2", "A"], "AND only outputs 1 when both inputs are 1. Since B is 0, the output is 0.", "foundation"],
          ["How many rows are in a complete truth table for a circuit with 3 inputs?", "8", ["3", "6", "9"], "With n inputs there are 2^n rows. For 3 inputs, 2^3 = 8.", "core"],
          ["Which expression means “A OR (NOT B)”?", "A ∨ ¬B", ["A ∧ ¬B", "¬A ∨ B", "¬(A ∨ B)"], "The symbol ∨ means OR and ¬ applies NOT to the term that follows it, giving A ∨ ¬B.", "core"],
          ["A NAND gate has inputs 1 and 1. What is its output?", "0", ["1", "2", "It depends on the clock speed"], "AND of 1 and 1 is 1, then NOT makes it 0. NAND gives 0 only when both inputs are 1.", "core"],
          ["Which single gate is equivalent to NOT (A AND B)?", "NAND", ["NOR", "XOR", "OR"], "NAND means NOT AND, so its output is the opposite of A AND B for every input combination.", "core"],
          ["A circuit must output 1 only when both A and B are 0. Which gate should be used?", "NOR", ["NAND", "AND", "XOR"], "NOR outputs 1 only when OR would output 0, which happens only for A = 0 and B = 0.", "stretch"]
        ]
      },
      {
        id: "searching-sorting", year: 9, name: "Searching & sorting algorithms", unit: "Algorithms", gen: "cs-binary-search",
        blurb: "Compare linear and binary search, and trace common sorting algorithms step by step.",
        facts: [
          ["Linear search", "Checking items one by one from the start until the target is found or the list ends."],
          ["Binary search", "Repeatedly checking the middle item of a sorted list and discarding half the remaining items."],
          ["Binary search requirement", "The list must be sorted before searching."],
          ["Bubble sort", "Repeatedly comparing adjacent items and swapping them if they are in the wrong order."],
          ["Merge sort", "Splitting a list into smaller lists, sorting them, then merging the sorted lists back together."],
          ["Insertion sort", "Building a sorted section one item at a time by inserting each new item into its correct place."],
          ["Algorithm efficiency", "How the time or memory an algorithm needs grows as the input size grows."],
          ["Comparison", "An operation that checks the order or equality of two values."],
          ["Swap", "Exchanging the positions of two items in a list."],
          ["Trace table", "A table that records the values of variables after each step of an algorithm."],
          ["Divide and conquer", "Breaking a problem into smaller subproblems, solving them, then combining the results."],
          ["Linear search worst case", "The algorithm compares the target with every one of the n items, so time grows in proportion to n."],
          ["Binary search worst case", "Each comparison roughly halves the remaining items, so time grows in proportion to log₂(n)."]
        ],
        extras: [
          ["Which search can be used on an unsorted list?", "Linear search", ["Binary search only", "Merge sort", "Bubble sort"], "Linear search checks every item in turn and does not rely on order. Binary search needs a sorted list.", "foundation"],
          ["Why must a list be sorted before a binary search?", "The algorithm relies on order to decide which half of the list can be discarded.", ["Sorting makes all numbers positive.", "Binary search only works on lists of words.", "An unsorted list uses too much RAM."], "Comparing with the middle item only tells you which half cannot contain the target if the list is sorted.", "core"],
          ["What is the first step of a binary search on the sorted list [2, 5, 8, 12, 16, 23, 38] when searching for 23?", "Compare 23 with the middle value, 12.", ["Compare 23 with 2.", "Swap 23 with 38.", "Split the list into single items and merge them."], "The middle item of the 7-item list is 12 at index 3. Since 23 > 12, the left half can be discarded.", "core"],
          ["How does one pass of bubble sort change the list [4, 1, 3, 2]?", "[1, 3, 2, 4]", ["[1, 2, 3, 4]", "[4, 3, 2, 1]", "[1, 4, 3, 2]"], "Compare 4 and 1: swap → [1, 4, 3, 2]. Compare 4 and 3: swap → [1, 3, 4, 2]. Compare 4 and 2: swap → [1, 3, 2, 4].", "core"],
          ["Which sorting algorithm splits the list in half repeatedly before merging sorted sections?", "Merge sort", ["Bubble sort", "Insertion sort", "Linear search"], "Merge sort uses divide and conquer: split, sort each part, then merge.", "foundation"],
          ["A list has 1,000 items. Roughly how many comparisons does binary search need in the worst case?", "About 10", ["About 1,000", "About 500", "About 1,000,000"], "Binary search is logarithmic. Since 2^10 = 1024, about 10 halvings reduce 1,000 items to one.", "stretch"],
          ["Why is a trace table useful when checking an algorithm?", "It records how variable values change step by step, making it easier to spot logic errors.", ["It automatically fixes syntax errors.", "It makes the algorithm run in zero time.", "It encrypts the output."], "A trace table shows the state after each step, so you can compare expected and actual values and find where things go wrong.", "core"],
          ["What is the main advantage of merge sort over bubble sort on large lists?", "Merge sort usually needs far fewer comparisons because it uses divide and conquer.", ["Merge sort needs no comparisons at all.", "Merge sort works without storing any data.", "Merge sort can only sort lists of two items."], "Merge sort has O(n log n) time complexity, while bubble sort is O(n²) in the worst case, so merge sort scales much better.", "stretch"],
          ["A search checks index 0, then index 1, then index 2 until it finds the target. Which algorithm is this?", "Linear search", ["Binary search", "Merge sort", "Insertion sort"], "Checking items one at a time in sequence is a linear search.", "foundation"]
        ]
      },
      {
        id: "programming-data-structures", year: 9, name: "Programming constructs & data structures", unit: "Programming", gen: "cs-trace-loops",
        blurb: "Master lists, strings, functions and loops, and trace what short programs output.",
        facts: [
          ["List (array)", "An ordered collection of values stored under one name and accessed by index."],
          ["Index", "The position of an item in a list, starting at 0 in Python."],
          ["String", "An ordered sequence of characters that can be indexed and sliced."],
          ["Boolean", "A data type that stores only True or False."],
          ["Function", "A named block of code that can be called to perform a task and may return a value."],
          ["Parameter", "A variable listed in a function definition that receives a value when the function is called."],
          ["Argument", "The actual value passed into a function when it is called."],
          ["Return value", "The result a function sends back to the code that called it."],
          ["While loop", "A loop that repeats while a condition remains true."],
          ["For loop", "A loop that repeats a fixed number of times or once for each item in a sequence."],
          ["Break statement", "A command that exits the innermost loop immediately."],
          ["Nested loop", "A loop placed inside another loop."],
          ["Concatenation", "Joining two strings together, for example “sun” + “day”."],
          ["Append", "Adding a new item to the end of a list."]
        ],
        extras: [
          ["What is the index of the first item in a Python list?", "0", ["1", "-1", "It depends on the list length"], "Python uses zero-based indexing, so the first item is at index 0.", "foundation"],
          ["What does this code print?\nletters = ['a', 'b', 'c', 'd']\nprint(letters[2])", "c", ["b", "d", "2"], "Index 0 is 'a', index 1 is 'b', so index 2 is 'c'.", "foundation"],
          ["How many times does this loop run?\nfor i in range(3):\n    print('Hi')", "3", ["2", "4", "0"], "range(3) produces 0, 1 and 2, so the loop body runs three times.", "foundation"],
          ["What does this function return when called as double(6)?\ndef double(x):\n    return x * 2", "12", ["6", "x * 2", "Nothing"], "The argument 6 is assigned to parameter x, and 6 × 2 = 12 is returned.", "foundation"],
          ["In def greet(name):, what is name called?", "A parameter", ["An argument", "A return value", "A loop counter"], "name is listed in the function definition, so it is a parameter. The actual value passed in a call is an argument.", "core"],
          ["What does this code print?\nnums = [1, 2, 3]\nnums.append(4)\nprint(len(nums))", "4", ["3", "5", "10"], "append(4) adds 4 to the end, making the list [1, 2, 3, 4]. Its length is 4.", "core"],
          ["What does this code print?\nword = 'revise'\nprint(word[0] + word[5])", "re", ["rv", "ei", "se"], "Index 0 is 'r' and index 5 is 'e'. Concatenating them gives 're'.", "core"],
          ["What does this code print?\ntotal = 0\nfor i in range(1, 5):\n    if i == 3:\n        break\n    total = total + i\nprint(total)", "3", ["6", "10", "1"], "The loop adds 1, then 2, then breaks when i is 3 before adding it. total = 1 + 2 = 3.", "stretch"],
          ["Which data type would best store whether a light is on or off?", "Boolean", ["String", "Float", "List"], "There are only two possible states, True or False, so a Boolean is the best fit.", "foundation"]
        ]
      },
      {
        id: "databases-sql", year: 9, name: "Databases & SQL basics", unit: "Databases", gen: "cs-sql-select",
        blurb: "Query tables with SELECT, filter rows with WHERE and understand keys.",
        facts: [
          ["Database", "An organised collection of related data that can be searched and updated."],
          ["Table", "A database structure made of rows and columns that stores one type of entity."],
          ["Record (row)", "A single complete set of data about one item or person in a table."],
          ["Field (column)", "One named category of data in a table, such as a surname or price."],
          ["Primary key", "A field that uniquely identifies each record in a table."],
          ["Foreign key", "A field in one table that references the primary key of another table."],
          ["SQL", "A standard language used to query and change data in relational databases."],
          ["SELECT statement", "The SQL command used to choose which columns to return from a table."],
          ["WHERE clause", "The SQL clause that filters rows by a condition."],
          ["ORDER BY clause", "The SQL clause that sorts the rows returned by a query."],
          ["Wildcard in SQL LIKE", "The percent sign (%), which matches any sequence of characters."],
          ["Relational database", "A database made of tables linked by keys and relationships."],
          ["Data type (database)", "The kind of value a field can store, such as text, number, date or Boolean."],
          ["Validation rule", "A rule that checks whether entered data is sensible and allowed before it is stored."]
        ],
        extras: [
          ["Which key uniquely identifies each row in a table?", "Primary key", ["Foreign key", "Sort key", "Wildcard"], "A primary key is unique for every record and cannot be empty.", "foundation"],
          ["Which SQL statement returns only the name column from the students table?", "SELECT name FROM students;", ["GET name FROM students;", "SELECT students FROM name;", "SHOW name IN students;"], "SELECT lists the columns you want, and FROM names the table.", "foundation"],
          ["What does WHERE age >= 13 do in a query?", "Keeps only rows where the age is 13 or more.", ["Sorts rows by age.", "Deletes rows under 13.", "Adds a new age column."], "WHERE filters rows. The >= operator means greater than or equal to, so 13 is included.", "core"],
          ["In the pupils table, a club field stores 'Chess'. Why is club a poor choice of primary key?", "Many pupils could belong to the same club, so it is not unique.", ["SQL cannot store words.", "It is too short to be a field name.", "A primary key must always be a number."], "A primary key must uniquely identify each row. Club values repeat, so they cannot do that.", "stretch"],
          ["Which query lists customers alphabetically by surname?", "SELECT surname FROM customers ORDER BY surname ASC;", ["SELECT surname FROM customers SORT surname;", "SELECT surname FROM customers WHERE surname;", "ORDER customers BY surname SELECT surname;"], "ORDER BY sorts the result. ASC means ascending, from A to Z.", "core"],
          ["A table Orders has a CustomerID field that links to the primary key of Customers. What is CustomerID in Orders?", "A foreign key", ["A primary key", "A wildcard", "A Boolean field"], "It is a field in one table that refers to the primary key of another table, so it is a foreign key.", "core"],
          ["What does the query SELECT * FROM books; return?", "Every column of every row in the books table.", ["Only the first row of books.", "Only the column names of books.", "The number of rows in books."], "The asterisk * is a wildcard meaning all columns, so the query returns the whole table.", "foundation"],
          ["Which data type is most suitable for a field storing a date of birth?", "Date", ["Boolean", "Float", "Image"], "A date field stores calendar dates and allows date comparisons and sorting.", "foundation"],
          ["Which SQL condition finds pupils whose name starts with the letter A?", "WHERE name LIKE 'A%'", ["WHERE name = 'A'", "WHERE name LIKE '%A'", "WHERE name > 'A'"], "LIKE 'A%' matches any text beginning with A, because % stands for any sequence of characters.", "core"]
        ]
      },
      {
        id: "networks-protocols", year: 9, name: "Networks, protocols & the internet", unit: "Networks",
        blurb: "See how packets travel and which protocols power the web, email and more.",
        facts: [
          ["Protocol", "An agreed set of rules that controls how devices communicate over a network."],
          ["TCP", "A transport protocol that breaks data into packets, checks they arrive and retransmits lost packets."],
          ["IP", "A protocol that addresses packets and routes them across interconnected networks."],
          ["UDP", "A fast transport protocol that sends packets without checking that they arrive."],
          ["HTTP", "The protocol used by web browsers and web servers to request and transfer web pages."],
          ["HTTPS", "HTTP sent over an encrypted connection, protecting data in transit."],
          ["FTP", "A protocol used to upload and download files between a client and a server."],
          ["SMTP", "A protocol used to send email from a client or server."],
          ["IMAP", "A protocol that keeps email on the server and lets a user read and manage it from several devices."],
          ["POP", "An email protocol that typically downloads messages to one device and removes them from the server."],
          ["Packet", "A small unit of data sent across a network, containing header information and a payload."],
          ["Packet switching", "Breaking data into packets that can take different routes and are reassembled at the destination."],
          ["DNS", "The protocol and system that resolve domain names into IP addresses."],
          ["IPv4", "A 32-bit addressing scheme written as four denary numbers separated by dots."],
          ["IPv6", "A 128-bit addressing scheme written as hexadecimal groups, created to provide far more addresses."]
        ],
        extras: [
          ["Which protocol adds encryption so that data sent to a website cannot be read in transit?", "HTTPS", ["HTTP", "SMTP", "FTP"], "HTTPS is HTTP carried over an encrypted connection such as TLS, so eavesdroppers cannot read the data.", "foundation"],
          ["A video call drops a few frames but stays smooth because it does not wait for lost packets to be resent. Which protocol is most likely used?", "UDP", ["TCP", "SMTP", "IMAP"], "UDP sends packets quickly without acknowledgements or retransmission, which suits real-time media where waiting would cause delay.", "stretch"],
          ["Which protocol is used to send an email from a mail app to a mail server?", "SMTP", ["IMAP", "HTTP", "FTP"], "SMTP (Simple Mail Transfer Protocol) is used for sending and relaying email. IMAP and POP are for retrieving it.", "core"],
          ["What is the main job of IP?", "To address packets and route them between networks.", ["To display web pages.", "To store files on a server.", "To check that every packet arrives in order."], "IP provides logical addressing and routing. Reliability and ordering are handled by TCP, not IP.", "core"],
          ["Why is a web page split into packets before it is sent?", "Small packets can be routed independently and resent if damaged or lost.", ["Each packet can then be encrypted with a different password.", "Packets let the page load without an IP address.", "Splitting the page removes the need for a protocol."], "Packet switching allows efficient use of networks and lets only damaged or lost packets be retransmitted.", "core"],
          ["Which addressing scheme uses 128 bits and is written in hexadecimal groups?", "IPv6", ["IPv4", "MAC", "HTTP"], "IPv6 uses 128-bit addresses, written as hexadecimal groups separated by colons, giving a vastly larger address space than IPv4.", "foundation"],
          ["Which statement about IMAP and POP is correct?", "IMAP keeps mail on the server so several devices can stay in sync; POP usually downloads it to one device.", ["IMAP only sends mail; POP only receives it.", "POP keeps mail on the server; IMAP deletes it immediately.", "Both are used only for encrypting web pages."], "IMAP manages mail on the server, which suits multiple devices. POP typically downloads and removes messages from the server.", "stretch"],
          ["Which protocol would a web browser use to request a normal unencrypted web page?", "HTTP", ["HTTPS", "FTP", "SMTP"], "HTTP is the standard protocol for requesting and transferring web pages without encryption.", "foundation"],
          ["What does the header of a network packet contain?", "Control information such as source and destination addresses, plus metadata.", ["Only the user’s private password.", "The entire web page in a single block.", "A physical copy of the router."], "The header holds addressing and control details, while the payload carries the actual data.", "core"]
        ]
      },
      {
        id: "cpu-architecture", year: 10, name: "CPU architecture & performance", unit: "Computer systems", gen: "cs-clock-cycles",
        blurb: "Follow instructions through the CPU and explain what makes a processor faster.",
        facts: [
          ["Fetch–decode–execute cycle", "The repeating process in which the CPU fetches an instruction, decodes it and carries it out."],
          ["Program counter (PC)", "The register holding the memory address of the next instruction to fetch."],
          ["Memory address register (MAR)", "The register that holds the address of the memory location currently being read from or written to."],
          ["Memory data register (MDR)", "The register that holds the data or instruction just fetched from, or about to be written to, memory."],
          ["Current instruction register (CIR)", "The register that holds the instruction currently being decoded and executed."],
          ["Accumulator", "The register that stores the result of calculations performed by the ALU."],
          ["Control unit", "The CPU component that decodes instructions and sends control signals to other parts of the computer."],
          ["Arithmetic Logic Unit (ALU)", "The CPU component that performs arithmetic and logical operations."],
          ["Cache", "Small, fast memory inside or close to the CPU that stores frequently used instructions and data."],
          ["Pipelining", "Overlapping the stages of several instructions so that more than one instruction is processed at once."],
          ["Clock speed", "The number of cycles the CPU completes per second, usually measured in gigahertz."],
          ["Core", "A separate processing unit on a CPU chip that can execute its own instruction stream."],
          ["Embedded system", "A dedicated computer built into a larger device to control a specific function."],
          ["Virtual machine", "Software that imitates a complete computer so that another operating system can run on it."]
        ],
        extras: [
          ["In which order does the CPU process an instruction?", "Fetch, decode, execute", ["Decode, fetch, execute", "Execute, decode, fetch", "Fetch, execute, decode"], "The CPU first fetches the instruction from memory, then decodes what it means, then executes it.", "foundation"],
          ["Which register holds the address of the next instruction to be fetched?", "Program counter", ["Accumulator", "Memory data register", "Current instruction register"], "The program counter stores the address of the next instruction, ready for the fetch stage.", "core"],
          ["Which register holds the instruction while it is being decoded?", "Current instruction register (CIR)", ["Memory address register (MAR)", "Program counter (PC)", "Accumulator"], "The fetched instruction is copied into the CIR so the control unit can decode it.", "core"],
          ["What is the main benefit of cache memory?", "It reduces how often the CPU has to wait for slower main memory.", ["It increases the size of secondary storage.", "It removes the need for a clock.", "It permanently backs up user files."], "Cache stores frequently used data and instructions close to the CPU, reducing memory access delays.", "core"],
          ["Why can a quad-core CPU complete more work per second than a single-core CPU of the same clock speed?", "Four cores can execute several instruction streams in parallel.", ["Each core has exactly four times the cache.", "A quad-core CPU has no need for RAM.", "Four cores increase the clock speed by four times."], "Each core is a separate processing unit. More cores allow parallel execution, though speed-up depends on the task.", "core"],
          ["A CPU runs at 3.0 GHz. How many clock cycles does it complete in one second?", "3,000,000,000", ["3,000", "3,000,000", "30,000,000"], "1 GHz = 1,000,000,000 cycles per second, so 3.0 GHz = 3,000,000,000 cycles per second.", "foundation"],
          ["What is the role of the control unit during the fetch–decode–execute cycle?", "It decodes instructions and sends signals that coordinate the other components.", ["It stores the results of arithmetic permanently.", "It turns the instruction into a network packet.", "It displays the result on the monitor."], "The control unit decodes each instruction and sends control signals to registers, the ALU and memory.", "core"],
          ["Which change is most likely to improve the performance of a CPU-bound program on the same computer?", "Using more CPU cores to run parts of the program in parallel.", ["Installing a larger monitor.", "Increasing the size of the hard drive.", "Changing the keyboard layout."], "A CPU-bound program spends most of its time computing, so parallel processing across more cores can reduce run time.", "stretch"],
          ["What is the difference between the MAR and the MDR during a fetch?", "The MAR holds the address to read from; the MDR holds the data or instruction that comes back.", ["The MAR holds the instruction; the MDR holds the address.", "The MAR performs calculations; the MDR stores the result.", "They are two names for the program counter."], "The CPU places the address in the MAR, reads memory, and the returned contents are stored in the MDR.", "stretch"]
        ]
      },
      {
        id: "memory-storage", year: 10, name: "Memory & storage", unit: "Computer systems",
        blurb: "Compare RAM, ROM, cache and storage devices, and explain virtual memory.",
        facts: [
          ["RAM", "Volatile main memory that stores the operating system, programs and data currently in use."],
          ["ROM", "Non-volatile read-only memory that stores the bootstrap loader and firmware."],
          ["Virtual memory", "A section of secondary storage used as extra RAM when main memory is full."],
          ["Flash memory", "Non-volatile storage that can be erased and rewritten electrically, used in SSDs and memory cards."],
          ["Cache", "Fast memory between the CPU and RAM that stores frequently used instructions and data."],
          ["Secondary storage", "Non-volatile storage for files and programs that must remain when the power is off."],
          ["Magnetic storage", "Storage that uses magnetised areas on a spinning platter to record data."],
          ["Optical storage", "Storage that uses a laser to read and write pits and lands on a disc."],
          ["Solid-state storage", "Storage with no moving parts that stores data electronically in flash memory."],
          ["Capacity", "The amount of data a storage device can hold, measured in bytes and their multiples."],
          ["Read/write speed", "How quickly data can be transferred to or from a storage device."],
          ["Durability", "How well a storage device resists damage, shock and wear over time."],
          ["Portability", "How easy it is to move a storage device between locations and devices."],
          ["Cost per gigabyte", "The price of storing one gigabyte of data on a device."]
        ],
        extras: [
          ["Which type of memory loses its contents when the computer is switched off?", "RAM", ["ROM", "SSD", "Flash memory card"], "RAM is volatile: it needs power to hold data. ROM and flash storage are non-volatile.", "foundation"],
          ["Why does a computer use virtual memory?", "To keep programs running when RAM is full by temporarily moving inactive pages to storage.", ["To make RAM non-volatile.", "To increase the clock speed of the CPU.", "To connect the computer to a WAN."], "When RAM fills up, the operating system moves less-used pages to a swap file on secondary storage.", "core"],
          ["What is a disadvantage of virtual memory?", "Accessing secondary storage is much slower than accessing RAM, so the computer can slow down.", ["It deletes all files when RAM is empty.", "It prevents the operating system from loading.", "It makes ROM volatile."], "Disk or SSD access is far slower than RAM, so heavy swapping (thrashing) slows the computer.", "core"],
          ["Which storage device is most suitable for a photographer who needs high capacity at low cost in a desktop archive?", "Magnetic hard disk drive", ["Small USB flash drive", "CD-R", "CPU register"], "Hard disk drives offer large capacity at a low cost per gigabyte, which suits desktop archives.", "core"],
          ["Which storage characteristic makes an SSD more suitable than an HDD for a laptop that is carried around?", "An SSD has no moving parts, so it is more resistant to shock.", ["An SSD uses spinning platters.", "An SSD has unlimited capacity.", "An SSD cannot be overwritten."], "Because SSDs have no moving parts, they are less likely to be damaged by drops and movement.", "core"],
          ["Which unit is equal to 1,000,000,000 bytes using decimal prefixes?", "1 GB", ["1 MB", "1 KB", "1 TB"], "Using decimal prefixes, 1 KB = 1,000 bytes, 1 MB = 1,000,000 bytes and 1 GB = 1,000,000,000 bytes.", "foundation"],
          ["Why is ROM described as non-volatile and read-only in normal operation?", "It keeps its contents without power and is normally only read at startup.", ["It stores user documents that are regularly edited.", "It is directly connected to the internet.", "It clears itself every time the CPU executes an instruction."], "ROM keeps firmware such as the boot loader permanently and is normally read rather than written during everyday use.", "foundation"],
          ["A program is running slowly because the computer keeps swapping pages between RAM and the hard disk. Which upgrade is most likely to help?", "Adding more RAM", ["Adding a larger monitor", "Replacing the keyboard", "Installing a larger hard disk only"], "More RAM lets more active pages stay in main memory, reducing slow swapping to storage.", "core"],
          ["Which optical storage type has the largest capacity of the options below?", "Blu-ray disc", ["CD-ROM", "DVD-ROM", "3.5-inch floppy disk"], "A Blu-ray disc holds about 25 GB (single layer), compared with about 4.7 GB for DVD and about 700 MB for CD.", "foundation"]
        ]
      },
      {
        id: "gcse-networks-security", year: 10, name: "Networks, protocols & security", unit: "Networks",
        blurb: "Evaluate network topologies, transmission media and the main cyber threats.",
        facts: [
          ["LAN", "A network covering a small area, usually owned and managed by one organisation."],
          ["WAN", "A network covering a large area that connects multiple LANs, often using leased lines."],
          ["Topology", "The arrangement of devices and connections in a network."],
          ["Star topology", "A network layout where every device connects to a central switch or hub."],
          ["Mesh topology", "A network layout where devices connect to several others so data can take alternative routes."],
          ["Wireless access point", "A device that lets wireless devices join a wired network."],
          ["NIC", "A network interface card that lets a device connect to a network and has a unique MAC address."],
          ["Transmission media", "The physical or wireless paths, such as copper cable, fibre optic or radio waves, that carry network signals."],
          ["DNS", "The system that maps domain names to IP addresses."],
          ["DHCP", "A protocol that automatically assigns IP addresses and network settings to devices."],
          ["Encryption", "Encoding data with a key so it cannot be read by anyone who does not have the key."],
          ["Malware", "Software designed to cause harm, steal data or gain unauthorised access."],
          ["Phishing", "Fraudulent messages that trick users into revealing sensitive information or clicking malicious links."],
          ["Brute-force attack", "Repeatedly trying passwords or keys until the correct one is guessed."],
          ["Denial-of-service attack", "Flooding a service with traffic so that legitimate users cannot access it."],
          ["SQL injection", "Entering malicious SQL through an input field to read or change a database without permission."]
        ],
        extras: [
          ["Which network topology gives every device a direct connection to a central switch?", "Star topology", ["Mesh topology", "Bus topology", "Ring topology"], "In a star topology each device has its own link to the central device.", "foundation"],
          ["What is a disadvantage of a full mesh topology compared with a star topology?", "It needs many more cables or connections, which increases cost and complexity.", ["Devices cannot communicate with each other.", "It cannot use any switches.", "It only works with one device."], "A full mesh needs a link between every pair of devices, so the amount of cabling and hardware grows quickly.", "stretch"],
          ["Which protocol automatically gives a laptop an IP address when it joins a network?", "DHCP", ["DNS", "SMTP", "FTP"], "DHCP (Dynamic Host Configuration Protocol) assigns IP addresses and other settings automatically.", "core"],
          ["A school wants to reduce the risk of a brute-force attack on its login system. Which control is most direct?", "Lock accounts temporarily after repeated failed login attempts.", ["Display the password hint on the login screen.", "Use shorter passwords.", "Turn off HTTPS."], "Rate limiting or temporary lockout makes repeated guessing impractical, directly countering brute-force attacks.", "core"],
          ["Which address is used by switches to forward frames inside a LAN?", "MAC address", ["IP address", "Domain name", "Port number"], "Switches work at the data-link layer and forward frames using MAC addresses.", "core"],
          ["What makes fibre-optic cable different from copper cable?", "It carries data as pulses of light and is less affected by electrical interference.", ["It carries data as sound waves through the air.", "It can only carry one bit in total.", "It uses no transmission media."], "Fibre-optic cable uses light pulses through glass or plastic, giving high bandwidth and resistance to electromagnetic interference.", "core"],
          ["A website is flooded with fake requests so real customers cannot use it. What type of attack is this?", "Denial-of-service attack", ["SQL injection", "Phishing", "Brute-force cipher"], "A denial-of-service attack overwhelms a service with traffic so legitimate users cannot access it.", "core"],
          ["An attacker types ' OR '1'='1 into a login form to try to bypass a database check. What attack is this?", "SQL injection", ["Denial-of-service", "Phishing email", "DNS spoofing"], "The input contains SQL code that changes the query’s logic, which is SQL injection.", "stretch"],
          ["Which combination best improves the security of data sent over a public Wi-Fi network?", "A VPN or HTTPS connection that encrypts the data in transit.", ["Turning off the firewall.", "Sharing the Wi-Fi password publicly.", "Using the same short password for every site."], "Encryption makes traffic unreadable to others on the public network, while the other choices weaken security.", "core"]
        ]
      },
      {
        id: "data-representation-gcse", year: 10, name: "Data representation (GCSE)", unit: "Data representation", gen: "cs-data-gcse",
        blurb: "Calculate file sizes and work with binary, hexadecimal, parity and two’s complement.",
        facts: [
          ["Bit", "A binary digit, either 0 or 1."],
          ["Byte", "A group of 8 bits."],
          ["Nibble", "A group of 4 bits, equal to one hexadecimal digit."],
          ["Decimal prefix", "A prefix meaning a power of 10, such as kilo- meaning 1,000 in 1 kB = 1,000 bytes."],
          ["Kibi- (binary)", "A prefix meaning 1,024 (2¹⁰), as in 1 KiB = 1,024 bytes."],
          ["Sign bit", "The most significant bit in a signed binary number, showing whether the value is positive or negative."],
          ["Two’s complement", "A method of representing negative binary numbers by inverting the bits and adding 1."],
          ["Character set", "A list of characters and the unique binary code assigned to each one."],
          ["ASCII", "A 7-bit character encoding standard for English letters, digits and symbols."],
          ["Unicode", "A character encoding standard that represents characters from many languages and symbol sets."],
          ["Colour depth", "The number of bits used to store each pixel’s colour."],
          ["Resolution", "The number of pixels in an image, given as width × height."],
          ["Metadata", "Data stored in a file that describes the file, such as image dimensions or sound duration."],
          ["Lossy compression", "Compression that permanently removes some data to reduce file size."],
          ["Lossless compression", "Compression that reduces file size without losing any original data."],
          ["Run-length encoding", "A lossless method that stores repeated values as a count plus the value."]
        ],
        extras: [
          ["How many different values can be represented with 5 bits?", "32", ["10", "16", "25"], "With n bits there are 2^n patterns. 2^5 = 32.", "foundation"],
          ["What is the 8-bit two’s complement representation of -5?", "11111011", ["00000101", "11111010", "10000101"], "+5 is 00000101. Invert the bits to get 11111010, then add 1 to get 11111011.", "stretch"],
          ["What is the denary value of the 8-bit two’s complement number 11110000?", "-16", ["240", "-15", "-112"], "The sign bit is 1, so it is negative. Invert the bits: 00001111. Add 1: 00010000 = 16. So the value is -16.", "stretch"],
          ["An image is 1,000 pixels wide and 500 pixels high with a colour depth of 8 bits. What is its uncompressed file size in bytes?", "500,000", ["4,000,000", "62,500", "1,500,000"], "Total bits = 1,000 × 500 × 8 = 4,000,000. Divide by 8 to get bytes: 500,000 bytes.", "stretch"],
          ["Why does increasing colour depth increase file size?", "More bits are stored for every pixel, so the total number of bits rises.", ["It increases the number of pixels in the image.", "It converts the image into a vector graphic.", "It removes the need for a file header."], "File size depends on pixels × colour depth. More bits per pixel means more data for the same image size.", "core"],
          ["How many characters can be represented by extended 8-bit ASCII?", "256", ["8", "128", "512"], "8 bits give 2^8 = 256 possible codes. Standard ASCII uses 7 bits (128 codes).", "stretch"],
          ["A bitmap uses 24-bit colour. How many bits are needed for 10 pixels, without compression or metadata?", "240", ["34", "80", "2400"], "24 bits per pixel × 10 pixels = 240 bits.", "foundation"],
          ["Which statement correctly compares lossy and lossless compression?", "Lossy removes some data permanently; lossless allows the original data to be restored exactly.", ["Lossless removes more data than lossy.", "Both restore the original file with no loss.", "Lossy compression is only used for text files."], "Lossy compression discards some detail to shrink files more, while lossless compression keeps enough data to rebuild the original exactly.", "core"],
          ["What is the main purpose of metadata in a sound file?", "It stores details such as sample rate, bit depth and duration alongside the audio data.", ["It replaces the audio samples with text.", "It encrypts the audio for every listener.", "It reduces the file to a single bit."], "Metadata describes the sound data so software knows how to play it, without being part of the audio samples themselves.", "core"]
        ]
      },
      {
        id: "algorithms-programming-gcse", year: 10, name: "Algorithms & programming fundamentals", unit: "Algorithms",
        blurb: "Use computational thinking, trace algorithms and choose effective test data.",
        facts: [
          ["Abstraction", "Removing unnecessary detail to focus on the important features of a problem."],
          ["Decomposition", "Breaking a problem into smaller subproblems that are easier to solve."],
          ["Algorithmic thinking", "Working out a clear, step-by-step method that solves a problem."],
          ["Flowchart", "A diagram using standard symbols to represent an algorithm."],
          ["Pseudocode", "A language-independent structured description of an algorithm."],
          ["Trace table", "A table used to record the values of variables as an algorithm runs step by step."],
          ["Syntax error", "A mistake in the grammar or spelling of code that stops it running."],
          ["Logic error", "A mistake in the algorithm’s reasoning that gives an incorrect result even though the code runs."],
          ["Runtime error", "An error that occurs while a program is running, such as dividing by zero or accessing a missing file."],
          ["Test plan", "A set of planned tests with normal, boundary and erroneous data and expected results."],
          ["Boundary data", "A test value at the very edge of what is accepted, such as 0 or 100 for a score from 0 to 100."],
          ["Normal data", "A typical valid test value that should be accepted by a program."],
          ["Erroneous data", "Invalid test data that a program should reject or handle safely."],
          ["Dry run", "Manually following an algorithm step by step to check its logic."]
        ],
        extras: [
          ["Which type of test data is 101 for a program that accepts scores from 0 to 100?", "Erroneous data", ["Normal data", "Boundary data", "Expected data"], "101 is outside the accepted range. 0 and 100 are boundary values; 101 is invalid, so it is erroneous data.", "core"],
          ["What is boundary data for a program that accepts ages from 11 to 18?", "11 and 18", ["14 and 15", "10 and 19", "21 and 30"], "Boundary data sits exactly on the edges of the accepted range, which are 11 and 18.", "core"],
          ["What is the output of:\nnum = 7\nif num % 2 == 0:\n    print('even')\nelse:\n    print('odd')", "odd", ["even", "7", "True"], "7 % 2 is 1 (the remainder when dividing by 2), so the condition is false and the else branch prints odd.", "foundation"],
          ["What does this algorithm do?\nSet total = 0\nFor each number in [4, 8, 2, 6]:\n    total = total + number\nOutput total", "Adds all four numbers and outputs 20.", ["Outputs the largest number, 8.", "Adds only 4 and 8, then outputs 12.", "Outputs the list of numbers unchanged."], "The loop adds every number to total: 4 + 8 + 2 + 6 = 20.", "core"],
          ["A program crashes with 'FileNotFoundError' when it tries to open a missing file. What type of error is this?", "Runtime error", ["Syntax error", "Logic error", "Abstraction error"], "The code is valid, but the error happens while the program is running when the file cannot be found.", "core"],
          ["A programmer uses a variable called total to store a list of names. Which problem does this most affect?", "Maintainability and readability of the code", ["The CPU clock speed", "The network bandwidth", "The colour depth of the screen"], "Meaningful variable names make code easier to understand and maintain. A misleading name makes the program harder to read and debug.", "stretch"],
          ["What is abstraction in problem solving?", "Ignoring unnecessary details so the important features of a problem can be focused on.", ["Writing every step in machine code.", "Running a program without testing it.", "Converting all data into binary by hand."], "Abstraction removes detail that does not matter for the problem, making it simpler to model and solve.", "foundation"],
          ["Which trace table row correctly records the values after the first two iterations of this loop?\ntotal = 0\nfor i in range(1, 5):\n    total = total + i", "After i = 1: total = 1; after i = 2: total = 3", ["After i = 1: total = 2; after i = 2: total = 4", "After i = 1: total = 0; after i = 2: total = 2", "After i = 1: total = 1; after i = 2: total = 4"], "Start total = 0. First i = 1: total = 0 + 1 = 1. Second i = 2: total = 1 + 2 = 3.", "core"],
          ["Why should a programmer test a solution with several sets of data rather than one?", "Different inputs can reveal errors that a single test would miss.", ["Each test makes the program run faster.", "More tests remove the need for an algorithm.", "Testing only matters for hardware."], "One test only checks one path through the program. Normal, boundary and erroneous tests exercise different cases.", "foundation"]
        ]
      },
      {
        id: "advanced-programming", year: 11, name: "Advanced programming & data structures", unit: "Programming", gen: "cs-python-advanced",
        blurb: "Use lists, dictionaries, functions, scope and recursion to write stronger programs.",
        facts: [
          ["2D array", "A structure that stores data in rows and columns, accessed using two indexes."],
          ["List comprehension", "A compact Python expression that builds a list from an iterable in one line."],
          ["Dictionary", "A Python data structure that stores key-value pairs and looks up values by key."],
          ["Tuple", "An ordered, immutable sequence of values in Python."],
          ["Immutable", "Describes a value or object that cannot be changed after it is created."],
          ["String slicing", "Taking a substring using start, stop and step indexes, where the stop index is excluded."],
          ["Procedure", "A subroutine that performs a task but does not return a value."],
          ["Function", "A subroutine that performs a task and returns a value."],
          ["Scope", "The part of a program where a variable or function can be accessed."],
          ["Local variable", "A variable declared inside a function and only accessible inside it."],
          ["Global variable", "A variable declared in the main program and accessible throughout the program."],
          ["Recursion", "A technique where a function calls itself to solve a smaller version of the same problem."],
          ["File handling", "Opening, reading, writing and closing files from a program."],
          ["Exception handling", "Using try and except blocks to deal with errors without crashing."],
          ["Validation", "Checking that input is sensible and within allowed rules before using it."]
        ],
        extras: [
          ["What does this code print?\nprint(len([10, 20, 30, 40]))", "4", ["3", "40", "100"], "The list has four items, so len() returns 4.", "foundation"],
          ["What does this code print?\nwords = ['cat', 'dog', 'fox']\nprint(words[-1])", "fox", ["cat", "dog", "-1"], "A negative index counts from the end. -1 refers to the last item, 'fox'.", "foundation"],
          ["What does this code output?\nprint([x * 2 for x in range(4)])", "[0, 2, 4, 6]", ["[2, 4, 6, 8]", "[0, 1, 2, 3]", "[0, 2, 4]"], "range(4) gives 0, 1, 2, 3. The comprehension doubles each value, producing [0, 2, 4, 6].", "stretch"],
          ["What is the output of:\ndef f(x):\n    return x + 1\nprint(f(f(2)))", "4", ["3", "5", "2"], "The inner call f(2) returns 3. The outer call f(3) then returns 4.", "core"],
          ["Which statement about a local variable is correct?", "It can only be used inside the function where it is declared.", ["It can be used in every function automatically.", "It is stored permanently in ROM.", "It must be a Boolean value."], "A local variable’s scope is limited to the function in which it is created.", "core"],
          ["A dictionary stores {'Ada': 12, 'Ben': 15}. What does the lookup scores['Ben'] return?", "15", ["12", "'Ben'", "It raises an error because Ben is second."], "Dictionaries look up values by key, so scores['Ben'] returns 15.", "core"],
          ["What is the base case in a recursive function?", "The condition that stops the recursion by returning a value without another recursive call.", ["The first recursive call inside the function.", "The largest input the function can take.", "The print statement at the end of the program."], "Every recursive function needs a base case so the chain of calls eventually stops.", "stretch"],
          ["Why is a tuple described as immutable?", "Its values cannot be changed after it is created.", ["It can store only numbers.", "It cannot be printed.", "It must be empty."], "Unlike a list, a tuple cannot have its items replaced or added after creation.", "core"],
          ["What does this code print?\nprint('revise'[::-1])", "esiver", ["revise", "rev", "esiv"], "A step of -1 moves through the string from the end to the start, reversing it to 'esiver'.", "stretch"]
        ]
      },
      {
        id: "boolean-logic-gcse", year: 11, name: "Boolean logic & truth tables", unit: "Computer systems", gen: "cs-boolean-gcse",
        blurb: "Simplify Boolean expressions using laws and complete truth-table reasoning.",
        facts: [
          ["Boolean algebra", "A branch of algebra in which variables take only the values 0 and 1."],
          ["Identity law", "A OR 0 = A, and A AND 1 = A."],
          ["Null law", "A OR 1 = 1, and A AND 0 = 0."],
          ["Idempotent law", "A OR A = A, and A AND A = A."],
          ["Complement law", "A OR NOT A = 1, and A AND NOT A = 0."],
          ["Double negation", "NOT (NOT A) = A."],
          ["Commutative law", "A AND B = B AND A, and A OR B = B OR A."],
          ["Associative law", "(A AND B) AND C = A AND (B AND C), and the same pattern holds for OR."],
          ["Distributive law", "A AND (B OR C) = (A AND B) OR (A AND C)."],
          ["De Morgan’s law (first)", "NOT (A AND B) = (NOT A) OR (NOT B)."],
          ["De Morgan’s law (second)", "NOT (A OR B) = (NOT A) AND (NOT B)."],
          ["NAND gate", "A gate that outputs 0 only when both inputs are 1 and is functionally complete on its own."],
          ["XOR gate", "A gate that outputs 1 when its inputs differ, equivalent to (A AND NOT B) OR (NOT A AND B)."]
        ],
        extras: [
          ["Which law shows that NOT (A AND B) is the same as (NOT A) OR (NOT B)?", "De Morgan’s law", ["Distributive law", "Identity law", "Complement law"], "De Morgan’s first law turns NOT of an AND into an OR of the negated inputs.", "core"],
          ["Which expression is equivalent to A AND (B OR C)?", "(A AND B) OR (A AND C)", ["(A OR B) AND (A OR C)", "(A AND B) OR C", "A AND B AND C"], "The distributive law expands A AND (B OR C) into (A AND B) OR (A AND C).", "core"],
          ["How many rows are in a full truth table for an expression with 4 inputs?", "16", ["4", "8", "32"], "Four inputs give 2^4 = 16 possible combinations, so the truth table has 16 rows.", "foundation"],
          ["What is NOT (A OR B) equivalent to?", "(NOT A) AND (NOT B)", ["(NOT A) OR (NOT B)", "A AND B", "(NOT A) OR B"], "De Morgan’s second law turns NOT of an OR into an AND of the negated inputs.", "core"],
          ["Which gate is functionally complete on its own, meaning any Boolean function can be built from copies of it?", "NAND", ["XOR", "AND", "OR"], "NAND is functionally complete: NOT, AND and OR can all be constructed using only NAND gates.", "stretch"],
          ["What is A XOR 1 equal to?", "NOT A", ["A", "0", "1"], "XOR gives 1 when inputs differ. If one input is always 1, the output is 1 when A = 0 and 0 when A = 1, which is NOT A.", "stretch"],
          ["Which pair of expressions is equivalent by the distributive law?", "A OR (B AND C) and (A OR B) AND (A OR C)", ["A AND B and B OR A", "A OR NOT A and 1", "NOT (A AND B) and (NOT A) AND (NOT B)"], "OR distributes over AND: A OR (B AND C) = (A OR B) AND (A OR C).", "stretch"],
          ["If A = 1 and B = 1, what is the value of (NOT A) OR B?", "1", ["0", "2", "It is undefined"], "NOT A = NOT 1 = 0. Then 0 OR 1 = 1.", "foundation"],
          ["Which expression represents A XOR B?", "(A AND NOT B) OR (NOT A AND B)", ["(A AND B) OR (NOT A AND NOT B)", "A OR B", "(A OR B) AND (A AND B)"], "XOR is true exactly when one input is true and the other is false: (A AND NOT B) OR (NOT A AND B).", "core"]
        ]
      },
      {
        id: "algorithms-gcse", year: 11, name: "Searching, sorting & algorithm design", unit: "Algorithms", gen: "cs-binary-search",
        blurb: "Compare algorithm efficiency and choose the right search or sort for the job.",
        facts: [
          ["Computational thinking", "The set of skills used to solve problems and design systems, including abstraction, decomposition and algorithmic thinking."],
          ["Searching algorithm", "An algorithm that finds the position of a target value in a data structure."],
          ["Linear search", "An algorithm that checks each item in turn until the target is found or the list ends."],
          ["Binary search", "An algorithm that repeatedly halves a sorted search range to locate a target."],
          ["Bubble sort", "A sorting algorithm that repeatedly swaps adjacent items that are out of order until a pass makes no swaps."],
          ["Merge sort", "A divide-and-conquer sort that splits a list into halves, sorts each half and merges them."],
          ["Insertion sort", "A sort that takes each item in turn and inserts it into its correct place in the already-sorted part."],
          ["Sorting algorithm", "An algorithm that arranges items in a chosen order, such as ascending or descending."],
          ["Time complexity", "A measure of how the running time of an algorithm grows as the input size increases."],
          ["O(n)", "Linear time complexity, where doubling the input size roughly doubles the work."],
          ["O(log n)", "Logarithmic time complexity, where the work grows very slowly as the input size increases."],
          ["O(n²)", "Quadratic time complexity, typical of algorithms with nested loops over the same input."],
          ["Linear search complexity", "O(n) in the worst case, because every item may need to be checked."],
          ["Binary search complexity", "O(log n) in the worst case, because each comparison halves the search range."]
        ],
        extras: [
          ["Which algorithm requires the data to be sorted before it can be used?", "Binary search", ["Linear search", "Bubble sort", "Insertion sort"], "Binary search discards half the remaining data at each step, which is only valid when the data is sorted.", "foundation"],
          ["What is the worst-case time complexity of binary search?", "O(log n)", ["O(1)", "O(n)", "O(n²)"], "Each comparison halves the search range, so binary search grows logarithmically: O(log n).", "core"],
          ["What is the worst-case time complexity of linear search?", "O(n)", ["O(log n)", "O(1)", "O(n²)"], "In the worst case every one of the n items is checked, so the work grows in proportion to n: O(n).", "core"],
          ["Which sorting algorithm is usually fastest for very large lists in the average case because it repeatedly splits the list in half?", "Merge sort", ["Bubble sort", "Linear search", "Binary search"], "Merge sort uses divide and conquer and has O(n log n) time complexity, which scales well for large lists.", "core"],
          ["Why is bubble sort generally considered inefficient for large lists?", "It makes many comparisons and swaps, giving quadratic time complexity in the worst case.", ["It can only sort numbers up to 10.", "It requires the list to be encrypted first.", "It performs no comparisons at all."], "Bubble sort uses nested passes and comparisons, so its worst-case time complexity is O(n²).", "stretch"],
          ["A sorted list has 1,024 items. What is the maximum number of comparisons binary search needs? (log₂ 1024 = 10)", "10", ["1,024", "512", "100"], "Each comparison halves the list. 2^10 = 1024, so at most 10 comparisons reduce 1,024 items to one.", "stretch"],
          ["In which situation is linear search a better choice than binary search?", "When the list is unsorted or very small.", ["When the list is huge and already sorted.", "When no comparisons are allowed.", "When the task is to sort the list."], "Binary search needs sorted data. Linear search works on any list and is simple enough to be efficient on small or unsorted lists.", "core"],
          ["What does O(n²) time complexity mean for an algorithm processing n items?", "The number of operations grows roughly in proportion to n squared.", ["It always finishes in 2 seconds.", "It uses exactly two variables.", "It halves the input at every step."], "O(n²) is quadratic growth: doubling n roughly quadruples the work.", "core"],
          ["A binary search compares a target with the middle item, then ignores one half of the list. What property makes this safe?", "The list is sorted, so the target cannot be in the discarded half.", ["The list has no duplicate values.", "The middle item is always the target.", "The list contains only even numbers."], "Sorted order guarantees that every item in one half is either too small or too large, so that half can be discarded.", "core"]
        ]
      },
      {
        id: "databases-sql-gcse", year: 11, name: "Relational databases & SQL", unit: "Databases", gen: "cs-sql-gcse",
        blurb: "Design linked tables, choose keys and write SQL with aggregates and groups.",
        facts: [
          ["Relational database", "A database organised into tables that are linked by primary and foreign keys."],
          ["Entity", "A real-world thing or category, such as a customer or order, about which data is stored."],
          ["Attribute", "A property or field that describes an entity, such as a customer’s surname."],
          ["Primary key", "A field, or set of fields, that uniquely identifies each record in a table."],
          ["Foreign key", "A field in one table that refers to the primary key in another table, creating a relationship."],
          ["One-to-many relationship", "A relationship where one record in table A can link to many records in table B, but each B record links to only one A record."],
          ["Many-to-many relationship", "A relationship where many records in one table can link to many records in another, usually using a junction table."],
          ["SQL", "Structured Query Language, used to define, query and modify relational databases."],
          ["SELECT", "The SQL clause that specifies which columns to return."],
          ["WHERE", "The SQL clause that filters rows using a condition."],
          ["ORDER BY", "The SQL clause that sorts the result set, with ASC for ascending or DESC for descending."],
          ["GROUP BY", "The SQL clause that groups rows with the same values so aggregate functions can be applied."],
          ["Aggregate function", "A function such as COUNT, SUM, AVG, MIN or MAX that calculates a single value from a set of rows."],
          ["JOIN", "An SQL operation that combines rows from two tables using a matching column."],
          ["INSERT INTO", "The SQL statement that adds a new row to a table."],
          ["UPDATE", "The SQL statement that changes existing values in rows of a table."],
          ["DELETE FROM", "The SQL statement that removes rows from a table."]
        ],
        extras: [
          ["Which SQL clause would you use to find the total score of each class from a results table?", "GROUP BY class with SUM(score)", ["ORDER BY score only", "WHERE score > 0 only", "SELECT class without any function"], "GROUP BY class creates one group per class, and SUM(score) totals the scores within each group.", "stretch"],
          ["A table Orders has CustomerID that references Customers.CustomerID. What is this relationship if one customer can place many orders?", "One-to-many", ["Many-to-many", "One-to-one", "No relationship"], "One customer links to many orders, while each order belongs to one customer, so it is one-to-many.", "core"],
          ["Which SQL statement adds a row with name 'Maya' to the students(name) table?", "INSERT INTO students (name) VALUES ('Maya');", ["ADD ROW students (name) = 'Maya';", "INSERT students SET name = 'Maya';", "UPDATE students VALUES ('Maya');"], "INSERT INTO names the table and columns, and VALUES supplies the new data.", "core"],
          ["What does SELECT COUNT(*) FROM orders; return?", "The number of rows in the orders table.", ["The total value of all orders.", "The first row of orders.", "The names of all columns in orders."], "COUNT(*) counts rows. It does not add up values from a column, which would need SUM.", "foundation"],
          ["Which SQL clause filters groups after grouping, for example groups with more than 10 orders?", "HAVING", ["WHERE", "ORDER BY", "SELECT"], "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY, so it can test aggregate values.", "stretch"],
          ["What is a junction table used for in a many-to-many relationship?", "It stores pairs of foreign keys, one from each linked table.", ["It stores backup copies of every table.", "It replaces all primary keys with passwords.", "It sorts every query automatically."], "A junction table breaks a many-to-many relationship into two one-to-many relationships by holding foreign keys from both tables.", "stretch"],
          ["Which query returns the average price from the products table?", "SELECT AVG(price) FROM products;", ["SELECT AVERAGE(price) FROM products;", "SELECT SUM(price) FROM products;", "SELECT price AVG FROM products;"], "The aggregate function for a mean in SQL is AVG, and SUM would give a total instead.", "core"],
          ["Why is a foreign key useful for keeping data accurate?", "The database can reject a value that does not match any primary key in the linked table.", ["It automatically encrypts every row.", "It guarantees that no two customers have the same name.", "It deletes duplicate tables."], "Referential integrity means a foreign key must point to an existing record, preventing orphaned or invalid links.", "core"],
          ["Which SQL statement changes the price to 12 for every product whose ProductID is 5?", "UPDATE products SET price = 12 WHERE ProductID = 5;", ["INSERT INTO products SET price = 12 WHERE ProductID = 5;", "DELETE FROM products WHERE price = 12 AND ProductID = 5;", "SELECT price = 12 FROM products WHERE ProductID = 5;"], "UPDATE changes existing rows, SET gives the new value, and WHERE limits which rows are changed.", "core"]
        ]
      },
      {
        id: "computing-impacts", year: 11, name: "Software, testing & digital impacts", unit: "Digital literacy",
        blurb: "Weigh the legal, ethical, environmental and social effects of computing.",
        facts: [
          ["Computer Misuse Act 1990", "UK law that criminalises unauthorised access to computers, data or programs."],
          ["Data Protection Act 2018", "The UK law that sets out data protection rules and the role of the Information Commissioner’s Office."],
          ["UK GDPR", "The UK regulation that gives people rights over their personal data and requires organisations to protect it lawfully."],
          ["Copyright, Designs and Patents Act 1988", "UK law that protects creative works, software and other original material from being copied without permission."],
          ["Freedom of Information Act 2000", "UK law that gives the public the right to request recorded information held by public authorities."],
          ["Digital divide", "The gap between people who have reliable access to technology and skills and those who do not."],
          ["E-waste", "Discarded electronic equipment, which can contain harmful materials and valuable metals."],
          ["Carbon footprint", "The total greenhouse gas emissions caused directly or indirectly by an activity or product."],
          ["Net neutrality", "The principle that internet providers should treat all traffic equally without blocking or slowing particular services."],
          ["Open source software", "Software whose source code is published so anyone can inspect, modify and distribute it under its licence."],
          ["Proprietary software", "Software whose source code is kept private and whose use is restricted by a licence."],
          ["Piracy", "Illegally copying, downloading or distributing copyrighted software or media."],
          ["Accessibility", "Designing technology so that people with disabilities can use it effectively."],
          ["Automation", "Using technology to carry out tasks with little or no human intervention."],
          ["AI bias", "When a machine-learning system produces unfair results because of bias in its training data or design."],
          ["Algorithmic decision-making", "Using an algorithm to make or support decisions that affect people, such as hiring or lending."]
        ],
        extras: [
          ["Which law makes it a criminal offence to access a computer or data without permission?", "Computer Misuse Act 1990", ["Copyright, Designs and Patents Act 1988", "Freedom of Information Act 2000", "Data Protection Act 2018"], "The Computer Misuse Act 1990 covers unauthorised access to computers and data, plus related offences.", "foundation"],
          ["An organisation collects personal data for a survey but uses it for marketing without telling people. Which principle is most directly broken?", "Personal data should be used only for the stated, lawful purpose.", ["Software must be written in an object-oriented language.", "All computers must have at least 8 GB of RAM.", "Emails must be sent using SMTP."], "Data protection law requires organisations to be transparent and use personal data only for specified, lawful purposes.", "core"],
          ["What is the digital divide?", "The gap between people with reliable access to technology and skills and those without.", ["The difference between RAM and ROM.", "The split between open source and proprietary licences.", "The number of bits in an IP address."], "The digital divide describes unequal access to devices, connectivity and digital skills.", "foundation"],
          ["Which action best reduces a school’s e-waste?", "Reuse or recycle old devices through an approved scheme.", ["Put old computers in general rubbish bins.", "Leave old monitors switched on overnight.", "Print more copies of every document."], "Reuse and certified recycling recover materials and keep harmful substances out of landfill.", "foundation"],
          ["What does it mean for software to be open source?", "Its source code is available for people to inspect, modify and share under its licence.", ["It is always free of bugs.", "It cannot be used by companies.", "It has no licence conditions at all."], "Open source means the source code is available under a licence that allows inspection and usually modification and redistribution. It can still have licence terms.", "core"],
          ["A recruitment algorithm rejects far more qualified candidates from one group because its training data reflected past discrimination. What is this an example of?", "AI bias", ["Lossless compression", "Net neutrality", "A syntax error"], "Bias in training data can lead a model to repeat unfair patterns, which is AI bias.", "core"],
          ["Why is accessibility an important consideration when designing a website?", "It helps people with a range of disabilities perceive, understand and operate the site.", ["It makes every image automatically open source.", "It removes the need for any testing.", "It guarantees a top search ranking."], "Accessible design, such as keyboard navigation and good contrast, lets more people use the site independently.", "core"],
          ["Which example best shows automation changing employment?", "A warehouse uses robots to move stock, so fewer people are needed for that task.", ["A worker uses a spell-checker before sending an email.", "A shop changes its logo colour.", "A student reads a book about computing."], "Automation replaces or changes human tasks. Warehouse robots directly reduce the number of people needed for stock movement.", "core"],
          ["A streamer notices their video loads slowly while a paid fast-lane service from the same provider loads quickly. Which principle is most directly relevant?", "Net neutrality", ["Copyright", "E-waste", "Two-factor authentication"], "Net neutrality is about treating all internet traffic equally rather than favouring paid services.", "stretch"]
        ]
      }
    ]
  });
})();
