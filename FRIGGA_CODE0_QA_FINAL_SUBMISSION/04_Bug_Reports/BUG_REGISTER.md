# Bug Report Register

Date: 2026-12-20
Tool under test: Code0 VS Code extension (`frigga.code0` v2.3.5)
Repository under test: `expressjs/express` @ `43fca52d`

## 1. Confirmed Code0 defects

**None. Zero confirmed defects.**

Code0 2.3.5 was installed and activated in a VS Code Server on this device, but
no authenticated Code0 prompt/response interaction was possible, so no Code0
behavior was observed, reproduced, or confirmed. Reporting zero is the honest
result; no defect was manufactured.

## 2. Usability improvements (Code0)

None confirmed (no live UI observed).

## 3. Feature requests (Code0)

None confirmed (no live workflow observed).

## 4. Unconfirmed candidate shells from the supplied templates (NOT findings)

The supplied `04_Bug_Report_Templates.md` contains two conditional shells that
must only be kept if confirmed live. Neither was confirmed:

| Shell | Candidate title | Related TCs | State |
| :--- | :--- | :--- | :--- |
| BUG-001 (hold) | Code0 falsely references nonexistent `lib/router/index.js` instead of external `router` package | TC-012, TC-031 | **UNCONFIRMED** — no Code0 response exists |
| BUG-002 (hold) | Code0 fails to handle offline/disconnected network state gracefully | TC-024 | **UNCONFIRMED** — no Code0 session exists |

These are hypotheses for the live run, not defects. They are excluded from the
submission's defect count and must be deleted if the live run disproves them.

## 5. Defects found outside Code0 (documentation generator)

One real defect was found and fixed in the staging copy of the supplied
generator (recorded separately, not attributed to Code0):

**GEN-BUG-001** — `package.json` pinned `esbuild ^0.25.0` while `vite@8.4.4`
requires peerOptional `esbuild ^0.27.0 || ^0.28.0`, so `npm install` failed
with ERESOLVE. Fixed in staging to `^0.28.0`; install, lint and build then
passed. Full record: workspace `01_Generator_Validation/GENERATOR_VALIDATION_REPORT.md`.

## 6. Summary

| Type | Count |
| :--- | :---: |
| Confirmed Code0 defects | 0 |
| Confirmed Code0 usability improvements | 0 |
| Confirmed Code0 feature requests | 0 |
| Unconfirmed candidate shells (excluded) | 2 |
| Generator defects fixed in staging | 1 |
