/* Shared navigation for every page of TG PC Free Mocktest: Menu (drawer), Home and Back.
   Pages with a <header> get the buttons at the start of it; other pages get a slim sticky bar.
   The test portal (index.html) sets window.PCNAV = {home(), back(), guard()} to handle its own screens. */
(() => {
  "use strict";
  const me = document.currentScript;
  const ROOT = new URL(".", me.src).href;               // site root, wherever the page lives
  const here = location.href.split("#")[0];
  const css = `
.pcn{display:flex;align-items:center;gap:6px;flex:none}
.pcn button{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.22);
  background:rgba(255,255,255,.08);color:#fff;font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer}
.pcn button:hover{background:rgba(255,255,255,.18)}
.pcn button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.pcn svg{width:18px;height:18px;flex:none}
.pcn-bar{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:12px;padding:8px max(3vw,12px);background:#0f2350;color:#fff;
  box-shadow:0 1px 0 rgba(255,255,255,.06),0 2px 8px rgba(15,35,80,.18)}
.pcn-bar .pcn-t{font:600 15px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlbar{top:54px!important}
.pcn-ov{position:fixed;inset:0;background:rgba(10,18,40,.45);z-index:100;opacity:0;pointer-events:none;transition:opacity .18s}
.pcn-ov.on{opacity:1;pointer-events:auto}
.pcn-dr{position:fixed;top:0;left:0;bottom:0;width:min(330px,88vw);background:#fff;color:#16202f;z-index:101;transform:translateX(-102%);
  transition:transform .2s ease;display:flex;flex-direction:column;box-shadow:8px 0 30px rgba(10,18,40,.25);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.pcn-dr.on{transform:none}
.pcn-dh{background:#0f2350;color:#fff;padding:18px 18px 16px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.pcn-dh b{display:block;font-size:17px}.pcn-dh span{font-size:12.5px;opacity:.8}
.pcn-dh button{background:rgba(255,255,255,.12);border:0;color:#fff;border-radius:8px;width:36px;height:36px;font-size:20px;cursor:pointer}
.pcn-dl{overflow:auto;padding:8px 10px 20px}
.pcn-dl h4{margin:14px 10px 4px;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:#64748b}
.pcn-dl a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;color:#16202f;text-decoration:none}
.pcn-dl a:hover{background:#eef2f9}
.pcn-dl a.cur{background:#e6edfb;color:#1e40af;font-weight:600}
.pcn-row{display:flex;align-items:center;gap:4px}.pcn-row>a:first-child{flex:1}
.pcn-dl a.pcn-pdf{flex:none;padding:5px 9px;border-radius:8px;font-size:12px;font-weight:700;background:#1e40af;color:#fff}
.pcn-dl a.pcn-pdf:hover{background:#1b3a9e}
.pcn-dl a i{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font:700 11px/1 system-ui;color:#fff;flex:none;font-style:normal}
@media (prefers-color-scheme:dark){.pcn-dr{background:#121a2b;color:#e5e9f2}.pcn-dl a{color:#e5e9f2}.pcn-dl a:hover{background:#1c2740}.pcn-dl a.cur{background:#1d2d55;color:#a9c1ff}}
@media (max-width:560px){.pcn button span{display:none}.pcn button{padding:6px 9px}}
@media (prefers-reduced-motion:reduce){.pcn-dr,.pcn-ov{transition:none}}
@media print{.pcn,.pcn-bar,.pcn-dr,.pcn-ov{display:none!important}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const ico = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18 9 12l6-6"/></svg>'
  };
  const MENU = [
    ["Tests", [
      ["All tests", "", "#1e40af", "⌂"],
      ["Full Mock Test (200 Qs)", "#test=full", "#1e40af", "FM"],
      ["Mini Mock (50 Qs)", "#test=mini", "#0e7490", "MM"],
      ["English Test (50 Qs)", "#test=eng50", "#7c3aed", "EN"],
      ["Sectional tests", "#tests", "#0f766e", "ST"],
      ["My score record", "#record", "#b45309", "SR"]]],
    ["Fixed papers", [
      ["PC Mock Test 1", "pc-mock-test-1.html", "#334155", "M1"],
      ["PC English Mock 2025", "english-mock-2025/", "#334155", "E1"]]],
    ["Revision notes", [
      ["Current Affairs 2026", "last-minute-current-affairs.html", "#be123c", "CA", "pdf/Last-Minute-Notes-Current-Affairs-2026.pdf"],
      ["English", "last-minute-english.html", "#7c3aed", "EN", "pdf/Last-Minute-Notes-English.pdf"],
      ["Arithmetic", "last-minute-arithmetic.html", "#0e7490", "AR", "pdf/Last-Minute-Notes-Arithmetic.pdf"],
      ["Reasoning", "last-minute-reasoning.html", "#0f766e", "RE", "pdf/Last-Minute-Notes-Reasoning.pdf"],
      ["General Science", "last-minute-science.html", "#15803d", "GS", "pdf/Last-Minute-Notes-General-Science.pdf"],
      ["History", "last-minute-history.html", "#9a3412", "HI", "pdf/Last-Minute-Notes-History.pdf"],
      ["National Movement", "last-minute-notes.html", "#b45309", "NM", "pdf/Last-Minute-Notes-National-Movement.pdf"],
      ["Geography", "last-minute-geography.html", "#a16207", "GE", "pdf/Last-Minute-Notes-Geography.pdf"],
      ["Polity", "last-minute-polity.html", "#4338ca", "PO", "pdf/Last-Minute-Notes-Polity.pdf"],
      ["Economy", "last-minute-economy.html", "#047857", "EC", "pdf/Last-Minute-Notes-Economy.pdf"],
      ["Telangana Movement", "last-minute-telangana.html", "#c2410c", "TM", "pdf/Last-Minute-Notes-Telangana-Movement.pdf"],
      ["Download all PDFs (ZIP)", "pdf/TG-PC-All-Revision-Notes.zip", "#1e40af", "⬇"]]],
    ["More", [
      ["Privacy policy", "privacy.html", "#64748b", "PP"],
      ["Admin dashboard", "admin.html", "#64748b", "AD"]]]
  ];

  const hook = () => window.PCNAV || {};
  const leaving = () => {                       // a running timer on this page → ask first
    if (hook().guard) return hook().guard();
    const tm = document.getElementById("tm");
    if (tm && !tm.classList.contains("hide") && tm.offsetParent !== null)
      return confirm("Leave this test? Your answers are saved on this device and you can continue later.");
    return true;
  };
  function goHome() { if (hook().home) return hook().home(); if (leaving()) location.href = ROOT; }
  function goBack() {
    if (hook().back) return hook().back();
    if (!leaving()) return;
    // leave this page (not just its tabs): go to the page we came from on this site, else Home
    let ref = null; try { ref = document.referrer ? new URL(document.referrer) : null; } catch (e) {}
    if (ref && ref.origin === location.origin && ref.pathname !== location.pathname) location.href = ref.href;
    else location.href = ROOT;
  }

  const group = document.createElement("div");
  group.className = "pcn";
  group.innerHTML = `<button type="button" data-n="menu" aria-label="Open menu" aria-expanded="false">${ico.menu}<span>Menu</span></button>
    <button type="button" data-n="home" aria-label="Home">${ico.home}<span>Home</span></button>
    <button type="button" data-n="back" aria-label="Back">${ico.back}<span>Back</span></button>`;
  const slot = document.getElementById("pcnav");
  const header = document.querySelector("body > header");
  if (slot) slot.replaceWith(group);
  else if (header) { header.insertBefore(group, header.firstChild); }
  else {
    const bar = document.createElement("div"); bar.className = "pcn-bar";
    const t = document.createElement("span"); t.className = "pcn-t"; t.textContent = document.title.split(/ [—–-] /)[0];
    bar.append(group, t); document.body.insertBefore(bar, document.body.firstChild);
  }

  const ov = document.createElement("div"); ov.className = "pcn-ov";
  const dr = document.createElement("nav"); dr.className = "pcn-dr"; dr.setAttribute("aria-label", "Site menu"); dr.setAttribute("aria-hidden", "true");
  dr.innerHTML = `<div class="pcn-dh"><div><b>TG PC Free Mocktest</b><span>Telangana Police Constable prelims</span></div><button type="button" aria-label="Close menu">×</button></div>
    <div class="pcn-dl">${MENU.map(([h, items]) => `<h4>${h}</h4>` + items.map(([label, href, col, ab, pdf]) => {
      const url = new URL(href, ROOT).href, cur = url.split("#")[0] === here && !href.includes("#") && (href !== "" || !location.hash);
      const link = `<a href="${url}"${cur ? ' class="cur" aria-current="page"' : ""}><i style="background:${col}">${ab}</i>${label}</a>`;
      return pdf ? `<div class="pcn-row">${link}<a class="pcn-pdf" href="${new URL(pdf, ROOT).href}" download title="Download ${label} notes as PDF" aria-label="Download ${label} PDF">PDF</a></div>` : link;
    }).join("")).join("")}</div>`;
  document.body.append(ov, dr);
  const menuBtn = group.querySelector('[data-n="menu"]');
  const open = on => { dr.classList.toggle("on", on); ov.classList.toggle("on", on); dr.setAttribute("aria-hidden", on ? "false" : "true"); menuBtn.setAttribute("aria-expanded", on);
    if (on) dr.querySelector("a,button").focus(); };
  menuBtn.onclick = () => open(true);
  group.querySelector('[data-n="home"]').onclick = goHome;
  group.querySelector('[data-n="back"]').onclick = goBack;
  ov.onclick = () => open(false);
  dr.querySelector(".pcn-dh button").onclick = () => open(false);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && dr.classList.contains("on")) open(false); });
  dr.addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a) return;
    const sameDoc = a.href.split("#")[0] === here;
    if (sameDoc) {                                               // index.html handles its own #links
      open(false);
      if (!a.hash) { e.preventDefault(); goHome(); }
      return;
    }
    if (!leaving()) e.preventDefault();
  });
})();
