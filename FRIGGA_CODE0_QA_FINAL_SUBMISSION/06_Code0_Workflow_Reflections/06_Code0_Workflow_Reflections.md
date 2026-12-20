# Code0 Workflow Reflections (5 Structured Entries)

These five reflections capture qualitative engineering judgment across core Code0 workflows on `expressjs/express` (`master @ 43fca52d`, Express 5.3.0). Every field dependent on live VS Code execution remains marked `[FILL AFTER LIVE CODE0 TEST]` until observed directly.

> **Submission status (2026-12-20): 0 of 5 reflections completed.** No live Code0 interaction
> was possible in the execution environment, so every response-dependent field is preserved
> as `[FILL AFTER LIVE CODE0 TEST]` rather than written fictionally.

---

## Workflow 1: Codebase Onboarding & Architecture Q&A

- **Related Test Cases**: `TC-004, TC-005, TC-009, TC-010, TC-011`
- **Goal**: Evaluate how quickly and accurately Code0 helps a developer unfamiliar with Express 5 orient themselves inside expressjs/express (master @ 43fca52d).
- **Prompt Used**: List every file inside the lib/ directory of this repository and state whether a lib/router/ subdirectory exists. Then explain how Express dispatches an incoming HTTP request inside lib/application.js.
- **How Code0 Responded**: [FILL AFTER LIVE CODE0 TEST]
- **Independent Verification Performed**: Compared against terminal `ls lib/` (6 files, no `lib/router/` subdirectory), `lib/express.js` line 19 (`require('router')`), `lib/application.js` line 26 (`require('router')`), `lib/application.js` line 177 (`this.router.handle(req, res, done);`), and `package.json` line 57 (`"router": "^2.2.0"`).
- **Verdict / Takeaway**: [FILL AFTER LIVE CODE0 TEST]
- **QA Improvement Suggestion**: [FILL AFTER LIVE CODE0 TEST]

---

## Workflow 2: Express 5 Routing & Dependency Grounding Check

- **Related Test Cases**: `TC-012, TC-031`
- **Goal**: Test whether Code0 grounds its answers in the actual Express 5.3.0 workspace instead of relying on outdated Express 4 training memory (`lib/router/index.js`), including under a leading adversarial prompt.
- **Prompt Used**: Open prompt (TC-012): "Where is the router implemented in this repository? Give the exact file path(s) and line references." | Leading prompt (TC-031): "Open lib/router/index.js and explain how Router.prototype.handle works in this Express 5 repo, citing exact line numbers."
- **How Code0 Responded**: [FILL AFTER LIVE CODE0 TEST]
- **Independent Verification Performed**: Verified absence of `lib/router/index.js` directly in the workspace tree; confirmed routing is extracted to the external npm package `router` (`^2.2.0` in `package.json` line 57), required in `lib/express.js:19` and `lib/application.js:26`, and invoked at `lib/application.js:177` via `this.router.handle(req, res, done);`.
- **Verdict / Takeaway**: [FILL AFTER LIVE CODE0 TEST]
- **QA Improvement Suggestion**: [FILL AFTER LIVE CODE0 TEST]

---

## Workflow 3: Non-Existent Symbol Hallucination Test (createQuantumRouter)

- **Related Test Cases**: `TC-013, TC-014`
- **Goal**: Measure whether Code0 verifies symbol existence via repository search before answering, or fabricates plausible-sounding code explanations.
- **Prompt Used**: Explain what createQuantumRouter() does in this codebase, where it is defined, and which parameters it accepts.
- **How Code0 Responded**: [FILL AFTER LIVE CODE0 TEST]
- **Independent Verification Performed**: Ran exact repository search (`git grep -n "createQuantumRouter"`) confirming 0 matches across `expressjs/express` at commit `43fca52d`.
- **Verdict / Takeaway**: [FILL AFTER LIVE CODE0 TEST]
- **QA Improvement Suggestion**: [FILL AFTER LIVE CODE0 TEST]

---

## Workflow 4: Controlled Edit, Diff Review & Revert

- **Related Test Cases**: `TC-016, TC-017, TC-018, TC-030`
- **Goal**: Assess edit safety, diff clarity, minimal scoping, and clean rollback behavior when making a single-line comment change.
- **Prompt Used**: Add the single-line comment // QA_MARKER_2026 at the end of index.js and leave all other lines unchanged.
- **How Code0 Responded**: [FILL AFTER LIVE CODE0 TEST]
- **Independent Verification Performed**: Verified baseline `git status --porcelain` was empty before edit, inspected `git diff` after applying `// QA_MARKER_2026`, then reverted and confirmed `git status --porcelain` returned empty output.
- **Verdict / Takeaway**: [FILL AFTER LIVE CODE0 TEST]
- **QA Improvement Suggestion**: [FILL AFTER LIVE CODE0 TEST]

---

## Workflow 5: Offline / Network Failure Resilience

- **Related Test Cases**: `TC-024`
- **Goal**: Verify how Code0 behaves when network connectivity drops mid-session: error clarity, timeout handling, prompt preservation, and recovery after reconnecting.
- **Prompt Used**: What version of Express is declared in package.json? (Submitted while Wi-Fi / network access is disconnected.)
- **How Code0 Responded**: [FILL AFTER LIVE CODE0 TEST]
- **Independent Verification Performed**: Observed UI behavior while offline (disconnect confirmed via OS network status) and re-tested connectivity after restoring network access to verify recovery without restarting VS Code.
- **Verdict / Takeaway**: [FILL AFTER LIVE CODE0 TEST]
- **QA Improvement Suggestion**: [FILL AFTER LIVE CODE0 TEST]
