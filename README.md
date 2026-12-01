# TG PC Free Mocktest

Free computer-based mock tests for the Telangana Police Constable (PC) Preliminary Written Test.

**Not an official site.** Not affiliated with TGPRB/TSLPRB, Telangana Police or the Government of Telangana. Official information: https://www.tgprb.in

Open: https://venukumar405.github.io/TG-PC-Free-Mocktest/

## What candidates get
- **Registration first** — name, 10-digit mobile number and (optional) district before any test can start.
- **Full Mock Test** — 200 questions in 3 hours in the PC prelims pattern (English 20, Arithmetic 30, Reasoning 30, General Science 20, Current Affairs 25, History 20, Geography 15, Polity 15, Economy 10, Telangana Movement 15), +1 / −0.2.
- **Mini Mock** (50 Qs / 45 min), **English Test** (50 Qs / 30 min) and a **25-question sectional test for every subject**.
- **Fresh questions every attempt** — a bank of 7,195 questions. A candidate never gets a question they have already seen until the fresh ones in that subject run out. Every GS question is tagged with the facts it tests (names, dates, values — matched across all tables, statement sets and hand-written questions): no fact is asked twice in one paper, and facts from the candidate's last 5 tests are kept out of new papers.
- **SI / PC-level difficulty** — GS subjects are mostly “Consider the following statements / pairs — which are correct / how many are correct”, List-I/List-II matching and chronology questions; the easiest one-step arithmetic and reasoning templates were removed.
- **Score record for every candidate** — every attempt with date and time, test, correct / wrong / skipped, score, score %, accuracy and time taken; best and average score, change from the previous attempt, a score trend chart, subject strength with "Focus here" flags, review of any old attempt, and CSV download.
- CBT screen: timer with auto-submit, question palette, mark for review, resume after the page closes, explanation for every question after submitting.

## Storing everyone's data (admin)
- `backend/Code.gs` + `backend/SETUP.md` — a free Google Sheet backend (Google Apps Script). Paste the web-app URL into `config.js` → every registration and attempt is saved to the sheet, history follows the candidate across devices, and a Full Mock leaderboard appears.
- `admin.html` — all candidates and attempts, searchable and sortable, with CSV and JSON download (needs the admin key set in `Code.gs`). Without the backend it shows the records saved in that browser.

## Files
- `index.html` — the portal · `bank.json` — question bank · `config.js` — backend URL and exam date
- `pc-mock-test-1.html`, `english-mock-2025/` — fixed papers
- `last-minute-*.html` — revision notes for all 11 subjects (Current Affairs, English, Arithmetic, Reasoning, General Science, History, National Movement, Geography, Polity, Economy, Telangana Movement); `pdf/` — the same notes as PDFs plus a ZIP of all of them
- `privacy.html` — what is collected and why
