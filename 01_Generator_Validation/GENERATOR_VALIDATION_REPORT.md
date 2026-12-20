# Generator Validation Report

Subject: `code0-qa-assessment-pack-generator` (React/TypeScript/Vite app inside the supplied ZIP)
Date: 2026-12-20
Staging copy: `01_Generator_Validation/generator_staging_fixed/` (originals preserved in `00_Inputs/extracted_original/`)

## 1. Verdict

**VALIDATED** with one dependency defect found and fixed in the staging copy
(no source-code defects found). The app installs, type-checks, builds, runs in
the in-app browser, and all seven deliverables generate correctly.

## 2. Steps performed

| Step | Command / method | Result |
| :--- | :--- | :--- |
| Extract | `unzip` into staging (original ZIP untouched) | 28 files |
| Install | `npm install` from the extracted generator directory | First attempt FAILED (peer dependency conflict, see §3). After the staging fix: 174 packages, 0 vulnerabilities |
| TypeScript validation | `npm run lint` (`tsc --noEmit`, TypeScript 7.1.2) | PASS, exit 0 (`lint_output.txt`) |
| Production build | `npm run build` (`vite build`, Vite 8.4.4) | PASS, exit 0, dist bundle 337.20 kB JS + 24.45 kB CSS (`build_output.txt`) |
| Logic validation | Custom harness importing the app's own modules (`validate.ts`) | 41/41 checks passed (`validation_checks.txt`) |
| UI validation | Built app served with `vite preview` and exercised in the in-app browser | PASS (see §5) |

## 3. Defect found and fixed (staging only)

**GEN-BUG-001 — incompatible esbuild version range breaks `npm install`.**

- File: `package.json` line 29: `"esbuild": "^0.25.0"`.
- Actual behavior: `npm install` fails with `ERESOLVE`: `vite@8.4.4` declares
  peerOptional `esbuild@^0.27.0 || ^0.28.0`, but the root project pins `^0.25.0`.
- Why it is a defect: a fresh checkout cannot install dependencies without
  `--force`/`--legacy-peer-deps`.
- Analysis: `esbuild` is not imported anywhere in the app source; it is a stale
  pin. Vite and tsx ship their own esbuild copies.
- Fix applied in staging: `"esbuild": "^0.28.0"` (satisfies Vite's peer range).
  Exact diff in `package_json_fix.diff`.
- Post-fix verification: `npm install` succeeds; lint and build pass.

## 4. Deliverable validation (41 checks, all passed)

Each property was checked programmatically against the app's own generator
functions (full log: `validation_checks.txt`):

- All 7 deliverables generate non-empty output, and `getDeliverableContent()`
  returns exactly the same content as the direct generators.
- CSV: parses to 1 header + 31 rows, 13 canonical columns in every row,
  31 unique TC IDs, exactly TC-001..TC-031, all statuses still the unexecuted
  placeholder.
- Coverage: all 31 TCs mapped exactly once; 0 orphans; no inflated statuses.
- Placeholders preserved: test plan (9 placeholder fields), reflections
  (5 workflows, all response fields incomplete), email draft (exactly
  `[INSERT_DRIVE_LINK]` and `[INSERT_SHEET_LINK]`), correct recipient/subject.
- Runbook contains all 8 priority evidence filenames.
- Self-audit (`runSelfAudit`) reports all 6 integrity checks as verified,
  including "31 of 31 cases currently hold [FILL AFTER LIVE CODE0 TEST]" and
  the Express 5 router ground-truth citations.
- The 7 generated files are byte-identical to the copies shipped in `pack/`.

## 5. UI validation (in-app browser, built app at http://127.0.0.1:4173)

- App renders: header, 5-section navigation, hero stats (31 cases, 0/31 live
  results, 7 deliverable files).
- Test Cases view: all 31 rows listed, filters (9 categories, priorities,
  types) present, statuses "Pending live run".
- Coverage view: rubric matrix (9 categories, 31 unique IDs) and the automated
  self-audit (6/6 Verified).
- Deliverables view: all 7 raw files shown; the Test Plan is reported as
  116 lines / 9,258 characters (matches the harness output exactly).
- Export: "Download All 7" was instrumented (`URL.createObjectURL` and anchor
  `click` captured). All 7 files were exported with the correct filenames, and
  their SHA-256 hashes match the generated files on disk byte-for-byte:

| File | Bytes | SHA-256 (UI export == disk file) |
| :--- | ---: | :--- |
| 01_Test_Plan_and_Environment.md | 9,258 | `19221a6b90a170d7af1cec435d2c07de7c9c495458ce8f075a9b4cd6359b85db` |
| 02_Test_Cases_31.csv | 24,517 | `2b45e5750396e147244b60cbdb7e989642c13f05aa953c416dcd67fcbab75697` |
| 03_Scenario_Coverage_Matrix.md | 2,647 | `1c350b7d72bde49c491d89e24a11ee782b607ed3bfecbccda0e26268820dfb16` |
| 04_Bug_Report_Templates.md | 8,174 | `7b012fd3911d1220449c57e9e46c7eec3450703be0381e4e45d8897bbcd85454` |
| 05_Code0_Workflow_Reflections.md | 4,858 | `fed6744567befce67d437a12bee631adf1988e41def8a25843355d0288168a01` |
| 06_Live_Run_Runbook.md | 6,464 | `379f045700c11313de136a4acee1f7230f9a73fc2feac324a9bae7db1afe0bd6` |
| 07_Submission_Email_Draft.txt | 1,645 | `b905b91f22bc2967b6c036dea70d0c19a71d356e31e8878dcd98372317135fc2` |

- Console: 0 errors. localStorage persistence verified (`code0_qa_pack_state_v1`,
  35,759 bytes).
- Limitation: the WebView exposes no downloadable file paths to the agent, so
  download destinations could not be inspected; byte identity was proven via
  the captured blobs and SHA-256 instead. No screenshot files were persisted to
  disk by the WebView tool, so none are included.

## 6. Minor observations (no fix applied)

- Vite warns that `vite.config.ts` uses `__dirname`, unsupported by the future
  native config loader. The build still works; changing it could break older
  Vite versions, so it was left untouched.
- `npm install` warns that esbuild's postinstall script was blocked by npm's
  allowScripts policy. This did not affect lint, build, or runtime because Vite
  uses its own bundled esbuild.
- `/usr/bin/env` is missing on this Android platform, so `node_modules/.bin`
  shims (`#!/usr/bin/env node`) cannot execute. Local sh wrappers were used for
  `tsc` and `vite`; this is an environment limitation, not a generator defect.

## 7. Required Gemini API key

The app declares `GEMINI_API_KEY` in `.env.example`, but the validation workflow
does not require it: no code path used for generating the seven deliverables
calls the Gemini API. No key was requested, provided, or placed in source.
