SPEC = {
"short": "Arithmetic", "title": "Arithmetic — formulas and shortcuts",
"sub": "Number system, HCF/LCM, percentages, profit and loss, interest, ratio, averages, time and work, speed, clocks, calendars and mensuration — with a worked example for each",
"foot": "Each formula has a short example in the style of TGSLPRB questions",
"tabs": [
{"label": "Numbers", "h": "Number system, HCF/LCM, powers",
 "p": "Learn the divisibility rules and unit-digit cycles — they save a minute per question.",
 "search": "e.g. divisible, unit digit, LCM",
 "mindmap": (["ARITHMETIC", "SHORTCUTS"], [
   ("Numbers", "#1d4ed8", ["Divisibility rules", "Unit-digit cycles", "Sum 1..n = n(n+1)/2", "Remainder theorem"]),
   ("HCF / LCM", "#0e7490", ["HCF × LCM = a × b", "Bells, ropes, tiles", "Same remainder: HCF of diffs", "Fractions: HCF/LCM rules"]),
   ("Percentage", "#15803d", ["Successive a, b: a+b+ab/100", "Price↑r% → use↓r/(100+r)", "Population growth", "Election margin"]),
   ("Profit & loss", "#c2410c", ["P% on CP", "Discount on MP", "Two items same SP ±r%", "False weights"]),
   ("Interest", "#7c3aed", ["SI = PRT/100", "CI = P(1+R/100)ⁿ − P", "CI − SI (2 y) = P(R/100)²", "Doubling time"]),
   ("Ratio & mixture", "#be123c", ["Partnership = capital × time", "Alligation rule", "Replacement formula", "Ages"]),
   ("Time & work", "#b45309", ["LCM (total work) method", "Pipes: inlet + / outlet −", "Efficiency ratios", "Wages ∝ work"]),
   ("Speed & distance", "#334155", ["km/h × 5/18 = m/s", "Train: add lengths", "Avg speed 2xy/(x+y)", "Boats: (D−U)/2 stream"])]),
 "blocks": [
  ("table", "Divisibility rules", ["Divisor", "Rule", "Example"], [
   ["2, 5, 10", "Last digit even / 0 or 5 / 0", "—"], ["3, 9", "Sum of digits divisible by 3 / 9", "6,72,184 → 28 → not by 3"], ["4", "Last two digits divisible by 4", "3,716 → 16 ✓"],
   ["8", "Last three digits divisible by 8", "5,128 → 128 ✓"], ["11", "(Sum of odd places) − (sum of even places) = 0 or multiple of 11", "2,728 → (2+2)−(7+8) = −11 ✓"],
   ["6", "Divisible by 2 and 3", "—"], ["12", "Divisible by 3 and 4", "—"], ["7", "Double the last digit, subtract from the rest; repeat", "343 → 34 − 6 = 28 ✓"]], "#1d4ed8"),
  ("table", "Number facts", ["Topic", "Formula / shortcut", "Example"], [
   ["Sum of first n natural numbers", "n(n+1)/2", "1 to 50 = 1,275"], ["Sum of first n odd numbers", "n²", "1+3+…+19 (10 terms) = 100"], ["Sum of squares", "n(n+1)(2n+1)/6", "1²+…+10² = 385"],
   ["Number of factors", "N = aᵖ bᑫ → (p+1)(q+1)", "72 = 2³·3² → 4 × 3 = 12"], ["Unit digit cycles", "2: 2,4,8,6 · 3: 3,9,7,1 · 7: 7,9,3,1 · 8: 8,4,2,6 (cycle 4)", "7¹⁵⁴: 154 ÷ 4 rem 2 → 9"],
   ["Remainder trick", "(a × b) mod n = (a mod n × b mod n) mod n", "N = 108k + 85 → 3N mod 12 = 255 mod 12 = 3"],
   ["Recurring decimals", "0.ā = a/9 · 0.ab‾ = ab/99 · 0.2999… = 0.3", "0.454545… = 45/99 = 5/11"],
   ["HCF × LCM", "Product of two numbers", "HCF 13, LCM 364, one 52 → other = 91"], ["Same remainder", "HCF of the differences", "119, 144, 494 → HCF(25, 350) = 25"],
   ["LCM with remainders", "If remainder r is the same: LCM + r; if (divisor − remainder) is the same d: LCM − d", "÷ 18, 15, 25 leaves 15, 12, 22 → LCM 450 − 3 = 447"],
   ["HCF / LCM of fractions", "HCF = HCF(num)/LCM(den); LCM = LCM(num)/HCF(den)", "—"]], "#0e7490")],
 "quiz": [("Number of factors of 360?", "360 = 2³·3²·5 → 4·3·2 = 24."), ("Unit digit of 3⁶⁵?", "65 mod 4 = 1 → 3."), ("Sum of 1 to 100?", "5,050."), ("0.3̄ as a fraction?", "1/3.")]},
{"label": "Percent, P&L, interest", "h": "Percentage, profit and loss, simple and compound interest",
 "p": "Most of the 30 arithmetic questions come from here. Learn the fraction–percent table by heart.",
 "search": "e.g. discount, CI, successive",
 "blocks": [
  ("table", "Fraction ↔ percent", ["Fraction", "%", "Fraction", "%"], [["1/2", "50", "1/9", "11 1/9"], ["1/3", "33 1/3", "1/11", "9 1/11"], ["1/4", "25", "1/12", "8 1/3"], ["1/5", "20", "1/16", "6 1/4"], ["1/6", "16 2/3", "1/20", "5"], ["1/7", "14 2/7", "3/8", "37 1/2"], ["1/8", "12 1/2", "5/8", "62 1/2"]], "#15803d"),
  ("table", "Percentage", ["Situation", "Formula", "Example"], [
   ["Successive change a% and b%", "a + b + ab/100", "+5% then −5% → −0.25%"], ["Price rises r%, keep expense same", "Reduce use by r/(100+r) × 100%", "r = 10 → 9 1/11%"],
   ["Population growth", "P(1 + r/100)ⁿ", "20,000 → +20%, +10% → 26,400"], ["Election, two candidates", "Margin = (winner% − loser%) of total", "62% wins by 480 → 24% = 480 → 2,000"],
   ["A is x% more than B", "B is x/(100+x) × 100% less than A", "25% more → 20% less"]], "#1d4ed8"),
  ("table", "Profit, loss and discount", ["Situation", "Formula", "Example"], [
   ["Profit %", "(SP − CP)/CP × 100", "CP 1,980, SP 2,475 → 25%"], ["Two items at the same SP, +r% and −r%", "Always a loss of r²/100 %", "±30% → 9% loss"],
   ["SP of x items = CP of y items", "Gain % = (y − x)/x × 100", "12 = 16 → 33 1/3%"], ["Successive discounts a%, b%", "Net = a + b − ab/100", "30%, 15% → 40.5%"],
   ["False weight", "Gain % = error/(true − error) × 100", "900 g for 1 kg → 11 1/9%"], ["Profit = loss case", "CP = (SP₁ + SP₂)/2", "3,690 and 2,410 → CP 3,050"],
   ["Chain (manufacturer → retailer)", "CP × (1+a)(1+b)(1+c) = final price", "50%, 20%, 5% on 3,500 → 6,615"]], "#c2410c"),
  ("table", "Simple and compound interest", ["Item", "Formula", "Example"], [
   ["Simple interest", "SI = P × R × T / 100", "15,000 at 10% for 4 y → 6,000"], ["Amount (CI)", "A = P(1 + R/100)ⁿ", "2,000 at 10% for 3 y → CI 662"],
   ["CI − SI for 2 years", "P(R/100)²", "15,000 at 10% → 150"], ["CI − SI for 3 years", "P(R/100)²(3 + R/100)", "15,000 at 10% → 465"],
   ["Rate from two amounts (CI)", "R = (A₂ − A₁)/A₁ × 100", "4,200 → 4,410 → 5%"], ["SI from two amounts", "Interest per year = difference/years gap", "6,042 (3 y), 6,498 (7 y) → 114/y → P 5,700"],
   ["Doubles in n years (SI)", "R = 100/n", "Doubles in 8 y → 12.5%"], ["Rule of 72 (CI)", "Doubling time ≈ 72/R", "R = 8% → about 9 years"]], "#7c3aed")],
 "quiz": [("Successive discounts of 20% and 10%?", "28%."), ("CI − SI on ₹10,000 at 10% for 2 years?", "₹100."), ("Gain % if SP of 10 = CP of 12?", "20%."), ("Price up 25%; cut consumption by?", "20%.")]},
{"label": "Ratio, work, speed", "h": "Ratio, averages, time and work, speed and distance",
 "p": "Use the LCM method for work and the relative-speed idea for trains — fewer fractions, fewer mistakes.",
 "search": "e.g. pipes, train, alligation",
 "blocks": [
  ("table", "Ratio, mixture, averages", ["Topic", "Formula", "Example"], [
   ["Combine A:B and B:C", "Make B equal", "2:9 and 7:4 → 14:63:36"], ["Partnership", "Profit ∝ capital × time", "15,000×12 : 35,000×6 = 6 : 7"],
   ["Alligation", "Cheaper : dearer = (D − M) : (M − C)", "78, 158, mean 94 → 64 : 16 = 4 : 1"], ["Replacement (milk taken out n times)", "Left = V(1 − x/V)ⁿ", "20 L, 4 L twice → 12.8 L"],
   ["Average after replacement", "New = old ± (n × change)", "24 people, +3 kg, 69 kg out → 141 kg in"], ["Corrected mean", "Mean ± (correct − wrong)/n", "40 obs, 78 read for 21 → −57/40"],
   ["Average speed (equal distances)", "2xy/(x + y)", "48 and 24 → 32 km/h"]], "#be123c"),
  ("table", "Time and work, pipes", ["Topic", "Method", "Example"], [
   ["Together", "Total work = LCM of days; add per-day work", "10 and 15 days → 30 units, 3 + 2 = 5/day → 6 days"], ["One leaves", "Work done together first, rest by the other", "8 and 12 days, 4 days together, A leaves → B needs 2 more"],
   ["Efficiency", "Time is in the inverse ratio of efficiency", "A 33 1/3% more efficient → efficiency 4 : 3, time 3 : 4; together 56 days → A alone 98 days"], ["Men–days–hours", "M₁D₁H₁ = M₂D₂H₂ (same work)", "11×30×6 = 22×D×10 → 9 days"],
   ["Pipes", "Inlet +, outlet −; total = LCM", "3 h, 14 h fill, 14 h empty → 3 h"], ["Wages", "Share ∝ work done", "15 and 10 days → 2 : 3"]], "#b45309"),
  ("table", "Speed, trains, boats, races", ["Topic", "Formula", "Example"], [
   ["Unit change", "km/h × 5/18 = m/s; m/s × 18/5 = km/h", "36 km/h = 10 m/s"], ["Train crossing a pole / man", "Time = train length / speed", "—"],
   ["Train crossing a platform", "Time = (train + platform)/speed", "220 + 30 m at 10 m/s → 25 s"], ["Two trains, same direction", "Relative speed = difference", "180 + 110 m, 72 − 54 km/h → 58 s"],
   ["Two trains, opposite direction", "Relative speed = sum", "—"], ["Boats", "Boat = (D + U)/2; stream = (D − U)/2", "23 and 15 → stream 4 km/h"],
   ["Late / early", "New speed a/b of usual → usual time = late × a/(b − a)", "4/5 speed, 8 min late → 32 min"], ["Races", "Chain the ratios", "A beats B by 100 m, B beats C by 120 m (1 km) → A beats C by 208 m"]], "#334155")],
 "quiz": [("A does a work in 12 days, B in 24. Together?", "8 days."), ("Average speed for 60 and 40 km/h over equal distances?", "48 km/h."), ("54 km/h in m/s?", "15 m/s."), ("Stream speed if downstream 20, upstream 12?", "4 km/h.")]},
{"label": "Clock, calendar, mensuration", "h": "Clocks, calendars, geometry and mensuration",
 "p": "Angle and day calculations are pure formula questions — free marks if you know them.",
 "search": "e.g. angle, leap year, cone",
 "blocks": [
  ("grid2", [
   ("table", "Clocks", ["Item", "Formula / fact"], [["Angle between hands", "|30H − 11M/2|"], ["Hands coincide", "22 times a day"], ["Hands at right angles", "44 times a day"], ["Hands opposite (straight line)", "22 times a day"], ["Mirror image time", "11:60 − shown time (for 1–11 o'clock)"], ["Example", "1:15 → |30 − 82.5| = 52.5°"]], "#1d4ed8"),
   ("table", "Calendars", ["Item", "Fact"], [["Odd days", "Normal year 1, leap year 2"], ["Leap year", "Divisible by 4; century years only if divisible by 400"], ["100 years", "5 odd days; 200 → 3; 300 → 1; 400 → 0"], ["Same calendar", "Normal year repeats after 6 or 11 years; leap year after 28 years"], ["Example", "5 Sep 2025 Friday → 16 Oct 2025 is 41 days later → Thursday"]], "#0e7490")]),
  ("table", "Mensuration", ["Shape", "Area / volume", "Surface"], [
   ["Rectangle", "l × b", "Perimeter 2(l + b)"], ["Square", "a² = d²/2", "Perimeter 4a"], ["Triangle", "½ b h; Heron √(s(s−a)(s−b)(s−c))", "Equilateral: (√3/4) a²"],
   ["Circle", "πr²", "Circumference 2πr"], ["Cube", "a³", "6a²"], ["Cuboid", "l b h", "2(lb + bh + hl)"],
   ["Cylinder", "πr²h", "Curved 2πrh; total 2πr(r + h)"], ["Cone", "⅓ πr²h", "Curved πrl, l = √(r² + h²)"], ["Sphere", "4/3 πr³", "4πr²"], ["Hemisphere", "2/3 πr³", "Total 3πr²"]], "#15803d"),
  ("table", "Geometry facts", ["Fact", "Value"], [["Exterior angle of a triangle", "= sum of the two interior opposite angles"], ["Interior angle of a regular n-gon", "(n − 2) × 180 / n"], ["Exterior angle of a regular n-gon", "360 / n (156° interior → 24° exterior → 15 sides)"], ["Pythagorean triples", "3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29"], ["Distance between two points", "√((x₂−x₁)² + (y₂−y₁)²)"], ["Area of triangle from vertices", "½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|"], ["% change in area if each side +x%", "2x + x²/100 (40% → 96%)"]], "#c2410c")],
 "quiz": [("Angle between the hands at 3:40?", "|90 − 220| = 130°."), ("Is 2100 a leap year?", "No."), ("Volume of a cone r = 7, h = 12 (π = 22/7)?", "616 cm³."), ("Sides of a polygon with exterior angle 24°?", "15.")]}
]}
