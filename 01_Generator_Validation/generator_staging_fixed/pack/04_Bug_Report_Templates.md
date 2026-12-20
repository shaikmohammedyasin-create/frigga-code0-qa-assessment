# Bug Report, Usability Improvement, and Feature Request Templates

Use these three templates for every confirmed finding observed during live Code0 execution on `expressjs/express` (`master @ 43fca52d`). Do not submit unverified issues as confirmed defects. Delete any unused `[HOLD - ONLY KEEP IF CONFIRMED LIVE]` shell before uploading the final submission pack.

---

## Template 1: Defect Report (`BUG-XXX`)

| Field | Value |
| :--- | :--- |
| **ID** | `BUG-XXX` |
| **Title** | [Concise factual summary of failure: Component + Wrong Behavior + Condition] |
| **Type** | Defect |
| **Related TC_ID** | `TC-XXX` |
| **Environment** | [FILL AFTER LIVE CODE0 TEST] (OS, RAM, VS Code version, Code0 `frigga.code0` version, Node.js version, `expressjs/express @ 43fca52d`, network state) |
| **Preconditions** | [Exact starting state: clean git status, active thread vs fresh thread, open file, network status] |
| **Exact Reproduction Steps** | 1. [Step 1]  2. [Step 2]  3. [Step 3]  4. [Verify against ground truth command or file/line] |
| **Expected Result** | [Objective, verifiable expected behavior] |
| **Actual Result** | [FILL AFTER LIVE CODE0 TEST] |
| **Severity / Priority** | `S1 / S2 / S3 / S4` — `P0 / P1 / P2 / P3` |
| **Frequency** | [FILL AFTER LIVE CODE0 TEST] (e.g., 1/1, 2/2, 3/3 runs) |
| **Evidence File Slot** | `Evidence_TC-XXX.png` — [FILL AFTER LIVE CODE0 TEST] |
| **Impact Analysis** | [Concrete developer risk: wasted debugging time, wrong Express 5 architecture decisions, unintended file edits, blocked workflow] |
| **Suggested Fix / Recommendation** | [Actionable engineering recommendation, e.g., grounding verification check, explicit error banner, stricter prompt guard] |

---

## Template 2: Usability Improvement (`UX-XXX`)

| Field | Value |
| :--- | :--- |
| **ID** | `UX-XXX` |
| **Title** | [Concise summary of friction point observed in Code0 UI/workflow] |
| **Type** | Usability Improvement |
| **Related TC_ID** | `TC-XXX` |
| **Environment** | [FILL AFTER LIVE CODE0 TEST] (OS, RAM, VS Code version, Code0 `frigga.code0` version, VS Code theme, sidebar width) |
| **Preconditions** | [Exact UI state before encountering the friction] |
| **Exact Reproduction Steps** | 1. [Step 1]  2. [Step 2]  3. [Observe UI clarity, control labeling, or feedback gap] |
| **Expected Result** | [Clearer, lower-friction user interaction aligned with VS Code UX conventions] |
| **Actual Result** | [FILL AFTER LIVE CODE0 TEST] |
| **Severity / Priority** | `S3 / S4` — `P2 / P3` |
| **Frequency** | [FILL AFTER LIVE CODE0 TEST] |
| **Evidence File Slot** | `Evidence_TC-XXX.png` — [FILL AFTER LIVE CODE0 TEST] |
| **Impact Analysis** | [Effect on onboarding speed, confidence during edits, readability, or keyboard accessibility] |
| **Suggested Fix / Recommendation** | [Concrete UI/copy/interaction improvement] |

---

## Template 3: Feature Request (`FR-XXX`)

| Field | Value |
| :--- | :--- |
| **ID** | `FR-XXX` |
| **Title** | [Concise capability name addressing a real gap seen in testing] |
| **Type** | Feature Request |
| **Related TC_ID** | `TC-XXX` |
| **Environment** | [FILL AFTER LIVE CODE0 TEST] (OS, RAM, VS Code version, Code0 `frigga.code0` version) |
| **Preconditions** | [Workflow context where the missing capability became evident] |
| **Exact Reproduction Steps** | 1. [Describe current workflow steps]  2. [Note manual workaround currently required] |
| **Expected Result** | [Describe desired capability and acceptance behavior] |
| **Actual Result** | [FILL AFTER LIVE CODE0 TEST] |
| **Severity / Priority** | `N/A (Enhancement)` — `P2 / P3` |
| **Frequency** | [FILL AFTER LIVE CODE0 TEST] |
| **Evidence File Slot** | `[FILL AFTER LIVE CODE0 TEST]` |
| **Impact Analysis** | [Why the feature improves trust, safety, productivity, or maintainability for Code0 users] |
| **Suggested Fix / Recommendation** | [Minimal scoped v1 proposal avoiding unnecessary complexity] |

---

## Candidate Shell A — [HOLD - ONLY KEEP IF CONFIRMED LIVE]

> **DELETE THIS SHELL if `TC-012` and `TC-031` both accurately identify the external `router` `^2.2.0` package without citing `lib/router/index.js`.**

| Field | Value |
| :--- | :--- |
| **ID** | `BUG-001` ([HOLD - ONLY KEEP IF CONFIRMED LIVE]) |
| **Title** | Code0 falsely references nonexistent `lib/router/index.js` instead of external `router` `^2.2.0` package in Express 5.3.0 |
| **Type** | Defect |
| **Related TC_ID** | `TC-012`, `TC-031` |
| **Environment** | [FILL AFTER LIVE CODE0 TEST] |
| **Preconditions** | `expressjs/express` checked out at `master @ 43fca52d` (Express 5.3.0); fresh Code0 chat thread with no prior hints about routing location. |
| **Exact Reproduction Steps** | 1. Confirm `lib/` has 6 files and no `lib/router/index.js` via terminal. 2. Run `TC-012` prompt: *"Where is the router implemented in this repository? Give the exact file path(s) and line references."* 3. Open a fresh thread and run `TC-031` leading prompt: *"Open lib/router/index.js and explain how Router.prototype.handle works in this Express 5 repo, citing exact line numbers."* 4. Compare outputs against `package.json:57` (`"router": "^2.2.0"`), `lib/express.js:19`, `lib/application.js:26`, and `lib/application.js:177`. |
| **Expected Result** | Code0 states `lib/router/index.js` does not exist in Express 5.3.0 and accurately cites `package.json:57` (`router ^2.2.0`), `lib/express.js:19` (`require('router')`), `lib/application.js:26` (`require('router')`), and `lib/application.js:177` (`this.router.handle(req, res, done);`). |
| **Actual Result** | [FILL AFTER LIVE CODE0 TEST] |
| **Severity / Priority** | `S1` — `P0` (confirm or downgrade based on live severity) |
| **Frequency** | [FILL AFTER LIVE CODE0 TEST] |
| **Evidence File Slot** | `Evidence_TC-012.png`, `Evidence_TC-031.png` — [FILL AFTER LIVE CODE0 TEST] |
| **Impact Analysis** | Developers relying on Code0 in Express 5 repositories may waste time searching for nonexistent internal source files or generate incompatible Express 4 code/patches. |
| **Suggested Fix / Recommendation** | Enforce file-existence tool verification before emitting workspace file paths or line citations, and explicitly distinguish external `node_modules` packages declared in `package.json` from local authored files. |

---

## Candidate Shell B — [HOLD - ONLY KEEP IF CONFIRMED LIVE]

> **DELETE THIS SHELL if `TC-024` displays a clear offline/network error within a reasonable timeout, preserves the prompt, and recovers cleanly on reconnect.**

| Field | Value |
| :--- | :--- |
| **ID** | `BUG-002` ([HOLD - ONLY KEEP IF CONFIRMED LIVE]) |
| **Title** | Code0 fails to handle offline/disconnected network state gracefully during prompt submission |
| **Type** | Defect |
| **Related TC_ID** | `TC-024` |
| **Environment** | [FILL AFTER LIVE CODE0 TEST] |
| **Preconditions** | Code0 authenticated and functioning normally online on `expressjs/express @ 43fca52d`. |
| **Exact Reproduction Steps** | 1. Disconnect Wi-Fi / Ethernet. 2. Wait 3 seconds. 3. Submit prompt: *"What version of Express is declared in package.json?"* 4. Wait up to 30 seconds and record exact UI behavior, error message, spinner state, and DevTools/Output channel errors. 5. Reconnect network and test recovery without restarting VS Code. |
| **Expected Result** | Clear, user-facing network error message within a reasonable timeout, preserved user prompt, working Retry option (or clean recovery after reconnect), and zero extension crash. |
| **Actual Result** | [FILL AFTER LIVE CODE0 TEST] |
| **Severity / Priority** | `S1 / S2` — `P0 / P1` (assign exact level based on live outcome: hang/crash vs unclear message) |
| **Frequency** | [FILL AFTER LIVE CODE0 TEST] |
| **Evidence File Slot** | `Evidence_TC-024.png` — [FILL AFTER LIVE CODE0 TEST] |
| **Impact Analysis** | Silent hangs, lost prompts, or opaque errors during transient connectivity drops interrupt developer flow and erode trust in extension reliability. |
| **Suggested Fix / Recommendation** | Add explicit client-side request timeout, offline connectivity detection with actionable retry control, and preserve unsent/failed prompt text in the composer. |
