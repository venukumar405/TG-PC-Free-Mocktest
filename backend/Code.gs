/**
 * TG PC Free Mocktest — Google Sheets backend (Google Apps Script).
 * Stores every candidate and every test attempt in this spreadsheet.
 * Setup steps: see SETUP.md in the same folder.
 *
 * Sheets created automatically:
 *   Candidates — one row per mobile number
 *   Attempts   — one row per submitted test
 */

// CHANGE THIS before deploying. You type it on admin.html to see all candidates.
const ADMIN_KEY = "change-this-admin-key";

const HEAD = {
  Candidates: ["Mobile", "Name", "District", "Registered", "Last active", "Attempts", "Best score %", "Average score %", "Last test", "Last score"],
  Attempts: ["Attempt ID", "Submitted", "Mobile", "Name", "District", "Test ID", "Test", "Attempt no.", "Questions", "Attempted",
             "Correct", "Wrong", "Skipped", "Score", "Max", "Score %", "Accuracy %", "Time taken (min)", "Time allowed (min)", "Started",
             "English", "Arithmetic", "Reasoning", "General Science", "Current Affairs", "History", "Geography", "Polity", "Economy", "Telangana Movement",
             "Sections JSON", "Question IDs", "Answers"]
};
const SECS = ["English", "Arithmetic", "Reasoning", "General Science", "Current Affairs", "History", "Geography", "Polity", "Economy", "Telangana Movement"];

// ID of the Google Sheet that stores the records (the long code in the sheet's URL).
// Leave empty if this script was created from the sheet itself (Extensions → Apps Script).
const SHEET_ID = "";

function book_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet(); }
function sheet_(name) {
  const ss = book_();
  let s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.appendRow(HEAD[name]);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, HEAD[name].length).setFontWeight("bold").setBackground("#14295c").setFontColor("#ffffff");
  }
  return s;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function txt_(v) { return "'" + String(v == null ? "" : v); }           // keep as text (mobile numbers, answer strings)
function clean_(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").replace(/^[=+\-@]/, "'$&").slice(0, n || 80); }
function first_(s) { return String(s || "").trim().toLowerCase().split(/\s+/)[0] || ""; }
function iso_(d) { return d instanceof Date ? d.toISOString() : String(d || ""); }
function mask_(name) { const p = String(name || "").trim().split(/\s+/); return p[0] + (p.length > 1 ? " " + p[p.length - 1][0] + "." : ""); }

function rows_(name) {
  const s = sheet_(name), n = s.getLastRow() - 1;
  if (n < 1) return [];
  return s.getRange(2, 1, n, HEAD[name].length).getValues();
}
function findRow_(name, col, value) {
  const s = sheet_(name), n = s.getLastRow() - 1;
  if (n < 1) return -1;
  const vals = s.getRange(2, col, n, 1).getDisplayValues();
  for (let i = 0; i < vals.length; i++) if (String(vals[i][0]) === String(value)) return i + 2;
  return -1;
}
function candidate_(r) {
  return { mobile: String(r[0]), name: r[1], district: r[2], reg: iso_(r[3]), last: iso_(r[4]), attempts: r[5], best: r[6], avg: r[7], lastTest: r[8], lastScore: r[9] };
}
function attempt_(r, withQ) {
  let secs = {};
  try { secs = JSON.parse(r[30] || "{}"); } catch (e) {}
  const a = { id: String(r[0]), at: iso_(r[1]), mobile: String(r[2]), name: r[3], district: r[4], test: r[5], testName: r[6], no: r[7],
    n: +r[8], c: +r[10], w: +r[11], score: +r[13], max: +r[14], time: Math.round(+r[17] * 60), allowed: Math.round(+r[18] * 60), started: iso_(r[19]), secs: secs };
  if (withQ) { a.q = String(r[31] || ""); a.ans = String(r[32] || ""); }
  return a;
}

function doGet(e) {
  try {
    const p = e.parameter || {}, action = p.action || "";
    if (action === "history") {
      const mobile = String(p.mobile || "");
      const row = findRow_("Candidates", 1, mobile);
      if (row > 0) {
        const name = sheet_("Candidates").getRange(row, 2).getValue();
        if (first_(name) !== first_(p.name)) return out_({ ok: false, error: "name_mismatch", hint: String(name)[0] + "…" });
      }
      const list = rows_("Attempts").filter(r => String(r[2]) === mobile).map(r => attempt_(r, true));
      return out_({ ok: true, attempts: list });
    }
    if (action === "leaderboard") {
      const best = {};
      rows_("Attempts").forEach(r => {
        if (r[5] !== "full") return;
        const m = String(r[2]), sc = +r[13];
        if (!best[m]) best[m] = { name: mask_(r[3]), district: r[4], best: sc, attempts: 0, me: m === String(p.mobile || "") };
        best[m].attempts++;
        if (sc > best[m].best) best[m].best = sc;
      });
      const list = Object.keys(best).map(k => best[k]).sort((a, b) => b.best - a.best).slice(0, 20);
      return out_({ ok: true, rows: list });
    }
    if (action === "all") {
      if (String(p.key || "") !== ADMIN_KEY) return out_({ ok: false, error: "bad_key" });
      return out_({ ok: true, candidates: rows_("Candidates").map(candidate_), attempts: rows_("Attempts").map(r => attempt_(r, false)) });
    }
    return out_({ ok: true, service: "TG PC Free Mocktest backend" });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const body = JSON.parse(e.postData.contents || "{}");
    if (body.action === "register") return out_(register_(body.user || {}));
    if (body.action === "attempt") return out_(saveAttempt_(body.attempt || {}));
    return out_({ ok: false, error: "unknown_action" });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function register_(u) {
  const mobile = String(u.mobile || "");
  if (!/^[6-9]\d{9}$/.test(mobile)) return { ok: false, error: "bad_mobile" };
  const name = clean_(u.name, 60).trim();
  if (name.length < 3) return { ok: false, error: "bad_name" };
  const s = sheet_("Candidates"), row = findRow_("Candidates", 1, mobile), now = new Date();
  if (row > 0) {
    const r = s.getRange(row, 1, 1, HEAD.Candidates.length).getValues()[0];
    if (first_(r[1]) !== first_(name)) return { ok: false, error: "name_mismatch", hint: String(r[1])[0] + "…" };
    s.getRange(row, 5).setValue(now);
    if (!r[2] && u.district) s.getRange(row, 3).setValue(clean_(u.district, 40));
    return { ok: true, user: { mobile: mobile, name: r[1], district: r[2] || u.district || "", reg: iso_(r[3]) } };
  }
  s.appendRow([txt_(mobile), name, clean_(u.district, 40), now, now, 0, "", "", "", ""]);
  return { ok: true, user: { mobile: mobile, name: name, district: u.district || "", reg: now.toISOString() }, created: true };
}

function saveAttempt_(a) {
  const mobile = String(a.mobile || "");
  if (!/^[6-9]\d{9}$/.test(mobile) || !a.id) return { ok: false, error: "bad_attempt" };
  if (findRow_("Attempts", 1, a.id) > 0) return { ok: true, duplicate: true };
  const crow = findRow_("Candidates", 1, mobile);
  if (crow < 0) register_({ mobile: mobile, name: a.name, district: a.district });

  const n = +a.n || 0, c = +a.c || 0, w = +a.w || 0, max = +a.max || n, score = Math.round((c - 0.2 * w) * 10) / 10;
  const prev = rows_("Attempts").filter(r => String(r[2]) === mobile);
  const secs = a.secs || {};
  const secCols = SECS.map(s => secs[s] ? secs[s][1] + "/" + secs[s][2] + " of " + secs[s][0] : "");
  const at = new Date(a.at || Date.now());
  sheet_("Attempts").appendRow([
    txt_(a.id), at, txt_(mobile), clean_(a.name, 60), clean_(a.district, 40), clean_(a.test, 20), clean_(a.testName, 60), prev.length + 1,
    n, c + w, c, w, n - c - w, score, max, max ? Math.round(1000 * score / max) / 10 : 0, c + w ? Math.round(100 * c / (c + w)) : 0,
    Math.round((+a.time || 0) / 6) / 10, Math.round((+a.allowed || 0) / 60), a.started ? new Date(a.started) : "",
    ...secCols, JSON.stringify(secs).slice(0, 2000), txt_(String(a.q || "").slice(0, 45000)), txt_(String(a.ans || "").replace(/[^0-4]/g, "").slice(0, 500))
  ]);

  // refresh the candidate's summary row
  const all = prev.map(r => +r[15]).concat([max ? 100 * score / max : 0]);
  const row = findRow_("Candidates", 1, mobile), s = sheet_("Candidates");
  if (row > 0) s.getRange(row, 5, 1, 6).setValues([[at, all.length, Math.round(10 * Math.max.apply(null, all)) / 10,
    Math.round(10 * all.reduce((x, y) => x + y, 0) / all.length) / 10, clean_(a.testName, 60), score + " / " + max]]);
  return { ok: true };
}
