/* Revora Advanced Learning data: original challenge questions for students who want to work above their school year.
   These are Revora-written stretch questions, NOT official exam questions or past papers. */
(function () {
  "use strict";

  const pathways = [
    {
      id: "advanced-maths",
      title: "Advanced Mathematics",
      tagline: "Proof, structure and the mathematics beyond GCSE.",
      level: "Advanced → Expert",
      icon: "maths",
      theme: "sky",
      blurb: "Go further with surds, functions, proof, sequences, vectors and a first look at calculus.",
      briefing: [
        {
          heading: "Proof: deduction and counterexamples",
          body: "A proof is a chain of reasoning that starts from facts you know and ends at the claim. Every step must follow. To prove a statement about all cases, use deduction (algebra) or exhaustion (check every case in a finite list). To disprove a statement, one counterexample is enough. Worked example: the sum of two odd numbers is even, because (2m + 1) + (2n + 1) = 2(m + n + 1). The claim 'every prime is odd' falls to a single counterexample: 2 is prime and even."
        },
        {
          heading: "Surds and exact values",
          body: "A surd is a root that cannot be simplified to a whole number. Keep answers exact unless told to round. Rules: √(ab) = √a × √b, so √50 = √25 × √2 = 5√2. To remove a surd from a denominator, multiply top and bottom by the conjugate: 1/(3 + √2) × (3 − √2)/(3 − √2) = (3 − √2)/(9 − 2) = (3 − √2)/7. Always check whether the denominator is a difference of two squares."
        },
        {
          heading: "Functions and sequences",
          body: "f(x) is a rule. In a composite function fg(x), apply g first, then f. The inverse f⁻¹ reverses f: swap x and y, rearrange, and respect any domain restriction. Sequences: an arithmetic sequence adds a constant d, so the nth term is a + (n − 1)d; a geometric sequence multiplies by r, so the nth term is arⁿ⁻¹. Worked example: with f(x) = 2x + 3 and g(x) = x², fg(4) = f(16) = 35."
        },
        {
          heading: "Vectors and a first look at calculus",
          body: "A column vector (x, y) means x across and y up. Its magnitude is √(x² + y²). The gradient of a curve at a point is the limit of chord gradients as the gap h shrinks to zero. For y = x², the chord from x = 3 to x = 3 + h has gradient 6 + h; as h → 0 this becomes 6. The power rule is the shortcut: d/dx(xⁿ) = nxⁿ⁻¹. The gradient at a point is also the gradient of the tangent there."
        }
      ],
      project: "Research task: pick a theorem you have used without proof (for example the quadratic formula or the sum of a geometric series) and write a one-page proof from first principles, stating every assumption you make.",
      questions: [
        {
          id: "adv-maths-01", type: "mcq", level: "Advanced",
          q: "Simplify √50 + √18.",
          options: ["8√2", "4√2", "2√2", "68"], correct: 0,
          hint: "Write each root as a multiple of √2.",
          why: "√50 = √(25 × 2) = 5√2 and √18 = √(9 × 2) = 3√2. Adding gives 5√2 + 3√2 = 8√2. Roots can only be added directly when the number under the root is the same."
        },
        {
          id: "adv-maths-02", type: "mcq", level: "Advanced",
          q: "Rationalise the denominator of 6/(√5 − 1).",
          options: ["(3/2)(√5 + 1)", "(3/2)(√5 − 1)", "6(√5 + 1)", "(√5 + 1)/4"], correct: 0,
          hint: "Multiply top and bottom by the conjugate, √5 + 1.",
          why: "Multiply by (√5 + 1)/(√5 + 1): the numerator is 6(√5 + 1) and the denominator is (√5)² − 1² = 5 − 1 = 4. So the fraction is 6(√5 + 1)/4 = (3/2)(√5 + 1)."
        },
        {
          id: "adv-maths-03", type: "mcq", level: "Advanced",
          q: "The functions are f(x) = 2x + 3 and g(x) = x². Solve fg(x) = gf(x).",
          options: ["x = −3 ± √6", "x = −3 ± √3", "x = 3 ± √6", "x = −3 ± 2√3"], correct: 0,
          hint: "fg means apply g first. Write both sides as quadratics and collect terms.",
          why: "fg(x) = f(x²) = 2x² + 3. gf(x) = g(2x + 3) = (2x + 3)² = 4x² + 12x + 9. Setting them equal: 2x² + 3 = 4x² + 12x + 9, so 2x² + 12x + 6 = 0 and x² + 6x + 3 = 0. The quadratic formula gives x = (−6 ± √(36 − 12))/2 = (−6 ± √24)/2 = (−6 ± 2√6)/2 = −3 ± √6."
        },
        {
          id: "adv-maths-04", type: "input", level: "Advanced",
          q: "An arithmetic sequence has nth term 7n − 3. Find the sum of its first 20 terms.",
          answer: "1410", accept: ["1410", "1,410", "1410.0"], numeric: true, tolerance: 0.001,
          hint: "Find the first and last terms, then use S = n/2 (first + last).",
          why: "First term: 7(1) − 3 = 4. Twentieth term: 7(20) − 3 = 137. Sum = n/2 (a + l) = 20/2 × (4 + 137) = 10 × 141 = 1410."
        },
        {
          id: "adv-maths-05", type: "mcq", level: "Expert",
          q: "A geometric sequence has first term 3 and common ratio 2. Find the smallest n for which the sum of the first n terms is greater than 1000.",
          options: ["9", "8", "10", "7"], correct: 0,
          hint: "Use Sₙ = a(rⁿ − 1)/(r − 1) and test powers of 2.",
          why: "Sₙ = 3(2ⁿ − 1)/(2 − 1) = 3(2ⁿ − 1). We need 3(2ⁿ − 1) > 1000, so 2ⁿ > 334.33. Now 2⁸ = 256 is too small and 2⁹ = 512 is big enough, so n = 9. Check: S₈ = 3(255) = 765 and S₉ = 3(511) = 1533."
        },
        {
          id: "adv-maths-06", type: "mcq", level: "Expert",
          q: "For which smallest positive integer n is n² + n + 41 composite?",
          options: ["40", "39", "41", "1"], correct: 0,
          hint: "The expression is prime for small n. Try values near 40 and factor the result.",
          why: "At n = 39: 1521 + 39 + 41 = 1601, which is prime. At n = 40: 1600 + 40 + 41 = 1681 = 41², which is composite. So the smallest counterexample is n = 40. (n = 41 also fails, since 1722 + 41 = 1763 = 41 × 43, but 40 is smaller.)"
        },
        {
          id: "adv-maths-07", type: "mcq", level: "Expert",
          q: "The vectors are a = (3, −2) and b = (−1, 4). Find the magnitude of 2a − b.",
          options: ["√113", "√65", "113", "√145"], correct: 0,
          hint: "Double each component of a, subtract b, then use Pythagoras.",
          why: "2a = (6, −4). Then 2a − b = (6 − (−1), −4 − 4) = (7, −8). Magnitude = √(7² + (−8)²) = √(49 + 64) = √113 ≈ 10.63."
        },
        {
          id: "adv-maths-08", type: "mcq", level: "Expert",
          q: "Find the equation of the tangent to the curve y = x³ at the point (2, 8).",
          options: ["y = 12x − 16", "y = 12x + 8", "y = 8x + 12", "y = 6x − 4"], correct: 0,
          hint: "Differentiate to find the gradient, then use y − y₁ = m(x − x₁).",
          why: "dy/dx = 3x². At x = 2 the gradient is 3 × 2² = 12. Using the point (2, 8): y − 8 = 12(x − 2), so y = 12x − 24 + 8 = 12x − 16. Check: x = 2 gives y = 8."
        },
        {
          id: "adv-maths-09", type: "input", level: "Expert",
          q: "The function f(x) = x² − 4x + 7 is defined for x ≥ 2. Find f⁻¹(12).",
          answer: "5", accept: ["5", "5.0"], numeric: true, tolerance: 0.001,
          hint: "Solve f(x) = 12 and check the domain restriction x ≥ 2.",
          why: "Set x² − 4x + 7 = 12, so x² − 4x − 5 = 0. Factorising: (x − 5)(x + 1) = 0, giving x = 5 or x = −1. The domain x ≥ 2 keeps only x = 5. Check: f(5) = 25 − 20 + 7 = 12."
        },
        {
          id: "adv-maths-10", type: "mcq", level: "Advanced",
          q: "Which statement is disproved by the single counterexample n = 2?",
          options: [
            "Every prime number is odd",
            "Every even number greater than 2 is the sum of two primes",
            "The square of an odd number is odd",
            "There are infinitely many primes"
          ], correct: 0,
          hint: "A counterexample must satisfy the 'if' part of the statement and break the 'then' part.",
          why: "2 is a prime number and it is even, so it disproves 'every prime number is odd'. The other statements are untouched: Goldbach's claim only covers even numbers greater than 2, squaring odd numbers says nothing about 2, and one number cannot disprove 'infinitely many'."
        }
      ]
    },
    {
      id: "olympiad",
      title: "Olympiad Problem Solving",
      tagline: "Problems that reward patience, invariants and clever ideas.",
      level: "Expert → Olympiad",
      icon: "trophy",
      theme: "amber",
      blurb: "Number theory, counting, parity and logic puzzles in the style of maths competitions.",
      briefing: [
        {
          heading: "Invariants: what never changes",
          body: "Some problems ask whether a position can be reached. Look for a quantity that stays the same after every legal move (an invariant) or always moves one way (a monovariant). If the start and the target have different invariant values, the target is impossible. Classic example: colour a chessboard like a checkerboard. Every 1×2 domino covers one dark and one light square. Remove two opposite corners: both corners have the same colour, leaving 30 squares of one colour and 32 of the other, so tiling is impossible."
        },
        {
          heading: "Pigeonhole and parity",
          body: "The pigeonhole principle: if n + 1 objects go into n boxes, some box holds at least two. It proves that something exists without finding it. Parity (odd or even) is a simple invariant: a sum of odd numbers is odd only when there is an odd number of them, and the product of two odd numbers is odd. Worked example: in any group of 13 people, two share a birth month, because there are only 12 months and 13 people. Worked example 2: the product of three consecutive integers is always even, because at least one of them is even."
        },
        {
          heading: "Number theory tools",
          body: "Useful facts: write a = bq + r to handle remainders; every integer above 1 splits into primes; if a prime p divides ab then p divides a or p divides b. Modular arithmetic keeps only remainders: 2³ = 8 ≡ 1 (mod 7), so 2²⁰ = (2³)⁶ × 2² ≡ 1 × 4 = 4 (mod 7). Look for small powers that are ≡ 1 or ≡ −1. To count factors of a prime in n!, add ⌊n/p⌋ + ⌊n/p²⌋ + …"
        },
        {
          heading: "Counting without listing",
          body: "The multiplication principle: if one choice has m options and the next has n, there are mn pairs. The number of ways to choose r objects from n when order does not matter is C(n, r) = n!/(r!(n − r)!). Count the complement when a question says 'at least one', and watch for overcounting. Worked example: a convex n-gon has C(n, 2) segments joining pairs of vertices. Exactly n of them are sides, so the number of diagonals is C(n, 2) − n = n(n − 3)/2. For n = 12: 66 − 12 = 54."
        }
      ],
      project: "Problem-solving journal: choose one Olympiad problem you could not solve at first. Write down every failed approach, the idea that finally worked, and the general principle you would try next time.",
      questions: [
        {
          id: "adv-olympiad-01", type: "mcq", level: "Olympiad",
          q: "Two opposite corners are removed from an 8×8 chessboard. Can the remaining 30 squares be tiled with 1×2 dominoes?",
          options: [
            "No — the two removed corners have the same colour, leaving 30 squares of one colour and 32 of the other, and each domino covers one of each",
            "Yes — any region with an even number of squares can be tiled",
            "No — because 30 is not divisible by 4",
            "Yes — if the dominoes are allowed to overlap"
          ], correct: 0,
          hint: "Colour the board like a checkerboard and count squares of each colour.",
          why: "Colour the board so that neighbouring squares have opposite colours. There are 32 dark and 32 light squares. Opposite corners (a1 and h8) have the same colour, so removing them leaves 30 of that colour and 32 of the other. Every 1×2 domino covers exactly one dark and one light square. With 30 dark squares you can place at most 30 dominoes, which covers only 60 of the 62 remaining squares, so a full tiling is impossible."
        },
        {
          id: "adv-olympiad-02", type: "input", level: "Expert",
          q: "What is the remainder when 2²⁰ is divided by 7?",
          answer: "4", accept: ["4"], numeric: true, tolerance: 0.001,
          hint: "Find a small power of 2 that is 1 more than a multiple of 7.",
          why: "2³ = 8 ≡ 1 (mod 7). Write 2²⁰ = (2³)⁶ × 2². Modulo 7 this is 1⁶ × 4 = 4. So the remainder is 4. (Check: 2²⁰ = 1,048,576 = 7 × 149,796 + 4.)"
        },
        {
          id: "adv-olympiad-03", type: "mcq", level: "Expert",
          q: "A drawer contains 10 red, 10 blue and 10 green socks. In the dark, what is the smallest number of socks you must take to be certain of having a matching pair?",
          options: ["4", "3", "11", "21"], correct: 0,
          hint: "Think of the three colours as three boxes.",
          why: "Three socks could be one red, one blue and one green, with no pair. A fourth sock must be one of those three colours, so by the pigeonhole principle two socks now share a colour. Four is therefore the smallest number that guarantees a pair."
        },
        {
          id: "adv-olympiad-04", type: "mcq", level: "Expert",
          q: "How many diagonals does a regular 12-sided polygon have?",
          options: ["54", "66", "48", "132"], correct: 0,
          hint: "Count every segment joining two vertices, then remove the sides.",
          why: "There are C(12, 2) = 12 × 11/2 = 66 ways to choose two vertices. Twelve of these segments are sides of the polygon, so the number of diagonals is 66 − 12 = 54."
        },
        {
          id: "adv-olympiad-05", type: "mcq", level: "Olympiad",
          q: "Find the sum of all positive integers n for which n + 1 divides n² + 1.",
          options: ["1", "3", "2", "4"], correct: 0,
          hint: "Write n² + 1 as (n + 1)(n − 1) plus a remainder.",
          why: "n² + 1 = (n + 1)(n − 1) + 2, so n + 1 divides n² + 1 exactly when n + 1 divides 2. For a positive integer n, n + 1 ≥ 2, so the only possibility is n + 1 = 2, giving n = 1. Check: 2 divides 1 + 1 = 2. The sum of all such n is 1."
        },
        {
          id: "adv-olympiad-06", type: "mcq", level: "Expert",
          q: "What is the largest number that divides the product of every four consecutive positive integers?",
          options: ["24", "12", "48", "6"], correct: 0,
          hint: "Connect the product to a binomial coefficient, and test n = 1.",
          why: "For n(n + 1)(n + 2)(n + 3), the binomial coefficient C(n + 3, 4) = (n + 3)(n + 2)(n + 1)n / 24 is always a whole number, so 24 always divides the product. When n = 1 the product is 1 × 2 × 3 × 4 = 24, so no number larger than 24 can divide every such product. The answer is 24."
        },
        {
          id: "adv-olympiad-07", type: "input", level: "Expert",
          q: "How many positive integers divide 360?",
          answer: "24", accept: ["24"], numeric: true, tolerance: 0.001,
          hint: "Write 360 as a product of prime powers first.",
          why: "360 = 2³ × 3² × 5. A divisor has the form 2ᵃ × 3ᵇ × 5ᶜ with a from 0 to 3 (4 choices), b from 0 to 2 (3 choices) and c from 0 to 1 (2 choices). Total divisors = 4 × 3 × 2 = 24."
        },
        {
          id: "adv-olympiad-08", type: "mcq", level: "Expert",
          q: "A square is inscribed in a circle of radius 10. What is the area of the square?",
          options: ["200", "100", "400", "100π"], correct: 0,
          hint: "The diagonal of the square is a diameter of the circle.",
          why: "The diagonal of the square is a diameter of the circle, so it has length 20. If the square has side s, then s² + s² = 20² by Pythagoras, so 2s² = 400 and s² = 200. The area of the square is s² = 200 square units."
        },
        {
          id: "adv-olympiad-09", type: "input", level: "Olympiad",
          q: "What is the smallest positive integer n for which n! is divisible by 1000?",
          answer: "15", accept: ["15"], numeric: true, tolerance: 0.001,
          hint: "1000 = 2³ × 5³. Count how many factors of 5 appear in n!.",
          why: "1000 = 2³ × 5³, and factors of 2 are far more common than factors of 5, so we need three 5s in n!. The number of 5s in n! is ⌊n/5⌋ + ⌊n/25⌋ + … For n = 14 this is 2 + 0 = 2, too few. For n = 15 it is 3 + 0 = 3, and v₂(15!) = 7 + 3 + 1 = 11 ≥ 3. So 15! is divisible by 1000 and 15 is the smallest such n."
        },
        {
          id: "adv-olympiad-10", type: "mcq", level: "Olympiad",
          q: "For positive integers a, b and c with a + b + c = 12, what is the largest possible value of abc?",
          options: ["64", "60", "48", "27"], correct: 0,
          hint: "The product is largest when the numbers are as equal as possible.",
          why: "By the AM–GM inequality, (abc)^(1/3) ≤ (a + b + c)/3 = 4, so abc ≤ 4³ = 64. Equality holds when a = b = c = 4, which are positive integers summing to 12, so 64 is achievable. Nearby cases are smaller: 3 × 4 × 5 = 60 and 2 × 5 × 5 = 50."
        }
      ]
    },
    {
      id: "advanced-sciences",
      title: "Advanced Sciences",
      tagline: "Mechanics, matter, genes and data beyond GCSE.",
      level: "Advanced → Expert",
      icon: "science",
      theme: "mint",
      blurb: "Push your physics, chemistry and biology further with calculations, explanations and evidence.",
      briefing: [
        {
          heading: "Momentum, impulse and energy",
          body: "Momentum p = mv is a vector. In a closed system, total momentum is conserved in a collision. Impulse equals the change in momentum, and for a constant force impulse = F × t, so a longer contact time means a smaller force for the same change in momentum. Kinetic energy KE = ½mv² is a scalar and is only conserved in elastic collisions. Worked example: a 0.5 kg ball hits a wall at 6 m/s and rebounds at 4 m/s. Taking away from the wall as positive, Δp = 0.5(4 − (−6)) = 5 kg m/s. Over 0.05 s the average force is 5/0.05 = 100 N."
        },
        {
          heading: "Equilibria and reaction rates",
          body: "Collision theory: rate rises with concentration, pressure, surface area and temperature because particles collide more often and more energetically. A catalyst lowers the activation energy for both directions, so equilibrium is reached faster but its position does not move. Le Chatelier's principle: when conditions change, the system shifts to oppose the change. For N₂O₄(g) ⇌ 2NO₂(g), ΔH = +57 kJ/mol: heating shifts the equilibrium right (the endothermic direction) and lowering pressure shifts it right (towards the side with more gas molecules)."
        },
        {
          heading: "Genetics beyond Mendel",
          body: "A gene can have multiple alleles, and in codominance both alleles show in the phenotype. For two unlinked genes, a dihybrid cross AaBb × AaBb gives the ratio 9:3:3:1. Always write the gametes first. Sex-linked genes sit on the X chromosome, so sons inherit them only from their mother. Worked example: a carrier mother (XᴴXʰ) and an unaffected father (XᴴY) have sons who are XᴴY or XʰY in equal numbers, so half of their sons have haemophilia."
        },
        {
          heading: "Judging data and claims",
          body: "Measurements are precise when repeats are close together and accurate when they are close to the true value. Quote the mean and the range, and keep significant figures sensible. Correlation is not causation: a third factor may drive both. Worked example: readings 12.4, 12.6, 12.5 and 12.5 cm have mean 12.5 cm and range 0.2 cm. They are precise, but accuracy cannot be judged without a reliable true value. Repeat readings reduce the effect of random error, not systematic error."
        }
      ],
      project: "Investigation plan: design a controlled experiment to test how temperature affects the rate of a reaction between marble chips and hydrochloric acid. State the independent and dependent variables, three control variables, and how you would reduce random error.",
      questions: [
        {
          id: "adv-sciences-01", type: "mcq", level: "Advanced",
          q: "A 0.15 kg ball hits a wall horizontally at 8.0 m/s and rebounds at 6.0 m/s. Taking the direction away from the wall as positive, what is the change in momentum of the ball?",
          options: ["2.1 kg m/s", "0.3 kg m/s", "0.9 kg m/s", "21 kg m/s"], correct: 0,
          hint: "Choose a positive direction and give both velocities a sign before subtracting.",
          why: "Away from the wall is positive, so the initial velocity is −8.0 m/s and the final velocity is +6.0 m/s. Change in momentum = m(v − u) = 0.15 × (6.0 − (−8.0)) = 0.15 × 14 = 2.1 kg m/s. The positive sign shows the change is directed away from the wall."
        },
        {
          id: "adv-sciences-02", type: "mcq", level: "Advanced",
          q: "A car of mass 1200 kg speeds up from 10 m/s to 20 m/s. What is its gain in kinetic energy?",
          options: ["180 kJ", "60 kJ", "90 kJ", "240 kJ"], correct: 0,
          hint: "Use ½mv² for each speed and subtract.",
          why: "Initial KE = ½ × 1200 × 10² = 60,000 J. Final KE = ½ × 1200 × 20² = 240,000 J. Gain = 240,000 − 60,000 = 180,000 J = 180 kJ. (It is not ½ × 1200 × (20 − 10)² = 60 kJ, because kinetic energy is not linear in speed.)"
        },
        {
          id: "adv-sciences-03", type: "mcq", level: "Advanced",
          q: "For the equilibrium N₂O₄(g) ⇌ 2NO₂(g) with ΔH = +57 kJ/mol, which change increases the equilibrium yield of NO₂?",
          options: [
            "Increase the temperature and decrease the pressure",
            "Increase the pressure and decrease the temperature",
            "Add a catalyst",
            "Increase the pressure only"
          ], correct: 0,
          hint: "Use Le Chatelier's principle: look at the energy change and at the number of gas moles.",
          why: "The forward reaction is endothermic (+57 kJ/mol), so raising the temperature shifts the equilibrium in the forward direction, making more NO₂. The forward reaction turns 1 mol of gas into 2 mol of gas, so lowering the pressure shifts the equilibrium towards the side with more gas molecules, again making more NO₂. A catalyst speeds up both directions equally and does not change the position of equilibrium."
        },
        {
          id: "adv-sciences-04", type: "input", level: "Advanced",
          q: "In a dihybrid cross AaBb × AaBb with the two genes unlinked, what fraction of the offspring are expected to show both recessive phenotypes?",
          answer: "1/16", accept: ["1/16", "0.0625", "6.25%"], numeric: false,
          hint: "Treat the two genes separately: work out the chance of 'aa' and the chance of 'bb'.",
          why: "For the A gene, Aa × Aa gives aa in 1/4 of offspring. For the B gene, Bb × Bb gives bb in 1/4 of offspring. Because the genes are unlinked, the two events are independent, so the fraction with both recessive phenotypes (aabb) is 1/4 × 1/4 = 1/16 (6.25%)."
        },
        {
          id: "adv-sciences-05", type: "mcq", level: "Advanced",
          q: "Which statement about a catalyst in a reversible reaction is correct?",
          options: [
            "It speeds up the forward and reverse reactions equally by lowering the activation energy",
            "It shifts the equilibrium position towards the products",
            "It increases the equilibrium yield of the products",
            "It raises the activation energy so only fast collisions succeed"
          ], correct: 0,
          hint: "Think about what a catalyst does to the activation energy of both directions.",
          why: "A catalyst provides an alternative pathway with lower activation energy. Both the forward and the reverse reaction use that pathway, so both rates increase by the same factor. Equilibrium is reached sooner, but the position of equilibrium and the final yield are unchanged."
        },
        {
          id: "adv-sciences-06", type: "mcq", level: "Expert",
          q: "A radioactive isotope has a half-life of 6 hours. What fraction of the original sample remains after 24 hours?",
          options: ["1/16", "1/4", "1/8", "1/32"], correct: 0,
          hint: "Work out how many half-lives fit into 24 hours.",
          why: "Number of half-lives = 24 ÷ 6 = 4. Each half-life halves the remaining amount, so the fraction left is (1/2)⁴ = 1/16 (6.25%). Check: 100% → 50% → 25% → 12.5% → 6.25%."
        },
        {
          id: "adv-sciences-07", type: "mcq", level: "Expert",
          q: "A 12 V battery of negligible internal resistance is connected across a 6 Ω resistor and a 3 Ω resistor in parallel. What is the total current drawn from the battery?",
          options: ["6 A", "2 A", "4 A", "0.25 A"], correct: 0,
          hint: "Find the combined resistance of the parallel pair first.",
          why: "For resistors in parallel: 1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2, so R = 2 Ω. Using I = V/R: I = 12 ÷ 2 = 6 A. Check with branch currents: 12/6 = 2 A and 12/3 = 4 A, which add to 6 A."
        },
        {
          id: "adv-sciences-08", type: "mcq", level: "Advanced",
          q: "What mass of carbon dioxide is produced when 2.0 mol of methane burns completely in excess oxygen? (Mr: CO₂ = 44)",
          options: ["88 g", "44 g", "22 g", "176 g"], correct: 0,
          hint: "Balance the equation and check the mole ratio of CH₄ to CO₂.",
          why: "The balanced equation is CH₄ + 2O₂ → CO₂ + 2H₂O. One mole of methane gives one mole of carbon dioxide, so 2.0 mol of CH₄ gives 2.0 mol of CO₂. Mass = moles × Mr = 2.0 × 44 = 88 g."
        },
        {
          id: "adv-sciences-09", type: "mcq", level: "Expert",
          q: "A woman who is a carrier of haemophilia (XᴴXʰ) has children with a man who does not have haemophilia (XᴴY). What proportion of their sons are expected to have haemophilia?",
          options: ["1/2", "1/4", "1", "0"], correct: 0,
          hint: "Sons inherit their only X chromosome from their mother.",
          why: "A son receives a Y chromosome from his father and either Xᴴ or Xʰ from his mother, each with probability 1/2. So the sons are XᴴY (unaffected) or XʰY (has haemophilia) in equal numbers: 1/2 of the sons. (Among all children the fraction affected is 1/4, because daughters are never affected in this cross.)"
        },
        {
          id: "adv-sciences-10", type: "mcq", level: "Expert",
          q: "Four readings of a length are 12.4 cm, 12.6 cm, 12.5 cm and 12.5 cm. Which statement is the best conclusion?",
          options: [
            "The mean is 12.5 cm and the readings are precise, but accuracy cannot be judged without a true value",
            "The mean is 12.6 cm and the readings are accurate because they are close together",
            "The readings must be accurate because they are precise",
            "The range is 0.2 cm, so the results must be inaccurate"
          ], correct: 0,
          hint: "Precision is about how close repeats are to each other.",
          why: "Mean = (12.4 + 12.6 + 12.5 + 12.5) ÷ 4 = 50.0 ÷ 4 = 12.5 cm. The range is 12.6 − 12.4 = 0.2 cm and the repeats are close together, so the readings are precise (low random error). Accuracy is about closeness to the true value, which is not given; a systematic error could make precise readings inaccurate."
        }
      ]
    },
    {
      id: "critical-thinking",
      title: "Critical Thinking & Logic",
      tagline: "Argue well, spot weak reasoning and weigh evidence.",
      level: "Advanced → Olympiad",
      icon: "compass",
      theme: "coral",
      blurb: "Analyse arguments, name fallacies, use formal logic and think clearly about probability and risk.",
      briefing: [
        {
          heading: "Arguments: premises, conclusions, assumptions",
          body: "An argument gives reasons (premises) for a claim (conclusion). First find the conclusion, then the premises, then any hidden assumption needed to link them. An argument is valid if the conclusion must follow when the premises are true; it is sound if it is also valid and the premises really are true. Worked example: 'Everyone who revised passed. Mia passed. So Mia revised.' The conclusion does not follow, because Mia may have passed without revising. This pattern is called affirming the consequent."
        },
        {
          heading: "Spotting fallacies",
          body: "Common patterns: ad hominem attacks the person instead of the argument. Straw man distorts an opponent's view. False dilemma pretends there are only two options. Circular reasoning assumes the conclusion. Post hoc assumes that because B followed A, A caused B. Hasty generalisation draws a big conclusion from a small or biased sample. Appeal to authority treats a claim as proven because an important person said it. Naming the pattern is only the start: explain why the reasoning fails."
        },
        {
          heading: "Probability and risk",
          body: "Conditional probability P(A|B) is the chance of A given that B happened. Base rates matter: rare conditions produce many false positives even with good tests. Use natural frequencies to stay clear-headed. Worked example: a condition affects 1 in 100 people; a test catches 90% of cases and wrongly flags 10% of healthy people. Among 1000 people, 10 have the condition (9 test positive) and 990 do not (99 test positive). So 9 of the 108 positive tests are true cases: about 8%."
        },
        {
          heading: "Formal logic",
          body: "Let P and Q be statements. P → Q means 'if P then Q'. Its contrapositive ¬Q → ¬P is logically equivalent. The converse Q → P and the inverse ¬P → ¬Q are not equivalent to the original. P is sufficient for Q when P → Q; P is necessary for Q when Q → P. Modus tollens: from P → Q and ¬Q, conclude ¬P. Worked example: 'If it rained, the ground is wet' has contrapositive 'If the ground is not wet, it did not rain'."
        }
      ],
      project: "Argument map: find an opinion article on a topic you care about. Map its conclusion, premises and hidden assumptions, then write a short response that steel-mans the opposing view before giving your own reasoned judgement.",
      questions: [
        {
          id: "adv-critical-01", type: "mcq", level: "Advanced",
          q: "'All members of the debate club read widely. Sam reads widely. Therefore Sam is a member of the debate club.' What is the flaw in this argument?",
          options: [
            "Affirming the consequent — reading widely does not make Sam a member",
            "Circular reasoning — the conclusion is assumed in the premise",
            "Ad hominem — it attacks Sam instead of the argument",
            "False dilemma — it limits the options to two"
          ], correct: 0,
          hint: "The premise says members read widely. Does that mean everyone who reads widely is a member?",
          why: "The premise has the form 'if member, then reads widely'. The argument uses 'Sam reads widely' to conclude 'Sam is a member'. That reverses the direction: reading widely is necessary for membership in this premise, not sufficient. Many people who are not in the club read widely, so the conclusion does not follow."
        },
        {
          id: "adv-critical-02", type: "mcq", level: "Advanced",
          q: "Which statement is the contrapositive of 'If a shape is a square, then it has four equal sides'?",
          options: [
            "If a shape does not have four equal sides, then it is not a square",
            "If a shape has four equal sides, then it is a square",
            "If a shape is not a square, then it does not have four equal sides",
            "A shape is a square if and only if it has four equal sides"
          ], correct: 0,
          hint: "Negate both parts and swap them: ¬Q → ¬P.",
          why: "For P → Q, the contrapositive is ¬Q → ¬P: 'If a shape does not have four equal sides, then it is not a square.' It is logically equivalent to the original. 'If it has four equal sides then it is a square' is the converse, and 'If it is not a square then it does not have four equal sides' is the inverse. Neither is equivalent in general (a rhombus has four equal sides but is not a square)."
        },
        {
          id: "adv-critical-03", type: "mcq", level: "Advanced",
          q: "'Either we ban all phones in schools or students will not learn anything.' Which fallacy does this rely on?",
          options: ["False dilemma", "Straw man", "Post hoc", "Circular reasoning"], correct: 0,
          hint: "How many options does the speaker allow?",
          why: "The statement presents only two extremes: a total ban, or complete failure to learn. It ignores middle options such as clear rules for phone use, lessons that use phones, or teaching digital self-regulation. Treating a limited choice as exhaustive is a false dilemma (also called a false dichotomy)."
        },
        {
          id: "adv-critical-04", type: "input", level: "Expert",
          q: "In a class, 60% of students play football, 30% play basketball and 10% play both. What percentage of the class plays at least one of the two sports?",
          answer: "80", accept: ["80", "80%"], numeric: true, tolerance: 0.001,
          hint: "Add both percentages and subtract the overlap once.",
          why: "Using inclusion–exclusion: P(football or basketball) = P(football) + P(basketball) − P(both) = 60% + 30% − 10% = 80%. Adding 60% and 30% counts the 10% who play both twice, so subtracting 10% corrects the double count."
        },
        {
          id: "adv-critical-05", type: "mcq", level: "Expert",
          q: "A condition affects 1 in 100 people. A test detects 90% of people who have the condition and wrongly flags 10% of people who do not. Roughly what is the chance that a person who tests positive actually has the condition?",
          options: ["About 8%", "About 50%", "About 90%", "About 1%"], correct: 0,
          hint: "Imagine 1000 people and count the true positives and false positives.",
          why: "Among 1000 people, 10 have the condition, and 90% of them (9 people) test positive. Of the 990 healthy people, 10% (99 people) test positive wrongly. That gives 9 + 99 = 108 positive tests, of which only 9 are true cases. The chance is 9/108 ≈ 8.3%. The base rate is low, so most positive tests are false positives even though the test looks accurate."
        },
        {
          id: "adv-critical-06", type: "mcq", level: "Expert",
          q: "'Every time I wear my lucky socks, my team wins. Therefore the socks cause the wins.' Which reasoning error is this?",
          options: [
            "Post hoc — it assumes that because the wins followed the socks, the socks caused them",
            "Ad hominem — it attacks the player",
            "Appeal to authority — it trusts an expert",
            "Circular reasoning — it assumes the conclusion in a premise"
          ], correct: 0,
          hint: "The argument moves from 'after this' to 'because of this'.",
          why: "The evidence is only that wins came after wearing the socks (post hoc ergo propter hoc). That does not show causation: the wins could be coincidence, or other factors such as the opponent, home advantage or team form could explain both. A correlation, especially from a handful of games, cannot establish cause."
        },
        {
          id: "adv-critical-07", type: "mcq", level: "Expert",
          q: "If P → Q is true, and Q is false, what can you conclude about P?",
          options: ["P must be false", "P must be true", "Nothing can be concluded about P", "P and Q are both true"], correct: 0,
          hint: "This is modus tollens: if P were true, Q would have to be true.",
          why: "Suppose P were true. Since P → Q is true, Q would then have to be true. But we are told Q is false, a contradiction. So P cannot be true: P is false. This valid argument form is modus tollens (¬Q and P → Q, therefore ¬P)."
        },
        {
          id: "adv-critical-08", type: "mcq", level: "Expert",
          q: "A study finds that students who eat breakfast get higher grades. Which is the most reasonable conclusion?",
          options: [
            "Eating breakfast is associated with higher grades, but other factors such as routine or home circumstances could explain the link",
            "Eating breakfast causes higher grades",
            "Students who skip breakfast will certainly get lower grades",
            "The study proves that breakfast is the only factor that matters"
          ], correct: 0,
          hint: "Was breakfast assigned at random, or did the study just compare existing groups?",
          why: "The study compares students who already differ in many ways. Students with stable morning routines, supportive homes or more sleep may be more likely to eat breakfast and also to score higher. The finding is a correlation, so the careful conclusion mentions the association and possible confounding factors. Only a randomised experiment could support a causal claim."
        },
        {
          id: "adv-critical-09", type: "mcq", level: "Olympiad",
          q: "On an island, knights always tell the truth and knaves always lie. You meet A and B. A says: 'We are both knaves.' What are A and B?",
          options: [
            "A is a knave and B is a knight",
            "A is a knight and B is a knave",
            "Both are knights",
            "Both are knaves"
          ], correct: 0,
          hint: "Test what would happen if A were telling the truth.",
          why: "If A were a knight, A's statement would be true, which would make A a knave — impossible. So A is a knave and the statement is false. 'We are both knaves' being false means they are not both knaves. Since A is a knave, B cannot be one too, so B is a knight. Check: A (knave) falsely claims both are knaves; B is a knight, which fits."
        },
        {
          id: "adv-critical-10", type: "mcq", level: "Expert",
          q: "A game costs £2 to play. You roll a fair six-sided die: a 6 pays out £10, a 5 pays out £4, and anything else pays out nothing. What is the expected net gain per game (payout minus the £2 cost)?",
          options: ["About +£0.33", "About −£0.33", "£0.00", "About −£1.00"], correct: 0,
          hint: "Expected payout = sum of (probability × payout). Then subtract the £2 cost.",
          why: "Expected payout = (1/6 × £10) + (1/6 × £4) + (4/6 × £0) = £14/6 ≈ £2.33. The net gain is the payout minus the £2 cost: £2.33 − £2.00 ≈ +£0.33 per game on average. A positive expectation still means most single games lose £2, so it is not a guarantee of profit."
        }
      ]
    },
    {
      id: "uni-prep",
      title: "University Preparation",
      tagline: "Research, argument, statistics and independent study skills.",
      level: "University preparation → Expert",
      icon: "bookOpen",
      theme: "lilac",
      blurb: "Practise the academic skills that matter at college and university: writing, referencing, methods and data.",
      briefing: [
        {
          heading: "Academic writing: claim, evidence, analysis",
          body: "Strong academic paragraphs lead with a claim, support it with evidence, analyse how the evidence supports the claim, then link back to the question. Match the strength of your language to the evidence: 'suggests', 'indicates' and 'is consistent with' are safer than 'proves' for small or observational studies. Define key terms and keep sentences clear. Worked example: instead of 'Video games destroy sleep', write 'Heavy evening gaming was associated with later sleep onset in this sample, which suggests a link worth testing.'"
        },
        {
          heading: "Referencing and academic integrity",
          body: "Harvard style uses the author's surname and year in the text, for example (Patel, 2021), with a page number for direct quotes: (Patel, 2021, p. 45). The reference list gives full details: Author (Year) Title. Place: Publisher. Plagiarism includes copying without credit, patchwriting (changing a few words while keeping the source's structure) and submitting someone else's work. Paraphrase by closing the source, writing the idea in your own words, then citing it."
        },
        {
          heading: "Research methods and evidence",
          body: "A testable research question names its population, variables and outcome. The independent variable is what the researcher changes; the dependent variable is what is measured. Reliability means consistent results on repeat; validity means measuring what you claim to measure. Random assignment balances confounding variables between groups, while self-selected samples often carry bias. Peer review checks quality before publication, but a single study rarely settles a question."
        },
        {
          heading: "Statistics for study",
          body: "The mean is sensitive to outliers; the median is not. Standard deviation measures spread. The correlation coefficient r runs from −1 to +1 and describes the direction and strength of a linear relationship, not causation. A p-value is the probability of results at least this extreme if there were really no effect. It is not the probability that the hypothesis is true, and statistical significance does not mean the effect is large or important."
        }
      ],
      project: "Mini literature review: choose a question in psychology, education or science and compare three sources. For each, summarise the method, sample and main finding, then write two paragraphs on where the evidence agrees and disagrees. Reference in Harvard style.",
      questions: [
        {
          id: "adv-uni-01", type: "mcq", level: "University preparation",
          q: "You are using Harvard style and refer to a book by Priya Patel published in 2021. Which in-text citation is correct?",
          options: ["(Patel, 2021)", "(2021, Patel)", "Patel (2021, cited in essay)", "(P. Patel, 2021, book)"], correct: 0,
          hint: "Harvard uses the author's surname and the year.",
          why: "Harvard in-text citations give the author's surname and the year: (Patel, 2021). For a direct quotation you add the page number, for example (Patel, 2021, p. 45). Full publication details belong in the reference list at the end, not in the bracket."
        },
        {
          id: "adv-uni-02", type: "mcq", level: "University preparation",
          q: "A student changes a few words in each sentence of a source and submits the result with a citation at the end of the paragraph. What is this?",
          options: [
            "Patchwriting — a close paraphrase that still mirrors the source, treated as plagiarism even with a citation",
            "Good paraphrasing because a citation is included",
            "A direct quotation that needs quotation marks",
            "Common knowledge, so no citation is needed"
          ], correct: 0,
          hint: "Swapping a few synonyms does not make the idea or the structure your own.",
          why: "This is patchwriting: the words have been tweaked but the sentence structure and flow still follow the source closely. It counts as plagiarism even when a citation is present, because the work borrows the source's expression without quotation marks. A proper paraphrase changes the structure too, uses your own words, and still cites the source."
        },
        {
          id: "adv-uni-03", type: "mcq", level: "University preparation",
          q: "What does 'statistically significant at p < 0.05' mean in plain terms?",
          options: [
            "If there were really no effect, results at least this extreme would happen less than 5% of the time by chance",
            "There is a 95% chance that the hypothesis is true",
            "The effect is large and important",
            "The result will replicate 95% of the time"
          ], correct: 0,
          hint: "A p-value is a probability about the data, assuming the null hypothesis.",
          why: "The p-value is calculated assuming there is no real effect. A value below 0.05 means that data at least this extreme would arise by chance alone less than 5% of the time. It does not tell you the probability that the hypothesis is true, the size of the effect, or whether the study will replicate; those need effect sizes, confidence intervals and replication."
        },
        {
          id: "adv-uni-04", type: "input", level: "University preparation",
          q: "A sample has mean 62 and standard deviation 8. What is the value that lies 1.5 standard deviations above the mean?",
          answer: "74", accept: ["74", "74.0"], numeric: true, tolerance: 0.001,
          hint: "Add 1.5 × 8 to the mean.",
          why: "One standard deviation above the mean is 62 + 8 = 70. So 1.5 standard deviations above the mean is 62 + 1.5 × 8 = 62 + 12 = 74. In many roughly symmetric data sets about 93% of values lie within 1.5 standard deviations either side of the mean, if the distribution is approximately normal."
        },
        {
          id: "adv-uni-05", type: "mcq", level: "University preparation",
          q: "A study finds a correlation of r = −0.72 between hours spent on social media and sleep quality. Which interpretation is best?",
          options: [
            "A moderately strong negative correlation: more social media use is linked to lower sleep quality, but this does not prove causation",
            "Social media use causes poor sleep",
            "Poor sleep causes social media use",
            "There is almost no relationship between the variables"
          ], correct: 0,
          hint: "The sign gives direction and the size gives strength. Does correlation prove cause?",
          why: "The negative sign means that as one variable increases the other tends to decrease, and |r| = 0.72 is a moderately strong linear association. The study is correlational, so it cannot show which variable drives the other, or whether a third factor such as stress or evening routine affects both."
        },
        {
          id: "adv-uni-06", type: "mcq", level: "University preparation",
          q: "A psychology study recruits volunteers who respond to an advert on a university campus. What is the main limitation of this sampling method?",
          options: [
            "Self-selection bias — volunteers may differ systematically from the wider population",
            "The sample is too random to be useful",
            "It guarantees a representative sample",
            "It causes the placebo effect"
          ], correct: 0,
          hint: "Who chooses to take part, and are they like everyone else?",
          why: "When people volunteer, the sample is self-selected. Volunteers tend to be more motivated, more available or more interested in the topic than the wider population, so the results may not generalise. Random sampling from the whole population reduces this kind of bias; a campus advert does not."
        },
        {
          id: "adv-uni-07", type: "mcq", level: "University preparation",
          q: "Which research question is the most testable?",
          options: [
            "Does 30 minutes of daily aerobic exercise improve teenagers' sleep quality, measured by sleep duration in minutes?",
            "Is exercise good?",
            "Why do people like sport?",
            "Should schools ban homework?"
          ], correct: 0,
          hint: "A testable question names a population, something measurable and an outcome.",
          why: "The first question defines the population (teenagers), the intervention (30 minutes of daily aerobic exercise), the outcome (sleep quality) and how it is measured (sleep duration in minutes), so it can be tested and potentially falsified. 'Is exercise good?' and 'Should schools ban homework?' are value judgements, and 'Why do people like sport?' is too open to test directly."
        },
        {
          id: "adv-uni-08", type: "mcq", level: "Expert",
          q: "Which is the tightest Big-O bound for the number of comparisons made by binary search on a sorted list of n items?",
          options: ["O(log n)", "O(n)", "O(n log n)", "O(1)"], correct: 0,
          hint: "Each comparison throws away half of the remaining list.",
          why: "Binary search compares the target with the middle item and discards half of the list. Starting with n items, after k comparisons at most n/2ᵏ remain, so at most about log₂ n comparisons are needed: O(log n). A linear scan is O(n), sorting first would cost O(n log n), and O(1) would mean a fixed number of steps regardless of n, which binary search cannot guarantee."
        },
        {
          id: "adv-uni-09", type: "mcq", level: "University preparation",
          q: "A correlational study of 200 students finds a link between taking notes and exam scores. Which sentence is best supported by this evidence?",
          options: [
            "The study suggests that students who take notes tend to score higher, although it cannot establish that note-taking caused the difference",
            "Taking notes guarantees higher exam scores",
            "The study proves that note-taking is the main cause of exam success",
            "Students who do not take notes always fail"
          ], correct: 0,
          hint: "Match your claim to the strength of a correlational design.",
          why: "The evidence shows an association in one sample, so 'suggests' and 'tend to' are appropriate. A correlational design cannot rule out confounders such as prior attainment, attendance or study habits, so it cannot prove causation, and 'guarantees' or 'always' overstate the finding."
        },
        {
          id: "adv-uni-10", type: "mcq", level: "University preparation",
          q: "You want to test whether background music affects reading comprehension. Which design best reduces confounding?",
          options: [
            "Randomly assign participants to music or silence, with the same text, time and test for both groups",
            "Let each participant choose whether to have music",
            "Test the music group in the morning and the silent group in the evening",
            "Ask participants whether they think music helps them"
          ], correct: 0,
          hint: "Which design balances unknown differences between people and keeps conditions equal?",
          why: "Random assignment makes the two groups similar on average, including on unknown confounders such as reading ability. Using the same text, time and test keeps the conditions equal apart from the music. Letting people choose introduces self-selection, testing at different times of day confounds music with time, and asking opinions gives no measure of comprehension."
        }
      ]
    }
  ];

  window.RevoraAdvancedData = {
    pathways: pathways,
    version: 1,
    levels: ["Advanced", "Expert", "Olympiad", "University preparation"]
  };
})();
