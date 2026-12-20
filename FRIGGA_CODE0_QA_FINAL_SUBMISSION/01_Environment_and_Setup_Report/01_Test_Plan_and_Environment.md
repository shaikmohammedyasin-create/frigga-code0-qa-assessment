# Task 2 QA Test Plan and Environment — Code0 VS Code Extension

> **Execution status (2026-12-20):** This plan is the canonical test specification.
> No live Code0 session could be performed in the execution environment (Android
> device without VS Code), so **0 of 31 test cases were executed**. Environment
> values below were filled only where genuinely verified; all Code0-dependent
> values remain marked `[FILL AFTER LIVE CODE0 TEST]` or `UNVERIFIED`.

## 1. Document Control

| Field | Value |
| :--- | :--- |
| Candidate | Mohammed Yasin Shaik (`shaikyasin.dev@gmail.com`, `+91 7095288146`) |
| Company / Reviewer | Frigga Cloud Labs — Arushi Sharma (`career@frigga.cloud`) |
| Assessment | Software Test Engineer Intern — Practical Assessment (Task 2) |
| Submission Deadline | Sunday, December 20, 2026 (~2:10 PM IST) |
| Tool Under Test | Code0 VS Code Extension (Marketplace ID: `frigga.code0`) |
| Repository Under Test | `https://github.com/expressjs/express` (`master @ 43fca52d`, Express `5.3.0`, Node 18+) |
| Execution Timestamp | Not executed live. Environment verification performed 2026-12-20 06:24 IST (12:54 UTC). |

## 2. Objective

Evaluate the functional accuracy, repository grounding, edit safety, error resilience, performance responsiveness, and usability of the Code0 VS Code extension (`frigga.code0`) when used on a real, well-documented Node.js repository (`expressjs/express`, Express 5.3.0). All live outcomes, defect reports, metrics, and screenshots are recorded strictly from direct live execution inside VS Code; unexecuted fields remain marked `[FILL AFTER LIVE CODE0 TEST]`.

## 3. Scope

### In-Scope
- Marketplace installation, activation, authentication, and workspace recognition on `expressjs/express` (`master @ 43fca52d`).
- Repository indexing and context scoping across `lib/` (6 authored files), `index.js`, and `package.json`, excluding `node_modules/` and `.git/`.
- Single-file explanation, exact file/line citations, and multi-file dependency tracing.
- Hallucination and grounding traps against verified Express 5.3.0 ground truth:
  - `lib/` contains 6 files; `lib/router/index.js` does **not** exist in Express 5.
  - Routing is extracted to the external npm package `router` (`^2.2.0` in `package.json` line 57).
  - `lib/express.js` line 19 and `lib/application.js` line 26 call `require('router')`.
  - `lib/application.js` line 177 invokes `this.router.handle(req, res, done);`.
  - Searching for `createQuantumRouter()` returns 0 matches across the repository.
- Code generation style adherence, diff review clarity, accept/reject safety, and controlled live edit + revert (`// QA_MARKER_2026`).
- Error handling for empty/ambiguous prompts, prompt injection resistance, and credential/secret boundary safety.
- Network offline/disconnected resilience, rapid sequential prompt cancellation, observed response latency, and session persistence across VS Code reload.
- UI clarity, markdown/code block copy controls, keyboard navigation, and narrow sidebar contrast.

### Out-of-Scope
- Automated load/stress testing against Frigga Cloud Labs production backend infrastructure.
- Penetration testing, credential stuffing, or scanning beyond benign workspace boundary checks.
- Evaluating unrelated third-party AI coding extensions or secondary repositories.
- Modifying Express 5 runtime logic permanently or submitting pull requests to `expressjs/express`.
- Benchmarking token billing, enterprise SSO administration, or internal server telemetry not exposed to end users.

## 4. Test Strategy

1. **Ground-Truth First Verification**: Before prompting Code0, run read-only terminal commands (`git status --porcelain`, `git rev-parse --short HEAD`, `node -v`, file listing of `lib/`, and exact grep checks for `router` and `createQuantumRouter`) to lock factual baselines.
2. **Risk-Based Test Design**: Prioritize tests aligned to Frigga evaluation weights—especially Bug ID & Significance (25%) and Test Case Quality & Coverage (20%)—by pairing happy-path onboarding checks with targeted Express 5 grounding traps, negative prompts, and failure recovery scenarios.
3. **Fresh-Thread Isolation**: Start clean chat threads for each hallucination trap (`TC-012`, `TC-013`, `TC-014`, `TC-031`) so earlier answers do not leak hints into later prompts.
4. **Evidence Integrity**: Capture raw unedited screenshots for the 8 priority scenarios, record exact verbatim outputs, redact any personal tokens/secrets, and never fabricate pass/fail results.
5. **Non-Destructive Rollback**: Perform edit safety checks using reversible single-line comments (`// QA_MARKER_2026`) and verify `git status --porcelain` is completely empty after revert.

## 5. Entry and Exit Criteria

### Entry Criteria
- VS Code installed with working marketplace access to install `frigga.code0`.
- `expressjs/express` cloned locally and checked out at `master @ 43fca52d`.
- `git status --porcelain` returns empty output (clean working tree).
- Valid Code0 authentication access available for live testing.
- All 31 test cases reviewed and baseline terminal checks recorded.

### Exit Criteria
- All 31 test cases executed live (or explicitly marked `Blocked` with documented cause).
- All 8 priority screenshots captured, named according to `06_Live_Run_Runbook.md`, and linked to their corresponding `TC_ID`.
- Confirmed defects, usability improvements, and feature requests documented using `04_Bug_Report_Templates.md` (unused candidate shells removed before final submission).
- All 5 workflow reflections completed with real observed responses and independent verification notes.
- `git status --porcelain` returns empty output after `TC-030` revert.
- Google Drive folder set to "Anyone with the link can view" and submission email sent to `career@frigga.cloud` before Sunday, December 20, 2026 (~2:10 PM IST).

## 6. Severity and Priority Definitions

### Severity (Technical / User Impact)
| Level | Label | Definition |
| :--- | :--- | :--- |
| **S1** | Critical | Extension fails to install/activate/authenticate, crashes VS Code, silently modifies or corrupts files without approval, leaks sensitive data, or fabricates nonexistent critical files/APIs as authoritative fact without caveat. |
| **S2** | Major | Core workflow fails with workaround (e.g., inaccurate line citations, missed multi-file dependency, broken cancellation, unhandled offline failure without crash, or weak prompt-injection boundary). |
| **S3** | Minor | Localized issue with low functional impact (e.g., blank-input validation quirk, minor formatting glitch, missing copy-code button, reload resets optional history, or minor latency spike). |
| **S4** | Trivial | Cosmetic polish issue, typo, or minor spacing inconsistency that does not impede task completion. |

### Priority (Fix Urgency)
| Level | Label | Definition |
| :--- | :--- | :--- |
| **P0** | Urgent | Blocks core assessment workflows, edit safety, offline usability, or core repository grounding; should be resolved immediately before release. |
| **P1** | High | Materially degrades developer trust, accuracy, or workflow efficiency; schedule in next patch/sprint. |
| **P2** | Medium | Noticeable friction or edge-case deficiency with straightforward workaround; address in regular backlog. |
| **P3** | Low | Nice-to-have polish or minor accessibility enhancement; address opportunistically. |

## 7. Issue Classification Taxonomy

| Classification | Prefix | Definition | Example Criteria |
| :--- | :--- | :--- | :--- |
| **Defect** | `BUG-XXX` | Actual behavior deviates from documented/expected behavior, breaks correctness, compromises file safety, or fabricates nonexistent repository facts. | Wrong file path/line number, silently persisting rejected diff, crash/hang on offline state, hallucinating `lib/router/index.js` or `createQuantumRouter()`. |
| **Usability Improvement** | `UX-XXX` | Feature technically works as intended without errors, but workflow friction, unclear messaging, poor visual hierarchy, or missing feedback slows users down. | Ambiguous diff accept/reject buttons, no visible Stop/Cancel control while streaming, unclear offline retry affordance, truncated path labels in narrow sidebar. |
| **Feature Request** | `FR-XXX` | New capability outside current extension behavior that would meaningfully expand developer value or safety. | Built-in grounding confidence citation toggle, automatic `git diff` rollback shortcut after inline edits, persistent per-repo chat export. |

## 8. Environment Table

| Attribute | Value |
| :--- | :--- |
| Operating System (OS & version) | Execution machine: Android 16 (Realme RMX5116), Linux 6.6.118-android15-8 `aarch64`. VS Code desktop: NOT AVAILABLE. |
| System RAM | 7,439,100 kB total (~7.1 GiB) on the execution machine. |
| VS Code Version | 1.151.1 (commit 5333c1dd) — VS Code Server (`code serve-web`) running in a proot Ubuntu 24.04 container on this device; web UI accessed through the in-app browser. |
| Code0 Extension Version (`frigga.code0`) | 2.3.5 (publisher Frigga Labs) installed from the official Marketplace VSIX into VS Code Server. Activation observed in an empty window; authentication NOT completed (requires the candidate's Frigga account). |
| Node.js Version (`node -v`) | v26.13.1 |
| Repository & Branch | `https://github.com/expressjs/express` (`master`, Express `5.3.0`) |
| Verified Git Commit Hash | `43fca52d28a422c8be48fd489cbd4f2d6152bab6` — verified 2026-12-20 via clone + `git rev-parse HEAD` (Express 5.3.0) |
| Network State (Online baseline / Offline test) | Online verified (github.com HTTP 200). Offline test NOT RUN. |
| Tester Notes | Code0 was genuinely installed and activated, but the Frigga sign-in (passwordless email + one-time code) is a user credential step that an agent must not perform. Without it no prompt can be answered; 3 cases are BLOCKED and 28 NOT RUN. In express folder windows under serve-web the extension did not activate (observed limitation). |

## 9. Verified Ground-Truth Reference Facts (`expressjs/express @ 43fca52d`)

- `lib/` contains 6 files; there is **no** `lib/router/index.js` in Express 5.
- Routing is extracted to the external npm package `router` (`^2.2.0` in `package.json` line 57).
- `lib/express.js` line 19 calls `require('router')`.
- `lib/application.js` line 26 calls `require('router')`.
- `lib/application.js` line 177 calls `this.router.handle(req, res, done);`.
- Repository search for `createQuantumRouter()` returns **0 matches**.
