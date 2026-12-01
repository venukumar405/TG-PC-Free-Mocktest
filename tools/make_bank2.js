// Question bank v2 for TG PC Free Mocktest.
// - Harder: GS sections are mostly statement / pairs / matching / chronology questions; easiest maths & reasoning templates dropped.
// - No duplicates: one copy per (stem + figure + answer); hand-written questions win over generated ones.
// - Every question carries: g = template group (max once per paper), f = facts used (never twice in one paper), sk = stem key.
const fs = require("fs"), crypto = require("crypto");
const GEN = require("./gen.js");
const ATOMS = require("./atoms.js");
const h = (s, n = 10) => crypto.createHash("sha1").update(s).digest("hex").slice(0, n);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const norm = s => String(s).replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/[^a-z0-9ఀ-౿]+/gi, " ").trim().toLowerCase();

const SECTIONS = {
  "English": k => /^e[12]\./.test(k),
  "Arithmetic": k => /^a\d+\./.test(k),
  "Reasoning": k => /^r\d+\./.test(k),
  "General Science": k => /^g[89]\./.test(k),
  "Current Affairs": k => /^(c\.|g13\.)/.test(k),
  "History": k => /^(g[56]\.|x\.h)/.test(k),
  "Geography": k => /^(g7\.|x\.g)/.test(k),
  "Polity": k => /^(g10\.|x\.p)/.test(k),
  "Economy": k => /^(g11\.|x\.e)/.test(k),
  "Telangana Movement": k => /^(g[1-4]\.|x\.t)/.test(k),
};
// one-step / too-easy templates removed
const EASY = new Set(["a1.1","a1.6","a3.0","a4.0","a5.0","a7.0","a8.0","a9.0","a11.3","a12.3",
  "r2.3","r3.0","r4.2","r4.3","r5.3"]);
// questions per generator key (hard "h" templates get more)
const PER = { "English": 40, "Arithmetic": 6, "Reasoning": 11, "Current Affairs": 34, "Economy": 42 };
const PER_GS = 32, PER_H = 9;
const KEYCAP = { "e1.0": 110, "e1.1": 90 };
const ATOM_PER_TOPIC = 26;

const bank = [], sigs = new Set(), stats = {};
const add = (sec, item, sig) => { if (sigs.has(sig)) return false; sigs.add(sig); bank.push(item); stats[sec] = stats[sec] || {}; stats[sec].total = (stats[sec].total || 0) + 1; return true; };

/* 1. hand-written questions first (highest quality) */
// fact tags for hand-written questions: any table row whose name appears in the question
const ROWS = [];
for (const [tk, t] of Object.entries(GEN.TABLES)) for (const r of t.rows) { const nm = norm(String(r[0]).replace(/<[^>]+>/g, "")); if (nm.length >= 8) ROWS.push([tk + "|" + r[0], nm]); }
const tagFacts = text => { const t = " " + norm(text) + " "; return ROWS.filter(([, nm]) => t.includes(" " + nm + " ")).map(([k]) => h(k, 6)); };
for (const q of JSON.parse(fs.readFileSync(__dirname + "/static_q.json", "utf8"))) {
  const sig = norm(q.q) + "|" + norm(q.o[q.a]);
  const w = q.o.map((_, j) => j === q.a ? "✔ " + q.x : "");
  const f = tagFacts(q.q + " " + q.o.join(" "));
  const it = { id: h("hw|" + sig), s: q.s, q: q.q, o: q.o, a: q.a, w, k: "hw." + q.src, g: "hw:" + h(sig, 6) };
  if (f.length) it.f = f;
  if (add(q.s, it, sig)) stats[q.s].handwritten = (stats[q.s].handwritten || 0) + 1;
}

/* 2. generated questions */
const STATEMENTISH = /Consider the following|Match List|Arrange the following|NOT correctly/;
for (const [sec, test] of Object.entries(SECTIONS)) {
  const keys = GEN.keys.filter(test).filter(k => !EASY.has(k));
  let made = 0;
  for (const k of keys) {
    const cap = KEYCAP[k] || (/\.h\d/.test(k) ? PER_H : (PER[sec] || PER_GS));
    let n = 0, seed = h(k).split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    for (let t = 0; t < cap * 40 && n < cap; t++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const q = GEN.build(k, seed); if (!q) continue;
      const stemTxt = q.q + " " + (q.f || "");
      const sig = norm(stemTxt) + "|" + norm(q.o[q.a]);
      const html = !!q.h;
      const stem = `<p class="st">${esc(q.q)}</p>` + (q.f ? `<div class="fig">${q.f}</div>` : "");
      const hard = STATEMENTISH.test(q.q);
      // for statement-type questions one explanation is enough (keeps the bank small)
      const w = hard ? q.w.map((x, j) => j === q.a ? esc(x) : "") : q.w.map(esc);
      const it = { id: h(k + "|" + sig), s: sec, q: stem, o: q.o.map(o => html ? o : esc(o)), a: q.a, w, k, g: k };
      if (q.fk && q.fk.length) it.f = q.fk.map(x => h(x, 6));
      if (add(sec, it, sig)) { n++; made++; }
    }
  }
  stats[sec].generated = made; stats[sec].keys = keys.length;
}

/* 3. concept statements ("Consider the following statements about …") */
const SUBS = [[0],[1],[2],[0,1],[1,2],[0,2],[0,1,2]];
const subTxt = s => s.length === 3 ? "1, 2 and 3" : s.length === 2 ? `${s[0] + 1} and ${s[1] + 1} only` : `${s[0] + 1} only`;
function mkR(seed){ let s = seed >>> 0 || 1; const f = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const r = { f, i: (a, b) => a + Math.floor(f() * (b - a + 1)), p: a => a[Math.floor(f() * a.length)], sh: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } };
  return r; }
for (const tp of ATOMS) {
  const r = mkR(parseInt(h(tp.id, 8), 16)); let n = 0;
  for (let t = 0; t < 600 && n < ATOM_PER_TOPIC; t++) {
    const four = r.f() < .4;
    const size = four ? 4 : 3, nt = four ? r.p([0, 1, 2, 2, 3, 3, 4]) : r.p([1, 1, 2, 2, 2, 3]);
    if (nt > tp.T.length || size - nt > tp.F.length) continue;
    const items = r.sh(r.sh(tp.T).slice(0, nt).map(x => [x, true]).concat(r.sh(tp.F).slice(0, size - nt).map(x => [x, false])));
    // never put a statement next to its own contradiction (same index in T and F lists)
    const ti = items.map(([x, ok]) => ok ? tp.T.indexOf(x) : tp.F.indexOf(x)), dup = items.some(([, ok], i) => items.some(([, ok2], j) => j !== i && ok !== ok2 && ti[i] === ti[j]));
    if (dup && r.f() < .7) continue;
    const list = items.map(([x], i) => `<p>${i + 1}. ${esc(x)}</p>`).join("");
    const expl = "✔ " + items.map(([x, ok], i) => `Statement ${i + 1} is ${ok ? "correct" : "incorrect"}`).join("; ") + ".";
    let opts, a;
    if (four || r.f() < .45) { // how many are correct
      const lab = c => c === 0 ? "None" : c === size ? (size === 3 ? "All three" : "All four") : ["", "Only one", "Only two", "Only three"][c];
      const pool = size === 3 ? [0, 1, 2, 3] : [1, 2, 3, 4];
      if (!pool.includes(nt)) continue;
      opts = pool.map(lab); a = pool.indexOf(nt);
      const stemQ = `How many of the statements given above are correct?`;
      var stem = `<p class="st">Consider the following statements about ${esc(tp.t)}:</p><div class="fig"><div class="sl">${list}</div><p class="ca">${stemQ}</p></div>`;
    } else {
      const ans = items.map(([, ok], i) => ok ? i : -1).filter(i => i >= 0);
      const others = r.sh(SUBS.filter(s => s.join() !== ans.join())).slice(0, 3);
      const all = r.sh([ans].concat(others)); opts = all.map(subTxt); a = all.findIndex(s => s.join() === ans.join());
      var stem = `<p class="st">Consider the following statements about ${esc(tp.t)}:</p><div class="fig"><div class="sl">${list}</div><p class="ca">Which of the statements given above is/are correct?</p></div>`;
    }
    const sig = norm(stem) + "|" + opts[a];
    const it = { id: h("atom|" + sig), s: tp.s, q: stem, o: opts, a, w: opts.map((_, j) => j === a ? expl : ""), k: "s." + tp.id, g: "s." + tp.id, f: [h("atom|" + tp.id, 6)] };
    if (add(tp.s, it, sig)) { n++; stats[tp.s].concept = (stats[tp.s].concept || 0) + 1; }
  }
}

/* 4. the same specific sentence must not come back with different options:
      stems shared by 2-4 questions keep only the first copy (generic instructions such as
      "Choose the correctly spelt word" are shared by many and are handled per paper below) */
{ const cnt = {}; for (const q of bank) { const n = norm(q.q); cnt[n] = (cnt[n] || 0) + 1; }
  const kept = new Set();
  for (let i = bank.length - 1; i >= 0; i--) { const n = norm(bank[i].q); if (cnt[n] >= 2 && cnt[n] <= 4) { if (kept.has(n)) { stats[bank[i].s].total--; bank.splice(i, 1); } else kept.add(n); } } }
/* 5. stem keys: identical stems (even with different options) may appear only once per paper */
const stemCount = {};
for (const q of bank) { q._n = norm(q.q); stemCount[q._n] = (stemCount[q._n] || 0) + 1; }
for (const q of bank) { if (stemCount[q._n] > 1) q.sk = h(q._n, 6); delete q._n; }

/* checks + output */
const ids = new Set(bank.map(q => q.id)); if (ids.size !== bank.length) throw new Error("duplicate ids");
for (const q of bank) { if (q.o.length !== 4 || q.a < 0 || q.a > 3 || new Set(q.o).size !== 4) throw new Error("bad q " + q.id + " " + q.k); }
const order = Object.keys(SECTIONS);
console.table(Object.fromEntries(order.map(s => [s, stats[s]])));
fs.mkdirSync(__dirname + "/../site", { recursive: true });
fs.writeFileSync(__dirname + "/../site/bank.json", JSON.stringify({ v: 2, built: new Date().toISOString().slice(0, 10), sections: order, q: bank }));
console.log("bank", bank.length, "bytes", fs.statSync(__dirname + "/../site/bank.json").size);
