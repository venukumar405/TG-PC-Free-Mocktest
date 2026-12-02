function T(keys, rows, fq, rq, fact){
  /* Bilingual table generator. All random choices use English data; only the display goes through L.
     L.lang = "en" | "te". Telugu data: TEDATA.tables[keys[0]] = {fq, rq, fact, m:{english string: telugu string}} */
  const isTime = rows.every(x => yearOf(x[1]) !== null);
  const fake = (r, row, avoid) => {   // a wrong value that is easy to confuse with the right one
    if (Array.isArray(row[2])) return r.p(row[2]);
    let c = rows.filter(o => o[1] !== row[1] && !(avoid || []).includes(o[1]));
    if (!c.length) return null;
    if (isTime) { const y = yearOf(row[1]); c = c.slice().sort((a, b) => Math.abs(yearOf(a[1]) - y) - Math.abs(yearOf(b[1]) - y)).slice(0, 3); }
    else if (row[2]) { const same = c.filter(o => o[2] === row[2]); if (same.length) c = same; }
    return r.p(c)[1]; };
  const closeOthers = (r, row, n) => { // n other rows, closest first for dates / same category
    let pool = rows.filter(o => o[1] !== row[1] && o[0] !== row[0]);
    if (isTime) { const y = yearOf(row[1]); pool = pool.slice().sort((a, b) => Math.abs(yearOf(a[1]) - y) - Math.abs(yearOf(b[1]) - y)); return r.k(pool.slice(0, Math.max(n, 5)), n); }
    if (row[2] && !Array.isArray(row[2])) { const same = pool.filter(o => o[2] === row[2]); if (same.length >= n) pool = same; }
    return r.k(pool, n); };
  const pickDistinct = (r, n) => { const pick = []; for (const row of r.sh(rows)) { if (pick.length === n) break; if (!pick.some(p => p[1] === row[1] || p[0] === row[0])) pick.push(row); } return pick.length === n ? pick : null; };
  const mixed = (r, n, k) => { const pick = pickDistinct(r, n); if (!pick) return null;
    const ok = r.sh([...Array(n).keys()]).slice(0, k); const out = [];
    for (let i = 0; i < n; i++) { const row = pick[i];
      if (ok.includes(i)) { out.push({row, v:row[1], ok:true}); continue; }
      const fv = fake(r, row, pick.map(p => p[1])); if (!fv || fv === row[1]) return null; out.push({row, v:fv, ok:false}); }
    return out; };
  const SUBS = [[0],[1],[2],[0,1],[1,2],[0,2],[0,1,2]];

  const g = (r, L) => {
    L = L || {lang:"en"};
    const te = L.lang === "te", TD = te ? (TEDATA.tables[keys[0]] || null) : null;
    if (te && !TD) return null;
    const S = te ? TEDATA.S : SEN;
    const D = x => { x = String(x); if (!te) return x; const t = TD.m[x] !== undefined ? TD.m[x] : TEDATA.common[x]; if (t === undefined) throw new Error("TE missing: " + x); return t; };
    const lab = k => te ? D(k) : strip(k);
    const FQ = k => te ? TD.fq(D(k)) : fq(k), RQ = v => te ? TD.rq(D(v)) : rq(v);
    const FACT = row => (te ? TD.fact([D(row[0]), D(row[1])]) : fact(row)).replace(/\s+$/, "");
    const fct = row => FACT(row).replace(/\.$/, "");
    const pairTxt = it => `${lab(it.row[0])} : ${D(it.v)}`;
    const itemNote = (it, i) => it.ok ? `${i + 1}. ✔ ${S.right}: ${fct(it.row)}.` : `${i + 1}. ✘ ${S.wrong} — ${lab(it.row[0])} : ${D(it.v)}. ${S.fix}: ${fct(it.row)}.`;
    const listEx = items => items.map(itemNote).join(" ");
    const f = r.f(); let q = null;

    const direct = () => { const row = r.p(rows); const ex = Array.isArray(row[2]) ? row[2] : null;
      if (ex) { const ds = r.k(ex, 3); return {fk:[row[0]], q:FQ(row[0]), a:D(row[1]), x:ds.map(d => [D(d), ""]), ex:`${S.ans}: ${fct(row)}.`}; }
      const others = closeOthers(r, row, 3);
      const oth = `${S.others}: ` + others.map(o => fct(o)).join("; ") + ".";
      if (rq && r.f() < .5) return {fk:[row[0]], q:RQ(row[1]), a:lab(row[0]), x:others.map(o => [lab(o[0]), ""]), ex:`${S.ans}: ${fct(row)}. ${oth}`};
      return {fk:[row[0]], q:FQ(row[0]), a:D(row[1]), x:others.map(o => [D(o[1]), ""]), ex:`${S.ans}: ${fct(row)}. ${oth}`}; };
    const match = () => { const pick = []; for (const row of r.sh(rows)) { if (pick.length === 4) break; if (!pick.some(p => p[1] === row[1])) pick.push(row); } if (pick.length < 4) return;
      const order = r.sh([0, 1, 2, 3]); const right = pick.map((_, i) => order.indexOf(i)); const wr = otherPerms(r, right, 3); if (wr.length < 3) return;
      const fig = `<table class="figtable"><tr><th>${S.l1}</th><th>${S.l2}</th></tr>${pick.map((p, i) => `<tr><td>${LET[i]}. ${lab(p[0])}</td><td>${i + 1}. ${D(order.map(k => pick[k][1])[i])}</td></tr>`).join("")}</table>`;
      return {fk:pick.map(p => p[0]), q:S.match, fig, html:0, a:permCode(right), x:wr.map(w => [permCode(w), ""]), ex:`${S.pairs}: ` + pick.map((p, i) => `${LET[i]}–${right[i] + 1} (${fct(p)})`).join("; ") + "."}; };
    const notMatched = () => { const pick = []; for (const row of r.sh(rows)) { if (pick.length === 4) break; if (!pick.some(p => p[1] === row[1])) pick.push(row); } if (pick.length < 4) return;
      const bad = r.i(0, 3), wrongV = fake(r, pick[bad], pick.map(p => p[1])); if (!wrongV) return;
      const pairs = pick.map((p, i) => `${lab(p[0])} — ${D(i === bad ? wrongV : p[1])}`);
      return {fk:pick.map(p => p[0]), q:S.notm, a:pairs[bad], x:pairs.filter((_, i) => i !== bad).map(p => [p, ""]),
        ex:`${S.ans}: ${pairs[bad]} ${S.isWrong}. ${S.fix}: ${fct(pick[bad])}. ${S.otherRight}: ` + pick.filter((_, i) => i !== bad).map(fct).join("; ") + "."}; };
    const stmts = () => { const two = r.k(rows, 2); if (two[0][1] === two[1][1]) return; const tv = [r.f() < .5, r.f() < .5];
      const fakeV = two.map((row, i) => tv[i] ? null : fake(r, row, [row[1], two[1 - i][1]]));
      if (fakeV.some((v, i) => !tv[i] && (!v || v === two[i][1]))) return;
      const items = two.map((row, i) => ({row, v:tv[i] ? row[1] : fakeV[i], ok:tv[i]}));
      const ansI = tv[0] && tv[1] ? 2 : tv[0] ? 0 : tv[1] ? 1 : 3, opt = S.opt2;
      return {fk:two.map(x => x[0]), q:S.cp, fig:`<div class="sl"><p>1. ${pairTxt(items[0])}</p><p>2. ${pairTxt(items[1])}</p></div><p class="ca">${S.whichPairs}</p>`, html:0,
        a:opt[ansI], x:opt.filter((_, i) => i !== ansI).map(v => [v, ""]), ex:listEx(items)}; };
    const chrono = () => { const pick = []; for (const row of r.sh(rows)) { if (pick.length === 4) break; if (!pick.some(p => Math.abs(yearOf(p[1]) - yearOf(row[1])) < 1e-6)) pick.push(row); } if (pick.length < 4) return;
      const sorted = pick.slice().sort((a, b) => yearOf(a[1]) - yearOf(b[1])); const right = sorted.map(p => pick.indexOf(p)); const wr = otherPerms(r, right, 3);
      const code = p => p.map(i => LET[i]).join(", ");
      const fig = `<table class="figtable">${pick.map((p, i) => `<tr><td>${LET[i]}. ${lab(p[0])}</td></tr>`).join("")}</table>`;
      return {fk:pick.map(p => p[0]), q:S.chrono, fig, a:code(right), x:wr.map(w => [code(w), ""]), ex:`${S.order}: ` + sorted.map(p => `${lab(p[0])} (${D(p[1])})`).join(" → ") + "."}; };
    const howMany = () => { const n = r.f() < .5 ? 3 : 4, k = r.p(n === 3 ? [0, 1, 1, 2, 2, 3] : [1, 2, 2, 3, 3, 4]); const items = mixed(r, n, k); if (!items) return;
      const pool = n === 3 ? [0, 1, 2, 3] : [1, 2, 3, 4], lbl = c => S.cnt(c, n, true);
      return {q:S.cp, fig:`<div class="sl">${items.map((it, i) => `<p>${i + 1}. ${pairTxt(it)}</p>`).join("")}</div><p class="ca">${S.howManyPairs}</p>`, html:0,
        a:lbl(k), x:pool.filter(v => v !== k).map(v => [lbl(v), ""]), ex:listEx(items), fk:items.map(it => it.row[0])}; };
    const which = () => { const ansSet = r.p(SUBS); const items = mixed(r, 3, ansSet.length); if (!items) return;
      const good = items.filter(i => i.ok), bad = items.filter(i => !i.ok), arr = []; let gi = 0, bi = 0;
      for (let i = 0; i < 3; i++) arr.push(ansSet.includes(i) ? good[gi++] : bad[bi++]);
      const others = r.sh(SUBS.filter(s => s.join() !== ansSet.join())).slice(0, 3);
      return {q:S.cp, fig:`<div class="sl">${arr.map((it, i) => `<p>${i + 1}. ${pairTxt(it)}</p>`).join("")}</div><p class="ca">${S.whichPairs}</p>`, html:0,
        a:S.sub(ansSet), x:others.map(s => [S.sub(s), ""]), ex:listEx(arr), fk:arr.map(it => it.row[0])}; };

    if (isTime && f < .12) q = chrono();
    else if (f < .34) q = stmts();
    else if (f < .50) q = howMany();
    else if (f < .64) q = which();
    else if (f < .74) q = match();
    else if (f < .82) q = notMatched();
    else q = direct();
    return q || null; };
  keys.forEach(k => { G[k] = g; TABLES[k] = {rows, fact}; }); }
const SEN = {right:"Correct", wrong:"Wrong", fix:"Correct fact", ans:"Answer", others:"Other options", isWrong:"is the wrong pair", otherRight:"The other pairs are correct",
  pairs:"Correct pairs", order:"Correct order", l1:"List-I", l2:"List-II",
  cp:"Consider the following pairs:", whichPairs:"Which of the pairs given above is/are correctly matched?", howManyPairs:"How many of the pairs given above are correctly matched?",
  match:"Match List-I with List-II and choose the correct code.", notm:"Which one of the following pairs is NOT correctly matched?", chrono:"Arrange the following in chronological order (earliest first).",
  opt2:["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
  sub:s => s.length === 3 ? "1, 2 and 3" : s.length === 2 ? `${s[0] + 1} and ${s[1] + 1} only` : `${s[0] + 1} only`,
  cnt:(c, n, pairs) => c === 0 ? "None" : c === n ? (n === 3 ? "All three" : "All four") : ["", "Only one", "Only two", "Only three"][c] + (pairs ? (c === 1 ? " pair" : " pairs") : "")};
let TEDATA = {tables:{}, common:{}, S:null};
