SPEC = {
"short": "Reasoning", "title": "Reasoning — methods for every question type",
"sub": "Series, coding–decoding, analogy, blood relations, directions, ranking, seating, syllogisms, Venn diagrams, cubes, counting figures, mirror images and data — with the fastest method for each",
"foot": "Methods for the 30 reasoning questions of the PC prelims",
"tabs": [
{"label": "Verbal reasoning", "h": "Series, coding, analogy, relations and directions",
 "p": "For each type, the first thing to check is listed first. Practise the alphabet positions until you know them without counting.",
 "search": "e.g. series, code, relation",
 "mindmap": (["REASONING", "METHODS"], [
   ("Series", "#1d4ed8", ["Differences, 2nd diff", "×, + patterns", "Squares, cubes ± n", "Alternate series"]),
   ("Coding", "#0e7490", ["Letter shift (+1, +2…)", "Reverse / opposite", "Position sum", "Common-word codes"]),
   ("Analogy", "#15803d", ["Relation first", "Numbers: n² + n etc.", "Letters: position gap", "Odd one out"]),
   ("Blood relations", "#be123c", ["Draw a family tree", "+ male, − female", "Generations by level", "Coded relations"]),
   ("Directions", "#c2410c", ["Draw N up", "Pythagoras for distance", "Clockwise turns", "Shadows: sun E/W"]),
   ("Ranking", "#7c3aed", ["Total = top + bottom − 1", "Between two ranks", "Height orders", "Interchange"]),
   ("Arrangements", "#b45309", ["Linear: fix ends", "Circle: left/right", "Floors: bottom = 1", "Use definite clues first"]),
   ("Logic & data", "#334155", ["Syllogism: Venn", "Venn: inclusion–exclusion", "Cubes: (n−2)³", "Tables, % change"])]),
 "blocks": [
  ("table", "Alphabet positions (forward / backward)", ["A–I", "J–R", "S–Z"], [
   ["A 1/26 · B 2/25 · C 3/24", "J 10/17 · K 11/16 · L 12/15", "S 19/8 · T 20/7 · U 21/6"], ["D 4/23 · E 5/22 · F 6/21", "M 13/14 · N 14/13 · O 15/12", "V 22/5 · W 23/4 · X 24/3"],
   ["G 7/20 · H 8/19 · I 9/18", "P 16/11 · Q 17/10 · R 18/9", "Y 25/2 · Z 26/1"], ["Opposite pairs: A–Z, B–Y, C–X …", "Opposite letters add to 27", "Memory: EJOTY = 5, 10, 15, 20, 25"]], "#1d4ed8"),
  ("table", "Series — what to try", ["Pattern", "Example", "Next"], [
   ["Differences increase by a fixed step", "40, 42, 47, 55, 66 (+2, +5, +8, +11)", "80 (+14)"], ["n² + n or n(n+1)", "20, 30, 42, 56, 72", "90"], ["n³ ± k", "126, 217, 344, 513, 730 (5³+1, 6³+1 …)", "1001"],
   ["× a + b", "3, 12, 39, 120, 363 (×3 + 3)", "1092"], ["× n + n", "9, 10, 22, 69, 280, 1405 (×1+1, ×2+2, …)", "8436"], ["Alternate series", "5, 29, 10, 33, 15, 37, 20 (two series)", "41"],
   ["Letter pairs", "AR, BQ, CP, DO", "EN"]], "#0e7490"),
  ("table", "Coding–decoding", ["Type", "How to solve", "Example"], [
   ["Letter shift", "Write positions; find the + / − pattern", "TICKET → UJDLFU (+1) so GARDEN → HBSEFO"], ["Variable shift", "Shift changes by position (+1, +2, +3 …)", "SIGNAL → ULKSGS"],
   ["Reverse / opposite", "Mirror the word, or use the 27 rule", "RIVER → REVIR"], ["Number value", "Add letter positions, then look for the extra step", "PENCIL: 59 + 7 = 66 → BUTTER: 86 + 7 = 93"],
   ["Sentence codes", "Find the word common to two sentences", "‘food’ appears in sentences 2 and 3 → common code ‘no’"], ["Digit codes", "Map each letter to a digit from the examples", "EARTH 29654, HONEY 43821 → HTEAY 45291"]], "#15803d"),
  ("table", "Blood relations and directions", ["Rule", "Detail"], [
   ["Draw it", "Males as squares or +, females as circles or −; marriage =, children one level below"], ["'Only son of my mother'", "= the speaker himself"], ["Mother's / father's only daughter", "Speaker herself (if female) or sister"],
   ["Coded relations (#, $, ÷, +)", "Translate each symbol into a relation, then draw"], ["Directions", "Draw North up; right turn = clockwise 90°; left = anticlockwise 90°"],
   ["Distance", "Net North–South and East–West, then √(a² + b²)"], ["Shadows", "Morning: sun in the East, shadow to the West; evening: shadow to the East"],
   ["Example", "36 m N, 18 m E, 12 m S → 24 N, 18 E → 30 m"]], "#be123c")],
 "quiz": [("Next: 2, 6, 12, 20, 30, ?", "42 (n² + n)."), ("If CAT = 24, DOG = ?", "4 + 15 + 7 = 26."), ("Opposite letter of H?", "S (8 + 19 = 27)."), ("9th from top, 25th from bottom — class size?", "33.")]},
{"label": "Analytical reasoning", "h": "Arrangements, syllogisms, Venn diagrams, figures and data",
 "p": "These take the most time. Use the rules below to cut the time in half.",
 "search": "e.g. circle, syllogism, cube",
 "blocks": [
  ("table", "Seating and floor puzzles", ["Rule", "Detail"], [
   ["Start with fixed clues", "'sits at an end', 'lives on floor 1', 'immediately left of'"], ["Linear row facing North", "Your left = the reader's left"], ["Linear row facing South", "Left and right are reversed"],
   ["Circle facing the centre", "Left of a person = clockwise neighbour"], ["Floors", "Floor 1 is the lowest unless told otherwise"], ["Make cases", "When a clue gives two possibilities, draw both and eliminate"]], "#b45309"),
  ("table", "Syllogisms (Venn method)", ["Statements", "What follows"], [
   ["All A are B", "Some A are B, Some B are A — but NOT 'All B are A'"], ["No A is B", "No B is A; 'Some A are not B'"], ["Some A are B", "Some B are A"],
   ["All A are B + All B are C", "All A are C"], ["All A are B + No B is C", "No A is C"], ["Some A are B + No B is C", "Some A are not C"],
   ["Two negatives (No + No)", "No definite conclusion"], ["Either–or case", "Two conclusions about the same pair, one positive and one negative, together cover all cases"]], "#7c3aed"),
  ("table", "Venn diagrams and sets", ["Formula", "Example"], [
   ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B)", "144 people, 36 Telugu, 131 Hindi, 7 neither → both = 36 + 131 − 137 = 30"],
   ["Three sets", "n(A∪B∪C) = A + B + C − (AB + BC + CA) + ABC"], ["Read 'only' carefully", "Only A = A − (AB + AC) + ABC"]], "#0e7490"),
  ("table", "Cubes, figures, mirror images", ["Topic", "Rule"], [
   ["Cube painted, cut into n³", "3 faces: 8 · 2 faces: 12(n − 2) · 1 face: 6(n − 2)² · none: (n − 2)³"], ["Example", "343 cubes → n = 7 → unpainted 5³ = 125"],
   ["Rectangles in an m × n grid", "C(m+1, 2) × C(n+1, 2); 3 × 4 → 6 × 10 = 60"], ["Squares in an n × n grid", "1² + 2² + … + n²"],
   ["Mirror (vertical mirror)", "Left and right swap; top and bottom stay"], ["Water image", "Top and bottom swap"], ["Dice", "Opposite faces never touch; on a standard die opposite faces add to 7"]], "#c2410c"),
  ("table", "Data interpretation", ["Item", "Formula"], [["% change", "(new − old)/old × 100"], ["Average growth", "Total change ÷ years"], ["Share of total", "Part/total × 100"], ["Ratio of two years", "Simplify by the HCF"]], "#334155")],
 "quiz": [("Cube cut into 64 — how many have exactly two faces painted?", "12 × 2 = 24."), ("All bags are rivers; no river is a clock → ?", "No bag is a clock."), ("Rectangles in a 2 × 3 grid?", "3 × 6 = 18."), ("Facing the centre of a circle, who is on your left?", "The clockwise neighbour.")]}
]}
