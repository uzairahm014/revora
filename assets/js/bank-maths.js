/* Revora Maths question bank — Year 7 to Year 11 (England-style KS3 and GCSE). */
(function () {
  "use strict";

  const RB = window.RevoraBank;

  /* ---------- Shared helpers for procedural generators ---------- */
  function clean(value) {
    return String(value).toLowerCase().replace(/[“”"']/g, "").replace(/\s+/g, " ").trim();
  }

  function textMcq(H, q, correct, candidates, why, diff) {
    const seen = new Set([clean(correct)]);
    const wrongs = [];
    for (const candidate of candidates) {
      const text = String(candidate);
      const key = clean(text);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      wrongs.push(text);
      if (wrongs.length === 3) break;
    }
    return H.mcq(q, String(correct), wrongs, why, diff || "core");
  }

  function numberMcq(H, q, correct, candidates, why, diff) {
    const seen = new Set([clean(correct)]);
    const wrongs = [];
    const pool = candidates.concat([correct + 1, correct - 1, correct + 2, correct + 3, correct + 5, correct + 10]);
    for (const candidate of pool) {
      const text = String(candidate);
      const key = clean(text);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      wrongs.push(text);
      if (wrongs.length === 3) break;
    }
    return H.mcq(q, String(correct), wrongs, why, diff || "core");
  }

  function safePickUnique(rng, pool, count) {
    return rng.shuffle(pool).slice(0, count);
  }

  function fractionText(n, d) {
    const g = H_gcd(n, d) || 1;
    return (n / g) + "/" + (d / g);
  }

  function H_gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a;
  }

  function H_lcm(a, b) {
    return Math.abs(a * b) / H_gcd(a, b);
  }

  function roundTo(value, dp) {
    const f = Math.pow(10, dp == null ? 2 : dp);
    return Math.round((Number(value) + Number.EPSILON) * f) / f;
  }

  RB.registerSubject({
    id: "maths",
    name: "Maths",
    tagline: "Numbers, patterns and problem solving.",
    icon: "maths",
    theme: "lime",
    blurb: "Build confidence with number, algebra, geometry and statistics.",
    topics: [
      /* ================= YEAR 7 ================= */
      {
        id: "number-sense",
        year: 7,
        name: "Number sense & place value",
        unit: "Number",
        blurb: "Place value, negatives, factors, multiples, primes and the order of operations.",
        facts: [
          ["Place value", "The value of a digit based on its position in a number"],
          ["Prime number", "A whole number greater than 1 with exactly two factors: 1 and itself"],
          ["Composite number", "A whole number greater than 1 that has more than two factors"],
          ["Square number", "The result of multiplying an integer by itself"],
          ["Cube number", "The result of multiplying an integer by itself three times"],
          ["Factor", "A whole number that divides another number exactly with no remainder"],
          ["Multiple", "The result of multiplying a number by a positive whole number"],
          ["Highest common factor (HCF)", "The largest number that divides exactly into two or more numbers"],
          ["Lowest common multiple (LCM)", "The smallest positive number that is a multiple of two or more numbers"],
          ["Integer", "A whole number, positive, negative or zero, with no fractional part"],
          ["Negative number", "A number less than zero, found to the left of zero on a number line"],
          ["Order of operations (BIDMAS)", "The rule that brackets and indices come first, then division and multiplication, then addition and subtraction"],
          ["Rounding", "Replacing a number with a nearby value of a chosen accuracy"]
        ],
        extras: [
          ["Work out 6 + 3 × 4.", "18", ["36", "24", "14"], "Multiply first: 3 × 4 = 12, then 6 + 12 = 18.", "foundation"],
          ["Work out −5 + 8.", "3", ["−13", "13", "−3"], "Start at −5 on a number line and move 8 places right to reach 3.", "foundation"],
          ["Which of these numbers is prime?", "29", ["21", "27", "33"], "29 has only two factors, 1 and 29. The others are divisible by 3.", "core"],
          ["What is the HCF of 18 and 24?", "6", ["12", "3", "72"], "The factors of 18 are 1, 2, 3, 6, 9, 18. The factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. The largest shared factor is 6.", "core"],
          ["What is the LCM of 4 and 6?", "12", ["24", "10", "2"], "Multiples of 4: 4, 8, 12, … Multiples of 6: 6, 12, … The smallest shared multiple is 12.", "core"],
          ["Round 3,478 to the nearest 100.", "3,500", ["3,400", "3,480", "3,000"], "The tens digit is 7, so round the hundreds digit up: 3,478 rounds to 3,500.", "foundation"]
        ],
        gen: "m-number-sense"
      },
      {
        id: "fractions-percentages",
        year: 7,
        name: "Fractions, decimals & percentages",
        unit: "Number",
        blurb: "Fraction operations, equivalence, decimals and percentage of amounts.",
        facts: [
          ["Numerator", "The top number of a fraction, showing how many equal parts are taken"],
          ["Denominator", "The bottom number of a fraction, showing how many equal parts make a whole"],
          ["Equivalent fractions", "Fractions that have the same value but different numerators and denominators"],
          ["Simplifying a fraction", "Dividing the numerator and denominator by their highest common factor"],
          ["Improper fraction", "A fraction whose numerator is greater than or equal to its denominator"],
          ["Mixed number", "A number made of a whole number and a proper fraction"],
          ["Percentage", "A fraction out of 100, shown with the % symbol"],
          ["Decimal", "A number written with digits after a decimal point to show parts of a whole"],
          ["Percentage of an amount", "A part of a quantity found by multiplying by the percentage written as a decimal or fraction"],
          ["Recurring decimal", "A decimal in which a digit or group of digits repeats forever"],
          ["Terminating decimal", "A decimal that ends after a finite number of digits"],
          ["Ordering fractions", "Putting fractions in size order by rewriting them with a common denominator"]
        ],
        extras: [
          ["What is 2/3 of 18?", "12", ["6", "27", "9"], "Divide 18 by 3 to get 6, then multiply by 2 to get 12.", "foundation"],
          ["Write 0.375 as a fraction in its simplest form.", "3/8", ["375/100", "3/5", "5/8"], "0.375 = 375/1000. Dividing top and bottom by 125 gives 3/8.", "core"],
          ["What is 35% of 60?", "21", ["20", "25", "18"], "10% of 60 is 6, so 30% is 18 and 5% is 3. Then 18 + 3 = 21.", "core"],
          ["Work out 3/4 + 1/8.", "7/8", ["4/12", "1/2", "6/8"], "Change 3/4 to 6/8, then add: 6/8 + 1/8 = 7/8.", "core"],
          ["Which fraction is larger: 3/5 or 5/8?", "5/8", ["3/5", "They are equal", "It cannot be compared"], "Use a common denominator of 40: 3/5 = 24/40 and 5/8 = 25/40, so 5/8 is larger.", "stretch"],
          ["Write 45% as a decimal.", "0.45", ["4.5", "0.045", "45"], "45% means 45 out of 100, and 45 ÷ 100 = 0.45.", "foundation"]
        ],
        gen: "m-fractions-percentages"
      },
      {
        id: "algebra-basics",
        year: 7,
        name: "Algebra foundations",
        unit: "Algebra",
        blurb: "Variables, expressions, simplifying, substitution and solving simple equations.",
        facts: [
          ["Variable", "A letter or symbol that represents an unknown or changing value"],
          ["Expression", "A collection of numbers, variables and operations without an equals sign"],
          ["Equation", "A mathematical statement saying two expressions are equal"],
          ["Term", "A single number, variable or product of numbers and variables separated by + or − signs"],
          ["Coefficient", "The number multiplying a variable in a term"],
          ["Constant", "A term that has a fixed value and contains no variable"],
          ["Like terms", "Terms that have exactly the same variable part and can be added or subtracted"],
          ["Substitute", "Replace a variable with a given number to work out an expression's value"],
          ["Inverse operation", "The operation that undoes another, such as addition undoing subtraction"],
          ["Formula", "A rule connecting quantities, usually written with an equals sign"],
          ["Sequence", "An ordered list of numbers or terms that follow a pattern"],
          ["nth term", "A rule that lets you find any term of a sequence from its position number n"]
        ],
        extras: [
          ["Simplify 3x + 5x − 2.", "8x − 2", ["8x − 2x", "7x", "10x − 2"], "3x and 5x are like terms: 3x + 5x = 8x. The −2 stays unchanged, giving 8x − 2.", "foundation"],
          ["Solve x + 7 = 19.", "x = 12", ["x = 26", "x = 11", "x = 7"], "Subtract 7 from both sides: x = 19 − 7 = 12.", "foundation"],
          ["If x = 4, work out the value of 3x − 5.", "7", ["12", "17", "2"], "3x means 3 × 4 = 12, then 12 − 5 = 7.", "core"],
          ["Solve 4x = 28.", "x = 7", ["x = 24", "x = 32", "x = 112"], "Divide both sides by 4: x = 28 ÷ 4 = 7.", "foundation"],
          ["Find the nth term of the sequence 5, 9, 13, 17, …", "4n + 1", ["4n − 1", "5n + 4", "n + 4"], "The common difference is 4, so compare 4n with the sequence: 4, 8, 12, 16. Each term is 1 more, so the rule is 4n + 1.", "stretch"],
          ["Expand 3(x + 4).", "3x + 12", ["3x + 4", "x + 12", "3x + 7"], "Multiply both terms inside the bracket by 3: 3 × x = 3x and 3 × 4 = 12.", "core"]
        ],
        gen: "m-algebra-basics"
      },
      {
        id: "geometry-measure",
        year: 7,
        name: "Geometry & measure",
        unit: "Geometry",
        blurb: "Perimeter, area, volume, angle facts and metric units of measure.",
        facts: [
          ["Perimeter", "The total distance around the outside of a two-dimensional shape"],
          ["Area", "The amount of flat surface inside a two-dimensional shape, measured in square units"],
          ["Area of a triangle", "Half the base multiplied by the perpendicular height"],
          ["Area of a parallelogram", "The base multiplied by the perpendicular height"],
          ["Volume of a cuboid", "Length multiplied by width multiplied by height"],
          ["Angle on a straight line", "Angles that meet on a straight line add up to 180°"],
          ["Angles in a triangle", "The three interior angles of any triangle add up to 180°"],
          ["Angles around a point", "Angles that meet at a point add up to 360°"],
          ["Vertically opposite angles", "The opposite angles formed when two straight lines cross; they are equal"],
          ["Metric units of length", "Millimetres, centimetres, metres and kilometres"],
          ["Metric units of mass", "Milligrams, grams and kilograms"],
          ["Metric units of capacity", "Millilitres, litres and cubic centimetres"]
        ],
        extras: [
          ["A rectangle is 7 cm long and 4 cm wide. What is its area?", "28 cm²", ["22 cm²", "11 cm²", "28 cm"], "Area of a rectangle = length × width = 7 × 4 = 28 cm².", "foundation"],
          ["A triangle has base 10 cm and perpendicular height 6 cm. What is its area?", "30 cm²", ["60 cm²", "16 cm²", "30 cm"], "Area = ½ × base × height = ½ × 10 × 6 = 30 cm².", "core"],
          ["Two angles in a triangle are 65° and 48°. What is the third angle?", "67°", ["113°", "77°", "247°"], "Angles in a triangle add to 180°: 180 − 65 − 48 = 67°.", "core"],
          ["A cuboid is 3 cm by 4 cm by 5 cm. What is its volume?", "60 cm³", ["12 cm³", "47 cm³", "60 cm²"], "Volume = length × width × height = 3 × 4 × 5 = 60 cm³.", "core"],
          ["A square has sides of length 6 cm. What is its perimeter?", "24 cm", ["36 cm", "12 cm", "24 cm²"], "Perimeter = 4 × side length = 4 × 6 = 24 cm.", "foundation"],
          ["Convert 2.5 kg to grams.", "2,500 g", ["250 g", "25,000 g", "2,500 mg"], "1 kg = 1,000 g, so 2.5 × 1,000 = 2,500 g.", "foundation"]
        ],
        gen: "m-geometry-measure"
      },
      {
        id: "probability-statistics",
        year: 7,
        name: "Probability & statistics",
        unit: "Statistics",
        blurb: "Averages, range, simple probability and reading frequency data.",
        facts: [
          ["Probability", "A number from 0 to 1 that measures how likely an event is to happen"],
          ["Impossible event", "An event with a probability of 0"],
          ["Certain event", "An event with a probability of 1"],
          ["Outcomes", "The possible results of a chance experiment"],
          ["Equally likely outcomes", "Outcomes that all have the same chance of happening"],
          ["Mean", "The sum of all values divided by how many values there are"],
          ["Median", "The middle value when the data are arranged in order"],
          ["Mode", "The value that appears most often in a set of data"],
          ["Range", "The difference between the largest and smallest values in a data set"],
          ["Frequency", "The number of times a particular value or event occurs"],
          ["Sample", "A smaller group chosen from a population to gather information"],
          ["Bar chart", "A graph using bars of equal width to show the frequency of categories"]
        ],
        extras: [
          ["A fair six-sided die is rolled once. What is the probability of rolling an even number?", "1/2", ["1/3", "2/3", "1/6"], "The even outcomes are 2, 4 and 6: 3 out of 6 outcomes, and 3/6 = 1/2.", "foundation"],
          ["Find the mean of 4, 7, 8, 9 and 12.", "8", ["7", "9", "40"], "Add the values: 4 + 7 + 8 + 9 + 12 = 40. Divide by 5: 40 ÷ 5 = 8.", "foundation"],
          ["Find the median of 3, 5, 8, 9 and 12.", "8", ["5", "9", "7.4"], "The values are already in order. The middle value, in position 3, is 8.", "foundation"],
          ["Find the mode of 2, 4, 4, 7 and 9.", "4", ["7", "9", "2"], "The value 4 appears twice; every other value appears once.", "foundation"],
          ["Find the range of 14, 3, 9, 21 and 7.", "18", ["21", "17", "10"], "Range = largest − smallest = 21 − 3 = 18.", "core"],
          ["A bag has 2 red, 3 blue and 5 green counters. One counter is picked at random. What is the probability that it is blue?", "3/10", ["3/7", "1/3", "2/10"], "There are 2 + 3 + 5 = 10 counters in total, and 3 are blue, so the probability is 3/10.", "core"]
        ],
        gen: "m-probability-statistics"
      },

      /* ================= YEAR 8 ================= */
      {
        id: "proportional-reasoning",
        year: 8,
        name: "Ratio & proportional reasoning",
        unit: "Number",
        blurb: "Simplify and share ratios, use scale factors, rates and the unitary method.",
        facts: [
          ["Ratio", "A comparison of two or more quantities by division"],
          ["Simplifying a ratio", "Dividing every part by the same common factor"],
          ["Equivalent ratios", "Ratios that compare quantities in the same proportion"],
          ["Direct proportion", "A relationship where one quantity increases at the same rate as the other"],
          ["Unitary method", "Finding the value of one unit first, then multiplying to find the required amount"],
          ["Scale factor", "The number by which every length of a shape is multiplied in an enlargement"],
          ["Map scale", "A ratio that compares a distance on a map to the real distance it represents"],
          ["Sharing in a ratio", "Dividing a total amount into parts that match a given ratio"],
          ["Inverse proportion", "A relationship where one quantity increases and the other decreases at the same rate"],
          ["Rate", "A ratio that compares two quantities with different units"],
          ["Best buy", "The option with the lowest cost per unit of product"],
          ["Speed", "The distance travelled in each unit of time"]
        ],
        extras: [
          ["Simplify the ratio 12 : 18.", "2 : 3", ["6 : 9", "3 : 2", "1 : 6"], "Divide both parts by their HCF, 6: 12 ÷ 6 = 2 and 18 ÷ 6 = 3, giving 2 : 3.", "foundation"],
          ["Share £60 in the ratio 2 : 3. What is the larger share?", "£36", ["£24", "£30", "£40"], "There are 2 + 3 = 5 parts, so one part is £60 ÷ 5 = £12. The larger share is 3 × £12 = £36.", "core"],
          ["Five pens cost £3.50. How much do eight pens cost at the same rate?", "£5.60", ["£5.00", "£4.80", "£6.40"], "One pen costs £3.50 ÷ 5 = £0.70. Eight pens cost 8 × £0.70 = £5.60.", "core"],
          ["A map has a scale of 1 : 50,000. A distance on the map is 4 cm. What real distance does this represent in kilometres?", "2 km", ["20 km", "200 km", "0.2 km"], "4 cm × 50,000 = 200,000 cm. Divide by 100,000 to convert to kilometres: 2 km.", "stretch"],
          ["A recipe for 4 people uses 300 g of rice. How much rice is needed for 6 people?", "450 g", ["400 g", "600 g", "200 g"], "Rice per person is 300 ÷ 4 = 75 g. For 6 people: 75 × 6 = 450 g.", "core"],
          ["y is directly proportional to x. When x = 3, y = 12. Find y when x = 7.", "28", ["16", "21", "36"], "The constant of proportionality is 12 ÷ 3 = 4, so y = 4x. When x = 7, y = 4 × 7 = 28.", "stretch"]
        ],
        gen: "m-proportional-reasoning"
      },
      {
        id: "indices-roots",
        year: 8,
        name: "Indices, roots & standard form",
        unit: "Number",
        blurb: "Powers, roots, prime factorisation, index laws and standard form.",
        facts: [
          ["Power", "The number of times a base is multiplied by itself"],
          ["Base", "The number that is multiplied by itself in a power"],
          ["Square root", "A value that gives the original number when multiplied by itself"],
          ["Cube root", "A value that gives the original number when multiplied by itself three times"],
          ["Prime factorisation", "Writing a number as a product of its prime factors"],
          ["Prime factor", "A factor of a number that is itself a prime number"],
          ["Index law for multiplication", "When multiplying powers of the same base, add the indices"],
          ["Index law for division", "When dividing powers of the same base, subtract the indices"],
          ["Power of a power", "When raising a power to another power, multiply the indices"],
          ["Standard form", "A number written as a × 10ⁿ where 1 ≤ a < 10 and n is an integer"],
          ["HCF using prime factors", "The product of the lowest power of each prime factor common to all the numbers"],
          ["LCM using prime factors", "The product of the highest power of every prime factor present in the numbers"]
        ],
        extras: [
          ["Work out 2⁵.", "32", ["10", "25", "64"], "2⁵ = 2 × 2 × 2 × 2 × 2 = 32.", "foundation"],
          ["What is √144?", "12", ["72", "14", "24"], "12 × 12 = 144, so the square root of 144 is 12.", "foundation"],
          ["What is ∛27?", "3", ["9", "27", "6"], "3 × 3 × 3 = 27, so the cube root of 27 is 3.", "core"],
          ["Write 60 as a product of its prime factors.", "2² × 3 × 5", ["2 × 3 × 10", "4 × 15", "2 × 30"], "60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5 = 2² × 3 × 5.", "core"],
          ["Work out 3⁴ × 3². Give your answer as a power of 3 and as a number.", "3⁶ = 729", ["3⁸ = 6,561", "3⁶ = 243", "9⁶ = 531,441"], "Add the indices: 3⁴ × 3² = 3⁶. Then 3⁶ = 729.", "stretch"],
          ["Write 45,000 in standard form.", "4.5 × 10⁴", ["45 × 10³", "4.5 × 10³", "4.5 × 10⁵"], "Place the decimal point after the first non-zero digit to get 4.5. The point moves 4 places, so the power is 10⁴.", "core"]
        ],
        gen: "m-indices-roots"
      },
      {
        id: "linear-equations-graphs",
        year: 8,
        name: "Linear equations & graphs",
        unit: "Algebra",
        blurb: "Solve linear equations and link straight-line graphs to gradients and intercepts.",
        facts: [
          ["Linear equation", "An equation whose variables are raised only to the power 1 and whose graph is a straight line"],
          ["Gradient", "The measure of how steep a line is: the change in y divided by the change in x"],
          ["y-intercept", "The point where a line crosses the y-axis"],
          ["x-intercept", "The point where a line crosses the x-axis"],
          ["Gradient–intercept form", "The equation y = mx + c, where m is the gradient and c is the y-intercept"],
          ["Parallel lines", "Lines in the same plane that have the same gradient and never meet"],
          ["Midpoint", "The point halfway between two points, found by averaging their x- and y-coordinates"],
          ["Origin", "The point (0, 0) where the x-axis and y-axis meet"],
          ["x-axis", "The horizontal number line on a coordinate grid, where y = 0"],
          ["y-axis", "The vertical number line on a coordinate grid, where x = 0"],
          ["Rearranging an equation", "Changing the subject of an equation using inverse operations"],
          ["Solution of an equation", "A value that makes the two sides of the equation equal"]
        ],
        extras: [
          ["Find the gradient of the line through (0, 1) and (2, 5).", "2", ["4", "1/2", "3"], "Gradient = change in y ÷ change in x = (5 − 1) ÷ (2 − 0) = 4 ÷ 2 = 2.", "core"],
          ["What is the y-intercept of the line y = 3x − 2?", "−2", ["3", "2", "−3"], "In y = mx + c, the y-intercept is c. Here c = −2, so the line crosses the y-axis at (0, −2).", "foundation"],
          ["Solve 3(x + 2) = 18.", "x = 4", ["x = 8", "x = 6", "x = 5"], "Divide both sides by 3: x + 2 = 6. Subtract 2: x = 4.", "core"],
          ["Find the midpoint of the line segment joining (2, 3) and (8, 7).", "(5, 5)", ["(6, 5)", "(5, 4)", "(10, 10)"], "Average the x-coordinates: (2 + 8) ÷ 2 = 5. Average the y-coordinates: (3 + 7) ÷ 2 = 5. The midpoint is (5, 5).", "core"],
          ["A straight line has gradient 4 and y-intercept 1. What is its equation?", "y = 4x + 1", ["y = x + 4", "y = 4x − 1", "y = 1x + 4"], "Using y = mx + c with m = 4 and c = 1 gives y = 4x + 1.", "foundation"],
          ["Find the x-intercept of the line y = 2x − 6.", "3", ["−6", "6", "−3"], "At the x-intercept, y = 0: 0 = 2x − 6, so 2x = 6 and x = 3.", "stretch"]
        ],
        gen: "m-linear-equations-graphs"
      },
      {
        id: "angles-polygons",
        year: 8,
        name: "Angles & polygons",
        unit: "Geometry",
        blurb: "Angle facts, parallel lines and the interior and exterior angles of polygons.",
        facts: [
          ["Acute angle", "An angle measuring less than 90°"],
          ["Right angle", "An angle measuring exactly 90°"],
          ["Obtuse angle", "An angle between 90° and 180°"],
          ["Reflex angle", "An angle between 180° and 360°"],
          ["Complementary angles", "Two angles that add up to 90°"],
          ["Supplementary angles", "Two angles that add up to 180°"],
          ["Alternate angles", "Equal angles on opposite sides of a transversal between parallel lines, forming a Z shape"],
          ["Corresponding angles", "Equal angles in matching positions at each intersection of a transversal with parallel lines, forming an F shape"],
          ["Co-interior angles", "Angles on the same side of a transversal between parallel lines that add to 180°, forming a C shape"],
          ["Interior angle sum of a polygon", "(n − 2) × 180°, where n is the number of sides"],
          ["Regular polygon", "A polygon with all sides equal and all interior angles equal"],
          ["Exterior angles of a polygon", "The angles outside a polygon that add up to 360° when one is taken at each vertex"]
        ],
        extras: [
          ["Two angles in a triangle are 90° and 35°. What is the third angle?", "55°", ["65°", "125°", "45°"], "Angles in a triangle add to 180°: 180 − 90 − 35 = 55°.", "foundation"],
          ["What is the size of each exterior angle of a regular pentagon?", "72°", ["108°", "60°", "90°"], "Exterior angles add to 360°. A regular pentagon has 5 equal exterior angles: 360° ÷ 5 = 72°.", "core"],
          ["What is the size of each interior angle of a regular hexagon?", "120°", ["60°", "108°", "135°"], "Each exterior angle is 360° ÷ 6 = 60°. Interior angle = 180° − 60° = 120°.", "core"],
          ["Two co-interior angles are formed between parallel lines. One angle is 115°. What is the other angle?", "65°", ["115°", "245°", "75°"], "Co-interior angles add to 180°: 180 − 115 = 65°.", "core"],
          ["Each exterior angle of a regular polygon is 45°. How many sides does the polygon have?", "8", ["6", "10", "4"], "Exterior angles add to 360°, so the number of sides is 360 ÷ 45 = 8.", "stretch"],
          ["What is the sum of the interior angles of a decagon (10 sides)?", "1,440°", ["1,800°", "360°", "1,620°"], "Use (n − 2) × 180° with n = 10: (10 − 2) × 180° = 8 × 180° = 1,440°.", "stretch"]
        ],
        gen: "m-angles-polygons"
      },
      {
        id: "statistics-probability",
        year: 8,
        name: "Statistical reasoning & probability",
        unit: "Statistics",
        blurb: "Frequency tables, relative frequency, expected results and sample spaces.",
        facts: [
          ["Frequency table", "A table that shows how often each value or group of values occurs"],
          ["Grouped data", "Data collected into intervals rather than listed as individual values"],
          ["Class interval", "A range of values used to group data, such as 10 ≤ x < 20"],
          ["Modal class", "The class interval with the highest frequency"],
          ["Mean from a frequency table", "The sum of each value multiplied by its frequency, divided by the total frequency"],
          ["Relative frequency", "The frequency of an event divided by the total number of trials"],
          ["Expected frequency", "Relative frequency or probability multiplied by the number of trials"],
          ["Two-way table", "A table that records data for two different categorical variables"],
          ["Sample space diagram", "A table or grid listing all possible outcomes of two events"],
          ["Biased sample", "A sample that does not fairly represent the population"],
          ["Random sample", "A sample in which every member of the population has an equal chance of being chosen"],
          ["Scatter graph", "A graph that plots pairs of numerical values as points to show a relationship"]
        ],
        extras: [
          ["A frequency table shows values 0, 1, 2 and 3 with frequencies 4, 6, 8 and 2. What is the mean?", "1.4", ["2", "1.5", "2.8"], "Σfx = (0×4) + (1×6) + (2×8) + (3×2) = 0 + 6 + 16 + 6 = 28. Total frequency = 20, so the mean is 28 ÷ 20 = 1.4.", "core"],
          ["An event occurs 18 times in 50 trials. What is its relative frequency?", "0.36", ["0.18", "0.5", "3.6"], "Relative frequency = frequency ÷ total trials = 18 ÷ 50 = 0.36.", "core"],
          ["The probability of winning a game is 0.3. If you play 200 times, how many wins would you expect?", "60", ["30", "600", "20"], "Expected frequency = probability × number of trials = 0.3 × 200 = 60.", "foundation"],
          ["A grouped frequency table has modal frequencies: 8 for 10 ≤ x < 20, 14 for 20 ≤ x < 30, and 5 for 30 ≤ x < 40. What is the modal class?", "20 ≤ x < 30", ["10 ≤ x < 20", "30 ≤ x < 40", "10 ≤ x ≤ 40"], "The modal class is the interval with the highest frequency, which is 14 for 20 ≤ x < 30.", "foundation"],
          ["In a frequency table the total frequency is 25 and Σfx = 100. What is the mean?", "4", ["25", "2.5", "5"], "Mean = Σfx ÷ total frequency = 100 ÷ 25 = 4.", "core"],
          ["A fair 4-section spinner and a fair 5-section spinner are spun together. How many outcomes are in the sample space?", "20", ["9", "16", "25"], "Multiply the number of outcomes for each spinner: 4 × 5 = 20.", "core"]
        ],
        gen: "m-statistics-probability"
      }
      ,
      /* ================= YEAR 9 ================= */
      {
        id: "surds-indices",
        year: 9,
        name: "Indices, surds & standard form",
        unit: "Number",
        blurb: "Index laws, negative and fractional powers, surds and standard form calculations.",
        facts: [
          ["Index law for multiplication", "Powers of the same base are multiplied by adding their indices"],
          ["Index law for division", "Powers of the same base are divided by subtracting their indices"],
          ["Power of a power", "A power raised to another power has its indices multiplied"],
          ["Zero index", "Any non-zero number raised to the power 0 equals 1"],
          ["Negative index", "A power with a negative index is the reciprocal of the same power with a positive index"],
          ["Fractional index", "An index of 1/n represents the nth root of the base"],
          ["Standard form", "A compact way to write very large or very small numbers as a × 10ⁿ, where 1 ≤ a < 10"],
          ["Surd", "An irrational number left in root form, such as √2 or √5"],
          ["Like surds", "Surds with the same number inside the root, which can be added or subtracted"],
          ["Rationalising the denominator", "Rewriting a fraction so that no surd remains in the denominator"],
          ["Conjugate", "A binomial surd with the sign between its two terms changed, used to rationalise a denominator"],
          ["Simplest surd form", "A surd written with the smallest possible whole number inside the root"]
        ],
        extras: [
          ["What is the value of 2⁰?", "1", ["0", "2", "0.5"], "Any non-zero number to the power 0 equals 1.", "foundation"],
          ["Write 5⁻² as a fraction.", "1/25", ["−25", "−10", "1/10"], "A negative index gives a reciprocal: 5⁻² = 1/5² = 1/25.", "core"],
          ["Work out 27^(1/3).", "3", ["9", "13.5", "81"], "A power of 1/3 means the cube root. Since 3³ = 27, 27^(1/3) = 3.", "core"],
          ["Simplify √50.", "5√2", ["2√5", "25√2", "10√5"], "50 = 25 × 2, so √50 = √25 × √2 = 5√2.", "core"],
          ["Work out √12 + √27 in simplest surd form.", "5√3", ["√39", "5√6", "13√3"], "√12 = 2√3 and √27 = 3√3. These are like surds, so 2√3 + 3√3 = 5√3.", "stretch"],
          ["Rationalise the denominator of 2/√2.", "√2", ["2", "1", "2√2"], "Multiply top and bottom by √2: (2√2)/2 = √2.", "stretch"]
        ],
        gen: "m-surds-indices"
      },
      {
        id: "quadratics",
        year: 9,
        name: "Quadratic expressions & equations",
        unit: "Algebra",
        blurb: "Expand, factorise and solve quadratics, including difference of two squares.",
        facts: [
          ["Quadratic expression", "An algebraic expression in which the highest power of the variable is 2"],
          ["Quadratic equation", "An equation that can be written in the form ax² + bx + c = 0, where a ≠ 0"],
          ["Expanding double brackets", "Multiplying each term in the first bracket by each term in the second bracket"],
          ["Factorising", "Rewriting an expression as a product of its factors"],
          ["Difference of two squares", "An expression of the form a² − b², which factorises to (a − b)(a + b)"],
          ["Perfect square", "An expression of the form (a + b)² or (a − b)² that comes from multiplying a bracket by itself"],
          ["Root of an equation", "A value of the variable that makes the equation true"],
          ["Quadratic formula", "x = (−b ± √(b² − 4ac)) / 2a, used to solve any quadratic equation"],
          ["Discriminant", "The part b² − 4ac under the square root in the quadratic formula; it tells how many real roots there are"],
          ["Completing the square", "Rewriting a quadratic in the form (x + p)² + q"],
          ["Parabola", "The symmetrical U-shaped curve formed by the graph of a quadratic function"],
          ["Line of symmetry", "The vertical line through the vertex that divides a parabola into two mirror-image halves"]
        ],
        extras: [
          ["Expand (x + 3)(x + 4).", "x² + 7x + 12", ["x² + 12x + 7", "x² + 7x + 7", "x² + 12"], "Multiply each term: x² + 4x + 3x + 12 = x² + 7x + 12.", "foundation"],
          ["Factorise x² + 7x + 10.", "(x + 2)(x + 5)", ["(x + 1)(x + 10)", "(x − 2)(x − 5)", "(x + 7)(x + 10)"], "Find two numbers with product 10 and sum 7: 2 and 5. So x² + 7x + 10 = (x + 2)(x + 5).", "core"],
          ["Solve x² − 9 = 0.", "x = 3 or x = −3", ["x = 3 only", "x = 9 or x = −9", "x = 0 or x = 3"], "This is a difference of two squares: (x − 3)(x + 3) = 0, so x = 3 or x = −3.", "core"],
          ["Solve x² − 5x + 6 = 0.", "x = 2 or x = 3", ["x = −2 or x = −3", "x = 1 or x = 6", "x = 5 or x = 6"], "Factorise: (x − 2)(x − 3) = 0. Setting each bracket to zero gives x = 2 or x = 3.", "core"],
          ["Write x² + 6x + 5 in the form (x + p)² + q. What are p and q?", "p = 3, q = −4", ["p = 3, q = 5", "p = 6, q = −31", "p = 3, q = 14"], "(x + 3)² = x² + 6x + 9. Subtracting 4 gives x² + 6x + 5, so p = 3 and q = −4.", "stretch"],
          ["Which expression is a difference of two squares?", "x² − 16", ["x² + 16", "x² − 8x + 16", "x² + 8x"], "x² − 16 = x² − 4², a difference of two squares that factorises to (x − 4)(x + 4).", "stretch"]
        ],
        gen: "m-quadratics"
      },
      {
        id: "simultaneous-inequalities",
        year: 9,
        name: "Simultaneous equations & inequalities",
        unit: "Algebra",
        blurb: "Solve pairs of equations and represent inequalities on number lines.",
        facts: [
          ["Simultaneous equations", "Two or more equations that must be satisfied by the same set of values at the same time"],
          ["Elimination method", "Adding or subtracting equations to remove one variable"],
          ["Substitution method", "Replacing one variable with an expression from another equation"],
          ["Inequality", "A mathematical statement that compares two expressions using <, >, ≤ or ≥"],
          ["Solution set", "The set of all values that satisfy an inequality or equation"],
          ["Strict inequality", "An inequality using < or > that does not include the boundary value"],
          ["Inclusive inequality", "A comparison using ≤ or ≥ that includes the boundary value in the solution"],
          ["Linear inequality", "An inequality in which the variable is raised only to the power 1"],
          ["Number line representation", "A diagram using an open or closed circle and an arrow to show all values in a solution set"],
          ["Integer solution", "A whole-number value that satisfies an equation or inequality"],
          ["Rearranging inequalities", "Using inverse operations while keeping the inequality valid, and reversing its sign when multiplying or dividing by a negative number"],
          ["Feasible region", "The area of a graph containing all points that satisfy a set of inequalities"]
        ],
        extras: [
          ["Solve the simultaneous equations x + y = 10 and x − y = 4. What is x?", "7", ["3", "6", "14"], "Add the equations: 2x = 14, so x = 7. Then y = 3.", "foundation"],
          ["Given 2x + 3y = 12 and x = 3, find y.", "2", ["3", "1", "6"], "Substitute x = 3: 6 + 3y = 12, so 3y = 6 and y = 2.", "core"],
          ["Solve the inequality 3x − 5 < 10.", "x < 5", ["x > 5", "x < 15", "x ≤ 5"], "Add 5: 3x < 15. Divide by 3: x < 5.", "core"],
          ["Solve the inequality 2x + 1 ≥ 9.", "x ≥ 4", ["x > 4", "x ≤ 4", "x ≥ 5"], "Subtract 1: 2x ≥ 8. Divide by 2: x ≥ 4.", "core"],
          ["How many integers satisfy 2 ≤ x < 6?", "4", ["3", "5", "6"], "The integers are 2, 3, 4 and 5. There are 4 of them.", "core"],
          ["Solve x/2 − 3 > 1.", "x > 8", ["x > 2", "x < 8", "x > 5"], "Add 3: x/2 > 4. Multiply by 2: x > 8.", "stretch"]
        ],
        gen: "m-simultaneous-inequalities"
      },
      {
        id: "pythagoras-trigonometry",
        year: 9,
        name: "Pythagoras, trigonometry & mensuration",
        unit: "Geometry",
        blurb: "Right-angled triangles, trigonometric ratios and the volume of solids.",
        facts: [
          ["Hypotenuse", "The longest side of a right-angled triangle, opposite the right angle"],
          ["Pythagoras' theorem", "In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides"],
          ["Pythagorean triple", "Three whole numbers that can be the side lengths of a right-angled triangle, such as 3, 4 and 5"],
          ["Opposite side", "The side of a right-angled triangle across from the angle being considered"],
          ["Adjacent side", "The side of a right-angled triangle next to the angle being considered that is not the hypotenuse"],
          ["SOHCAHTOA", "A memory aid linking sine to opposite over hypotenuse, cosine to adjacent over hypotenuse and tangent to opposite over adjacent"],
          ["Sine ratio", "The ratio of the length of the opposite side to the hypotenuse"],
          ["Cosine ratio", "The ratio of the length of the adjacent side to the hypotenuse"],
          ["Tangent ratio", "The ratio of the length of the opposite side to the adjacent side"],
          ["Angle of elevation", "The angle measured upwards from the horizontal to an object"],
          ["Angle of depression", "The angle measured downwards from the horizontal to an object"],
          ["Volume of a prism", "The cross-sectional area multiplied by the length of the prism"],
          ["Volume of a sphere", "Four-thirds multiplied by π multiplied by the cube of the radius"],
          ["Volume of a cone", "One-third multiplied by π multiplied by the square of the radius multiplied by the height"]
        ],
        extras: [
          ["A right-angled triangle has legs of length 6 cm and 8 cm. How long is the hypotenuse?", "10 cm", ["14 cm", "12 cm", "100 cm"], "Use Pythagoras: c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm.", "foundation"],
          ["A right-angled triangle has hypotenuse 13 cm and one leg 5 cm. How long is the other leg?", "12 cm", ["8 cm", "9 cm", "√194 cm"], "The missing leg squared is 13² − 5² = 169 − 25 = 144, so the leg is 12 cm.", "core"],
          ["What is the exact value of sin 30°?", "1/2", ["√3/2", "√2/2", "1"], "sin 30° = 0.5 = 1/2.", "core"],
          ["What is the exact value of tan 45°?", "1", ["0", "1/2", "√2"], "In a 45° right-angled triangle the opposite and adjacent sides are equal, so tan 45° = 1.", "core"],
          ["Which trigonometric ratio equals opposite ÷ adjacent?", "Tangent", ["Sine", "Cosine", "Hypotenuse"], "SOHCAHTOA gives tan = opposite ÷ adjacent.", "foundation"],
          ["A cone has radius 3 cm and height 4 cm. What is its volume, to 2 decimal places?", "37.70 cm³", ["113.10 cm³", "12.00 cm³", "150.80 cm³"], "V = ⅓πr²h = ⅓ × π × 3² × 4 = 12π ≈ 37.70 cm³.", "stretch"]
        ],
        gen: "m-pythagoras-trigonometry"
      },
      {
        id: "multiplicative-reasoning",
        year: 9,
        name: "Multiplicative reasoning",
        unit: "Number",
        blurb: "Compound measures, repeated percentage change, direct and inverse proportion.",
        facts: [
          ["Compound interest", "Interest calculated on the original amount and on interest already added, so the amount grows by the same multiplier each period"],
          ["Simple interest", "Interest calculated only on the original amount using the formula PRT/100"],
          ["Depreciation", "A repeated percentage decrease in the value of an item over time"],
          ["Reverse percentage", "Finding the original amount before a percentage change, given the final amount"],
          ["Direct proportion", "A relationship where the ratio y/x stays constant"],
          ["Inverse proportion", "A relationship where the product xy stays constant"],
          ["Constant of proportionality", "The fixed value k that links two proportional quantities in an equation such as y = kx"],
          ["Density", "Mass per unit volume, calculated as mass divided by volume"],
          ["Mass", "The amount of matter in an object, measured in grams or kilograms"],
          ["Volume", "The amount of space an object occupies, measured in cubic units"],
          ["Population density", "The average number of people per unit area in a region"],
          ["Pressure", "Force per unit area, calculated as force divided by area"]
        ],
        extras: [
          ["£1,000 is invested at 5% compound interest per year. How much is it worth after 2 years?", "£1,102.50", ["£1,100.00", "£1,102.00", "£1,050.00"], "Multiplier per year = 1.05. Amount = 1000 × 1.05² = 1000 × 1.1025 = £1,102.50.", "core"],
          ["After a 20% increase, a price is £72. What was the original price?", "£60", ["£57.60", "£90", "£52"], "The final price is 120% of the original, so original = 72 ÷ 1.2 = £60.", "stretch"],
          ["A solid has mass 300 g and volume 60 cm³. What is its density?", "5 g/cm³", ["18,000 g/cm³", "0.2 g/cm³", "360 g/cm³"], "Density = mass ÷ volume = 300 ÷ 60 = 5 g/cm³.", "core"],
          ["£2,000 is invested at 3% simple interest per year for 4 years. How much interest is earned in total?", "£240", ["£2,240", "£60", "£120"], "Simple interest = PRT/100 = (2000 × 3 × 4) ÷ 100 = £240.", "core"],
          ["A force of 60 N acts on an area of 0.5 m². What is the pressure?", "120 Pa", ["30 Pa", "60.5 Pa", "0.008 Pa"], "Pressure = force ÷ area = 60 ÷ 0.5 = 120 Pa.", "core"],
          ["A car worth £5,000 loses 10% of its value each year. What is it worth after 2 years?", "£4,050", ["£4,000", "£4,500", "£3,950"], "Multiplier per year = 0.9. Value = 5000 × 0.9² = 5000 × 0.81 = £4,050.", "stretch"]
        ],
        gen: "m-multiplicative-reasoning"
      },

      /* ================= YEAR 10 ================= */
      {
        id: "number-surds",
        year: 10,
        name: "Number, bounds & surds",
        unit: "Number",
        blurb: "Rational and irrational numbers, surds, bounds, error intervals and significant figures.",
        facts: [
          ["Rational number", "A number that can be written as a fraction p/q where p and q are integers and q ≠ 0"],
          ["Irrational number", "A number that cannot be written as a fraction of two integers; its decimal expansion never ends or repeats"],
          ["Surd", "An irrational number written as a root of a whole number, for example √7"],
          ["Rationalising the denominator", "Rewriting a fraction to remove a surd from the denominator without changing its value"],
          ["Conjugate", "An expression obtained by changing the sign between two terms, used to rationalise a denominator with two terms"],
          ["Upper bound", "The largest value a rounded measurement could have had before rounding"],
          ["Lower bound", "The smallest value a rounded measurement could have had before rounding"],
          ["Error interval", "The range of values between the lower bound and the upper bound of a rounded number"],
          ["Significant figures", "The digits in a number that give its accuracy, starting from the first non-zero digit"],
          ["Recurring decimal", "A decimal with a repeating digit or block of digits, which can be written as a fraction"],
          ["Standard form", "A way of writing numbers as a × 10ⁿ with 1 ≤ a < 10 and n an integer"],
          ["Terminating decimal", "A decimal that comes to an end after a finite number of digits"],
          ["Simplifying a surd", "Rewriting a root as a × √b where b is square-free, for example √18 = 3√2"]
        ],
        extras: [
          ["Simplify √72.", "6√2", ["3√8", "8√3", "2√6"], "72 = 36 × 2, so √72 = √36 × √2 = 6√2.", "core"],
          ["Expand and simplify (2 + √3)(2 − √3).", "1", ["4 − √3", "7", "−1"], "This is a difference of two squares: 2² − (√3)² = 4 − 3 = 1.", "stretch"],
          ["Rationalise the denominator of 6/√3.", "2√3", ["3√2", "6√3", "2"], "Multiply top and bottom by √3: (6√3)/3 = 2√3.", "stretch"],
          ["Write the recurring decimal 0.444… as a fraction in its simplest form.", "4/9", ["4/10", "44/100", "2/5"], "Let x = 0.444… Then 10x = 4.444… Subtracting gives 9x = 4, so x = 4/9.", "stretch"],
          ["A length is 7.4 cm correct to 1 decimal place. What is its error interval?", "7.35 ≤ x < 7.45", ["7.3 ≤ x < 7.5", "7.35 < x ≤ 7.45", "7.35 ≤ x ≤ 7.45"], "Half of 0.1 is 0.05. The lower bound is 7.4 − 0.05 = 7.35 and the upper bound is 7.4 + 0.05 = 7.45, with the upper bound not included.", "stretch"],
          ["Round 0.004827 to 2 significant figures.", "0.0048", ["0.00483", "0.0050", "0.48"], "The first two significant figures are 4 and 8. The next digit is 2, so the 8 stays: 0.0048.", "core"]
        ],
        gen: "m-number-surds"
      },
      {
        id: "quadratics-formulae",
        year: 10,
        name: "Quadratics & formulae",
        unit: "Algebra",
        blurb: "The quadratic formula, discriminant, completing the square and rearranging formulae.",
        facts: [
          ["Quadratic formula", "A formula that gives the solutions of ax² + bx + c = 0 as x = (−b ± √(b² − 4ac)) / 2a"],
          ["Discriminant", "The value b² − 4ac, which shows whether a quadratic has two, one or no real roots"],
          ["Completing the square", "Rewriting a quadratic in the form (x + p)² + q so its turning point can be found"],
          ["Turning point", "The highest or lowest point on the graph of a quadratic function"],
          ["Subject of a formula", "The single variable that is written alone on one side of a formula"],
          ["Rearranging formulae", "Using inverse operations to change the subject of a formula"],
          ["Algebraic fraction", "A fraction that contains a variable in the numerator, denominator or both"],
          ["Coefficient", "A number placed in front of a variable or power, such as 2 in 2x²"],
          ["Root", "A value of x for which a function equals zero, shown where a graph crosses the x-axis"],
          ["Repeated root", "A quadratic solution that occurs twice because the discriminant equals zero"],
          ["Iteration", "Repeating a formula using the previous result as the next input to get closer to a solution"],
          ["Identity", "An equation that is true for every value of the variable"]
        ],
        extras: [
          ["What is the discriminant of x² + 4x + 1 = 0?", "12", ["20", "8", "−4"], "b² − 4ac = 4² − 4 × 1 × 1 = 16 − 4 = 12.", "core"],
          ["How many real roots does x² + 6x + 9 = 0 have?", "One repeated root", ["Two distinct real roots", "No real roots", "Three real roots"], "The discriminant is 6² − 4 × 1 × 9 = 36 − 36 = 0, so there is one repeated root.", "core"],
          ["Solve 2x² − 7x + 3 = 0. What is the larger solution?", "3", ["0.5", "−3", "1.5"], "Factorise: (2x − 1)(x − 3) = 0, giving x = 0.5 or x = 3. The larger solution is 3.", "stretch"],
          ["Make a the subject of v = u + at.", "a = (v − u)/t", ["a = v − u − t", "a = (v + u)/t", "a = t(v − u)"], "Subtract u from both sides: v − u = at. Divide by t: a = (v − u)/t.", "core"],
          ["What is the turning point of y = (x − 3)² + 2?", "(3, 2)", ["(−3, 2)", "(3, −2)", "(−3, −2)"], "The square (x − 3)² is smallest (zero) when x = 3. Then y = 2, so the turning point is (3, 2).", "stretch"],
          ["Which equation has no real roots?", "x² + 1 = 0", ["x² − 1 = 0", "x² − 4x + 4 = 0", "x² − 5x + 6 = 0"], "For x² + 1 = 0, the discriminant is 0² − 4 × 1 × 1 = −4 < 0, so there are no real roots. The others have discriminants 4, 0 and 1, so each has at least one real root.", "stretch"]
        ],
        gen: "m-quadratics-formulae"
      },
      {
        id: "coordinate-graphs",
        year: 10,
        name: "Coordinate geometry & graphs",
        unit: "Algebra",
        blurb: "Gradients, midpoints, distances, intercepts and parallel or perpendicular lines.",
        facts: [
          ["Coordinate pair", "An ordered pair (x, y) that locates a point relative to the origin"],
          ["Origin", "The fixed point (0, 0) from which coordinates are measured"],
          ["Quadrant", "One of the four regions into which the coordinate axes divide a plane"],
          ["Gradient", "The change in y divided by the change in x between two points on a line"],
          ["y-intercept", "The y-coordinate of the point where a graph crosses the vertical axis, at x = 0"],
          ["x-intercept", "The x-coordinate of the point where a graph crosses the horizontal axis, at y = 0"],
          ["Midpoint", "The point halfway between two points, whose coordinates are the averages of the endpoints"],
          ["Distance formula", "√((x₂ − x₁)² + (y₂ − y₁)²), which gives the length of a line segment"],
          ["Parallel lines", "Straight lines that have equal gradients"],
          ["Perpendicular lines", "Straight lines that meet at 90°; their gradients multiply to −1"],
          ["Line segment", "The part of a straight line between two endpoints"],
          ["Reciprocal graph", "A curve of the form y = k/x with two branches that never touch the axes"]
        ],
        extras: [
          ["Find the gradient of the line through (1, 2) and (5, 10).", "2", ["1/2", "8", "4"], "Gradient = (10 − 2) ÷ (5 − 1) = 8 ÷ 4 = 2.", "foundation"],
          ["Find the midpoint of (−2, 5) and (6, 1).", "(2, 3)", ["(4, 3)", "(2, 6)", "(−4, 6)"], "Average the x-coordinates: (−2 + 6) ÷ 2 = 2. Average the y-coordinates: (5 + 1) ÷ 2 = 3. The midpoint is (2, 3).", "core"],
          ["A line has gradient 3/2. What is the gradient of a line perpendicular to it?", "−2/3", ["2/3", "−3/2", "3/2"], "Perpendicular gradients multiply to −1, so the negative reciprocal of 3/2 is −2/3.", "stretch"],
          ["What is the distance between (0, 0) and (6, 8)?", "10", ["14", "√48", "100"], "Distance = √(6² + 8²) = √(36 + 64) = √100 = 10.", "core"],
          ["Find the y-intercept of the line 2x + 3y = 12.", "4", ["6", "3", "12"], "At the y-intercept x = 0: 3y = 12, so y = 4.", "core"],
          ["Which line is parallel to y = 4x − 1 and passes through the origin?", "y = 4x", ["y = −4x", "y = x − 1", "y = 1/4 x"], "Parallel lines have the same gradient, 4. Passing through the origin means the y-intercept is 0, giving y = 4x.", "stretch"]
        ],
        gen: "m-coordinate-graphs"
      },
      {
        id: "trigonometry-geometry",
        year: 10,
        name: "Trigonometry & circle geometry",
        unit: "Geometry",
        blurb: "Sine and cosine rules, triangle area, exact values, arcs, sectors and circles.",
        facts: [
          ["Sine rule", "a/sin A = b/sin B = c/sin C, used to find sides or angles in any triangle"],
          ["Cosine rule", "a² = b² + c² − 2bc cos A, used when two sides and the included angle or all three sides are known"],
          ["Area of a triangle using sine", "Area = ½ab sin C, using two sides and the angle between them"],
          ["Exact value of sin 30°", "1/2"],
          ["Exact value of cos 30°", "√3/2"],
          ["Exact value of tan 45°", "1"],
          ["Exact value of sin 45°", "√2/2"],
          ["Unit circle", "A circle of radius 1 centred on the origin, used to define trigonometric functions for all angles"],
          ["Arc length", "The fraction θ/360 of a circle's circumference corresponding to a sector's angle"],
          ["Sector area", "The fraction θ/360 of a circle's area enclosed by two radii and an arc"],
          ["Tangent", "A straight line that touches a circle at exactly one point"],
          ["Chord", "A line segment whose endpoints both lie on a circle"],
          ["Segment", "The region between a chord and the arc that joins the chord's endpoints"]
        ],
        extras: [
          ["A triangle has sides 8 cm and 10 cm with an included angle of 30°. What is its area?", "20 cm²", ["40 cm²", "34.64 cm²", "80 cm²"], "Area = ½ab sin C = ½ × 8 × 10 × sin 30° = 40 × 0.5 = 20 cm².", "core"],
          ["In triangle ABC, angle A = 30°, angle B = 90° and side b = 10 cm. Find side a.", "5 cm", ["10 cm", "8.66 cm", "20 cm"], "By the sine rule, a/sin 30° = 10/sin 90°. So a = 10 × 0.5 ÷ 1 = 5 cm.", "stretch"],
          ["In triangle ABC, b = 5 cm, c = 8 cm and angle A = 60°. Find side a.", "7 cm", ["√39 cm", "√129 cm", "13 cm"], "a² = b² + c² − 2bc cos A = 25 + 64 − 2 × 5 × 8 × 0.5 = 89 − 40 = 49, so a = 7 cm.", "stretch"],
          ["A sector has radius 6 cm and angle 60°. What is its area, to 2 decimal places?", "18.85 cm²", ["12.00 cm²", "37.70 cm²", "6.28 cm²"], "Sector area = (60/360) × π × 6² = (1/6) × 36π = 6π ≈ 18.85 cm².", "core"],
          ["A sector has radius 10 cm and angle 90°. What is the length of its arc, to 2 decimal places?", "15.71 cm", ["7.85 cm", "31.42 cm", "78.54 cm"], "Arc length = (90/360) × 2π × 10 = (1/4) × 20π = 5π ≈ 15.71 cm.", "core"],
          ["What is the exact value of cos 30°?", "√3/2", ["1/2", "√2/2", "√3"], "cos 30° = √3/2, which is approximately 0.866.", "core"]
        ],
        gen: "m-trigonometry-geometry"
      },
      {
        id: "probability-statistics-gcse",
        year: 10,
        name: "Probability & statistics (GCSE)",
        unit: "Statistics",
        blurb: "Independent and mutually exclusive events, Venn diagrams, two-way tables and scatter graphs.",
        facts: [
          ["Independent events", "Events where the outcome of one does not affect the probability of the other; P(A and B) = P(A) × P(B)"],
          ["Mutually exclusive events", "Events that cannot happen at the same time; P(A or B) = P(A) + P(B)"],
          ["Conditional probability", "The probability of an event happening given that another event has already happened"],
          ["Venn diagram", "A diagram using overlapping circles to show sets and their intersections"],
          ["Intersection", "The set of outcomes that belong to both event A and event B, written A ∩ B"],
          ["Union", "The set of outcomes that belong to event A or event B or both, written A ∪ B"],
          ["Two-way table", "A table showing frequencies for two categories, used to find probabilities"],
          ["Relative frequency", "An estimate of probability found by dividing the number of successful trials by the total number of trials"],
          ["Expected frequency", "Probability multiplied by the number of trials"],
          ["Scatter graph", "A graph of plotted points that shows whether two numerical variables are related"],
          ["Correlation", "The strength and direction of the relationship between two variables on a scatter graph"],
          ["Line of best fit", "A straight line drawn through the middle of plotted data to model a trend"]
        ],
        extras: [
          ["Events A and B are independent with P(A) = 0.4 and P(B) = 0.5. Find P(A and B).", "0.2", ["0.9", "0.1", "0.45"], "For independent events, multiply: P(A and B) = 0.4 × 0.5 = 0.2.", "core"],
          ["Events A and B are mutually exclusive with P(A) = 0.3 and P(B) = 0.45. Find P(A or B).", "0.75", ["0.135", "0.15", "0.70"], "For mutually exclusive events, add: P(A or B) = 0.3 + 0.45 = 0.75.", "core"],
          ["The probability that it rains tomorrow is 0.35. What is the probability that it does not rain?", "0.65", ["0.35", "0.75", "0.5"], "Probabilities of an event and its complement add to 1: 1 − 0.35 = 0.65.", "foundation"],
          ["Two fair six-sided dice are rolled. What is the probability that the scores add to 7?", "1/6", ["1/12", "5/36", "1/11"], "There are 36 equally likely outcomes. Six add to 7: (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1). So the probability is 6/36 = 1/6.", "core"],
          ["A scatter graph shows that as outdoor temperature rises, ice cream sales also rise. What type of correlation is this?", "Positive correlation", ["Negative correlation", "No correlation", "Zero correlation"], "Both variables increase together, which is positive correlation.", "foundation"],
          ["A bag has 4 red and 6 blue counters. Two counters are taken without replacement. What is the probability that both are red?", "2/15", ["4/25", "1/5", "8/45"], "First counter: 4/10. Then 3 red counters remain out of 9: 3/9. Multiply: 4/10 × 3/9 = 12/90 = 2/15.", "stretch"]
        ],
        gen: "m-probability-statistics-gcse"
      },
      /* ================= YEAR 11 ================= */
      {
        id: "advanced-algebra",
        year: 11,
        name: "Advanced algebra & functions",
        unit: "Algebra",
        blurb: "Functions, inverses, iteration, proof, identities and quadratic inequalities.",
        facts: [
          ["Function", "A rule that maps each input value to exactly one output value"],
          ["Composite function", "A function formed by applying one function to the output of another, written fg(x) for f(g(x))"],
          ["Inverse function", "The function that reverses another function, mapping each output back to its original input"],
          ["Input", "The value put into a function before applying its rule"],
          ["Output", "The result produced after applying a function rule to an input"],
          ["Iteration", "A method of finding an approximate solution by repeatedly applying a formula to the previous value"],
          ["Identity", "An equation or statement that is true for all values of its variables"],
          ["Algebraic proof", "A logical argument using algebra and known facts to show a statement is always true"],
          ["Quadratic inequality", "An inequality involving a squared variable, usually solved by finding critical values and testing intervals"],
          ["Asymptote", "A line that a curve gets arbitrarily close to as the input or output becomes very large"],
          ["Domain", "The set of all possible input values for which a function is defined"],
          ["Range", "The set of all possible output values a function can produce"]
        ],
        extras: [
          ["If f(x) = 2x + 3, what is f(5)?", "13", ["10", "8", "16"], "Substitute x = 5: f(5) = 2 × 5 + 3 = 13.", "foundation"],
          ["If f(x) = x + 4 and g(x) = 3x, what is fg(2)?", "10", ["14", "6", "9"], "Work from the inside out: g(2) = 3 × 2 = 6, then f(6) = 6 + 4 = 10.", "core"],
          ["What is the inverse function of f(x) = 3x − 4?", "f⁻¹(x) = (x + 4)/3", ["f⁻¹(x) = (x − 4)/3", "f⁻¹(x) = 3x + 4", "f⁻¹(x) = 1/(3x − 4)"], "Let y = 3x − 4. Swap x and y: x = 3y − 4. Then 3y = x + 4, so y = (x + 4)/3.", "stretch"],
          ["Write x² − 8x + 5 in the form (x + p)² + q. What is q?", "−11", ["−16", "5", "−8"], "(x − 4)² = x² − 8x + 16. To get +5, subtract 11: x² − 8x + 5 = (x − 4)² − 11.", "stretch"],
          ["Using the iteration xₙ₊₁ = xₙ² − 2 with x₀ = 3, what is x₂?", "47", ["7", "23", "5"], "x₁ = 3² − 2 = 7. Then x₂ = 7² − 2 = 49 − 2 = 47.", "stretch"],
          ["How many integers satisfy x² < 16?", "7", ["6", "8", "4"], "The integers whose squares are less than 16 are −3, −2, −1, 0, 1, 2 and 3. There are 7.", "core"]
        ],
        gen: "m-advanced-algebra"
      },
      {
        id: "graphs-sequences",
        year: 11,
        name: "Graphs & sequences",
        unit: "Algebra",
        blurb: "Recognise graph shapes and work with arithmetic, geometric and quadratic sequences.",
        facts: [
          ["Quadratic graph", "A symmetrical U-shaped or upside-down U-shaped curve called a parabola"],
          ["Cubic graph", "A curve of the form y = ax³ + bx² + cx + d that can have up to two turning points"],
          ["Reciprocal graph", "A graph of the form y = k/x with two separate branches and asymptotes on both axes"],
          ["Exponential graph", "A graph of the form y = aˣ that passes through (0, 1) and grows or decays rapidly"],
          ["Roots of a graph", "The x-values where a graph crosses the x-axis, where y = 0"],
          ["Turning point", "A point on a curve where the gradient changes sign, giving a local maximum or minimum"],
          ["Asymptote", "A line that a curve gets arbitrarily close to as the input or output becomes very large"],
          ["Arithmetic sequence", "A sequence that increases or decreases by a constant amount each time"],
          ["Common difference", "The amount added to each term of an arithmetic sequence to get the next term"],
          ["Geometric sequence", "A sequence in which each term is found by multiplying the previous term by a constant"],
          ["Common ratio", "The number multiplied by each term of a geometric sequence to get the next term"],
          ["Quadratic sequence", "A sequence whose second differences are constant and whose nth term contains n²"]
        ],
        extras: [
          ["Find the nth term of 5, 8, 11, 14, …", "3n + 2", ["3n + 5", "3n − 2", "5n + 3"], "The common difference is 3, so compare 3n (3, 6, 9, 12) with the terms; each is 2 more, so the rule is 3n + 2.", "core"],
          ["What is the common ratio of the geometric sequence 2, 6, 18, 54, …?", "3", ["4", "2", "6"], "Divide one term by the previous term: 6 ÷ 2 = 3 (and 18 ÷ 6 = 3).", "core"],
          ["What is the 5th term of the geometric sequence 3, 6, 12, 24, …?", "48", ["30", "36", "96"], "Multiply by the common ratio 2 each time: the 5th term is 24 × 2 = 48.", "foundation"],
          ["What are the roots of y = (x − 2)(x + 4)?", "x = 2 and x = −4", ["x = −2 and x = 4", "x = 2 and x = 4", "x = −2 and x = −4"], "Roots occur where y = 0. Set each bracket to zero: x − 2 = 0 gives x = 2, and x + 4 = 0 gives x = −4.", "core"],
          ["Which type of graph has the equation y = 2ˣ?", "Exponential graph", ["Quadratic graph", "Cubic graph", "Reciprocal graph"], "A graph of the form y = aˣ with the variable in the power is exponential.", "foundation"],
          ["What is the turning point of y = (x − 1)² − 9?", "(1, −9)", ["(−1, −9)", "(1, 9)", "(−1, 9)"], "(x − 1)² is zero when x = 1, giving the minimum y = −9. The turning point is (1, −9).", "stretch"]
        ],
        gen: "m-graphs-sequences"
      },
      {
        id: "ratio-proportion-rates",
        year: 11,
        name: "Ratio, proportion & rates",
        unit: "Number",
        blurb: "Direct and inverse proportion, compound measures and repeated percentage change.",
        facts: [
          ["Direct proportion", "A relationship where one quantity is a constant multiple of another, so y = kx"],
          ["Inverse proportion", "A relationship where one quantity increases as the other decreases, so y = k/x"],
          ["Constant of proportionality", "The fixed number k that connects two proportional quantities"],
          ["Density", "The mass of each unit of volume of a substance, equal to mass divided by volume"],
          ["Pressure", "The force acting on each unit of area, equal to force divided by area"],
          ["Speed", "The distance travelled per unit of time"],
          ["Average speed", "The total distance travelled divided by the total time taken"],
          ["Compound measure", "A measure formed by combining two or more other measures, such as speed or density"],
          ["Repeated percentage change", "Applying the same percentage multiplier more than once, such as for growth or decay"],
          ["Compound interest", "Interest earned on both the original amount and previously earned interest"],
          ["Depreciation", "A repeated percentage decrease that reduces the value of an item over time"],
          ["Flow rate", "The volume of fluid that passes a point in a given time"]
        ],
        extras: [
          ["A car travels 120 km in 1.5 hours. What is its average speed?", "80 km/h", ["180 km/h", "60 km/h", "40 km/h"], "Speed = distance ÷ time = 120 ÷ 1.5 = 80 km/h.", "foundation"],
          ["A metal block has mass 450 g and volume 50 cm³. What is its density?", "9 g/cm³", ["0.11 g/cm³", "22,500 g/cm³", "40 g/cm³"], "Density = mass ÷ volume = 450 ÷ 50 = 9 g/cm³.", "core"],
          ["y is inversely proportional to x, and y = 12 when x = 1. What is y when x = 4?", "3", ["48", "16", "12"], "For inverse proportion, xy = k. Here k = 1 × 12 = 12, so y = 12/x. When x = 4, y = 12 ÷ 4 = 3.", "stretch"],
          ["A price rises by 20% and then falls by 10%. What is the overall percentage change?", "+8%", ["+10%", "+12%", "−2%"], "Use multipliers: 1.2 × 0.9 = 1.08, which is an 8% increase overall.", "stretch"],
          ["A force of 200 N acts on an area of 0.4 m². What is the pressure?", "500 Pa", ["80 Pa", "200.4 Pa", "0.002 Pa"], "Pressure = force ÷ area = 200 ÷ 0.4 = 500 Pa.", "core"],
          ["A car worth £12,000 loses 10% of its value each year. What is it worth after 2 years?", "£9,720", ["£9,600", "£10,800", "£8,000"], "Multiplier per year = 0.9. Value = 12000 × 0.9² = 12000 × 0.81 = £9,720.", "stretch"]
        ],
        gen: "m-ratio-proportion-rates"
      },
      {
        id: "circle-theorems-vectors",
        year: 11,
        name: "Circle theorems & vectors",
        unit: "Geometry",
        blurb: "Angle facts in circles, tangents, chords and vector arithmetic.",
        facts: [
          ["Angle in a semicircle", "An angle subtended by a diameter at the circumference is 90°"],
          ["Angle at the centre theorem", "The angle at the centre is twice the angle at the circumference subtended by the same arc"],
          ["Angles in the same segment", "Angles subtended by the same arc at the circumference are equal"],
          ["Cyclic quadrilateral", "A quadrilateral whose four vertices lie on a circle; its opposite angles add to 180°"],
          ["Alternate segment theorem", "The angle between a tangent and a chord equals the angle in the alternate segment"],
          ["Tangent–radius theorem", "A tangent to a circle is perpendicular to the radius at the point of contact"],
          ["Tangents from an external point", "Two tangents drawn from the same external point to a circle are equal in length"],
          ["Chord perpendicular bisector", "The perpendicular from the centre of a circle to a chord bisects the chord"],
          ["Column vector", "A pair of numbers written vertically that describes a translation by x across and y up or down"],
          ["Magnitude of a vector", "The length of a vector, found using the square root of the sum of the squares of its components"],
          ["Translation", "A movement of every point of a shape by the same distance in the same direction"],
          ["Resultant vector", "The single vector that has the same effect as two or more vectors combined"]
        ],
        extras: [
          ["An angle at the centre of a circle is subtended by the same arc as an angle of 52° at the circumference. What is the angle at the centre?", "104°", ["52°", "26°", "128°"], "The angle at the centre is twice the angle at the circumference: 2 × 52° = 104°.", "core"],
          ["In a cyclic quadrilateral, one angle is 83°. What is the size of the opposite angle?", "97°", ["83°", "7°", "107°"], "Opposite angles of a cyclic quadrilateral add to 180°: 180° − 83° = 97°.", "core"],
          ["Two angles in the same segment are subtended by the same arc. One is 38°. What is the other?", "38°", ["52°", "76°", "142°"], "Angles in the same segment are equal, so the other angle is also 38°.", "foundation"],
          ["A tangent touches a circle at point P, and OP is a radius. What is the size of the angle between OP and the tangent at P?", "90°", ["45°", "180°", "60°"], "A tangent is perpendicular to the radius at the point of contact, so the angle is 90°.", "foundation"],
          ["What is the magnitude of the column vector (3, 4)?", "5", ["7", "12", "25"], "Magnitude = √(3² + 4²) = √(9 + 16) = √25 = 5.", "core"],
          ["If a = (2, −1) and b = (4, 3), what is the column vector a + b?", "(6, 2)", ["(6, 4)", "(2, 4)", "(8, −3)"], "Add matching components: 2 + 4 = 6 and −1 + 3 = 2, giving (6, 2).", "core"]
        ],
        gen: "m-circle-theorems-vectors"
      },
      {
        id: "gcse-statistics",
        year: 11,
        name: "GCSE statistics & sampling",
        unit: "Statistics",
        blurb: "Sampling methods, histograms, cumulative frequency, quartiles, IQR and outliers.",
        facts: [
          ["Population", "The whole group of people or items being studied"],
          ["Sample", "A smaller group selected from a population to collect data"],
          ["Census", "A survey that collects data from every member of a population"],
          ["Stratified sampling", "A sampling method that selects members in proportion to the size of each subgroup in the population"],
          ["Bias", "A factor that makes a sample or result unrepresentative of the population"],
          ["Histogram", "A graph for continuous data where the area of each bar represents frequency"],
          ["Frequency density", "Frequency divided by class width, used to plot the heights of histogram bars"],
          ["Cumulative frequency", "A running total of frequencies, plotted to estimate the median and quartiles"],
          ["Lower quartile", "The value one quarter of the way through ordered data"],
          ["Upper quartile", "The value three quarters of the way through ordered data"],
          ["Interquartile range", "The difference between the upper quartile and the lower quartile; it measures the spread of the middle 50% of data"],
          ["Box plot", "A diagram showing the minimum, lower quartile, median, upper quartile and maximum of a data set"],
          ["Outlier", "A value that lies unusually far from the rest of the data, often defined as greater than UQ + 1.5 × IQR or less than LQ − 1.5 × IQR"]
        ],
        extras: [
          ["A histogram class has frequency 30 and class width 10. What is its frequency density?", "3", ["0.33", "30", "300"], "Frequency density = frequency ÷ class width = 30 ÷ 10 = 3.", "core"],
          ["A school has 300 students and wants a stratified sample of 60. A year group has 20 students. How many from that year group should be chosen?", "4", ["3", "5", "20"], "The fraction sampled is 60/300 = 1/5. One fifth of 20 is 4.", "core"],
          ["For a data set, the lower quartile is 12 and the upper quartile is 28. What is the interquartile range?", "16", ["40", "14", "28"], "IQR = upper quartile − lower quartile = 28 − 12 = 16.", "foundation"],
          ["A data set has UQ = 30 and IQR = 8. Using the 1.5 × IQR rule, what is the upper outlier boundary?", "42", ["38", "48", "34"], "Upper boundary = UQ + 1.5 × IQR = 30 + 12 = 42. Values above 42 are outliers.", "stretch"],
          ["In a frequency table, Σfx = 240 and the total frequency is 30. What is the mean?", "8", ["30", "7.5", "240"], "Mean = Σfx ÷ total frequency = 240 ÷ 30 = 8.", "core"],
          ["What is the main advantage of a census?", "It includes every member of the population, so it avoids sampling bias", ["It is always quicker than a sample", "It needs fewer people to respond", "It can only be used for small populations"], "A census collects data from everyone in the population, so it is not affected by sampling bias, although it takes more time and money.", "foundation"]
        ],
        gen: "m-gcse-statistics"
      }
      /* __MORE_TOPICS_DONE__ */
    ]
  });

  /* ================= GENERATORS: YEAR 7 ================= */
  RB.registerGenerator("m-number-sense", function (rng, H) {
    const out = [];
    [[4703, 7, 700], [8251, 2, 200], [9364, 6, 60], [1582, 5, 500]].forEach(function (t) {
      out.push(H.input("In the number " + t[0] + ", what is the value of the digit " + t[1] + "?", t[2], "The digit " + t[1] + " is in the " + (t[2] === 700 || t[2] === 200 || t[2] === 500 ? "hundreds" : "tens") + " column, so its value is " + t[2] + ".", { diff: "foundation" }));
    });
    [[7, 3, 4], [9, 2, 6], [8, 5, 2], [12, 4, 3]].forEach(function (t) {
      const a = t[0], b = t[1], c = t[2];
      const correct = a + b * c;
      out.push(numberMcq(H, "Work out " + a + " + " + b + " × " + c + ".", correct, [(a + b) * c, a * b + c, a + b + c], "Multiply first: " + b + " × " + c + " = " + (b * c) + ", then " + a + " + " + (b * c) + " = " + correct + ".", "foundation"));
    });
    [[4, 5, 3], [7, 2, 6], [9, 3, 4], [8, 6, 2]].forEach(function (t) {
      const a = t[0], b = t[1], c = t[2];
      const correct = (a + b) * c;
      out.push(numberMcq(H, "Work out (" + a + " + " + b + ") × " + c + ".", correct, [a + b * c, a + b + c, a * b + c], "Do the brackets first: " + a + " + " + b + " = " + (a + b) + ". Then " + (a + b) + " × " + c + " = " + correct + ".", "core"));
    });
    [[6, 4, 5, 3], [8, 3, 7, 2], [9, 4, 6, 3]].forEach(function (t) {
      const a = t[0], b = t[1], c = t[2], d = t[3];
      const correct = a * b - c * d;
      out.push(numberMcq(H, "Work out " + a + " × " + b + " − " + c + " × " + d + ".", correct, [(a * b - c) * d, a * b + c * d, a * b - c], "Do both multiplications first: " + a + " × " + b + " = " + (a * b) + " and " + c + " × " + d + " = " + (c * d) + ". Then " + (a * b) + " − " + (c * d) + " = " + correct + ".", "core"));
    });
    [["What is −8 + 5?", -3], ["What is −6 + 14?", 8], ["What is −11 + 4?", -7]].forEach(function (t) {
      out.push(H.input(t[0], t[1], "Start at the negative number and move right on a number line: the answer is " + t[1] + ".", { diff: "foundation" }));
    });
    [["The temperature is −7 °C and rises by 10 °C. What is the new temperature in °C?", 3], ["The temperature is −12 °C and rises by 5 °C. What is the new temperature in °C?", -7], ["The temperature is −4 °C and rises by 9 °C. What is the new temperature in °C?", 5]].forEach(function (t) {
      out.push(H.input(t[0], t[1], "Add the rise to the starting temperature: the new temperature is " + t[1] + " °C.", { diff: "core" }));
    });
    out.push(textMcq(H, "Which of 35, 39, 41 and 49 is a prime number?", "41", ["35", "39", "49"], "41 has only two factors, 1 and 41. 35 = 5 × 7, 39 = 3 × 13 and 49 = 7 × 7.", "core"));
    out.push(textMcq(H, "Which of 51, 53, 57 and 63 is a prime number?", "53", ["51", "57", "63"], "53 has only two factors, 1 and 53. 51 = 3 × 17, 57 = 3 × 19 and 63 = 7 × 9.", "core"));
    out.push(textMcq(H, "Which of 77, 81, 87 and 89 is a prime number?", "89", ["77", "81", "87"], "89 has only two factors, 1 and 89. 77 = 7 × 11, 81 = 9 × 9 and 87 = 3 × 29.", "stretch"));
    [[24, 36, 12], [20, 30, 10], [16, 40, 8]].forEach(function (t) {
      out.push(H.input("What is the HCF of " + t[0] + " and " + t[1] + "?", t[2], "The highest common factor of " + t[0] + " and " + t[1] + " is " + t[2] + ".", { diff: "core" }));
    });
    [[6, 8, 24], [5, 7, 35], [9, 12, 36]].forEach(function (t) {
      out.push(H.input("What is the LCM of " + t[0] + " and " + t[1] + "?", t[2], "Multiples of " + t[0] + " and " + t[1] + " first meet at " + t[2] + ".", { diff: "core" }));
    });
    out.push(H.input("Round 2,847 to the nearest 100.", 2800, "The tens digit is 4, so keep the hundreds digit: 2,847 rounds to 2,800.", { diff: "foundation" }));
    out.push(H.input("Round 5,362 to the nearest 10.", 5360, "The units digit is 2, so keep the tens digit: 5,362 rounds to 5,360.", { diff: "foundation" }));
    out.push(H.input("How many factors does 24 have?", 8, "The factors are 1, 2, 3, 4, 6, 8, 12 and 24: there are 8 factors.", { diff: "core" }));
    out.push(H.input("How many factors does 36 have?", 9, "The factors are 1, 2, 3, 4, 6, 9, 12, 18 and 36: there are 9 factors.", { diff: "stretch" }));
    return out;
  });

  RB.registerGenerator("m-fractions-percentages", function (rng, H) {
    const out = [];
    [[18, 24, "3/4"], [20, 30, "2/3"], [15, 25, "3/5"], [16, 40, "2/5"], [21, 28, "3/4"]].forEach(function (t) {
      out.push(H.input("Write " + t[0] + "/" + t[1] + " in its simplest form.", t[2], "Divide the numerator and denominator by their HCF to get " + t[2] + ".", { diff: "core", numeric: false }));
    });
    [[3, 5, 35, 21], [4, 7, 49, 28], [5, 8, 64, 40], [2, 9, 54, 12], [3, 8, 48, 18], [7, 10, 90, 63]].forEach(function (t) {
      out.push(H.input("What is " + t[0] + "/" + t[1] + " of " + t[2] + "?", t[3], "Divide " + t[2] + " by " + t[1] + " to get " + (t[2] / t[1]) + ", then multiply by " + t[0] + " to get " + t[3] + ".", { diff: "core" }));
    });
    [[20, 45, 9], [15, 80, 12], [40, 65, 26], [75, 48, 36], [12, 50, 6], [65, 20, 13], [30, 90, 27], [45, 40, 18]].forEach(function (t) {
      out.push(H.input("What is " + t[0] + "% of " + t[1] + "?", t[2], t[0] + "% = " + t[0] + "/100. Multiply " + t[1] + " by " + (t[0] / 100) + " to get " + t[2] + ".", { diff: "core" }));
    });
    out.push(textMcq(H, "What is 3/5 as a percentage?", "60%", ["35%", "53%", "75%"], "3/5 = 60/100 because 100 ÷ 5 = 20 and 3 × 20 = 60. So 3/5 = 60%.", "foundation"));
    out.push(textMcq(H, "What is 7/10 as a percentage?", "70%", ["17%", "7%", "35%"], "7/10 = 70/100, so it is 70%.", "foundation"));
    out.push(textMcq(H, "Write 0.6 as a fraction in its simplest form.", "3/5", ["6/10", "6/5", "1/6"], "0.6 = 6/10. Dividing top and bottom by 2 gives 3/5.", "core"));
    out.push(textMcq(H, "Write 0.08 as a percentage.", "8%", ["0.08%", "80%", "0.8%"], "Multiply a decimal by 100 to change it to a percentage: 0.08 × 100 = 8%.", "core"));
    out.push(textMcq(H, "Write 5/8 as a decimal.", "0.625", ["0.58", "0.8", "1.6"], "5 ÷ 8 = 0.625.", "core"));
    out.push(textMcq(H, "Which fraction is larger: 2/3 or 3/4?", "3/4", ["2/3", "They are equal", "3/4 is smaller"], "With a common denominator of 12: 2/3 = 8/12 and 3/4 = 9/12, so 3/4 is larger.", "core"));
    out.push(textMcq(H, "Which fraction is smaller: 4/5 or 5/6?", "4/5", ["5/6", "They are equal", "4/5 is larger"], "With a common denominator of 30: 4/5 = 24/30 and 5/6 = 25/30, so 4/5 is smaller.", "stretch"));
    return out;
  });

  RB.registerGenerator("m-algebra-basics", function (rng, H) {
    const out = [];
    out.push(textMcq(H, "Simplify 4x + 7x.", "11x", ["28x", "11x²", "12x"], "4x and 7x are like terms, so add the coefficients: 4 + 7 = 11, giving 11x.", "foundation"));
    out.push(textMcq(H, "Simplify 9a − 4a.", "5a", ["5a²", "13a", "4a"], "Subtract the coefficients: 9 − 4 = 5, giving 5a.", "foundation"));
    out.push(textMcq(H, "Simplify 2x + 5 + 3x.", "5x + 5", ["10x", "5x² + 5", "5x − 5"], "Collect the like terms 2x and 3x: 2x + 3x = 5x. The constant +5 stays, giving 5x + 5.", "core"));
    out.push(textMcq(H, "Simplify 7y − 3 + 2y.", "9y − 3", ["9y + 3", "6y", "8y − 3"], "Collect the like terms 7y and 2y: 7y + 2y = 9y. Keep the −3, giving 9y − 3.", "core"));
    [["Solve x + 9 = 20.", 11], ["Solve x − 6 = 13.", 19], ["Solve 5x = 45.", 9], ["Solve x/4 = 7.", 28], ["Solve 14 − x = 5.", 9], ["Solve x + 17 = 9.", -8]].forEach(function (t) {
      out.push(H.input(t[0], t[1], "Use inverse operations to isolate x: x = " + t[1] + ".", { diff: "foundation" }));
    });
    [["Solve 2x + 5 = 17.", 6], ["Solve 3x − 4 = 20.", 8], ["Solve 4x + 3 = 31.", 7], ["Solve 5x − 7 = 18.", 5], ["Solve 7 + 2x = 23.", 8]].forEach(function (t) {
      out.push(H.input(t[0], t[1], "Undo the operations in reverse order to get x = " + t[1] + ".", { diff: "core" }));
    });
    [["If x = 3, work out 4x + 7.", 19, "4 × 3 + 7 = 12 + 7 = 19."], ["If x = 5, work out 2x − 9.", 1, "2 × 5 − 9 = 10 − 9 = 1."], ["If a = 6, work out a² + 4.", 40, "6² + 4 = 36 + 4 = 40."], ["If y = 2, work out 5y + 3y.", 16, "5 × 2 + 3 × 2 = 10 + 6 = 16."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    out.push(H.input("Find the next term of the sequence 7, 12, 17, 22, …", 27, "The sequence adds 5 each time, so the next term is 22 + 5 = 27.", { diff: "foundation" }));
    out.push(H.input("What is the 10th term of the sequence with nth term 4n − 3?", 37, "Substitute n = 10: 4 × 10 − 3 = 40 − 3 = 37.", { diff: "core" }));
    out.push(H.input("Find the nth term of the sequence 2, 6, 10, 14, …", "4n - 2", "The common difference is 4, so compare 4n (4, 8, 12, 16) with the terms. Each term is 2 less, so the nth term is 4n − 2.", { diff: "stretch", numeric: false, accept: ["4n-2", "4n − 2", "-2 + 4n"] }));
    out.push(textMcq(H, "Expand 2(x + 5).", "2x + 10", ["2x + 5", "x + 10", "2x + 7"], "Multiply both terms in the bracket by 2: 2 × x = 2x and 2 × 5 = 10.", "foundation"));
    out.push(textMcq(H, "Expand 4(3x − 2).", "12x − 8", ["12x − 2", "3x − 8", "12x + 8"], "Multiply both terms by 4: 4 × 3x = 12x and 4 × (−2) = −8.", "core"));
    out.push(textMcq(H, "Expand 5(2x + 1).", "10x + 5", ["10x + 1", "2x + 5", "10x + 6"], "Multiply both terms by 5: 5 × 2x = 10x and 5 × 1 = 5.", "foundation"));
    return out;
  });

  RB.registerGenerator("m-geometry-measure", function (rng, H) {
    const out = [];
    [[9, 4], [12, 5], [7, 8], [11, 3]].forEach(function (t) {
      out.push(H.input("A rectangle is " + t[0] + " cm long and " + t[1] + " cm wide. What is its area in cm²?", t[0] * t[1], "Area = length × width = " + t[0] + " × " + t[1] + " = " + (t[0] * t[1]) + " cm².", { diff: "foundation" }));
    });
    [[9, 4], [12, 5], [7, 8]].forEach(function (t) {
      out.push(H.input("A rectangle is " + t[0] + " cm long and " + t[1] + " cm wide. What is its perimeter in cm?", 2 * (t[0] + t[1]), "Perimeter = 2 × (" + t[0] + " + " + t[1] + ") = " + (2 * (t[0] + t[1])) + " cm.", { diff: "foundation" }));
    });
    [9, 12].forEach(function (side) {
      out.push(H.input("A square has sides of length " + side + " cm. What is its perimeter in cm?", 4 * side, "Perimeter = 4 × side = 4 × " + side + " = " + (4 * side) + " cm.", { diff: "foundation" }));
    });
    [[8, 5], [12, 7], [9, 6], [14, 4]].forEach(function (t) {
      out.push(H.input("A triangle has base " + t[0] + " cm and perpendicular height " + t[1] + " cm. What is its area in cm²?", (t[0] * t[1]) / 2, "Area = ½ × base × height = ½ × " + t[0] + " × " + t[1] + " = " + ((t[0] * t[1]) / 2) + " cm².", { diff: "core" }));
    });
    [[9, 4], [12, 6], [7, 5]].forEach(function (t) {
      out.push(H.input("A parallelogram has base " + t[0] + " cm and perpendicular height " + t[1] + " cm. What is its area in cm²?", t[0] * t[1], "Area of a parallelogram = base × height = " + t[0] + " × " + t[1] + " = " + (t[0] * t[1]) + " cm².", { diff: "core" }));
    });
    [[3, 5, 8], [2, 6, 4], [5, 5, 3], [4, 7, 2]].forEach(function (t) {
      out.push(H.input("A cuboid measures " + t[0] + " cm by " + t[1] + " cm by " + t[2] + " cm. What is its volume in cm³?", t[0] * t[1] * t[2], "Volume = length × width × height = " + t[0] + " × " + t[1] + " × " + t[2] + " = " + (t[0] * t[1] * t[2]) + " cm³.", { diff: "core" }));
    });
    [[70, 60], [45, 85], [100, 35]].forEach(function (t) {
      const ans = 180 - t[0] - t[1];
      out.push(H.input("Two angles in a triangle are " + t[0] + "° and " + t[1] + "°. What is the third angle in degrees?", ans, "Angles in a triangle add to 180°: 180 − " + t[0] + " − " + t[1] + " = " + ans + "°.", { diff: "core" }));
    });
    out.push(H.input("Two angles on a straight line are 125° and x°. What is x?", 55, "Angles on a straight line add to 180°: x = 180 − 125 = 55°.", { diff: "foundation" }));
    out.push(H.input("Three angles on a straight line are 72°, 63° and x°. What is x?", 45, "Angles on a straight line add to 180°: x = 180 − 72 − 63 = 45°.", { diff: "core" }));
    out.push(H.input("Three angles around a point are 120°, 95° and x°. What is x?", 145, "Angles around a point add to 360°: x = 360 − 120 − 95 = 145°.", { diff: "core" }));
    out.push(H.input("Four angles around a point are 140°, 80°, 65° and x°. What is x?", 75, "Angles around a point add to 360°: x = 360 − 140 − 80 − 65 = 75°.", { diff: "core" }));
    out.push(H.input("Convert 3.4 km to metres.", 3400, "1 km = 1,000 m, so 3.4 × 1,000 = 3,400 m.", { diff: "foundation" }));
    out.push(H.input("Convert 4,250 g to kilograms.", 4.25, "1 kg = 1,000 g, so 4,250 ÷ 1,000 = 4.25 kg.", { diff: "core" }));
    out.push(H.input("Convert 2.75 litres to millilitres.", 2750, "1 litre = 1,000 ml, so 2.75 × 1,000 = 2,750 ml.", { diff: "foundation" }));
    return out;
  });

  RB.registerGenerator("m-probability-statistics", function (rng, H) {
    const out = [];
    [[[6, 9, 11, 14], 10], [[3, 7, 8, 12, 15], 9], [[5, 10, 10, 15], 10], [[2, 6, 9, 11, 12], 8], [[12, 15, 18, 20, 25], 18]].forEach(function (t) {
      out.push(H.input("Find the mean of " + t[0].join(", ") + ".", t[1], "Add the values and divide by how many there are. The mean is " + t[1] + ".", { diff: "foundation" }));
    });
    [[[4, 7, 9, 13, 16], 9], [[2, 5, 8, 11, 14, 17, 20], 11], [[6, 8, 10, 12, 15, 18, 21, 24, 30], 15], [[1, 5, 7, 12, 19], 7], [[10, 4, 7, 12, 6], 7]].forEach(function (t, i) {
      const shown = i === 4 ? t[0].slice().reverse() : t[0];
      out.push(H.input("Find the median of " + shown.join(", ") + ".", t[1], "Put the values in order and find the middle one" + (i === 4 ? ": 4, 6, 7, 10, 12, so the median is 7." : ", which is " + t[1] + "."), { diff: "foundation" }));
    });
    [[[3, 5, 5, 7, 8, 8, 8, 10], 8], [[2, 2, 4, 4, 4, 6, 9], 4], [[6, 9, 4, 9, 7, 9, 2], 9]].forEach(function (t) {
      out.push(H.input("Find the mode of " + t[0].join(", ") + ".", t[1], t[1] + " appears more often than any other value.", { diff: "foundation" }));
    });
    [[[18, 7, 25, 11, 14], 18], [[42, 17, 35, 28, 50, 19], 33], [[8, 3, 12, 6, 10], 9], [[23, 18, 31, 17, 29], 14]].forEach(function (t) {
      const max = Math.max.apply(null, t[0]), min = Math.min.apply(null, t[0]);
      out.push(H.input("Find the range of " + t[0].join(", ") + ".", t[1], "Range = largest − smallest = " + max + " − " + min + " = " + t[1] + ".", { diff: "core" }));
    });
    out.push(textMcq(H, "A fair six-sided die is rolled once. What is the probability of rolling a number greater than 4?", "1/3", ["1/2", "1/6", "2/3"], "The numbers greater than 4 are 5 and 6: 2 outcomes out of 6, so 2/6 = 1/3.", "core"));
    out.push(textMcq(H, "A fair coin is flipped once. What is the probability of getting tails?", "1/2", ["1", "0", "1/4"], "A coin has two equally likely outcomes, heads and tails, so the probability is 1/2.", "foundation"));
    out.push(textMcq(H, "A bag contains 5 red and 3 blue counters. One counter is chosen at random. What is the probability that it is red?", "5/8", ["3/8", "5/3", "1/5"], "There are 5 + 3 = 8 counters, and 5 are red, so the probability is 5/8.", "foundation"));
    out.push(textMcq(H, "A fair spinner has 8 equal sections numbered 1 to 8. What is the probability of landing on a multiple of 3?", "1/4", ["3/8", "1/3", "1/8"], "The multiples of 3 are 3 and 6: 2 outcomes out of 8, so 2/8 = 1/4.", "core"));
    out.push(textMcq(H, "A letter is chosen at random from the word MATHS. What is the probability that it is a vowel?", "1/5", ["2/5", "1/4", "1/2"], "There are 5 letters and only A is a vowel, so the probability is 1/5.", "core"));
    out.push(textMcq(H, "A fair six-sided die is rolled once. What is the probability of rolling a 7?", "0", ["1/6", "1/7", "1"], "A six-sided die only shows 1 to 6, so rolling a 7 is impossible and has probability 0.", "foundation"));
    out.push(H.input("In a survey of 40 students, 14 walk to school. What is the relative frequency of walking to school?", 0.35, "Relative frequency = 14 ÷ 40 = 0.35.", { diff: "core" }));
    out.push(H.input("A fair coin is flipped 80 times. How many tails would you expect?", 40, "The probability of tails is 1/2, so expected tails = 1/2 × 80 = 40.", { diff: "core" }));
    out.push(H.input("A spinner has 4 equal sections: red, blue, green and yellow. How many outcomes are in the sample space for two spins?", 16, "Each spin has 4 outcomes, so two spins have 4 × 4 = 16 outcomes.", { diff: "core" }));
    return out;
  });

  /* ================= GENERATORS: YEAR 8 ================= */
  RB.registerGenerator("m-proportional-reasoning", function (rng, H) {
    const out = [];
    [[10, 15, "2:3"], [24, 36, "2:3"], [18, 24, "3:4"], [20, 35, "4:7"], [16, 40, "2:5"]].forEach(function (t) {
      const g = H_gcd(t[0], t[1]);
      out.push(H.input("Simplify the ratio " + t[0] + " : " + t[1] + ".", t[2], "Divide both parts by their HCF, " + g + ": " + (t[0] / g) + " : " + (t[1] / g) + ".", { diff: "foundation", numeric: false, accept: [t[0] / g + ":" + t[1] / g, t[0] / g + " : " + t[1] / g] }));
    });
    [[45, 2, 3, 27], [56, 3, 5, 35], [72, 5, 4, 40], [100, 3, 7, 70], [84, 1, 6, 72]].forEach(function (t) {
      const parts = t[1] + t[2];
      out.push(H.input("Share £" + t[0] + " in the ratio " + t[1] + " : " + t[2] + ". What is the larger share in pounds?", t[3], "There are " + parts + " parts, so one part is £" + (t[0] / parts) + ". The larger share is " + Math.max(t[1], t[2]) + " × £" + (t[0] / parts) + " = £" + t[3] + ".", { diff: "core" }));
    });
    [["Four pens cost £2.40. How much do 7 pens cost in pounds?", 4.2, "One pen costs £2.40 ÷ 4 = £0.60, so 7 pens cost 7 × £0.60 = £4.20."], ["Five kilograms of apples cost £6.50. How much do 8 kg cost in pounds?", 10.4, "One kilogram costs £6.50 ÷ 5 = £1.30, so 8 kg cost 8 × £1.30 = £10.40."], ["Six pencils cost £1.80. How much do 10 pencils cost in pounds?", 3, "One pencil costs £1.80 ÷ 6 = £0.30, so 10 pencils cost 10 × £0.30 = £3.00."], ["Three tickets cost £13.50. How much do 5 tickets cost in pounds?", 22.5, "One ticket costs £13.50 ÷ 3 = £4.50, so 5 tickets cost 5 × £4.50 = £22.50."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    [[4, 200, 6, 300, "g of flour"], [6, 150, 4, 100, "g of sugar"], [8, 320, 12, 480, "g of pasta"], [5, 250, 8, 400, "ml of milk"]].forEach(function (t) {
      out.push(H.input("A recipe for " + t[0] + " people uses " + t[1] + " " + t[4] + ". How much is needed for " + t[2] + " people?", t[3], "Per person: " + t[1] + " ÷ " + t[0] + " = " + (t[1] / t[0]) + ". For " + t[2] + " people: " + (t[1] / t[0]) + " × " + t[2] + " = " + t[3] + ".", { diff: "core" }));
    });
    out.push(H.input("A map uses a scale of 1 : 25,000. A real distance is 3 km. How many centimetres is this on the map?", 12, "3 km = 300,000 cm. Divide by 25,000: 300,000 ÷ 25,000 = 12 cm.", { diff: "stretch" }));
    out.push(H.input("A map uses a scale of 1 : 200,000. A map distance is 7 cm. What real distance does this represent in kilometres?", 14, "7 × 200,000 = 1,400,000 cm. Divide by 100,000 to get 14 km.", { diff: "stretch" }));
    out.push(H.input("A model car is built to a scale of 1 : 20. The real car is 4 m long. How long is the model in centimetres?", 20, "4 m = 400 cm. Divide by 20: 400 ÷ 20 = 20 cm.", { diff: "core" }));
    out.push(H.input("On a map, 5 cm represents 15 km. How many kilometres does 8 cm represent?", 24, "Each centimetre represents 15 ÷ 5 = 3 km. So 8 cm represents 8 × 3 = 24 km.", { diff: "core" }));
    [["y is directly proportional to x. When x = 2, y = 10. Find y when x = 6.", 30, "k = 10 ÷ 2 = 5, so y = 5x. When x = 6, y = 5 × 6 = 30."], ["y is directly proportional to x. When x = 4, y = 20. Find y when x = 9.", 45, "k = 20 ÷ 4 = 5, so y = 5x. When x = 9, y = 5 × 9 = 45."], ["y is directly proportional to x. When x = 5, y = 35. Find y when x = 8.", 56, "k = 35 ÷ 5 = 7, so y = 7x. When x = 8, y = 7 × 8 = 56."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    out.push(textMcq(H, "Which is better value: 6 bottles for £2.40 or 4 bottles for £1.80?", "6 bottles for £2.40", ["4 bottles for £1.80", "They are the same value", "It cannot be worked out"], "6 bottles cost 240p ÷ 6 = 40p each. 4 bottles cost 180p ÷ 4 = 45p each. So 6 bottles for £2.40 is better value.", "core"));
    out.push(textMcq(H, "Which is better value: 500 g for £1.80 or 750 g for £2.40?", "750 g for £2.40", ["500 g for £1.80", "They are the same value", "It cannot be worked out"], "500 g at £1.80 costs 36p per 100 g. 750 g at £2.40 costs 32p per 100 g. So 750 g for £2.40 is better value.", "stretch"));
    return out;
  });

  RB.registerGenerator("m-indices-roots", function (rng, H) {
    const out = [];
    [["2⁶", 64, "2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64."], ["3³", 27, "3³ = 3 × 3 × 3 = 27."], ["4²", 16, "4² = 4 × 4 = 16."], ["5³", 125, "5³ = 5 × 5 × 5 = 125."], ["10⁴", 10000, "10⁴ = 10 × 10 × 10 × 10 = 10,000."], ["2⁷", 128, "2⁷ = 128."]].forEach(function (t) {
      out.push(H.input("Work out " + t[0] + ".", t[1], t[2], { diff: "foundation" }));
    });
    [["√81", 9, "9 × 9 = 81, so √81 = 9."], ["√169", 13, "13 × 13 = 169, so √169 = 13."], ["√225", 15, "15 × 15 = 225, so √225 = 15."], ["∛64", 4, "4 × 4 × 4 = 64, so ∛64 = 4."], ["∛125", 5, "5 × 5 × 5 = 125, so ∛125 = 5."]].forEach(function (t) {
      out.push(H.input("What is the value of " + t[0] + "?", t[1], t[2], { diff: "foundation" }));
    });
    out.push(textMcq(H, "Write 32,000 in standard form.", "3.2 × 10⁴", ["3.2 × 10³", "32 × 10³", "3.2 × 10⁵"], "Place the decimal after the first non-zero digit: 3.2. It moves 4 places, so 32,000 = 3.2 × 10⁴.", "core"));
    out.push(textMcq(H, "Write 0.00056 in standard form.", "5.6 × 10⁻⁴", ["5.6 × 10⁻³", "56 × 10⁻⁵", "5.6 × 10⁴"], "Place the decimal after 5 to get 5.6. The point moves 4 places to the right, so the power is −4: 5.6 × 10⁻⁴.", "core"));
    out.push(textMcq(H, "Write 7.2 × 10³ as an ordinary number.", "7,200", ["720", "72,000", "7.2"], "10³ = 1,000, so 7.2 × 1,000 = 7,200.", "foundation"));
    out.push(textMcq(H, "Write 4.05 × 10⁻² as an ordinary number.", "0.0405", ["0.405", "405", "40.5"], "10⁻² means divide by 100: 4.05 ÷ 100 = 0.0405.", "core"));
    out.push(H.input("Write 2⁵ × 2³ as a single power of 2.", "2⁸", "Add the indices: 2⁵ × 2³ = 2^(5+3) = 2⁸.", { diff: "core", numeric: false, accept: ["2^8"] }));
    out.push(H.input("Write 7⁹ ÷ 7⁴ as a single power of 7.", "7⁵", "Subtract the indices: 7⁹ ÷ 7⁴ = 7^(9−4) = 7⁵.", { diff: "core", numeric: false, accept: ["7^5"] }));
    out.push(H.input("Write (5³)² as a single power of 5.", "5⁶", "Multiply the indices: (5³)² = 5^(3×2) = 5⁶.", { diff: "core", numeric: false, accept: ["5^6"] }));
    out.push(H.input("Work out 4³ × 4² ÷ 4⁴.", 4, "Add the indices for multiplication and subtract for division: 3 + 2 − 4 = 1, so the result is 4¹ = 4.", { diff: "stretch" }));
    out.push(H.input("Work out 2⁸ ÷ 2⁵.", 8, "Subtract the indices: 2⁸ ÷ 2⁵ = 2³ = 8.", { diff: "core" }));
    out.push(textMcq(H, "Write 72 as a product of its prime factors.", "2³ × 3²", ["2² × 3³", "2 × 3²", "8 × 9"], "72 = 8 × 9 = 2³ × 3². Both 2 and 3 are prime.", "core"));
    out.push(textMcq(H, "Write 90 as a product of its prime factors.", "2 × 3² × 5", ["2² × 3 × 5", "2 × 3 × 5²", "9 × 10"], "90 = 2 × 45 = 2 × 9 × 5 = 2 × 3² × 5.", "core"));
    out.push(textMcq(H, "Write 84 as a product of its prime factors.", "2² × 3 × 7", ["2 × 3 × 7", "4 × 3 × 7", "2² × 7²"], "84 = 4 × 21 = 2² × 3 × 7.", "core"));
    out.push(textMcq(H, "Write 48 as a product of its prime factors.", "2⁴ × 3", ["2³ × 3", "2² × 3²", "16 × 3"], "48 = 16 × 3 = 2⁴ × 3.", "core"));
    [[36, 60, 12], [8, 12, 24, "LCM"], [42, 70, 14], [6, 15, 30, "LCM"]].forEach(function (t) {
      const label = t[3] || "HCF";
      out.push(H.input("What is the " + label + " of " + t[0] + " and " + t[1] + "?", t[2], "The " + label + " of " + t[0] + " and " + t[1] + " is " + t[2] + ".", { diff: "core" }));
    });
    return out;
  });

  RB.registerGenerator("m-linear-equations-graphs", function (rng, H) {
    const out = [];
    [["Solve 2(x + 3) = 14.", 4, "Divide by 2: x + 3 = 7, so x = 4."], ["Solve 5(x − 2) = 20.", 6, "Divide by 5: x − 2 = 4, so x = 6."], ["Solve 4(x + 1) = 2x + 16.", 6, "Expand: 4x + 4 = 2x + 16. Subtract 2x: 2x + 4 = 16, so 2x = 12 and x = 6."], ["Solve 5x − 3 = 3x + 11.", 7, "Subtract 3x: 2x − 3 = 11. Add 3: 2x = 14, so x = 7."], ["Solve 7x + 2 = 4x + 17.", 5, "Subtract 4x: 3x + 2 = 17. Subtract 2: 3x = 15, so x = 5."], ["Solve 3(x − 4) = 2(x + 1).", 14, "Expand: 3x − 12 = 2x + 2. Subtract 2x: x − 12 = 2, so x = 14."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    [[1, 3, 4, 12, 3], [2, 5, 6, 13, 2], [-1, 4, 3, -4, -2], [0, 5, 4, 1, -1], [3, 2, 7, 14, 3]].forEach(function (p) {
      out.push(H.input("Find the gradient of the line through (" + p[0] + ", " + p[1] + ") and (" + p[2] + ", " + p[3] + ").", p[4], "Gradient = (y₂ − y₁) ÷ (x₂ − x₁) = (" + p[3] + " − " + p[1] + ") ÷ (" + p[2] + " − " + p[0] + ") = " + p[4] + ".", { diff: "core" }));
    });
    [[1, 4, 7, 10, 4], [0, 0, 10, 6, 5], [-3, 2, 5, 8, 1], [2, -4, 8, 6, 5]].forEach(function (t) {
      out.push(H.input("What is the x-coordinate of the midpoint of (" + t[0] + ", " + t[1] + ") and (" + t[2] + ", " + t[3] + ")?", t[4], "Average the x-coordinates: (" + t[0] + " + " + t[2] + ") ÷ 2 = " + t[4] + ".", { diff: "core" }));
    });
    out.push(H.input("What is the y-intercept of the line y = 5x − 4?", -4, "In y = mx + c the y-intercept is c, so here it is −4.", { diff: "foundation" }));
    out.push(H.input("For y = 2x + 7, what is y when x = 6?", 19, "Substitute x = 6: y = 2 × 6 + 7 = 19.", { diff: "foundation" }));
    out.push(H.input("For y = 3x − 5, what is y when x = 4?", 7, "Substitute x = 4: y = 3 × 4 − 5 = 7.", { diff: "foundation" }));
    out.push(H.input("For y = −2x + 9, what is y when x = 3?", 3, "Substitute x = 3: y = −2 × 3 + 9 = 3.", { diff: "core" }));
    out.push(textMcq(H, "A straight line has gradient 2 and y-intercept −5. What is its equation?", "y = 2x − 5", ["y = 2x + 5", "y = −5x + 2", "y = 5x − 2"], "Using y = mx + c with m = 2 and c = −5 gives y = 2x − 5.", "foundation"));
    out.push(textMcq(H, "A straight line has gradient −3 and y-intercept 4. What is its equation?", "y = −3x + 4", ["y = 3x + 4", "y = 4x − 3", "y = −3x − 4"], "Using y = mx + c with m = −3 and c = 4 gives y = −3x + 4.", "core"));
    out.push(textMcq(H, "A straight line has gradient 1/2 and passes through (0, 7). What is its equation?", "y = 1/2 x + 7", ["y = 2x + 7", "y = 1/2 x − 7", "y = 7x + 1/2"], "The y-intercept is 7 because the line passes through (0, 7). With gradient 1/2, y = 1/2 x + 7.", "core"));
    out.push(textMcq(H, "Which point lies on the line y = 3x − 2?", "(2, 4)", ["(1, 2)", "(3, 8)", "(0, 2)"], "Substitute x = 2: y = 3 × 2 − 2 = 4, so (2, 4) lies on the line. The other points do not satisfy the equation.", "core"));
    out.push(textMcq(H, "Which line is parallel to y = 2x + 5?", "y = 2x − 3", ["y = −2x + 5", "y = 1/2 x + 5", "y = 5x + 2"], "Parallel lines have the same gradient. The gradient of y = 2x + 5 is 2, and the only line with gradient 2 is y = 2x − 3.", "core"));
    return out;
  });

  RB.registerGenerator("m-angles-polygons", function (rng, H) {
    const out = [];
    [[75, 65], [38, 90], [112, 34], [60, 60]].forEach(function (t) {
      const ans = 180 - t[0] - t[1];
      out.push(H.input("Two angles in a triangle are " + t[0] + "° and " + t[1] + "°. What is the third angle in degrees?", ans, "Angles in a triangle add to 180°: 180 − " + t[0] + " − " + t[1] + " = " + ans + "°.", { diff: "foundation" }));
    });
    [["Two angles on a straight line are 132° and x°. What is x?", 48, "Angles on a straight line add to 180°: 180 − 132 = 48°."], ["Three angles on a straight line are 47°, 68° and x°. What is x?", 65, "Angles on a straight line add to 180°: 180 − 47 − 68 = 65°."], ["Three angles on a straight line are 56°, 71° and x°. What is x?", 53, "Angles on a straight line add to 180°: 180 − 56 − 71 = 53°."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    [["Three angles around a point are 130°, 85° and x°. What is x?", 145, "Angles around a point add to 360°: 360 − 130 − 85 = 145°."], ["Four angles around a point are 112°, 74°, 96° and x°. What is x?", 78, "Angles around a point add to 360°: 360 − 112 − 74 − 96 = 78°."], ["Four angles around a point are 145°, 38°, 127° and x°. What is x?", 50, "Angles around a point add to 360°: 360 − 145 − 38 − 127 = 50°."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    out.push(H.input("Two parallel lines are cut by a transversal. One angle is 68°. What is the size of its alternate angle?", 68, "Alternate angles between parallel lines are equal, so the alternate angle is 68°.", { diff: "core" }));
    out.push(H.input("Two parallel lines are cut by a transversal. One angle is 113°. What is the size of its corresponding angle?", 113, "Corresponding angles between parallel lines are equal, so the corresponding angle is 113°.", { diff: "core" }));
    out.push(H.input("Two parallel lines are cut by a transversal. A pair of co-interior angles includes 127°. What is the other angle?", 53, "Co-interior angles between parallel lines add to 180°: 180 − 127 = 53°.", { diff: "core" }));
    out.push(H.input("Two parallel lines are cut by a transversal. A pair of co-interior angles includes 74°. What is the other angle?", 106, "Co-interior angles between parallel lines add to 180°: 180 − 74 = 106°.", { diff: "core" }));
    [[5, "pentagon", 540], [7, "heptagon", 900], [8, "octagon", 1080], [9, "nonagon", 1260]].forEach(function (t) {
      out.push(H.input("What is the sum of the interior angles of a " + t[1] + "?", t[2], "Use (n − 2) × 180° with n = " + t[0] + ": (" + t[0] + " − 2) × 180° = " + t[2] + "°.", { diff: "core" }));
    });
    [[8, 45], [10, 36], [12, 30], [9, 40]].forEach(function (t) {
      out.push(H.input("What is the size of each exterior angle of a regular polygon with " + t[0] + " sides?", t[1], "Exterior angles add to 360°, so each one is 360° ÷ " + t[0] + " = " + t[1] + "°.", { diff: "core" }));
    });
    [[5, 108], [8, 135], [10, 144], [12, 150]].forEach(function (t) {
      out.push(H.input("What is the size of each interior angle of a regular polygon with " + t[0] + " sides?", t[1], "Each exterior angle is 360° ÷ " + t[0] + " = " + (360 / t[0]) + "°. Interior angle = 180° − " + (360 / t[0]) + "° = " + t[1] + "°.", { diff: "stretch" }));
    });
    return out;
  });

  RB.registerGenerator("m-statistics-probability", function (rng, H) {
    const out = [];
    [[[0, 1, 2], [2, 6, 2]], [[10, 20, 30], [3, 4, 3]], [[2, 4, 6, 8], [5, 3, 1, 1]], [[5, 10, 15], [2, 5, 3]], [[0, 1, 2, 3], [1, 4, 3, 2]]].forEach(function (t) {
      const vals = t[0], freqs = t[1];
      let total = 0, sum = 0;
      for (let i = 0; i < vals.length; i++) { total += freqs[i]; sum += vals[i] * freqs[i]; }
      const mean = roundTo(sum / total, 4);
      const parts = vals.map(function (v, i) { return "(" + v + "×" + freqs[i] + ")"; }).join(" + ");
      out.push(H.input("A frequency table shows values " + vals.join(", ") + " with frequencies " + freqs.join(", ") + ". What is the mean?", mean, "Σfx = " + parts + " = " + sum + ". Total frequency = " + total + ". Mean = " + sum + " ÷ " + total + " = " + mean + ".", { diff: "core", tolerance: 0.001 }));
    });
    [[0.4, 150, 60], [0.25, 240, 60], [0.7, 80, 56], [0.15, 200, 30]].forEach(function (t) {
      out.push(H.input("The probability of an event is " + t[0] + ". In " + t[1] + " trials, how many times would you expect it to happen?", t[2], "Expected frequency = probability × trials = " + t[0] + " × " + t[1] + " = " + t[2] + ".", { diff: "core" }));
    });
    [[24, 80, 0.3], [15, 60, 0.25], [36, 90, 0.4], [27, 45, 0.6], [42, 60, 0.7]].forEach(function (t) {
      out.push(H.input("An event happens " + t[0] + " times in " + t[1] + " trials. What is its relative frequency?", t[2], "Relative frequency = frequency ÷ total trials = " + t[0] + " ÷ " + t[1] + " = " + t[2] + ".", { diff: "core" }));
    });
    out.push(textMcq(H, "A grouped frequency table shows 0 ≤ x < 10 with frequency 6, 10 ≤ x < 20 with frequency 11, and 20 ≤ x < 30 with frequency 9. What is the modal class?", "10 ≤ x < 20", ["0 ≤ x < 10", "20 ≤ x < 30", "0 ≤ x < 30"], "The modal class is the interval with the highest frequency. Frequency 11 is the highest, so the modal class is 10 ≤ x < 20.", "foundation"));
    out.push(textMcq(H, "A grouped frequency table shows 15 ≤ x < 25 with frequency 7, 25 ≤ x < 35 with frequency 5, and 35 ≤ x < 45 with frequency 12. What is the modal class?", "35 ≤ x < 45", ["15 ≤ x < 25", "25 ≤ x < 35", "45 ≤ x < 55"], "The highest frequency is 12, so the modal class is 35 ≤ x < 45.", "foundation"));
    out.push(textMcq(H, "A grouped frequency table shows 100 ≤ x < 120 with frequency 9, 120 ≤ x < 140 with frequency 15, and 140 ≤ x < 160 with frequency 11. What is the modal class?", "120 ≤ x < 140", ["100 ≤ x < 120", "140 ≤ x < 160", "120 ≤ x < 160"], "The highest frequency is 15, so the modal class is 120 ≤ x < 140.", "foundation"));
    out.push(H.input("How many outcomes are possible when two fair six-sided dice are rolled?", 36, "Each die has 6 outcomes, so the sample space has 6 × 6 = 36 outcomes.", { diff: "core" }));
    out.push(H.input("A fair coin is flipped and a fair 5-section spinner is spun. How many outcomes are in the sample space?", 10, "Multiply the outcomes: 2 × 5 = 10.", { diff: "core" }));
    out.push(H.input("Three fair coins are flipped. How many outcomes are in the sample space?", 8, "Each coin has 2 outcomes, so 2 × 2 × 2 = 8 outcomes.", { diff: "core" }));
    out.push(H.input("In a frequency table the total frequency is 40 and Σfx = 260. What is the mean?", 6.5, "Mean = Σfx ÷ total frequency = 260 ÷ 40 = 6.5.", { diff: "core" }));
    out.push(H.input("A frequency table has frequencies 7, 9, 14 and 5. What is the total frequency?", 35, "Add the frequencies: 7 + 9 + 14 + 5 = 35.", { diff: "foundation" }));
    out.push(textMcq(H, "A bag has 5 red, 4 blue and 1 green counter. One counter is picked at random. What is the probability that it is green?", "1/10", ["1/5", "1/9", "1/2"], "There are 5 + 4 + 1 = 10 counters and 1 is green, so the probability is 1/10.", "core"));
    out.push(textMcq(H, "A fair six-sided die is rolled once. What is the probability of rolling a prime number?", "1/2", ["1/3", "2/3", "1/6"], "The prime outcomes are 2, 3 and 5: 3 out of 6, so the probability is 3/6 = 1/2.", "core"));
    return out;
  });

  /* ================= GENERATORS: YEAR 9 ================= */
  RB.registerGenerator("m-surds-indices", function (rng, H) {
    const out = [];
    out.push(H.input("Work out 2⁷ × 2³.", 1024, "Add the indices: 2⁷ × 2³ = 2¹⁰ = 1,024.", { diff: "core" }));
    out.push(H.input("Work out 3⁵ ÷ 3².", 27, "Subtract the indices: 3⁵ ÷ 3² = 3³ = 27.", { diff: "core" }));
    out.push(H.input("Work out (2⁴)³.", 4096, "Multiply the indices: (2⁴)³ = 2¹² = 4,096.", { diff: "stretch" }));
    out.push(H.input("Work out 5⁰ × 5².", 25, "5⁰ = 1, so 5⁰ × 5² = 1 × 25 = 25.", { diff: "core" }));
    out.push(H.input("Work out 10⁵ ÷ 10².", 1000, "Subtract the indices: 10⁵ ÷ 10² = 10³ = 1,000.", { diff: "foundation" }));
    out.push(H.input("Write 2⁻³ as a fraction.", "1/8", "A negative index gives a reciprocal: 2⁻³ = 1/2³ = 1/8.", { diff: "core", numeric: false, accept: ["0.125"] }));
    out.push(H.input("Write 4⁻² as a fraction.", "1/16", "4⁻² = 1/4² = 1/16.", { diff: "core", numeric: false, accept: ["0.0625"] }));
    out.push(H.input("Work out 8^(1/3).", 2, "A power of 1/3 is a cube root, and ∛8 = 2.", { diff: "core" }));
    out.push(H.input("Work out 16^(1/2).", 4, "A power of 1/2 is a square root, and √16 = 4.", { diff: "core" }));
    out.push(H.input("Work out 8^(2/3).", 4, "8^(2/3) = (∛8)² = 2² = 4.", { diff: "stretch" }));
    out.push(H.input("Work out 81^(1/4).", 3, "The fourth root of 81 is 3 because 3⁴ = 81.", { diff: "stretch" }));
    out.push(textMcq(H, "Simplify √8.", "2√2", ["4√2", "2√4", "8√2"], "8 = 4 × 2, so √8 = √4 × √2 = 2√2.", "core"));
    out.push(textMcq(H, "Simplify √18.", "3√2", ["2√3", "9√2", "6√3"], "18 = 9 × 2, so √18 = √9 × √2 = 3√2.", "core"));
    out.push(textMcq(H, "Simplify √48.", "4√3", ["3√4", "16√3", "4√2"], "48 = 16 × 3, so √48 = √16 × √3 = 4√3.", "core"));
    out.push(textMcq(H, "Simplify √75.", "5√3", ["3√5", "25√3", "5√2"], "75 = 25 × 3, so √75 = √25 × √3 = 5√3.", "core"));
    out.push(textMcq(H, "Simplify √32.", "4√2", ["2√8", "16√2", "8√2"], "32 = 16 × 2, so √32 = √16 × √2 = 4√2.", "core"));
    out.push(H.input("Work out √6 × √6.", 6, "√6 × √6 = 6, because squaring a square root returns the number inside.", { diff: "core" }));
    out.push(H.input("Work out √3 × √12.", 6, "√3 × √12 = √36 = 6.", { diff: "core" }));
    out.push(H.input("Work out (√5)².", 5, "Squaring √5 gives 5.", { diff: "foundation" }));
    out.push(H.input("Work out √2 × √18.", 6, "√2 × √18 = √36 = 6.", { diff: "core" }));
    out.push(textMcq(H, "Work out (2 × 10⁴) × (3 × 10²). Give your answer in standard form.", "6 × 10⁶", ["6 × 10⁸", "5 × 10⁶", "6 × 10⁵"], "Multiply the numbers: 2 × 3 = 6. Add the powers: 10⁴ × 10² = 10⁶. The answer is 6 × 10⁶.", "core"));
    out.push(textMcq(H, "Work out (8 × 10⁶) ÷ (2 × 10²). Give your answer in standard form.", "4 × 10⁴", ["4 × 10³", "4 × 10⁸", "6 × 10⁴"], "Divide the numbers: 8 ÷ 2 = 4. Subtract the powers: 10⁶ ÷ 10² = 10⁴. The answer is 4 × 10⁴.", "stretch"));
    out.push(textMcq(H, "Write 0.00072 in standard form.", "7.2 × 10⁻⁴", ["7.2 × 10⁻³", "72 × 10⁻⁵", "7.2 × 10⁴"], "Place the decimal after 7 to get 7.2. The point moves 4 places right, so the power is −4: 7.2 × 10⁻⁴.", "core"));
    out.push(textMcq(H, "Write 6.4 × 10⁵ as an ordinary number.", "640,000", ["64,000", "6,400", "6,400,000"], "10⁵ = 100,000, so 6.4 × 100,000 = 640,000.", "core"));
    out.push(textMcq(H, "Which expression is equal to 2⁵ × 2⁻²?", "2³", ["2⁷", "2⁻⁷", "2¹⁰"], "Add the indices: 5 + (−2) = 3, so 2⁵ × 2⁻² = 2³.", "stretch"));
    out.push(textMcq(H, "Work out (3²)³ ÷ 3⁴.", "9", ["3", "27", "81"], "(3²)³ = 3⁶. Then 3⁶ ÷ 3⁴ = 3² = 9.", "stretch"));
    return out;
  });

  RB.registerGenerator("m-quadratics", function (rng, H) {
    const out = [];
    out.push(textMcq(H, "Expand (x + 2)(x + 5).", "x² + 7x + 10", ["x² + 10x + 7", "x² + 7x + 7", "x² + 10"], "Multiply each term: x² + 5x + 2x + 10 = x² + 7x + 10.", "foundation"));
    out.push(textMcq(H, "Expand (x + 6)(x − 1).", "x² + 5x − 6", ["x² − 5x − 6", "x² + 5x + 6", "x² − 6"], "Multiply each term: x² − x + 6x − 6 = x² + 5x − 6.", "core"));
    out.push(textMcq(H, "Expand (x − 4)(x − 7).", "x² − 11x + 28", ["x² + 11x + 28", "x² − 11x − 28", "x² − 3x + 28"], "Multiply each term: x² − 7x − 4x + 28 = x² − 11x + 28.", "core"));
    out.push(textMcq(H, "Expand (x + 3)(x − 8).", "x² − 5x − 24", ["x² + 5x − 24", "x² − 5x + 24", "x² − 11x − 24"], "Multiply each term: x² − 8x + 3x − 24 = x² − 5x − 24.", "core"));
    out.push(textMcq(H, "Expand (x − 5)².", "x² − 10x + 25", ["x² + 25", "x² − 25", "x² − 10x − 25"], "(x − 5)² = (x − 5)(x − 5) = x² − 5x − 5x + 25 = x² − 10x + 25.", "core"));
    out.push(textMcq(H, "Factorise x² + 8x + 15.", "(x + 3)(x + 5)", ["(x + 1)(x + 15)", "(x − 3)(x − 5)", "(x + 8)(x + 15)"], "Find two numbers with product 15 and sum 8: 3 and 5. So x² + 8x + 15 = (x + 3)(x + 5).", "core"));
    out.push(textMcq(H, "Factorise x² + 11x + 24.", "(x + 3)(x + 8)", ["(x + 4)(x + 6)", "(x + 2)(x + 12)", "(x − 3)(x − 8)"], "Find two numbers with product 24 and sum 11: 3 and 8. So x² + 11x + 24 = (x + 3)(x + 8).", "core"));
    out.push(textMcq(H, "Factorise x² − x − 12.", "(x − 4)(x + 3)", ["(x + 4)(x − 3)", "(x − 6)(x + 2)", "(x − 4)(x − 3)"], "Find two numbers with product −12 and sum −1: −4 and 3. So x² − x − 12 = (x − 4)(x + 3).", "stretch"));
    out.push(textMcq(H, "Factorise x² − 7x + 12.", "(x − 3)(x − 4)", ["(x + 3)(x + 4)", "(x − 2)(x − 6)", "(x − 1)(x − 12)"], "Find two numbers with product 12 and sum −7: −3 and −4. So x² − 7x + 12 = (x − 3)(x − 4).", "core"));
    out.push(H.input("Solve x² − 7x + 10 = 0. What is the larger solution?", 5, "Factorise: (x − 2)(x − 5) = 0, giving x = 2 or x = 5. The larger solution is 5.", { diff: "core" }));
    out.push(H.input("Solve x² + 3x − 10 = 0. What is the positive solution?", 2, "Factorise: (x + 5)(x − 2) = 0, giving x = −5 or x = 2. The positive solution is 2.", { diff: "core" }));
    out.push(H.input("Solve x² − 4x = 0. What is the non-zero solution?", 4, "Factorise: x(x − 4) = 0, so x = 0 or x = 4. The non-zero solution is 4.", { diff: "core" }));
    out.push(H.input("Solve x² − 11x + 24 = 0. What is the smaller solution?", 3, "Factorise: (x − 3)(x − 8) = 0, giving x = 3 or x = 8. The smaller solution is 3.", { diff: "core" }));
    out.push(H.input("Solve x² = 121. What is the positive solution?", 11, "Taking the square root gives x = ±11, so the positive solution is 11.", { diff: "foundation" }));
    out.push(textMcq(H, "Factorise x² − 25.", "(x − 5)(x + 5)", ["(x − 5)²", "(x + 5)²", "(x − 25)(x + 1)"], "This is a difference of two squares: x² − 25 = x² − 5² = (x − 5)(x + 5).", "core"));
    out.push(textMcq(H, "Factorise x² − 49.", "(x − 7)(x + 7)", ["(x − 7)²", "(x + 7)²", "(x − 49)(x + 1)"], "x² − 49 = x² − 7² = (x − 7)(x + 7).", "core"));
    out.push(H.input("Work out 37² − 23² without a calculator.", 840, "Use a difference of two squares: 37² − 23² = (37 − 23)(37 + 23) = 14 × 60 = 840.", { diff: "stretch" }));
    out.push(H.input("Write x² + 10x + 7 in the form (x + p)² + q. What is q?", -18, "(x + 5)² = x² + 10x + 25. To get +7, subtract 18: (x + 5)² − 18, so q = −18.", { diff: "stretch" }));
    out.push(H.input("Write x² − 4x + 9 in the form (x + p)² + q. What is q?", 5, "(x − 2)² = x² − 4x + 4. Adding 5 gives x² − 4x + 9, so q = 5.", { diff: "stretch" }));
    out.push(H.input("What value of p completes the square for x² + 12x, giving (x + p)² − p²?", 6, "Half of 12 is 6, so (x + 6)² = x² + 12x + 36 and x² + 12x = (x + 6)² − 36. So p = 6.", { diff: "core" }));
    out.push(H.input("The expression x² − 6x + 2 can be written as (x − a)² − b. What is b?", 7, "(x − 3)² = x² − 6x + 9. Subtracting 7 gives x² − 6x + 2, so b = 7.", { diff: "stretch" }));
    out.push(textMcq(H, "How many real roots does x² − 5x + 8 = 0 have?", "0", ["1", "2", "3"], "The discriminant is b² − 4ac = (−5)² − 4 × 1 × 8 = 25 − 32 = −7. A negative discriminant means there are no real roots.", "stretch"));
    out.push(H.input("What is the discriminant of x² + 2x − 3 = 0?", 16, "b² − 4ac = 2² − 4 × 1 × (−3) = 4 + 12 = 16.", { diff: "core" }));
    out.push(textMcq(H, "What is the equation of the line of symmetry of y = x² − 8x + 3?", "x = 4", ["x = −4", "y = 4", "x = 8"], "Complete the square: x² − 8x + 3 = (x − 4)² − 13. The line of symmetry is x = 4.", "stretch"));
    return out;
  });

  RB.registerGenerator("m-simultaneous-inequalities", function (rng, H) {
    const out = [];
    [[12, 4, "x"], [15, 3, "y"], [20, 6, "x"], [18, 8, "y"], [25, 7, "x"]].forEach(function (t) {
      const x = (t[0] + t[1]) / 2, y = (t[0] - t[1]) / 2, ask = t[2];
      out.push(H.input("Solve x + y = " + t[0] + " and x − y = " + t[1] + ". What is the value of " + ask + "?", ask === "x" ? x : y, "Adding the equations gives 2x = " + (t[0] + t[1]) + ", so x = " + x + ". Subtracting gives 2y = " + (t[0] - t[1]) + ", so y = " + y + ".", { diff: "core" }));
    });
    [["Solve y = 3x and x + y = 16. What is the value of y?", 12, "Substitute y = 3x into x + y = 16: x + 3x = 16, so 4x = 16 and x = 4. Then y = 3 × 4 = 12."], ["Solve y = 2x + 1 and y = 4x − 5. What is the value of x?", 3, "Set the expressions equal: 2x + 1 = 4x − 5. Add 5: 2x + 6 = 4x, so 6 = 2x and x = 3."], ["Solve y = x + 4 and y = 3x − 2. What is the value of y?", 7, "x + 4 = 3x − 2, so 6 = 2x and x = 3. Then y = 3 + 4 = 7."], ["Solve x = 2 and 3x + 2y = 16. What is the value of y?", 5, "Substitute x = 2: 6 + 2y = 16, so 2y = 10 and y = 5."], ["Solve y = 5 − x and y = x − 1. What is the value of x?", 3, "5 − x = x − 1, so 6 = 2x and x = 3."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    [["What is the smallest integer that satisfies 2x + 3 > 11?", 5, "2x + 3 > 11 gives 2x > 8, so x > 4. The smallest integer is 5."], ["What is the largest integer that satisfies 3x − 4 ≤ 14?", 6, "3x − 4 ≤ 14 gives 3x ≤ 18, so x ≤ 6. The largest integer is 6."], ["What is the smallest integer that satisfies 4x + 1 ≥ 26?", 7, "4x + 1 ≥ 26 gives 4x ≥ 25, so x ≥ 6.25. The smallest integer is 7."], ["What is the largest integer that satisfies 5x + 2 < 37?", 6, "5x + 2 < 37 gives 5x < 35, so x < 7. The largest integer is 6."], ["What is the smallest integer that satisfies 7 − 2x < 1?", 4, "7 − 2x < 1 gives −2x < −6. Dividing by −2 reverses the sign: x > 3. The smallest integer is 4."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "stretch" }));
    });
    out.push(textMcq(H, "Solve 4x + 5 > 21.", "x > 4", ["x < 4", "x > 6.5", "x ≥ 4"], "Subtract 5: 4x > 16. Divide by 4: x > 4.", "core"));
    out.push(textMcq(H, "Solve 10 − x ≥ 3.", "x ≤ 7", ["x ≥ 7", "x ≤ −7", "x ≥ −7"], "Subtract 10: −x ≥ −7. Multiply by −1 and reverse the sign: x ≤ 7.", "core"));
    out.push(textMcq(H, "Which integers satisfy −1 < x ≤ 2?", "0, 1, 2", ["−1, 0, 1, 2", "0, 1", "−1, 0, 1"], "The inequality means x is greater than −1 and at most 2, so the integer values are 0, 1 and 2.", "core"));
    out.push(textMcq(H, "On a number line, a closed circle at 3 with an arrow pointing right represents which inequality?", "x ≥ 3", ["x > 3", "x ≤ 3", "x < 3"], "A closed circle includes 3 and an arrow to the right shows greater values, so the inequality is x ≥ 3.", "foundation"));
    out.push(H.input("How many integers satisfy −2 ≤ x < 3?", 5, "The integers are −2, −1, 0, 1 and 2: there are 5.", { diff: "core" }));
    out.push(H.input("How many integers satisfy 4 < x ≤ 9?", 5, "The integers are 5, 6, 7, 8 and 9: there are 5.", { diff: "core" }));
    out.push(H.input("What is the largest integer x satisfying x < 8?", 7, "The integers less than 8 go up to 7, so the largest is 7.", { diff: "foundation" }));
    out.push(H.input("What is the smallest integer x satisfying x ≥ −3?", -3, "The smallest integer that is at least −3 is −3 itself.", { diff: "foundation" }));
    out.push(H.input("Solve 3x = 12 and x + y = 9. What is the value of y?", 5, "3x = 12 gives x = 4. Then 4 + y = 9, so y = 5.", { diff: "core" }));
    out.push(H.input("The sum of two numbers is 30 and their difference is 12. What is the larger number?", 21, "Let the numbers be x and y, with x + y = 30 and x − y = 12. Adding gives 2x = 42, so x = 21.", { diff: "stretch" }));
    return out;
  });

  RB.registerGenerator("m-pythagoras-trigonometry", function (rng, H) {
    const out = [];
    [[9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17], [7, 24, 25]].forEach(function (t) {
      out.push(H.input("A right-angled triangle has legs of length " + t[0] + " cm and " + t[1] + " cm. How long is the hypotenuse in cm?", t[2], "c² = " + t[0] + "² + " + t[1] + "² = " + (t[0] * t[0]) + " + " + (t[1] * t[1]) + " = " + (t[2] * t[2]) + ", so c = " + t[2] + " cm.", { diff: "core" }));
    });
    [[17, 8, 15], [25, 7, 24], [15, 9, 12], [10, 6, 8], [26, 10, 24]].forEach(function (t) {
      out.push(H.input("A right-angled triangle has hypotenuse " + t[0] + " cm and one leg " + t[1] + " cm. How long is the other leg in cm?", t[2], "The missing leg squared is " + t[0] + "² − " + t[1] + "² = " + (t[0] * t[0]) + " − " + (t[1] * t[1]) + " = " + (t[2] * t[2]) + ", so the leg is " + t[2] + " cm.", { diff: "core" }));
    });
    out.push(textMcq(H, "What is the exact value of sin 60°?", "√3/2", ["1/2", "√2/2", "1"], "sin 60° = √3/2, which is approximately 0.866.", "core"));
    out.push(textMcq(H, "What is the exact value of cos 45°?", "√2/2", ["1/2", "√3/2", "1"], "cos 45° = √2/2, which is approximately 0.707.", "core"));
    out.push(textMcq(H, "What is the exact value of tan 60°?", "√3", ["1", "√3/3", "1/2"], "tan 60° = sin 60° ÷ cos 60° = (√3/2) ÷ (1/2) = √3.", "core"));
    out.push(textMcq(H, "What is the exact value of cos 90°?", "0", ["1", "1/2", "√2/2"], "On the unit circle, the x-coordinate at 90° is 0, so cos 90° = 0.", "core"));
    out.push(textMcq(H, "What is the exact value of sin 90°?", "1", ["0", "1/2", "√2/2"], "On the unit circle, the y-coordinate at 90° is 1, so sin 90° = 1.", "foundation"));
    out.push(H.input("In a right-angled triangle, the hypotenuse is 10 cm and an angle is 30°. How long is the side opposite the angle, in cm?", 5, "opposite = hypotenuse × sin 30° = 10 × 0.5 = 5 cm.", { diff: "core" }));
    out.push(H.input("In a right-angled triangle, the hypotenuse is 14 cm and an angle is 30°. How long is the side opposite the angle, in cm?", 7, "opposite = hypotenuse × sin 30° = 14 × 0.5 = 7 cm.", { diff: "core" }));
    out.push(H.input("In a right-angled triangle, the hypotenuse is 12 cm and an angle is 60°. How long is the side adjacent to the angle, in cm?", 6, "adjacent = hypotenuse × cos 60° = 12 × 0.5 = 6 cm.", { diff: "core" }));
    out.push(H.input("In a right-angled triangle, the hypotenuse is 20 cm and an angle is 60°. How long is the side adjacent to the angle, in cm?", 10, "adjacent = hypotenuse × cos 60° = 20 × 0.5 = 10 cm.", { diff: "core" }));
    out.push(H.input("In a right-angled triangle, the side opposite a 45° angle is 5 cm. How long is the hypotenuse, in cm, to 2 decimal places?", 7.07, "hypotenuse = opposite ÷ sin 45° = 5 ÷ 0.7071 ≈ 7.07 cm.", { diff: "stretch", tolerance: 0.01 }));
    out.push(H.input("A cylinder has radius 3 cm and height 10 cm. What is its volume in cm³, to 1 decimal place?", 282.7, "V = πr²h = π × 3² × 10 = 90π ≈ 282.7 cm³.", { diff: "core", tolerance: 0.1 }));
    out.push(H.input("A cylinder has radius 4 cm and height 5 cm. What is its volume in cm³, to 1 decimal place?", 251.3, "V = πr²h = π × 4² × 5 = 80π ≈ 251.3 cm³.", { diff: "core", tolerance: 0.1 }));
    out.push(H.input("A sphere has radius 3 cm. What is its volume in cm³, to 1 decimal place?", 113.1, "V = 4/3 πr³ = 4/3 × π × 27 = 36π ≈ 113.1 cm³.", { diff: "stretch", tolerance: 0.1 }));
    out.push(H.input("A sphere has radius 6 cm. What is its volume in cm³, to 1 decimal place?", 904.8, "V = 4/3 πr³ = 4/3 × π × 216 = 288π ≈ 904.8 cm³.", { diff: "stretch", tolerance: 0.1 }));
    out.push(H.input("A cone has radius 6 cm and height 5 cm. What is its volume in cm³, to 1 decimal place?", 188.5, "V = ⅓πr²h = ⅓ × π × 6² × 5 = 60π ≈ 188.5 cm³.", { diff: "core", tolerance: 0.1 }));
    return out;
  });

  RB.registerGenerator("m-multiplicative-reasoning", function (rng, H) {
    const out = [];
    [[1500, 4, 3, 180], [800, 5, 2, 80], [2500, 2, 5, 250], [1200, 6, 4, 288]].forEach(function (t) {
      out.push(H.input("£" + t[0] + " is invested at " + t[1] + "% simple interest per year for " + t[2] + " years. How much interest is earned in pounds?", t[3], "Simple interest = PRT/100 = (" + t[0] + " × " + t[1] + " × " + t[2] + ") ÷ 100 = £" + t[3] + ".", { diff: "core" }));
    });
    [[2000, 10, 2, 2420], [1500, 4, 2, 1622.4], [800, 5, 3, 926.1], [3000, 3, 2, 3182.7]].forEach(function (t) {
      const mult = Math.pow(1 + t[1] / 100, t[2]);
      out.push(H.input("£" + t[0] + " is invested at " + t[1] + "% compound interest per year. How much is it worth after " + t[2] + " years, to the nearest penny?", t[3], "Multiplier = (1 + " + t[1] + "/100)^" + t[2] + " = " + roundTo(mult, 4) + ". Amount = " + t[0] + " × " + roundTo(mult, 4) + " = £" + t[3].toFixed(2) + ".", { diff: "core", tolerance: 0.01 }));
    });
    [[8000, 20, 2, 5120], [10000, 10, 3, 7290], [4000, 15, 2, 2890]].forEach(function (t) {
      const mult = Math.pow(1 - t[1] / 100, t[2]);
      out.push(H.input("A machine worth £" + t[0] + " loses " + t[1] + "% of its value each year. What is it worth after " + t[2] + " years, to the nearest penny?", t[3], "Multiplier = (1 − " + t[1] + "/100)^" + t[2] + " = " + roundTo(mult, 4) + ". Value = " + t[0] + " × " + roundTo(mult, 4) + " = £" + t[3].toFixed(2) + ".", { diff: "core", tolerance: 0.01 }));
    });
    [[25, "increase", 75, 60], [10, "increase", 77, 70], [20, "decrease", 64, 80], [25, "decrease", 45, 60]].forEach(function (t) {
      const mult = t[1] === "increase" ? 1 + t[0] / 100 : 1 - t[0] / 100;
      out.push(H.input("After a " + t[0] + "% " + t[1] + ", a price is £" + t[2] + ". What was the original price in pounds?", t[3], "The final price is " + roundTo(mult, 2) + " of the original. Original = " + t[2] + " ÷ " + roundTo(mult, 2) + " = £" + t[3] + ".", { diff: "stretch" }));
    });
    out.push(H.input("A solid has mass 180 g and volume 20 cm³. What is its density in g/cm³?", 9, "Density = mass ÷ volume = 180 ÷ 20 = 9 g/cm³.", { diff: "core" }));
    out.push(H.input("A liquid has density 2.5 g/cm³ and volume 40 cm³. What is its mass in grams?", 100, "Mass = density × volume = 2.5 × 40 = 100 g.", { diff: "core" }));
    out.push(H.input("A metal has mass 240 g and density 8 g/cm³. What is its volume in cm³?", 30, "Volume = mass ÷ density = 240 ÷ 8 = 30 cm³.", { diff: "core" }));
    out.push(H.input("A solid has mass 600 g and volume 150 cm³. What is its density in g/cm³?", 4, "Density = mass ÷ volume = 600 ÷ 150 = 4 g/cm³.", { diff: "core" }));
    out.push(H.input("A liquid has density 0.8 g/cm³ and volume 250 cm³. What is its mass in grams?", 200, "Mass = density × volume = 0.8 × 250 = 200 g.", { diff: "core" }));
    out.push(H.input("y is directly proportional to x. When x = 2, y = 14. Find y when x = 9.", 63, "k = 14 ÷ 2 = 7, so y = 7x. When x = 9, y = 7 × 9 = 63.", { diff: "core" }));
    out.push(H.input("y is directly proportional to x. When x = 6, y = 42. Find y when x = 5.", 35, "k = 42 ÷ 6 = 7, so y = 7x. When x = 5, y = 7 × 5 = 35.", { diff: "core" }));
    out.push(H.input("y is inversely proportional to x. When x = 3, y = 8. Find y when x = 6.", 4, "For inverse proportion, xy = k. Here k = 3 × 8 = 24, so y = 24/x. When x = 6, y = 24 ÷ 6 = 4.", { diff: "stretch" }));
    out.push(H.input("y is inversely proportional to x. When x = 2, y = 15. Find y when x = 5.", 6, "k = 2 × 15 = 30, so y = 30/x. When x = 5, y = 30 ÷ 5 = 6.", { diff: "core" }));
    out.push(H.input("A force of 150 N acts on an area of 0.3 m². What is the pressure in pascals?", 500, "Pressure = force ÷ area = 150 ÷ 0.3 = 500 Pa.", { diff: "core" }));
    out.push(H.input("A force of 90 N acts on an area of 0.6 m². What is the pressure in pascals?", 150, "Pressure = force ÷ area = 90 ÷ 0.6 = 150 Pa.", { diff: "core" }));
    return out;
  });

  /* ================= GENERATORS: YEAR 10 ================= */
  RB.registerGenerator("m-number-surds", function (rng, H) {
    const out = [];
    out.push(H.input("A number x is 6.3 when rounded to 1 decimal place. What is the upper bound of x?", 6.35, "Half of 0.1 is 0.05. Upper bound = 6.3 + 0.05 = 6.35.", { diff: "core" }));
    out.push(H.input("A number x is 12.8 when rounded to 1 decimal place. What is the upper bound of x?", 12.85, "Half of 0.1 is 0.05. Upper bound = 12.8 + 0.05 = 12.85.", { diff: "core" }));
    out.push(H.input("A number x is 5.7 when rounded to 1 decimal place. What is the lower bound of x?", 5.65, "Half of 0.1 is 0.05. Lower bound = 5.7 − 0.05 = 5.65.", { diff: "core" }));
    out.push(H.input("A mass is 18 kg when rounded to the nearest whole number. What is the lower bound in kg?", 17.5, "Half of 1 kg is 0.5 kg. Lower bound = 18 − 0.5 = 17.5 kg.", { diff: "core" }));
    out.push(H.input("A number x is 50 when rounded to the nearest 10. What is the upper bound of x?", 55, "Half of 10 is 5. Upper bound = 50 + 5 = 55.", { diff: "core" }));
    out.push(H.input("A number x is 300 when rounded to 1 significant figure. What is the upper bound of x?", 350, "300 to 1 significant figure has a place value of 100, so half a unit is 50. Upper bound = 300 + 50 = 350.", { diff: "stretch" }));
    out.push(textMcq(H, "A length is 8.2 cm correct to 1 decimal place. What is the error interval?", "8.15 ≤ x < 8.25", ["8.1 ≤ x < 8.3", "8.15 < x ≤ 8.25", "8.15 ≤ x ≤ 8.25"], "Half of 0.1 is 0.05, so the lower bound is 8.2 − 0.05 = 8.15 and the upper bound is 8.2 + 0.05 = 8.25. The upper bound is not included: 8.15 ≤ x < 8.25.", "stretch"));
    out.push(textMcq(H, "A mass is 60 kg correct to the nearest 10 kg. What is the error interval?", "55 ≤ x < 65", ["59.5 ≤ x < 60.5", "55 < x ≤ 65", "50 ≤ x < 70"], "Half of 10 kg is 5 kg, so the interval is 55 ≤ x < 65.", "core"));
    out.push(textMcq(H, "A number x is 3.40 correct to 2 decimal places. What is the error interval?", "3.395 ≤ x < 3.405", ["3.35 ≤ x < 3.45", "3.395 < x ≤ 3.405", "3.39 ≤ x < 3.41"], "Half of 0.01 is 0.005, so the interval is 3.40 − 0.005 ≤ x < 3.40 + 0.005, giving 3.395 ≤ x < 3.405.", "stretch"));
    out.push(textMcq(H, "Rationalise the denominator of 8/√2.", "4√2", ["8√2", "4", "2√2"], "Multiply top and bottom by √2: (8√2)/2 = 4√2.", "stretch"));
    out.push(textMcq(H, "Rationalise the denominator of 12/√3.", "4√3", ["12√3", "4", "3√4"], "Multiply top and bottom by √3: (12√3)/3 = 4√3.", "stretch"));
    out.push(textMcq(H, "Rationalise the denominator of 15/√5.", "3√5", ["15√5", "3", "5√3"], "Multiply top and bottom by √5: (15√5)/5 = 3√5.", "stretch"));
    out.push(textMcq(H, "Rationalise the denominator of 6/√6.", "√6", ["6", "6√6", "√3"], "Multiply top and bottom by √6: (6√6)/6 = √6.", "stretch"));
    out.push(textMcq(H, "Work out 2√3 × 3√3.", "18", ["6√3", "12", "36"], "Multiply the numbers outside and inside the roots: 2 × 3 × √(3 × 3) = 6 × 3 = 18.", "stretch"));
    out.push(textMcq(H, "Work out √8 × √18.", "12", ["6", "12√2", "24"], "√8 × √18 = √144 = 12.", "core"));
    out.push(textMcq(H, "Work out √5 × √20.", "10", ["5√2", "20", "10√5"], "√5 × √20 = √100 = 10.", "core"));
    out.push(textMcq(H, "Work out (3√2)².", "18", ["9√2", "36", "6"], "(3√2)² = 3² × (√2)² = 9 × 2 = 18.", "stretch"));
    out.push(textMcq(H, "Write 0.777… as a fraction in its simplest form.", "7/9", ["7/10", "77/100", "1/7"], "Let x = 0.777… Then 10x = 7.777… Subtracting gives 9x = 7, so x = 7/9.", "stretch"));
    out.push(textMcq(H, "Write 0.333… as a fraction in its simplest form.", "1/3", ["3/10", "1/30", "3/11"], "Let x = 0.333… Then 10x = 3.333… Subtracting gives 9x = 3, so x = 3/9 = 1/3.", "core"));
    out.push(textMcq(H, "Write 0.181818… as a fraction in its simplest form.", "2/11", ["18/100", "2/9", "9/50"], "Let x = 0.181818… Then 100x = 18.181818… Subtracting gives 99x = 18, so x = 18/99 = 2/11.", "stretch"));
    out.push(textMcq(H, "Write 0.454545… as a fraction in its simplest form.", "5/11", ["45/100", "5/9", "9/20"], "Let x = 0.454545… Then 100x = 45.454545… Subtracting gives 99x = 45, so x = 45/99 = 5/11.", "stretch"));
    out.push(H.input("Round 0.006378 to 2 significant figures.", 0.0064, "The first two significant figures are 6 and 3. The next digit is 7, so round 3 up to 4: 0.0064.", { diff: "core" }));
    out.push(H.input("Round 38,462 to 3 significant figures.", 38500, "The first three significant figures are 3, 8 and 4. The next digit is 6, so round 4 up to 5: 38,500.", { diff: "core" }));
    out.push(H.input("Round 2.0456 to 3 significant figures.", 2.05, "The first three significant figures are 2, 0 and 4. The next digit is 5, so round 4 up to 5: 2.05.", { diff: "stretch" }));
    out.push(textMcq(H, "Which of these numbers is irrational?", "√5", ["0.25", "7/3", "√16"], "√5 cannot be written as a fraction of two integers. 0.25 = 1/4, 7/3 is a fraction, and √16 = 4, so all three are rational.", "core"));
    out.push(textMcq(H, "Which of these numbers is rational?", "0.75", ["√2", "π", "√7"], "0.75 = 3/4, which is a fraction of two integers. √2, π and √7 are irrational.", "foundation"));
    return out;
  });

  RB.registerGenerator("m-quadratics-formulae", function (rng, H) {
    const out = [];
    [[1, 6, 5, "x² + 6x + 5 = 0", 16], [1, -4, 7, "x² − 4x + 7 = 0", -12], [1, 10, 9, "x² + 10x + 9 = 0", 64], [2, 5, -3, "2x² + 5x − 3 = 0", 49], [1, -12, 36, "x² − 12x + 36 = 0", 0]].forEach(function (t) {
      const a = t[0], b = t[1], c = t[2], D = t[4];
      const bText = b < 0 ? "(" + String(b).replace("-", "−") + ")" : String(b);
      const cText = c < 0 ? "(" + String(c).replace("-", "−") + ")" : String(c);
      const ac4 = 4 * a * c;
      const acPart = ac4 < 0 ? "+ " + Math.abs(ac4) : "− " + ac4;
      out.push(H.input("What is the discriminant of " + t[3] + "?", D, "b² − 4ac = " + bText + "² − 4 × " + a + " × " + cText + " = " + (b * b) + " " + acPart + " = " + String(D).replace("-", "−") + ".", { diff: "core" }));
    });
    out.push(textMcq(H, "How many real roots does x² − 8x + 12 = 0 have?", "Two distinct real roots", ["One repeated root", "No real roots", "Exactly three real roots"], "The discriminant is (−8)² − 4 × 1 × 12 = 64 − 48 = 16. Because 16 > 0, there are two distinct real roots.", "core"));
    out.push(textMcq(H, "How many real roots does x² + 2x + 5 = 0 have?", "No real roots", ["Two distinct real roots", "One repeated root", "Exactly three real roots"], "The discriminant is 2² − 4 × 1 × 5 = 4 − 20 = −16. Because −16 < 0, there are no real roots.", "core"));
    out.push(textMcq(H, "How many real roots does x² − 10x + 25 = 0 have?", "One repeated root", ["Two distinct real roots", "No real roots", "Exactly three real roots"], "The discriminant is (−10)² − 4 × 1 × 25 = 100 − 100 = 0, so there is one repeated root.", "core"));
    out.push(textMcq(H, "How many real roots does 2x² − 3x − 4 = 0 have?", "Two distinct real roots", ["One repeated root", "No real roots", "Exactly three real roots"], "The discriminant is (−3)² − 4 × 2 × (−4) = 9 + 32 = 41. Because 41 > 0, there are two distinct real roots.", "stretch"));
    out.push(H.input("Solve x² − 7x + 12 = 0. What is the larger solution?", 4, "Factorise: (x − 3)(x − 4) = 0, so x = 3 or x = 4. The larger solution is 4.", { diff: "core" }));
    out.push(H.input("Solve x² + x − 12 = 0. What is the positive solution?", 3, "Factorise: (x + 4)(x − 3) = 0, so x = −4 or x = 3. The positive solution is 3.", { diff: "core" }));
    out.push(H.input("Solve x² − 3x − 10 = 0. What is the positive solution?", 5, "Factorise: (x − 5)(x + 2) = 0, so x = 5 or x = −2. The positive solution is 5.", { diff: "core" }));
    out.push(H.input("Solve x² − 9x + 20 = 0. What is the smaller solution?", 4, "Factorise: (x − 4)(x − 5) = 0, so x = 4 or x = 5. The smaller solution is 4.", { diff: "core" }));
    out.push(H.input("Solve 2x² − 5x + 2 = 0. What is the larger solution?", 2, "Factorise: (2x − 1)(x − 2) = 0, so x = 0.5 or x = 2. The larger solution is 2.", { diff: "stretch" }));
    out.push(H.input("Write x² + 8x + 3 in the form (x + a)² + b. What is b?", -13, "(x + 4)² = x² + 8x + 16. Subtracting 13 gives x² + 8x + 3, so b = −13.", { diff: "stretch" }));
    out.push(H.input("The curve y = (x − 5)² − 3 has a turning point at (p, q). What is p?", 5, "The square is zero when x = 5, so the turning point is (5, −3) and p = 5.", { diff: "core" }));
    out.push(H.input("The curve y = (x − 5)² − 3 has a turning point at (p, q). What is q?", -3, "The square is zero when x = 5, giving y = −3. So the turning point is (5, −3) and q = −3.", { diff: "core" }));
    out.push(H.input("Write x² − 10x + 4 in the form (x + a)² + b. What is b?", -21, "(x − 5)² = x² − 10x + 25. Subtracting 21 gives x² − 10x + 4, so b = −21.", { diff: "stretch" }));
    out.push(H.input("The curve y = (x + 4)² + 7 has a turning point at (p, q). What is p?", -4, "The square is zero when x = −4, so the turning point is (−4, 7) and p = −4.", { diff: "core" }));
    out.push(textMcq(H, "Make x the subject of y = 5x − 2.", "x = (y + 2)/5", ["x = (y − 2)/5", "x = y/5 − 2", "x = 5(y + 2)"], "Add 2 to both sides: y + 2 = 5x. Divide by 5: x = (y + 2)/5.", "core"));
    out.push(textMcq(H, "Make x the subject of y = (x + 3)/4.", "x = 4y − 3", ["x = 4y + 3", "x = (y − 3)/4", "x = y/4 − 3"], "Multiply by 4: 4y = x + 3. Subtract 3: x = 4y − 3.", "core"));
    out.push(textMcq(H, "Make r the subject of A = πr².", "r = √(A/π)", ["r = √A/π", "r = A/π", "r = √(Aπ)"], "Divide by π: A/π = r². Take the positive square root: r = √(A/π).", "stretch"));
    out.push(textMcq(H, "Make x the subject of y = 2x² − 5.", "x = √((y + 5)/2)", ["x = √(y + 5)/2", "x = (y + 5)/2", "x = √((y − 5)/2)"], "Add 5: y + 5 = 2x². Divide by 2: x² = (y + 5)/2. Take the positive square root: x = √((y + 5)/2).", "stretch"));
    out.push(textMcq(H, "Simplify (x² − 9)/(x − 3), for x ≠ 3.", "x + 3", ["x − 3", "x + 9", "x² − 3"], "x² − 9 = (x − 3)(x + 3). The factor (x − 3) cancels, leaving x + 3.", "stretch"));
    out.push(textMcq(H, "Simplify (x² + 5x)/x, for x ≠ 0.", "x + 5", ["x + 5x", "x² + 5", "5"], "x² + 5x = x(x + 5). Cancelling x leaves x + 5.", "core"));
    out.push(textMcq(H, "Simplify (x² − 4)/(x + 2), for x ≠ −2.", "x − 2", ["x + 2", "x − 4", "x² − 2"], "x² − 4 = (x − 2)(x + 2). Cancelling (x + 2) leaves x − 2.", "core"));
    return out;
  });

  RB.registerGenerator("m-coordinate-graphs", function (rng, H) {
    const out = [];
    [[1, 2, 4, 8, 2], [2, 9, 5, 3, -2], [0, 4, 2, 10, 3], [-1, 5, 3, -3, -2]].forEach(function (p) {
      out.push(H.input("Find the gradient of the line through (" + p[0] + ", " + p[1] + ") and (" + p[2] + ", " + p[3] + ").", p[4], "Gradient = (y₂ − y₁) ÷ (x₂ − x₁) = (" + p[3] + " − " + p[1] + ") ÷ (" + p[2] + " − " + p[0] + ") = " + p[4] + ".", { diff: "core" }));
    });
    out.push(H.input("Find the gradient of the line through (0, 1) and (4, 3).", "1/2", "Gradient = (3 − 1) ÷ (4 − 0) = 2/4 = 1/2.", { diff: "core", numeric: false, accept: ["0.5"] }));
    out.push(H.input("What is the x-coordinate of the midpoint of (2, 5) and (8, 11)?", 5, "Average the x-coordinates: (2 + 8) ÷ 2 = 5.", { diff: "foundation" }));
    out.push(H.input("What is the y-coordinate of the midpoint of (2, 5) and (8, 11)?", 8, "Average the y-coordinates: (5 + 11) ÷ 2 = 8.", { diff: "foundation" }));
    out.push(H.input("What is the x-coordinate of the midpoint of (−4, 3) and (10, 9)?", 3, "Average the x-coordinates: (−4 + 10) ÷ 2 = 3.", { diff: "core" }));
    out.push(H.input("What is the y-coordinate of the midpoint of (1, −6) and (9, 10)?", 2, "Average the y-coordinates: (−6 + 10) ÷ 2 = 2.", { diff: "core" }));
    out.push(H.input("What is the x-coordinate of the midpoint of (0, 0) and (6, 10)?", 3, "Average the x-coordinates: (0 + 6) ÷ 2 = 3.", { diff: "foundation" }));
    [["Find the x-intercept of 3x + 4y = 24.", 8, "At the x-intercept y = 0: 3x = 24, so x = 8."], ["Find the y-intercept of 3x + 4y = 24.", 6, "At the y-intercept x = 0: 4y = 24, so y = 6."], ["Find the x-intercept of 5x − 2y = 30.", 6, "At the x-intercept y = 0: 5x = 30, so x = 6."], ["Find the y-intercept of 5x − 2y = 30.", -15, "At the y-intercept x = 0: −2y = 30, so y = −15."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    [[2, "-1/2", "−1/2"], [-4, "1/4", "1/4"], ["2/5", "-5/2", "−5/2"], ["-3/4", "4/3", "4/3"]].forEach(function (t) {
      const shown = String(t[0]).replace("-", "−");
      out.push(H.input("A line has gradient " + shown + ". What is the gradient of a line perpendicular to it?", t[1], "Perpendicular gradients multiply to −1, so take the negative reciprocal of " + shown + " to get " + t[2] + ".", { diff: "stretch", numeric: false, accept: [t[2]] }));
    });
    [[0, 0, 9, 12, 15], [1, 2, 7, 10, 10], [-2, 1, 2, 4, 5], [0, -3, 8, 3, 10]].forEach(function (t) {
      const dx = t[2] - t[0], dy = t[3] - t[1];
      const shownDy = dy < 0 ? "(" + dy + ")" : "" + dy;
      out.push(H.input("What is the distance between (" + t[0] + ", " + t[1] + ") and (" + t[2] + ", " + t[3] + ")?", t[4], "Distance = √((" + t[2] + " − " + t[0] + ")² + (" + t[3] + " − (" + t[1] + "))²) = √(" + (dx * dx) + " + " + (dy * dy) + ") = √" + (t[4] * t[4]) + " = " + t[4] + ".", { diff: "core" }));
    });
    out.push(textMcq(H, "Which line is perpendicular to y = 2x + 1?", "y = −1/2 x + 4", ["y = 2x − 3", "y = 1/2 x + 4", "y = −2x + 4"], "The gradient of y = 2x + 1 is 2. A perpendicular line has gradient −1/2, so y = −1/2 x + 4 is perpendicular.", "stretch"));
    out.push(textMcq(H, "Which line is parallel to y = −3x + 2?", "y = −3x − 5", ["y = 3x − 5", "y = 1/3 x − 5", "y = −1/3 x − 5"], "Parallel lines have equal gradients. The gradient is −3, so y = −3x − 5 is parallel.", "core"));
    out.push(H.input("The line y = 3x + c passes through (2, 11). What is c?", 5, "Substitute x = 2 and y = 11: 11 = 3 × 2 + c = 6 + c, so c = 5.", { diff: "core" }));
    out.push(H.input("What is the gradient of a line perpendicular to y = 1/3 x + 2?", -3, "The gradient is 1/3. The negative reciprocal is −3.", { diff: "core" }));
    return out;
  });

  RB.registerGenerator("m-trigonometry-geometry", function (rng, H) {
    const out = [];
    [[6, 60], [9, 80], [5, 90], [12, 45], [10, 120]].forEach(function (t) {
      const r = t[0], ang = t[1];
      const val = roundTo(2 * Math.PI * r * ang / 360, 2);
      out.push(H.input("A sector of a circle has radius " + r + " cm and angle " + ang + "°. What is the length of its arc in cm, to 2 decimal places?", val, "Arc length = (θ/360) × 2πr = (" + ang + "/360) × 2π × " + r + " ≈ " + val + " cm.", { diff: "core", tolerance: 0.01 }));
    });
    [[4, 90], [9, 40], [8, 45], [5, 72], [3, 120]].forEach(function (t) {
      const r = t[0], ang = t[1];
      const val = roundTo(Math.PI * r * r * ang / 360, 2);
      out.push(H.input("A sector of a circle has radius " + r + " cm and angle " + ang + "°. What is the area of the sector in cm², to 2 decimal places?", val, "Sector area = (θ/360) × πr² = (" + ang + "/360) × π × " + r + "² ≈ " + val + " cm².", { diff: "core", tolerance: 0.01 }));
    });
    [[6, 8, 30], [10, 14, 30], [7, 12, 90], [9, 8, 150]].forEach(function (t) {
      const a = t[0], b = t[1], ang = t[2];
      const val = 0.5 * a * b * Math.sin(ang * Math.PI / 180);
      const ans = roundTo(val, 4);
      out.push(H.input("A triangle has sides of length " + a + " cm and " + b + " cm with an included angle of " + ang + "°. What is its area in cm²?", ans, "Area = ½ab sin C = ½ × " + a + " × " + b + " × sin " + ang + "° = " + ans + " cm².", { diff: "core" }));
    });
    [[3, 8, 60, 7], [3, 5, 120, 7], [8, 15, 60, 13], [7, 8, 120, 13]].forEach(function (t) {
      const b = t[0], c = t[1], ang = t[2], expected = t[3];
      const a2 = b * b + c * c - 2 * b * c * Math.cos(ang * Math.PI / 180);
      const a = Math.round(Math.sqrt(a2));
      out.push(H.input("In triangle ABC, b = " + b + " cm, c = " + c + " cm and angle A = " + ang + "°. Find side a in cm.", a, "a² = b² + c² − 2bc cos A = " + (b * b) + " + " + (c * c) + " − 2 × " + b + " × " + c + " × cos " + ang + "° = " + Math.round(a2) + ". So a = " + a + " cm.", { diff: "stretch" }));
    });
    [[30, 90, 12], [30, 90, 14], [90, 30, 7], [30, 30, 9]].forEach(function (t) {
      const A = t[0], B = t[1], b = t[2];
      const a = roundTo(b * Math.sin(A * Math.PI / 180) / Math.sin(B * Math.PI / 180), 4);
      out.push(H.input("In triangle ABC, angle A = " + A + "°, angle B = " + B + "° and side b = " + b + " cm. Find side a in cm.", a, "Using the sine rule: a/sin A = b/sin B, so a = " + b + " × sin " + A + "° ÷ sin " + B + "° = " + a + " cm.", { diff: "stretch" }));
    });
    out.push(textMcq(H, "What is the exact value of cos 0°?", "1", ["0", "1/2", "√2/2"], "On the unit circle, the point at 0° is (1, 0), so cos 0° = 1.", "core"));
    out.push(textMcq(H, "What is the exact value of cos 180°?", "−1", ["0", "1", "1/2"], "On the unit circle, the point at 180° is (−1, 0), so cos 180° = −1.", "core"));
    out.push(textMcq(H, "What is the exact value of tan 180°?", "0", ["1", "−1", "√3"], "At 180°, sin 180° = 0 and cos 180° = −1, so tan 180° = 0 ÷ (−1) = 0.", "stretch"));
    out.push(textMcq(H, "What is the exact value of sin 270°?", "−1", ["0", "1", "1/2"], "On the unit circle, the point at 270° is (0, −1), so sin 270° = −1.", "stretch"));
    return out;
  });

  RB.registerGenerator("m-probability-statistics-gcse", function (rng, H) {
    const out = [];
    [["The probability that a team wins is 0.42. What is the probability that it does not win?", 0.58, "Probabilities of an event and its complement add to 1: 1 − 0.42 = 0.58."], ["P(A) = 0.7. What is P(not A)?", 0.3, "P(not A) = 1 − P(A) = 1 − 0.7 = 0.3."], ["P(A) = 0.6 and P(B) = 0.3. A and B are independent. Find P(A and B).", 0.18, "For independent events, multiply: 0.6 × 0.3 = 0.18."], ["P(A) = 0.25 and P(B) = 0.4. A and B are independent. Find P(A and B).", 0.1, "For independent events, multiply: 0.25 × 0.4 = 0.1."], ["P(A) = 0.5 and P(B) = 0.6. A and B are independent. Find P(A and B).", 0.3, "For independent events, multiply: 0.5 × 0.6 = 0.3."], ["A and B are mutually exclusive. P(A) = 0.15 and P(B) = 0.5. Find P(A or B).", 0.65, "For mutually exclusive events, add: 0.15 + 0.5 = 0.65."], ["A and B are mutually exclusive. P(A) = 0.28 and P(B) = 0.39. Find P(A or B).", 0.67, "For mutually exclusive events, add: 0.28 + 0.39 = 0.67."], ["A and B are mutually exclusive. P(A) = 0.22 and P(B) = 0.33. Find P(A or B).", 0.55, "For mutually exclusive events, add: 0.22 + 0.33 = 0.55."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core", tolerance: 0.0001 }));
    });
    out.push(H.input("In a class of 40 students, 18 like tea, 22 like coffee and 8 like both. How many students like at least one of the drinks?", 32, "At least one = tea + coffee − both = 18 + 22 − 8 = 32.", { diff: "core" }));
    out.push(H.input("In a class of 40 students, 18 like tea, 22 like coffee and 8 like both. How many students like neither drink?", 8, "32 students like at least one drink, so 40 − 32 = 8 like neither.", { diff: "core" }));
    out.push(H.input("In a class of 40 students, 18 like tea, 22 like coffee and 8 like both. How many students like tea only?", 10, "Tea only = tea − both = 18 − 8 = 10.", { diff: "core" }));
    out.push(H.input("In a class of 40 students, 18 like tea, 22 like coffee and 8 like both. How many students like coffee only?", 14, "Coffee only = coffee − both = 22 − 8 = 14.", { diff: "core" }));
    out.push(textMcq(H, "In a class of 40 students, 18 like tea, 22 like coffee and 8 like both. A student is chosen at random. What is the probability that the student likes both drinks?", "1/5", ["8/32", "1/8", "2/5"], "8 out of 40 students like both, so the probability is 8/40 = 1/5.", "core"));
    [["The probability of passing a test is 0.8. If 150 students take it, how many are expected to pass?", 120, "Expected frequency = 0.8 × 150 = 120."], ["A biased coin lands on heads with probability 0.35. In 200 flips, how many heads are expected?", 70, "Expected frequency = 0.35 × 200 = 70."], ["The probability of rain on a day in April is 0.4. How many rainy days are expected in 30 days?", 12, "Expected frequency = 0.4 × 30 = 12."], ["A spinner lands on red with probability 1/4. In 96 spins, how many reds are expected?", 24, "Expected frequency = 1/4 × 96 = 24."]].forEach(function (t) {
      out.push(H.input(t[0], t[1], t[2], { diff: "core" }));
    });
    out.push(H.input("In a year group of 60 students, 35 are girls. 20 girls and 12 boys walk to school. How many boys travel by bus?", 13, "There are 60 − 35 = 25 boys. Of these, 12 walk, so 25 − 12 = 13 boys travel by bus.", { diff: "core" }));
    out.push(textMcq(H, "In a year group of 60 students, 35 are girls. 20 girls and 12 boys walk to school. A student is chosen at random from those who walk. What is the probability that the student is a girl?", "5/8", ["20/60", "35/60", "3/8"], "There are 20 + 12 = 32 students who walk, and 20 of them are girls. The probability is 20/32 = 5/8.", "stretch"));
    out.push(textMcq(H, "In a year group of 60 students, 35 are girls and 20 girls walk to school. A girl is chosen at random. What is the probability that she travels by bus?", "3/7", ["15/60", "7/12", "4/7"], "There are 35 girls and 20 walk, so 15 girls travel by bus. The probability is 15/35 = 3/7.", "stretch"));
    out.push(textMcq(H, "Two fair six-sided dice are rolled. What is the probability that both show a 6?", "1/36", ["1/6", "1/12", "2/6"], "Each die shows a 6 with probability 1/6. Multiply for both: 1/6 × 1/6 = 1/36.", "core"));
    out.push(textMcq(H, "A card is chosen at random from a standard pack of 52. What is the probability that it is a heart?", "1/4", ["1/2", "1/13", "4/13"], "There are 13 hearts in 52 cards, so the probability is 13/52 = 1/4.", "foundation"));
    out.push(textMcq(H, "Two fair coins are flipped. What is the probability of getting exactly one head?", "1/2", ["1/4", "1/3", "3/4"], "The outcomes with exactly one head are HT and TH, out of HH, HT, TH and TT. That is 2/4 = 1/2.", "core"));
    out.push(textMcq(H, "A scatter graph shows that as the age of a car increases, its value decreases. What type of correlation is shown?", "Negative correlation", ["Positive correlation", "No correlation", "Zero correlation"], "As one variable increases the other decreases, which is negative correlation.", "foundation"));
    return out;
  });

  /* ================= GENERATORS: YEAR 11 ================= */
  RB.registerGenerator("m-advanced-algebra", function (rng, H) {
    const out = [];
    out.push(H.input("If f(x) = 3x − 5, what is f(7)?", 16, "Substitute x = 7: f(7) = 3 × 7 − 5 = 21 − 5 = 16.", { diff: "foundation" }));
    out.push(H.input("If f(x) = 4x + 2, what is f(−3)?", -10, "Substitute x = −3: f(−3) = 4 × (−3) + 2 = −12 + 2 = −10.", { diff: "core" }));
    out.push(H.input("If f(x) = x² − 6, what is f(5)?", 19, "Substitute x = 5: f(5) = 5² − 6 = 25 − 6 = 19.", { diff: "core" }));
    out.push(H.input("If f(x) = 10 − 2x, what is f(4)?", 2, "Substitute x = 4: f(4) = 10 − 2 × 4 = 10 − 8 = 2.", { diff: "foundation" }));
    out.push(H.input("If f(x) = x + 5 and g(x) = 2x, what is fg(3)?", 11, "Work from the inside: g(3) = 2 × 3 = 6, then f(6) = 6 + 5 = 11.", { diff: "core" }));
    out.push(H.input("If f(x) = 3x − 1 and g(x) = x + 2, what is fg(4)?", 17, "g(4) = 4 + 2 = 6, then f(6) = 3 × 6 − 1 = 17.", { diff: "core" }));
    out.push(H.input("If f(x) = x² and g(x) = x + 3, what is fg(2)?", 25, "g(2) = 2 + 3 = 5, then f(5) = 5² = 25.", { diff: "core" }));
    out.push(H.input("If f(x) = 2x + 1 and g(x) = x², what is gf(3)?", 49, "f(3) = 2 × 3 + 1 = 7, then g(7) = 7² = 49.", { diff: "stretch" }));
    out.push(H.input("If f(x) = 4x − 3 and g(x) = x/2, what is fg(10)?", 17, "g(10) = 10 ÷ 2 = 5, then f(5) = 4 × 5 − 3 = 17.", { diff: "stretch" }));
    out.push(textMcq(H, "What is the inverse function of f(x) = 2x + 7?", "f⁻¹(x) = (x − 7)/2", ["f⁻¹(x) = (x + 7)/2", "f⁻¹(x) = 2x − 7", "f⁻¹(x) = (7 − x)/2"], "Let y = 2x + 7. Swap x and y: x = 2y + 7. Then 2y = x − 7, so y = (x − 7)/2.", "core"));
    out.push(textMcq(H, "What is the inverse function of f(x) = 5x − 1?", "f⁻¹(x) = (x + 1)/5", ["f⁻¹(x) = (x − 1)/5", "f⁻¹(x) = 5x + 1", "f⁻¹(x) = 1/(5x − 1)"], "Let y = 5x − 1. Swap x and y: x = 5y − 1. Then 5y = x + 1, so y = (x + 1)/5.", "core"));
    out.push(textMcq(H, "What is the inverse function of f(x) = x/3 + 2?", "f⁻¹(x) = 3(x − 2)", ["f⁻¹(x) = 3x − 2", "f⁻¹(x) = (x − 2)/3", "f⁻¹(x) = 3x + 2"], "Let y = x/3 + 2. Swap x and y: x = y/3 + 2. Subtract 2: x − 2 = y/3. Multiply by 3: y = 3(x − 2).", "stretch"));
    out.push(textMcq(H, "What is the inverse function of f(x) = (x − 4)/3?", "f⁻¹(x) = 3x + 4", ["f⁻¹(x) = 3x − 4", "f⁻¹(x) = (x + 4)/3", "f⁻¹(x) = x/3 + 4"], "Let y = (x − 4)/3. Swap x and y: x = (y − 4)/3. Multiply by 3: 3x = y − 4, so y = 3x + 4.", "stretch"));
    out.push(textMcq(H, "What is the inverse function of f(x) = x³ + 1?", "f⁻¹(x) = ∛(x − 1)", ["f⁻¹(x) = ∛(x + 1)", "f⁻¹(x) = ∛x − 1", "f⁻¹(x) = (x − 1)³"], "Let y = x³ + 1. Swap x and y: x = y³ + 1. Then y³ = x − 1, so y = ∛(x − 1).", "stretch"));
    out.push(H.input("Using xₙ₊₁ = 2xₙ + 3 with x₀ = 1, what is x₂?", 13, "x₁ = 2 × 1 + 3 = 5. Then x₂ = 2 × 5 + 3 = 13.", { diff: "core" }));
    out.push(H.input("Using xₙ₊₁ = xₙ² − 1 with x₀ = 2, what is x₂?", 8, "x₁ = 2² − 1 = 3. Then x₂ = 3² − 1 = 8.", { diff: "core" }));
    out.push(H.input("Using xₙ₊₁ = (xₙ + 5)/2 with x₀ = 3, what is x₂?", 4.5, "x₁ = (3 + 5) ÷ 2 = 4. Then x₂ = (4 + 5) ÷ 2 = 4.5.", { diff: "core" }));
    out.push(H.input("Using xₙ₊₁ = 1 + 6/xₙ with x₀ = 2, what is x₂?", 2.5, "x₁ = 1 + 6 ÷ 2 = 4. Then x₂ = 1 + 6 ÷ 4 = 2.5.", { diff: "stretch" }));
    out.push(textMcq(H, "Which values of x satisfy (x − 2)(x − 5) < 0?", "2 < x < 5", ["x < 2 or x > 5", "2 ≤ x ≤ 5", "−5 < x < −2"], "The critical values are 2 and 5. The parabola y = (x − 2)(x − 5) is below the x-axis between its roots, so 2 < x < 5.", "stretch"));
    out.push(textMcq(H, "Which values of x satisfy x² − 9 < 0?", "−3 < x < 3", ["x < −3 or x > 3", "−3 ≤ x ≤ 3", "x < 3"], "x² − 9 < 0 means x² < 9, which is true for numbers strictly between −3 and 3: −3 < x < 3.", "core"));
    out.push(textMcq(H, "Which values of x satisfy (x + 1)(x − 4) > 0?", "x < −1 or x > 4", ["−1 < x < 4", "x < −4 or x > 1", "−1 ≤ x ≤ 4"], "The parabola y = (x + 1)(x − 4) is above the x-axis outside its roots at −1 and 4, so x < −1 or x > 4.", "stretch"));
    out.push(H.input("How many integers satisfy x² ≤ 25?", 11, "Taking square roots gives −5 ≤ x ≤ 5. The integers are −5, −4, −3, −2, −1, 0, 1, 2, 3, 4 and 5: 11 values.", { diff: "core" }));
    out.push(H.input("If x² + bx + c ≡ (x + 2)(x + 7), what is b?", 9, "Expand the right side: (x + 2)(x + 7) = x² + 9x + 14. Comparing coefficients gives b = 9.", { diff: "core" }));
    out.push(H.input("If x² + bx + c ≡ (x + 2)(x + 7), what is c?", 14, "Expand the right side: (x + 2)(x + 7) = x² + 9x + 14. Comparing constants gives c = 14.", { diff: "core" }));
    out.push(H.input("If (x + a)² ≡ x² + 8x + a², what is the positive value of a?", 4, "(x + a)² = x² + 2ax + a². Comparing the x coefficient gives 2a = 8, so a = 4.", { diff: "core" }));
    out.push(H.input("If x² − kx + 36 ≡ (x − 6)², what is k?", 12, "(x − 6)² = x² − 12x + 36. Comparing the x coefficient gives −k = −12, so k = 12.", { diff: "stretch" }));
    return out;
  });

  RB.registerGenerator("m-graphs-sequences", function (rng, H) {
    const out = [];
    out.push(H.input("Find the 10th term of the sequence 4, 7, 10, 13, …", 31, "The sequence starts at 4 and adds 3 each time. The 10th term is 4 + 9 × 3 = 31.", { diff: "foundation" }));
    out.push(H.input("Find the 12th term of the sequence 9, 14, 19, 24, …", 64, "The sequence starts at 9 and adds 5 each time. The 12th term is 9 + 11 × 5 = 64.", { diff: "core" }));
    out.push(H.input("Find the nth term of the sequence 3, 7, 11, 15, …", "4n - 1", "The common difference is 4, so compare 4n (4, 8, 12, 16) with the terms. Each is 1 less, so the nth term is 4n − 1.", { diff: "core", numeric: false, accept: ["4n-1", "4n − 1", "-1 + 4n"] }));
    out.push(H.input("Find the nth term of the sequence 10, 16, 22, 28, …", "6n + 4", "The common difference is 6, so compare 6n (6, 12, 18, 24) with the terms. Each is 4 more, so the nth term is 6n + 4.", { diff: "core", numeric: false, accept: ["6n+4", "4 + 6n"] }));
    out.push(H.input("What is the 8th term of the sequence with nth term 5n − 3?", 37, "Substitute n = 8: 5 × 8 − 3 = 40 − 3 = 37.", { diff: "foundation" }));
    out.push(H.input("What is the 15th term of the sequence with nth term 3n + 7?", 52, "Substitute n = 15: 3 × 15 + 7 = 45 + 7 = 52.", { diff: "core" }));
    out.push(H.input("What is the common ratio of the geometric sequence 3, 12, 48, 192, …?", 4, "Divide a term by the previous term: 12 ÷ 3 = 4 (and 48 ÷ 12 = 4).", { diff: "core" }));
    out.push(H.input("What is the next term of the geometric sequence 5, 15, 45, 135, …?", 405, "The common ratio is 3, so the next term is 135 × 3 = 405.", { diff: "core" }));
    out.push(H.input("A geometric sequence has first term 2 and common ratio 5. What is its 4th term?", 250, "The terms are 2, 10, 50, 250, so the 4th term is 250.", { diff: "core" }));
    out.push(H.input("What is the common ratio of the geometric sequence 80, 40, 20, 10, …? Give your answer as a decimal.", 0.5, "Divide a term by the previous term: 40 ÷ 80 = 0.5.", { diff: "core" }));
    out.push(H.input("A geometric sequence has first term 4 and common ratio 3. What is its 4th term?", 108, "The terms are 4, 12, 36, 108, so the 4th term is 108.", { diff: "core" }));
    out.push(H.input("Find the next term of the sequence 2, 6, 12, 20, 30, …", 42, "The first differences are 4, 6, 8, 10, so the next difference is 12. Then 30 + 12 = 42.", { diff: "stretch" }));
    out.push(textMcq(H, "What is the nth term of the sequence 2, 5, 10, 17, 26, …?", "n² + 1", ["n² − 1", "2n + 1", "n² + 2"], "These are the square numbers 1, 4, 9, 16, 25 each plus 1, so the nth term is n² + 1.", "stretch"));
    out.push(textMcq(H, "What is the nth term of the sequence 0, 3, 8, 15, 24, …?", "n² − 1", ["n² + 1", "2n − 1", "n² − 2"], "These are the square numbers 1, 4, 9, 16, 25 each minus 1, so the nth term is n² − 1.", "stretch"));
    out.push(H.input("The nth term of a sequence is n² + 3n. What is the 6th term?", 54, "Substitute n = 6: 6² + 3 × 6 = 36 + 18 = 54.", { diff: "core" }));
    out.push(H.input("The nth term of a sequence is n² − 2. What is the 10th term?", 98, "Substitute n = 10: 10² − 2 = 100 − 2 = 98.", { diff: "core" }));
    out.push(textMcq(H, "Which type of graph has the equation y = x³?", "A cubic curve", ["A straight line", "A parabola", "A reciprocal curve"], "A graph with x raised to the power 3 is a cubic curve.", "foundation"));
    out.push(textMcq(H, "Which type of graph has the equation y = 1/x?", "A reciprocal curve with two branches", ["A parabola", "A straight line", "A cubic curve"], "The graph of y = k/x is a reciprocal curve with two separate branches that approach the axes.", "foundation"));
    out.push(textMcq(H, "Which equation gives a U-shaped parabola?", "y = x² − 4", ["y = 2x − 4", "y = x³ − 4", "y = 1/x"], "The graph of a quadratic expression such as y = x² − 4 is a U-shaped parabola.", "core"));
    out.push(textMcq(H, "Every graph of y = aˣ, where a > 0, passes through which point?", "(0, 1)", ["(1, 0)", "(0, 0)", "(1, 1)"], "When x = 0, y = a⁰ = 1, so every exponential graph y = aˣ passes through (0, 1).", "core"));
    out.push(textMcq(H, "The curve y = (x − 2)² + 5 has a turning point at which point?", "(2, 5)", ["(−2, 5)", "(2, −5)", "(5, 2)"], "(x − 2)² is zero when x = 2, giving y = 5. The turning point is (2, 5).", "core"));
    out.push(textMcq(H, "The curve y = 7 − (x + 3)² has a maximum at which point?", "(−3, 7)", ["(3, 7)", "(−3, −7)", "(7, −3)"], "(x + 3)² is zero when x = −3, giving the largest value y = 7. The maximum is at (−3, 7).", "stretch"));
    out.push(textMcq(H, "What are the roots of y = x(x − 5)?", "x = 0 and x = 5", ["x = 0 and x = −5", "x = 5 only", "x = −5 and x = 5"], "Roots occur where y = 0. Set each factor to zero: x = 0 or x − 5 = 0, so x = 0 or x = 5.", "core"));
    out.push(numberMcq(H, "How many times does the graph of y = (x − 1)(x + 3) cross the x-axis?", 2, [0, 1, 3], "The graph crosses the x-axis at its roots. (x − 1)(x + 3) = 0 gives x = 1 and x = −3, so it crosses twice.", "core"));
    return out;
  });

  RB.registerGenerator("m-ratio-proportion-rates", function (rng, H) {
    const out = [];
    out.push(H.input("A cyclist travels 45 km in 3 hours. What is the average speed in km/h?", 15, "Speed = distance ÷ time = 45 ÷ 3 = 15 km/h.", { diff: "foundation" }));
    out.push(H.input("A train travels at 80 km/h for 2.5 hours. How far does it travel in km?", 200, "Distance = speed × time = 80 × 2.5 = 200 km.", { diff: "core" }));
    out.push(H.input("A runner covers 400 m in 50 seconds. What is the average speed in m/s?", 8, "Speed = distance ÷ time = 400 ÷ 50 = 8 m/s.", { diff: "foundation" }));
    out.push(H.input("A car travels 150 km at an average speed of 60 km/h. How long does the journey take in hours?", 2.5, "Time = distance ÷ speed = 150 ÷ 60 = 2.5 hours.", { diff: "core" }));
    out.push(H.input("A plane flies 1,800 km in 2 hours. What is its average speed in km/h?", 900, "Speed = distance ÷ time = 1,800 ÷ 2 = 900 km/h.", { diff: "foundation" }));
    out.push(H.input("A walker walks at 5 km/h for 4 hours. How far does the walker travel in km?", 20, "Distance = speed × time = 5 × 4 = 20 km.", { diff: "foundation" }));
    out.push(H.input("A block has mass 720 g and volume 80 cm³. What is its density in g/cm³?", 9, "Density = mass ÷ volume = 720 ÷ 80 = 9 g/cm³.", { diff: "core" }));
    out.push(H.input("A liquid has density 1.2 g/cm³ and volume 250 cm³. What is its mass in grams?", 300, "Mass = density × volume = 1.2 × 250 = 300 g.", { diff: "core" }));
    out.push(H.input("A metal has mass 540 g and density 6 g/cm³. What is its volume in cm³?", 90, "Volume = mass ÷ density = 540 ÷ 6 = 90 cm³.", { diff: "core" }));
    out.push(H.input("A stone has volume 35 cm³ and density 2.4 g/cm³. What is its mass in grams?", 84, "Mass = density × volume = 2.4 × 35 = 84 g.", { diff: "core" }));
    out.push(H.input("A force of 300 N acts on an area of 1.5 m². What is the pressure in pascals?", 200, "Pressure = force ÷ area = 300 ÷ 1.5 = 200 Pa.", { diff: "core" }));
    out.push(H.input("A pressure of 40 Pa acts on an area of 3 m². What is the force in newtons?", 120, "Force = pressure × area = 40 × 3 = 120 N.", { diff: "stretch" }));
    out.push(H.input("A force of 500 N produces a pressure of 250 Pa. What is the area in m²?", 2, "Area = force ÷ pressure = 500 ÷ 250 = 2 m².", { diff: "stretch" }));
    out.push(H.input("y is directly proportional to x. When x = 4, y = 28. Find y when x = 9.", 63, "k = 28 ÷ 4 = 7, so y = 7x. When x = 9, y = 7 × 9 = 63.", { diff: "core" }));
    out.push(H.input("y is directly proportional to x. When x = 5, y = 20. Find y when x = 12.", 48, "k = 20 ÷ 5 = 4, so y = 4x. When x = 12, y = 4 × 12 = 48.", { diff: "core" }));
    out.push(H.input("y is directly proportional to the square of x. When x = 2, y = 12. Find y when x = 5.", 75, "k = 12 ÷ 2² = 3, so y = 3x². When x = 5, y = 3 × 25 = 75.", { diff: "stretch" }));
    out.push(H.input("y is inversely proportional to x. When x = 4, y = 9. Find y when x = 6.", 6, "k = 4 × 9 = 36, so y = 36/x. When x = 6, y = 36 ÷ 6 = 6.", { diff: "core" }));
    out.push(H.input("y is inversely proportional to x. When x = 2, y = 18. Find y when x = 9.", 4, "k = 2 × 18 = 36, so y = 36/x. When x = 9, y = 36 ÷ 9 = 4.", { diff: "core" }));
    out.push(H.input("Increase 240 by 15%.", 276, "Multiplier = 1.15. 240 × 1.15 = 276.", { diff: "core" }));
    out.push(H.input("Decrease 180 by 20%.", 144, "Multiplier = 0.8. 180 × 0.8 = 144.", { diff: "core" }));
    out.push(H.input("A price of £350 is increased by 8%. What is the new price in pounds?", 378, "Multiplier = 1.08. 350 × 1.08 = 378, so the new price is £378.", { diff: "core" }));
    out.push(H.input("A population of 4,500 falls by 12%. What is the new population?", 3960, "Multiplier = 0.88. 4,500 × 0.88 = 3,960.", { diff: "core" }));
    out.push(H.input("A car worth £15,000 loses 20% of its value each year. What is it worth after 2 years?", 9600, "Multiplier per year = 0.8. Value = 15,000 × 0.8² = 15,000 × 0.64 = £9,600.", { diff: "stretch" }));
    out.push(H.input("£2,500 is invested at 4% compound interest per year. How much is it worth after 2 years, to the nearest penny?", 2704, "Multiplier = 1.04. Amount = 2,500 × 1.04² = 2,500 × 1.0816 = £2,704.00.", { diff: "stretch" }));
    out.push(H.input("A tap fills 18 litres in 3 minutes. What is the flow rate in litres per minute?", 6, "Flow rate = volume ÷ time = 18 ÷ 3 = 6 litres per minute.", { diff: "foundation" }));
    out.push(H.input("A pump moves 45 litres in 5 minutes. What is its flow rate in litres per minute?", 9, "Flow rate = volume ÷ time = 45 ÷ 5 = 9 litres per minute.", { diff: "foundation" }));
    return out;
  });

  RB.registerGenerator("m-circle-theorems-vectors", function (rng, H) {
    const out = [];
    [34, 47, 61, 72].forEach(function (ang) {
      const ans = 2 * ang;
      out.push(H.input("An angle at the centre of a circle and an angle at the circumference are subtended by the same arc. The angle at the circumference is " + ang + "°. What is the angle at the centre in degrees?", ans, "The angle at the centre is twice the angle at the circumference: 2 × " + ang + "° = " + ans + "°.", { diff: "core" }));
    });
    [73, 118, 90, 66].forEach(function (ang) {
      const ans = 180 - ang;
      out.push(H.input("In a cyclic quadrilateral, one angle is " + ang + "°. What is the size of the opposite angle in degrees?", ans, "Opposite angles of a cyclic quadrilateral add to 180°: 180° − " + ang + "° = " + ans + "°.", { diff: "core" }));
    });
    out.push(H.input("Two angles in the same segment are subtended by the same arc. One angle is 29°. What is the other angle in degrees?", 29, "Angles in the same segment are equal, so the other angle is 29°.", { diff: "foundation" }));
    out.push(H.input("An angle is subtended by a diameter at the circumference. What is its size in degrees?", 90, "The angle in a semicircle is 90°.", { diff: "foundation" }));
    out.push(H.input("Two angles in the same segment are 4x° and 64°. What is the value of x?", 16, "Angles in the same segment are equal, so 4x = 64 and x = 16.", { diff: "core" }));
    out.push(H.input("A triangle is drawn in a semicircle with the diameter as one side. One of the other angles is 35°. What is the third angle in degrees?", 55, "The angle in a semicircle is 90°. The third angle is 180° − 90° − 35° = 55°.", { diff: "stretch" }));
    out.push(H.input("The angle between a tangent and a chord is 64°. What is the angle in the alternate segment in degrees?", 64, "By the alternate segment theorem, the angle between the tangent and chord equals the angle in the alternate segment: 64°.", { diff: "core" }));
    out.push(H.input("The angle between a tangent and a chord is 51°. What is the angle in the alternate segment in degrees?", 51, "By the alternate segment theorem, the angle in the alternate segment is equal to the angle between the tangent and chord: 51°.", { diff: "core" }));
    out.push(H.input("Two tangents are drawn from an external point P to a circle, touching at A and B. PA = 9 cm. What is PB in cm?", 9, "Tangents from the same external point to a circle are equal in length, so PB = PA = 9 cm.", { diff: "foundation" }));
    out.push(H.input("Two tangents from an external point to a circle have lengths (3x + 2) cm and 17 cm. What is x?", 5, "Tangents from the same external point are equal: 3x + 2 = 17, so 3x = 15 and x = 5.", { diff: "core" }));
    out.push(textMcq(H, "Given a = (3, 5) and b = (2, −4), what is the vector a + b?", "(5, 1)", ["(5, 9)", "(1, 9)", "(6, −20)"], "Add matching components: 3 + 2 = 5 and 5 + (−4) = 1, giving (5, 1).", "core"));
    out.push(textMcq(H, "Given a = (7, −2) and b = (−4, 6), what is the vector a + b?", "(3, 4)", ["(11, 4)", "(3, 8)", "(−28, −12)"], "Add matching components: 7 + (−4) = 3 and −2 + 6 = 4, giving (3, 4).", "core"));
    out.push(textMcq(H, "Given a = (5, 3) and b = (2, 7), what is the vector a − b?", "(3, −4)", ["(3, 4)", "(7, 10)", "(7, −4)"], "Subtract matching components: 5 − 2 = 3 and 3 − 7 = −4, giving (3, −4).", "core"));
    out.push(textMcq(H, "Given a = (−2, 6) and b = (4, −1), what is the vector a − b?", "(−6, 7)", ["(2, 5)", "(−6, 5)", "(6, −7)"], "Subtract matching components: −2 − 4 = −6 and 6 − (−1) = 7, giving (−6, 7).", "stretch"));
    out.push(H.input("What is the magnitude of the column vector (6, 8)?", 10, "Magnitude = √(6² + 8²) = √(36 + 64) = √100 = 10.", { diff: "core" }));
    out.push(H.input("What is the magnitude of the column vector (5, 12)?", 13, "Magnitude = √(5² + 12²) = √(25 + 144) = √169 = 13.", { diff: "core" }));
    out.push(H.input("What is the magnitude of the column vector (8, 15)?", 17, "Magnitude = √(8² + 15²) = √(64 + 225) = √289 = 17.", { diff: "core" }));
    out.push(textMcq(H, "What is the column vector from A(1, 2) to B(6, 9)?", "(5, 7)", ["(−5, −7)", "(7, 5)", "(6, 7)"], "Column vector = (x change, y change) = (6 − 1, 9 − 2) = (5, 7).", "core"));
    out.push(textMcq(H, "What is the column vector from P(4, 8) to Q(−1, 3)?", "(−5, −5)", ["(5, 5)", "(−3, −5)", "(−5, 3)"], "Column vector = (x change, y change) = (−1 − 4, 3 − 8) = (−5, −5).", "core"));
    out.push(textMcq(H, "Given a = (2, −3), what is the vector 4a?", "(8, −12)", ["(6, −7)", "(8, −3)", "(2, −12)"], "Multiply each component by 4: 4 × 2 = 8 and 4 × (−3) = −12, giving (8, −12).", "foundation"));
    return out;
  });

  RB.registerGenerator("m-gcse-statistics", function (rng, H) {
    const out = [];
    [[20, 45], [5, 18], [15, 36], [8, 12], [25, 60]].forEach(function (t) {
      const w = t[0], f = t[1], ans = roundTo(f / w, 4);
      out.push(H.input("A histogram class has class width " + w + " and frequency " + f + ". What is the frequency density?", ans, "Frequency density = frequency ÷ class width = " + f + " ÷ " + w + " = " + ans + ".", { diff: "core" }));
    });
    [[480, 60, 80, 10], [720, 90, 160, 20], [250, 50, 30, 6], [600, 40, 150, 10], [360, 45, 120, 15]].forEach(function (t) {
      out.push(H.input("A population of " + t[0] + " is split into groups. A stratified sample of " + t[1] + " is taken. One group has " + t[2] + " people. How many people from this group should be in the sample?", t[3], "Sample from the group = (group size ÷ population) × sample size = (" + t[2] + " ÷ " + t[0] + ") × " + t[1] + " = " + t[3] + ".", { diff: "core" }));
    });
    [[14, 32, 18], [8.5, 19.5, 11], [22, 41.5, 19.5]].forEach(function (t) {
      out.push(H.input("For a data set, the lower quartile is " + t[0] + " and the upper quartile is " + t[1] + ". What is the interquartile range?", t[2], "IQR = upper quartile − lower quartile = " + t[1] + " − " + t[0] + " = " + t[2] + ".", { diff: "core" }));
    });
    out.push(H.input("A data set has median 30, lower quartile 18 and upper quartile 44. What is the interquartile range?", 26, "IQR = upper quartile − lower quartile = 44 − 18 = 26. The median is not used in this calculation.", { diff: "foundation" }));
    out.push(H.input("A data set has LQ = 12 and UQ = 24. Using the 1.5 × IQR rule, what is the upper boundary for outliers?", 42, "IQR = 24 − 12 = 12. Upper boundary = UQ + 1.5 × IQR = 24 + 18 = 42.", { diff: "stretch" }));
    out.push(H.input("A data set has LQ = 20 and UQ = 32. Using the 1.5 × IQR rule, what is the lower boundary for outliers?", 2, "IQR = 32 − 20 = 12. Lower boundary = LQ − 1.5 × IQR = 20 − 18 = 2.", { diff: "stretch" }));
    out.push(H.input("A data set has UQ = 50 and IQR = 12. Using the 1.5 × IQR rule, what is the upper boundary for outliers?", 68, "Upper boundary = UQ + 1.5 × IQR = 50 + 1.5 × 12 = 50 + 18 = 68.", { diff: "stretch" }));
    out.push(H.input("A data set has LQ = 15 and IQR = 6. Using the 1.5 × IQR rule, what is the lower boundary for outliers?", 6, "Lower boundary = LQ − 1.5 × IQR = 15 − 1.5 × 6 = 15 − 9 = 6.", { diff: "stretch" }));
    [[[10, 20, 30], [4, 5, 1]], [[0, 1, 2, 3], [3, 6, 7, 4]], [[5, 10, 15], [2, 3, 5]], [[2, 6, 10], [3, 2, 5]]].forEach(function (t) {
      const vals = t[0], freqs = t[1];
      let total = 0, sum = 0;
      for (let i = 0; i < vals.length; i++) { total += freqs[i]; sum += vals[i] * freqs[i]; }
      const mean = roundTo(sum / total, 4);
      out.push(H.input("A frequency table shows values " + vals.join(", ") + " with frequencies " + freqs.join(", ") + ". What is the mean?", mean, "Σfx = " + sum + " and total frequency = " + total + ". Mean = " + sum + " ÷ " + total + " = " + mean + ".", { diff: "core", tolerance: 0.001 }));
    });
    out.push(textMcq(H, "Why might a sample be preferred to a census?", "It is quicker and cheaper to collect", ["It always gives exact population values", "It removes all bias", "It does not need a sampling method"], "A sample uses fewer people or items, so it is faster and cheaper than asking the whole population.", "foundation"));
    out.push(textMcq(H, "A survey asks only members of a gym about exercise habits. What problem does this sample have?", "It is biased because gym members may not represent the population", ["It is a census", "It has no sampling frame", "It is a stratified sample"], "Gym members are likely to exercise more than the general population, so the sample is biased and not representative.", "core"));
    out.push(textMcq(H, "Which sampling method gives every member of a population an equal chance of being selected?", "Simple random sampling", ["Quota sampling", "Convenience sampling", "Volunteer sampling"], "In simple random sampling every member of the population has an equal chance of being chosen.", "foundation"));
    out.push(textMcq(H, "What does a box plot show?", "The minimum, quartiles, median and maximum", ["Only the mean and mode", "Every individual data value", "Frequency density for each class"], "A box plot displays the minimum, lower quartile, median, upper quartile and maximum of a data set.", "core"));
    return out;
  });
})();
