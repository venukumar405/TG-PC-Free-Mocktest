"""Shared builder for the TG PC Free Mocktest revision notes.
A subject = title + tabs. A tab can have: intro, mind map (8 branches), searchable dated timeline, tables, lists, quiz."""
import json, html as H

def mindmap(center, branches, uid):
    W, Hh, cx, cy, bw, bh = 1100, 820, 550, 410, 252, 122
    pos = [(30, 30), (424, 18), (818, 30), (830, 349), (818, 668), (424, 680), (30, 668), (18, 349)]
    s = [f'<svg viewBox="0 0 {W} {Hh}" class="mm" role="img" aria-label="Mind map: {H.escape(" ".join(center))}">']
    for (x, y), (t, c, leaves) in zip(pos, branches):
        bx, by = x + bw / 2, y + bh / 2
        s.append(f'<path d="M{cx},{cy} Q{(cx+bx)/2},{cy} {bx},{by}" stroke="{c}" stroke-width="3" fill="none" opacity=".55"/>')
    for (x, y), (t, c, leaves) in zip(pos, branches):
        s.append(f'<rect x="{x}" y="{y}" width="{bw}" height="{bh}" rx="14" fill="#fff" stroke="{c}" stroke-width="2.5"/>')
        s.append(f'<rect x="{x}" y="{y}" width="{bw}" height="32" rx="14" fill="{c}"/><rect x="{x}" y="{y+18}" width="{bw}" height="14" fill="{c}"/>')
        s.append(f'<text x="{x+bw/2}" y="{y+22}" text-anchor="middle" class="mt">{H.escape(t)}</text>')
        for j, leaf in enumerate(leaves[:4]):
            s.append(f'<text x="{x+14}" y="{y+52+j*19}" class="ml"><tspan fill="{c}">●</tspan> {H.escape(leaf)}</text>')
    s.append(f'<ellipse cx="{cx}" cy="{cy}" rx="165" ry="66" fill="#0f2350"/>')
    for i, line in enumerate(center[:2]):
        s.append(f'<text x="{cx}" y="{cy-8+i*24}" text-anchor="middle" class="mc">{H.escape(line)}</text>')
    s.append(f'<text x="{cx}" y="{cy+40}" text-anchor="middle" class="mc2">TG PC Prelims · 2026</text></svg>')
    return "\n".join(s)

def table(head, rows, cls=""):
    h = "".join(f"<th>{x}</th>" for x in head)
    b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tw"><table class="{cls}"><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'

def block(b):
    kind = b[0]
    if kind == "table":
        _, title, head, rows, *c = b
        col = c[0] if c else None
        st = f' ph" style="--c:{col}' if col else ""
        return f'<section class="card bk{st}"><h3>{title}</h3>{table(head, rows, "bt")}</section>'
    if kind == "list":
        _, title, items, *c = b
        col = c[0] if c else "#1e40af"
        return f'<section class="card bk ph" style="--c:{col}"><h3>{title}</h3><ul>' + "".join(f"<li>{i}</li>" for i in items) + "</ul></section>"
    if kind == "grid2":
        return '<div class="grid2">' + "".join(block(x) for x in b[1]) + "</div>"
    if kind == "note":
        return f'<section class="card note"><p>{b[1]}</p></section>'
    raise ValueError(kind)

def quiz(items):
    q = "".join(f'<details><summary><b>{i+1}.</b> {a}</summary><p>{b}</p></details>' for i, (a, b) in enumerate(items))
    return f'<section class="card"><h3>Rapid self-check — tap to see the answer</h3><div class="quiz">{q}</div></section>'

def tab_html(t, idx):
    out = [f'<section class="card intro"><h2>{t["h"]}</h2><p>{t["p"]}</p>'
           + (f'<input class="bq" type="search" placeholder="Search this tab — {t.get("search","type any word")}">' if t.get("search") else "") + "</section>"]
    if t.get("mindmap"):
        c, br = t["mindmap"]
        out.append(f'<section class="card"><h3>Mind map</h3><p class="hint">On a phone, swipe sideways to see the whole map.</p><div class="mmw">{mindmap(c, br, idx)}</div></section>')
    if t.get("timeline"):
        ph, ev = t["timeline"]
        chips = "".join(f'<button class="chip on" data-k="{k}" style="--c:{c}">{n}</button>' for k, (n, c) in ph.items())
        rows = "".join(f'<li class="ev" data-k="{k}" style="--c:{ph[k][1]}"><div class="dt">{d}</div><div class="dot"></div>'
                       f'<div class="tx"><b>{tt}</b><span>{det}</span><em>{ph[k][0]}</em></div></li>' for d, k, tt, det in ev)
        out.append(f'<section class="card tlc" data-ph=\'{json.dumps(list(ph))}\'><h3>{t.get("tltitle","Timeline with dates")}</h3>'
                   f'<div class="tlbar"><input class="tlq" type="search" placeholder="Search the timeline — {t.get("tlhint","e.g. a year or name")}"><div class="chips">{chips}</div></div>'
                   f'<ol class="tl">{rows}</ol><p class="hint tlcnt"></p></section>')
    for b in t.get("blocks", []):
        out.append(block(b))
    if t.get("quiz"):
        out.append(quiz(t["quiz"]))
    return "\n".join(out)

CSS = """
:root{--ink:#16202f;--mut:#5f6b7d;--bg:#f3f5f9;--card:#fff;--line:#e3e8f0}
*{box-sizing:border-box}body{margin:0;font:15px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--bg)}
body>header{background:linear-gradient(120deg,#0f2350,#1e40af);color:#fff;padding:18px 16px 0}
header h1{margin:0;font-size:21px}header p{margin:4px 0 12px;color:#c7d4f5;font-size:13px}
.tabs{display:flex;gap:6px;overflow-x:auto}.tabs a{color:#c7d4f5;text-decoration:none;padding:10px 14px;border-radius:10px 10px 0 0;font-weight:600;white-space:nowrap;font-size:14px}
.tabs a.on{background:var(--bg);color:var(--ink)}
main{max-width:1120px;margin:0 auto;padding:14px}
.page{display:none}.page.on{display:block}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:0 0 14px;box-shadow:0 1px 2px rgba(16,24,40,.04)}
.card h3{margin:0 0 10px;font-size:17px}.intro h2{margin:0 0 6px;font-size:20px}
.hint{color:var(--mut);font-size:13px;margin:4px 0 8px}
.mmw{overflow-x:auto}.mm{width:100%;min-width:860px;height:auto;display:block}
.mt{font:700 15px system-ui,sans-serif;fill:#fff}.ml{font:13.5px system-ui,sans-serif;fill:#1e293b}
.mc{font:800 20px system-ui,sans-serif;fill:#fff;letter-spacing:.5px}.mc2{font:600 14px system-ui,sans-serif;fill:#fbbf24}
.tlbar{position:sticky;top:54px;background:#fff;padding:6px 0 8px;z-index:2}
.tlbar input,.bq{width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:15px;margin-top:6px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.chip{border:1.5px solid var(--c);background:#fff;color:var(--c);border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600;cursor:pointer}
.chip.on{background:var(--c);color:#fff}
.tl{list-style:none;margin:6px 0 0;padding:0}
.ev{display:grid;grid-template-columns:118px 22px 1fr;gap:0 8px;position:relative}
.ev::before{content:"";position:absolute;left:136px;top:0;bottom:0;width:2px;background:#cbd5e1}
.dt{font-weight:800;color:var(--c);text-align:right;padding:8px 0;font-size:14px}
.dot{width:14px;height:14px;border-radius:50%;background:var(--c);margin:12px auto 0;position:relative;z-index:1;box-shadow:0 0 0 3px #fff}
.tx{padding:7px 0 10px;border-bottom:1px dashed var(--line)}.tx b{display:block}.tx span{display:block;color:#334155;font-size:14px}
.tx em{font-style:normal;font-size:11.5px;color:var(--c);font-weight:700;text-transform:uppercase;letter-spacing:.3px}
.ev.hide,.bk.hide,tr.hide{display:none}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
.ph{border-top:5px solid var(--c)}.ph h3{color:var(--c)}.ph ul{margin:0;padding-left:18px}.ph li{margin:5px 0}
.note{border-left:5px solid #b45309;background:#fffbeb}.note p{margin:0}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:14px}
th{background:#0f2350;color:#fff;text-align:left;padding:7px 9px;font-weight:600}
td{padding:7px 9px;border-bottom:1px solid var(--line);vertical-align:top}tr:nth-child(even) td{background:#f8fafc}
td:first-child{font-weight:600}
.quiz details{border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:6px 0;background:#f8fafc}
.quiz summary{cursor:pointer}.quiz p{margin:6px 0 0;color:#15803d;font-weight:600}
footer{text-align:center;color:var(--mut);font-size:12.5px;padding:10px 0 30px}
.pbtn{position:fixed;right:14px;bottom:14px;background:#1e40af;color:#fff;border:0;border-radius:999px;padding:11px 16px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;text-decoration:none;font-size:14.5px}
@media(max-width:760px){
 .grid2{grid-template-columns:1fr}
 .ev{grid-template-columns:78px 18px 1fr}.ev::before{left:92px}.dt{font-size:12.5px}
 .tlbar{position:static}.chip{font-size:11.5px;padding:3px 8px}table{font-size:13.5px}
}
@media print{
 .tabs,.pbtn,.tlbar,.hint,.bq{display:none!important}
 body{background:#fff;font-size:12px}body>header{-webkit-print-color-adjust:exact;print-color-adjust:exact}
 .page{display:block!important;break-before:page}.page:first-of-type{break-before:auto}
 .card{break-inside:auto;border:1px solid #ccc;box-shadow:none}.ev,tr,details{break-inside:avoid}
 .mm{min-width:0}.mmw{overflow:visible}.grid2{grid-template-columns:1fr}
 details{display:block}details>p{display:block}
 .tx{padding:3px 0 5px}.tx span{font-size:11.5px}.dt{padding:3px 0;font-size:12px}.dot{margin-top:6px}
 td{padding:4px 7px}table{font-size:11.5px}
 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
"""

JS = """
const pages=[...document.querySelectorAll(".page")].map(p=>p.id);
function show(){let h=location.hash.slice(1);if(!pages.includes(h))h=pages[0];
 pages.forEach(p=>{document.getElementById(p).classList.toggle("on",p===h);const a=document.querySelector('.tabs a[href="#'+p+'"]');if(a)a.classList.toggle("on",p===h)});window.scrollTo(0,0)}
addEventListener("hashchange",show);show();
document.querySelectorAll(".tlc").forEach(box=>{const all=JSON.parse(box.dataset.ph),on=new Set(all),q=box.querySelector(".tlq");
 const run=()=>{const s=q.value.trim().toLowerCase();let n=0;box.querySelectorAll(".ev").forEach(e=>{const ok=on.has(e.dataset.k)&&(!s||e.textContent.toLowerCase().includes(s));e.classList.toggle("hide",!ok);if(ok)n++});box.querySelector(".tlcnt").textContent=n+" events shown"};
 box.querySelectorAll(".chip").forEach(c=>c.onclick=()=>{const k=c.dataset.k;if(on.size===all.length){on.clear();on.add(k)}else if(on.has(k)){on.delete(k);if(!on.size)all.forEach(x=>on.add(x))}else on.add(k);
  box.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",on.has(x.dataset.k)));run()});q.oninput=run;run()});
document.querySelectorAll(".bq").forEach(inp=>inp.oninput=()=>{const s=inp.value.trim().toLowerCase(),pg=inp.closest(".page");
 pg.querySelectorAll(".bk").forEach(b=>{let any=false;const rows=b.querySelectorAll("tbody tr, li");rows.forEach(r=>{const ok=!s||r.textContent.toLowerCase().includes(s);r.classList.toggle("hide",!ok);if(ok)any=true});b.classList.toggle("hide",!any)})});
"""

def build(spec, out_path, pdf_name):
    tabs = spec["tabs"]
    nav = "".join(f'<a href="#t{i}">{i+1} · {t["label"]}</a>' for i, t in enumerate(tabs))
    pages = "".join(f'<div class="page" id="t{i}">{tab_html(t, i)}</div>' for i, t in enumerate(tabs))
    n_ev = sum(len(t["timeline"][1]) for t in tabs if t.get("timeline"))
    doc = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Last-Minute Notes — {spec['short']} · TG PC Free Mocktest</title>
<meta name="description" content="{H.escape(spec['sub'])}">
<link rel="icon" href="icons/icon-192.png">
<style>{CSS}</style></head><body>
<header><h1>Last-Minute Notes — {spec['title']}</h1>
<p>{spec['sub']}</p>
<nav class="tabs">{nav}</nav></header>
<main>{pages}
<footer>{spec.get('foot','')}{(' · ' + str(n_ev) + ' timeline events') if n_ev else ''} · TG PC Free Mocktest — free revision notes for the Telangana Police Constable prelims.</footer>
</main>
<a class="pbtn" href="pdf/{pdf_name}" download>⬇ Download PDF</a>
<script>{JS}</script>
<script src="nav.js?v=5"></script>
</body></html>"""
    open(out_path, "w").write(doc)
    return len(doc)
