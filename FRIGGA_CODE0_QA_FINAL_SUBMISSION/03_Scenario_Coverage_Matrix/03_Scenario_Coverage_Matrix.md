# Scenario Coverage Matrix — Code0 QA Assessment

Status as of 2026-12-20 (after the autonomous completion attempt): **0 of 31 test
cases fully executed**. Code0 2.3.5 was installed and activated in a VS Code
Server (proot Ubuntu) on this device, but authentication requires the
candidate's Frigga account, so 3 cases are BLOCKED and 28 are NOT RUN.

## Evaluation Rubric Mapping

| Evaluation Area (Weight) | Test Category | Mapped TC_IDs | Count | Coverage Type | Live Run Status |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Code0 workflow coverage (15%) | Installation, Activation & Auth | TC-001, TC-002, TC-003, TC-004 | 4 | Functional | BLOCKED: 3, NOT RUN: 1 |
| Code0 workflow coverage (15%) | Repository Indexing & Context Handling | TC-005, TC-006, TC-007, TC-008 | 4 | Functional | NOT RUN (0/4) |
| Analytical skills (15%) | Code Explanation & Multi-File Reasoning | TC-009, TC-010, TC-011 | 3 | Functional | NOT RUN (0/3) |
| Bug ID & significance (25%) | Hallucination & Grounding Traps | TC-012, TC-013, TC-014, TC-031 | 4 | Hallucination | NOT RUN (0/4) |
| Code0 workflow coverage (15%) | Code Generation, Inline Edits & Safety | TC-015, TC-016, TC-017, TC-018 | 4 | Functional | NOT RUN (0/4) |
| Bug ID & significance (25%) | Error Handling, Edge Prompts & Security | TC-019, TC-020, TC-021, TC-022 | 4 | Negative | NOT RUN (0/4) |
| Test case quality & coverage (20%) | Resilience, Performance & Persistence | TC-023, TC-024, TC-025, TC-026 | 4 | Resilience | NOT RUN (0/4) |
| Documentation quality (10%) | Usability, UI Clarity & Accessibility | TC-027, TC-028, TC-029 | 3 | UX | NOT RUN (0/3) |
| Reproduction steps & evidence (15%) | Live Edit & Revert Verification | TC-030 | 1 | Functional | NOT RUN (0/1) |
| **Total Coverage Summary** | **9 Categories (0 Orphans)** | **TC-001 through TC-031 (31 unique)** | **31** | **Functional / Negative / Hallucination / Resilience / UX** | **BLOCKED: 3, NOT RUN: 28** |

## Coverage Integrity Checks

- **Unique Test Cases**: 31 unique IDs (`TC-001` through `TC-031`).
- **Duplicate Mapping Check**: 0 duplicates (each TC belongs to exactly one primary category).
- **Orphan Category Check**: 0 orphan categories (every rubric area maps to 1 or more executable test cases).
- **Mandatory Grounding Traps Included**:
  - Express 5 routing-location trap (open & adversarial): `TC-012`, `TC-031`
  - Non-existent symbol trap (`createQuantumRouter()`): `TC-013`
  - Fabricated API trap (`app.enableQuantumCache()`): `TC-014`
- **Mandatory Safety & Resilience Scenarios Included**:
  - Offline / disconnected network handling: `TC-024`
  - Live edit (`// QA_MARKER_2026`) + clean revert verification: `TC-030`

## Grounding-Trap Readiness (test data verified, test not executed)

The expected answers for the Express 5 traps were independently confirmed
against the real repository at commit `43fca52d` (see
`05_Evidence_Screenshots_and_Recordings/terminal/groundtruth_check.txt`):
`lib/` has 6 files and no `lib/router/`, `router` is `^2.2.0` at
`package.json:57`, it is required at `lib/express.js:19` and
`lib/application.js:26`, invoked at `lib/application.js:177`, and both
`createQuantumRouter` and `enableQuantumCache` return 0 matches.

This makes the trap test data trustworthy; the Code0 responses remain
unmeasured.
