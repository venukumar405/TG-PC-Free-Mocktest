# Store every candidate's data in one Google Sheet (10 minutes, free)

Until this is done, the site still works, but each candidate's name, mobile number and attempts stay only in the browser they used. After this setup, every registration and every submitted test is written to **your** Google Sheet, candidates see their full history on any device, the home screen shows a Full Mock leaderboard, and `admin.html` shows everyone's records with CSV download.

## 1. Create the sheet
1. Open https://sheets.new (signed in to your Google account). Name it **TG PC Free Mocktest records**.

## 2. Add the script
1. In the sheet: **Extensions → Apps Script**.
2. Delete everything in `Code.gs`, then paste the whole contents of `backend/Code.gs` from this repo.
3. On line 13, change `change-this-admin-key` to a secret of your own (for example `Venu@PC2026#records`). You will type this on the admin page.
4. Click **Save** (disk icon).

## 3. Publish it as a web app
1. Click **Deploy → New deployment**.
2. Gear icon next to "Select type" → **Web app**.
3. Description: `PC CBT backend`. **Execute as: Me**. **Who has access: Anyone**.
4. Click **Deploy**, then **Authorize access** → choose your account → **Advanced → Go to (project) (unsafe) → Allow**. (Google shows this warning for every personal script; the script only touches this one spreadsheet.)
5. Copy the **Web app URL** — it ends in `/exec`.

## 4. Connect the site
1. On GitHub open `config.js` in the repo → pencil icon (Edit).
2. Paste the URL between the quotes: `sheetUrl: "https://script.google.com/macros/s/XXXX/exec",`
3. **Commit changes**. The site updates in about a minute.

## 5. Check it
1. Open the site, register with your name and mobile, take a short sectional test and submit.
2. The sheet now has two tabs, **Candidates** and **Attempts**, with your row in each.
3. Open `https://venukumar405.github.io/TG-PC-Free-Mocktest/admin.html`, type your admin key → all candidates and attempts, searchable and sortable, with **Download candidates (CSV)**, **Download attempts (CSV)** and **Download everything (JSON)**.
4. You can also download the sheet itself: **File → Download → Microsoft Excel (.xlsx)**.

## What is stored
| Tab | One row per | Columns |
|---|---|---|
| Candidates | mobile number | mobile, name, district, registered, last active, attempts, best %, average %, last test, last score |
| Attempts | submitted test | attempt ID, time, mobile, name, district, test, attempt no., questions, attempted, correct, wrong, skipped, score, max, score %, accuracy %, time taken, time allowed, start time, correct/wrong per subject, question IDs and answers (used to avoid repeating questions and to let candidates review old attempts) |

## Changing the script later
Edit `Code.gs` in Apps Script, then **Deploy → Manage deployments → pencil → Version: New version → Deploy**. The URL stays the same, so `config.js` does not change.

## Notes
- A mobile number stays linked to the first name used with it; someone typing the same number with a different first name is refused.
- Free Google accounts allow thousands of submissions per day, far more than this site needs.
- To delete a candidate's data on request, delete their rows from both tabs.
