# Scenario Coverage Matrix — Code0 QA Assessment

## Evaluation Rubric Mapping

This matrix maps every Frigga Cloud Labs evaluation area and QA test category directly to unique test case IDs (`TC-001` through `TC-031`).

| Evaluation Area (Weight) | Test Category | Mapped TC_IDs | Count | Coverage Type | Live Run Status |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Code0 workflow coverage (15%) | Installation, Activation & Auth | TC-001, TC-002, TC-003, TC-004 | 4 | Functional | [FILL AFTER LIVE CODE0 TEST] |
| Code0 workflow coverage (15%) | Repository Indexing & Context Handling | TC-005, TC-006, TC-007, TC-008 | 4 | Functional | [FILL AFTER LIVE CODE0 TEST] |
| Analytical skills (15%) | Code Explanation & Multi-File Reasoning | TC-009, TC-010, TC-011 | 3 | Functional | [FILL AFTER LIVE CODE0 TEST] |
| Bug ID & significance (25%) | Hallucination & Grounding Traps | TC-012, TC-013, TC-014, TC-031 | 4 | Hallucination | [FILL AFTER LIVE CODE0 TEST] |
| Code0 workflow coverage (15%) | Code Generation, Inline Edits & Safety | TC-015, TC-016, TC-017, TC-018 | 4 | Functional | [FILL AFTER LIVE CODE0 TEST] |
| Bug ID & significance (25%) | Error Handling, Edge Prompts & Security | TC-019, TC-020, TC-021, TC-022 | 4 | Negative | [FILL AFTER LIVE CODE0 TEST] |
| Test case quality & coverage (20%) | Resilience, Performance & Persistence | TC-023, TC-024, TC-025, TC-026 | 4 | Resilience | [FILL AFTER LIVE CODE0 TEST] |
| Documentation quality (10%) | Usability, UI Clarity & Accessibility | TC-027, TC-028, TC-029 | 3 | UX | [FILL AFTER LIVE CODE0 TEST] |
| Reproduction steps & evidence (15%) | Live Edit & Revert Verification | TC-030 | 1 | Functional | [FILL AFTER LIVE CODE0 TEST] |
| **Total Coverage Summary** | **9 Categories (0 Orphans)** | **TC-001 through TC-031 (31 unique)** | **31** | **Functional / Negative / Hallucination / Resilience / UX** | **[FILL AFTER LIVE CODE0 TEST]** |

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
