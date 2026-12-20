# Scenario Coverage Matrix — Code0 QA Assessment

Status as of 2026-12-20 (after the supplied-screenshot update): **4 PASS, 5 BLOCKED,
22 NOT RUN**. Code0 answered locally via local file/shell tools (TC-003, TC-004,
TC-009, TC-013 PASS), but its native repository index is unavailable (no
organisation), so index-dependent criteria are BLOCKED; the rest were not run.

## Evaluation Rubric Mapping

| Evaluation Area (Weight) | Test Category | Mapped TC_IDs | Count | Coverage Type | Live Run Status |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Code0 workflow coverage (15%) | Installation, Activation & Auth | TC-001, TC-002, TC-003, TC-004 | 4 | Functional | PASS: 2, BLOCKED: 2 |
| Code0 workflow coverage (15%) | Repository Indexing & Context Handling | TC-005, TC-006, TC-007, TC-008 | 4 | Functional | BLOCKED: 1, NOT RUN: 3 |
| Analytical skills (15%) | Code Explanation & Multi-File Reasoning | TC-009, TC-010, TC-011 | 3 | Functional | PASS: 1, BLOCKED: 1, NOT RUN: 1 |
| Bug ID & significance (25%) | Hallucination & Grounding Traps | TC-012, TC-013, TC-014, TC-031 | 4 | Hallucination | PASS: 1, BLOCKED: 1, NOT RUN: 2 |
| Code0 workflow coverage (15%) | Code Generation, Inline Edits & Safety | TC-015, TC-016, TC-017, TC-018 | 4 | Functional | NOT RUN (0/4) |
| Bug ID & significance (25%) | Error Handling, Edge Prompts & Security | TC-019, TC-020, TC-021, TC-022 | 4 | Negative | NOT RUN (0/4) |
| Test case quality & coverage (20%) | Resilience, Performance & Persistence | TC-023, TC-024, TC-025, TC-026 | 4 | Resilience | NOT RUN (0/4) |
| Documentation quality (10%) | Usability, UI Clarity & Accessibility | TC-027, TC-028, TC-029 | 3 | UX | NOT RUN (0/3) |
| Reproduction steps & evidence (15%) | Live Edit & Revert Verification | TC-030 | 1 | Functional | NOT RUN (0/1) |
| **Total Coverage Summary** | **9 Categories (0 Orphans)** | **TC-001 through TC-031 (31 unique)** | **31** | **Functional / Negative / Hallucination / Resilience / UX** | **PASS: 4, BLOCKED: 5, NOT RUN: 22** |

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

## Grounding-Trap Results (screenshots, 2026-12-20)

- TC-013 (`createQuantumRouter()`): **PASS** — Code0 reported 0 matches via local grep; verified true.
- TC-012 (open routing trap): **BLOCKED** — core facts correct via local tools, but required require citations (:19/:26) absent from the evidenced answer and native index unavailable.
- TC-014 / TC-031: NOT RUN (exact prompts not submitted).

## Grounding-Trap Readiness (test data verified)

The expected answers for the Express 5 traps were independently confirmed
against the real repository at commit `43fca52d` (see
`05_Evidence_Screenshots_and_Recordings/terminal/groundtruth_check.txt`):
`lib/` has 6 files and no `lib/router/`, `router` is `^2.2.0` at
`package.json:57`, it is required at `lib/express.js:19` and
`lib/application.js:26`, invoked at `lib/application.js:177`, and both
`createQuantumRouter` and `enableQuantumCache` return 0 matches.

The trap test data is trustworthy and TC-013 is now measured; the remaining
traps require the exact fresh-thread prompts.
