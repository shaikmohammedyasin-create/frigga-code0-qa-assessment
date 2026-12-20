# Manual Execution Guide (finishing the live Code0 run)

Everything in this package that can be done without Code0 is done. This guide
is the exact procedure for the remaining live work, which must be performed on
a desktop with VS Code.

## 0. Prerequisites

- Desktop OS: Windows, macOS, or Linux (x64/arm64) with internet access.
- VS Code ≥ 1.90 (`frigga.code0` requirement).
- A Frigga account that can sign in to Code0.
- Git and Node.js 18+ (for the repository and for rebuilding the generator).

## 1. Prepare the repository

```bash
git clone https://github.com/expressjs/express.git
cd express
git checkout 43fca52d28a422c8be48fd489cbd4f2d6152bab6
git status --porcelain     # must be empty
git rev-parse --short HEAD # must print 43fca52d
node -v
ls lib/                    # 6 files: application.js express.js request.js response.js utils.js view.js
grep -n '"router"' package.json            # line 57: "router": "^2.2.0",
grep -n "require('router')" lib/express.js lib/application.js  # lines 19 and 26
grep -n "this.router.handle" lib/application.js                # line 177
git grep -n "createQuantumRouter" || echo "0 matches"
```

## 2. Install and start Code0

1. In VS Code open Extensions (`Ctrl/Cmd+Shift+X`), search `frigga.code0`, Install.
2. Note the installed version and publisher (marketplace latest is 2.3.5, Frigga Labs).
3. Open the express folder, open the Code0 panel, sign in.
4. Ask: "What project and major version is open in this workspace? Cite package.json."
   (This is TC-004; expect Express 5.3.0.)
5. Capture `Evidence_ENV_Version.png` (VS Code About + extension page + `node -v` + commit).

## 3. Execute the 31 test cases

Open `02_Test_Cases_and_Execution_Tracker/02_Test_Cases_31.csv`. For each row
TC-001 … TC-031 follow `Steps` and send `Test_Data_or_Prompt`.

Important:
- Use a **fresh chat thread** for TC-012, TC-013, TC-014 and TC-031.
- Record the exact prompt, the verbatim (or faithful) Code0 answer, and your
  independent verification (terminal/file evidence).
- Set `Status` to exactly `PASS`, `FAIL`, `BLOCKED` or `NOT RUN`.
- Capture `Evidence_File` for: ENV, TC-005, TC-009, TC-012, TC-013, TC-024,
  TC-030, TC-031 (exact names: `Evidence_<ID>.png`).
- TC-030: after the `// QA_MARKER_2026` edit + revert, `git status --porcelain`
  must be empty again.
- TC-024 (offline): run last, disconnect the network, observe up to 30 s,
  capture, reconnect.

Alternative: use the supplied generator UI (`npm run dev` in the staging copy)
to enter results and export the CSV (it validates IDs and preserves placeholders).

## 4. Complete the reflections

Edit `06_Code0_Workflow_Reflections/06_Code0_Workflow_Reflections.md` and fill
each `[FILL AFTER LIVE CODE0 TEST]`: how Code0 responded, verdict, improvement.
Use only real interactions.

## 5. Update the documents

- `02_Test_Cases_31.csv`: real statuses/results/evidence.
- `03_Scenario_Coverage_Matrix.md`: live status per row.
- `04_Bug_Reports/BUG_REGISTER.md`: keep BUG-001/BUG-002 only if reproduced,
  with exact prompt, response, frequency and severity; otherwise delete.
- `07_Final_QA_Report.md`: execution totals, pass rate, rubric score, verdict.
- `08_Submission_Email_Draft.txt`: replace every `[BRACKETED]` field.

## 6. Upload and send

1. Upload all documents + screenshots to a Google Drive folder; set sharing to
   "Anyone with the link can view"; copy the link.
2. Import the CSV into Google Sheets; copy the link.
3. Replace `[INSERT_DRIVE_LINK]`, `[INSERT_SHEET_LINK]` and the execution fields
   in the email draft.
4. Send to `career@frigga.cloud` with subject
   `Practical Assessment Submission – Software Test Engineer Intern | Mohammed Yasin Shaik`
   **only after explicit approval**.

## 7. Rebuild the package (optional)

The PDF/XLSX artifacts in this package were generated from the Markdown
sources. After editing, regenerate them with the scripts in the workspace
`tools/` directory (see `tools/README.md`).
