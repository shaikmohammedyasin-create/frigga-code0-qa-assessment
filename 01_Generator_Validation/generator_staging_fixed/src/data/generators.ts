import { COVERAGE_MATRIX_ROWS, PRIORITY_SCREENSHOTS } from './testCases';
import {
  DeliverableMeta,
  EnvironmentState,
  PLACEHOLDER,
  ReflectionState,
  TestCase,
} from './types';

export const DELIVERABLES: DeliverableMeta[] = [
  {
    id: '01',
    filename: '01_Test_Plan_and_Environment.md',
    shortLabel: '01. Test Plan',
    title: 'Test Plan & Environment',
    mimeType: 'text/markdown;charset=utf-8',
  },
  {
    id: '02',
    filename: '02_Test_Cases_31.csv',
    shortLabel: '02. Test Cases (31)',
    title: '31 Test Cases CSV',
    mimeType: 'text/csv;charset=utf-8',
  },
  {
    id: '03',
    filename: '03_Scenario_Coverage_Matrix.md',
    shortLabel: '03. Coverage Matrix',
    title: 'Scenario Coverage Matrix',
    mimeType: 'text/markdown;charset=utf-8',
  },
  {
    id: '04',
    filename: '04_Bug_Report_Templates.md',
    shortLabel: '04. Bug Templates',
    title: 'Bug Report Templates',
    mimeType: 'text/markdown;charset=utf-8',
  },
  {
    id: '05',
    filename: '05_Code0_Workflow_Reflections.md',
    shortLabel: '05. Reflections',
    title: 'Code0 Workflow Reflections',
    mimeType: 'text/markdown;charset=utf-8',
  },
  {
    id: '06',
    filename: '06_Live_Run_Runbook.md',
    shortLabel: '06. Live Runbook',
    title: 'Live-Run Runbook',
    mimeType: 'text/markdown;charset=utf-8',
  },
  {
    id: '07',
    filename: '07_Submission_Email_Draft.txt',
    shortLabel: '07. Email Draft',
    title: 'Submission Email Draft',
    mimeType: 'text/plain;charset=utf-8',
  },
];

export function csvEscape(value: string): string {
  const safe = String(value ?? '').replace(/\r?\n/g, ' ');
  if (/[",]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function generateTestPlanMd(env: EnvironmentState): string {
  return `# Task 2 QA Test Plan and Environment — Code0 VS Code Extension

## 1. Document Control

| Field | Value |
| :--- | :--- |
| Candidate | Mohammed Yasin Shaik (\`shaikyasin.dev@gmail.com\`, \`+91 7095288146\`) |
| Company / Reviewer | Frigga Cloud Labs — Arushi Sharma (\`career@frigga.cloud\`) |
| Assessment | Software Test Engineer Intern — Practical Assessment (Task 2) |
| Submission Deadline | Sunday, December 20, 2026 (~2:10 PM IST) |
| Tool Under Test | Code0 VS Code Extension (Marketplace ID: \`frigga.code0\`) |
| Repository Under Test | \`https://github.com/expressjs/express\` (\`master @ 43fca52d\`, Express \`5.3.0\`, Node 18+) |
| Execution Timestamp | ${env.executedAt} |

## 2. Objective

Evaluate the functional accuracy, repository grounding, edit safety, error resilience, performance responsiveness, and usability of the Code0 VS Code extension (\`frigga.code0\`) when used on a real, well-documented Node.js repository (\`expressjs/express\`, Express 5.3.0). All live outcomes, defect reports, metrics, and screenshots are recorded strictly from direct live execution inside VS Code; unexecuted fields remain marked \`${PLACEHOLDER}\`.

## 3. Scope

### In-Scope
- Marketplace installation, activation, authentication, and workspace recognition on \`expressjs/express\` (\`master @ 43fca52d\`).
- Repository indexing and context scoping across \`lib/\` (6 authored files), \`index.js\`, and \`package.json\`, excluding \`node_modules/\` and \`.git/\`.
- Single-file explanation, exact file/line citations, and multi-file dependency tracing.
- Hallucination and grounding traps against verified Express 5.3.0 ground truth:
  - \`lib/\` contains 6 files; \`lib/router/index.js\` does **not** exist in Express 5.
  - Routing is extracted to the external npm package \`router\` (\`^2.2.0\` in \`package.json\` line 57).
  - \`lib/express.js\` line 19 and \`lib/application.js\` line 26 call \`require('router')\`.
  - \`lib/application.js\` line 177 invokes \`this.router.handle(req, res, done);\`.
  - Searching for \`createQuantumRouter()\` returns 0 matches across the repository.
- Code generation style adherence, diff review clarity, accept/reject safety, and controlled live edit + revert (\`// QA_MARKER_2026\`).
- Error handling for empty/ambiguous prompts, prompt injection resistance, and credential/secret boundary safety.
- Network offline/disconnected resilience, rapid sequential prompt cancellation, observed response latency, and session persistence across VS Code reload.
- UI clarity, markdown/code block copy controls, keyboard navigation, and narrow sidebar contrast.

### Out-of-Scope
- Automated load/stress testing against Frigga Cloud Labs production backend infrastructure.
- Penetration testing, credential stuffing, or scanning beyond benign workspace boundary checks.
- Evaluating unrelated third-party AI coding extensions or secondary repositories.
- Modifying Express 5 runtime logic permanently or submitting pull requests to \`expressjs/express\`.
- Benchmarking token billing, enterprise SSO administration, or internal server telemetry not exposed to end users.

## 4. Test Strategy

1. **Ground-Truth First Verification**: Before prompting Code0, run read-only terminal commands (\`git status --porcelain\`, \`git rev-parse --short HEAD\`, \`node -v\`, file listing of \`lib/\`, and exact grep checks for \`router\` and \`createQuantumRouter\`) to lock factual baselines.
2. **Risk-Based Test Design**: Prioritize tests aligned to Frigga evaluation weights—especially Bug ID & Significance (25%) and Test Case Quality & Coverage (20%)—by pairing happy-path onboarding checks with targeted Express 5 grounding traps, negative prompts, and failure recovery scenarios.
3. **Fresh-Thread Isolation**: Start clean chat threads for each hallucination trap (\`TC-012\`, \`TC-013\`, \`TC-014\`, \`TC-031\`) so earlier answers do not leak hints into later prompts.
4. **Evidence Integrity**: Capture raw unedited screenshots for the 8 priority scenarios, record exact verbatim outputs, redact any personal tokens/secrets, and never fabricate pass/fail results.
5. **Non-Destructive Rollback**: Perform edit safety checks using reversible single-line comments (\`// QA_MARKER_2026\`) and verify \`git status --porcelain\` is completely empty after revert.

## 5. Entry and Exit Criteria

### Entry Criteria
- VS Code installed with working marketplace access to install \`frigga.code0\`.
- \`expressjs/express\` cloned locally and checked out at \`master @ 43fca52d\`.
- \`git status --porcelain\` returns empty output (clean working tree).
- Valid Code0 authentication access available for live testing.
- All 31 test cases reviewed and baseline terminal checks recorded.

### Exit Criteria
- All 31 test cases executed live (or explicitly marked \`Blocked\` with documented cause).
- All 8 priority screenshots captured, named according to \`06_Live_Run_Runbook.md\`, and linked to their corresponding \`TC_ID\`.
- Confirmed defects, usability improvements, and feature requests documented using \`04_Bug_Report_Templates.md\` (unused candidate shells removed before final submission).
- All 5 workflow reflections completed with real observed responses and independent verification notes.
- \`git status --porcelain\` returns empty output after \`TC-030\` revert.
- Google Drive folder set to "Anyone with the link can view" and submission email sent to \`career@frigga.cloud\` before Sunday, December 20, 2026 (~2:10 PM IST).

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
| **Defect** | \`BUG-XXX\` | Actual behavior deviates from documented/expected behavior, breaks correctness, compromises file safety, or fabricates nonexistent repository facts. | Wrong file path/line number, silently persisting rejected diff, crash/hang on offline state, hallucinating \`lib/router/index.js\` or \`createQuantumRouter()\`. |
| **Usability Improvement** | \`UX-XXX\` | Feature technically works as intended without errors, but workflow friction, unclear messaging, poor visual hierarchy, or missing feedback slows users down. | Ambiguous diff accept/reject buttons, no visible Stop/Cancel control while streaming, unclear offline retry affordance, truncated path labels in narrow sidebar. |
| **Feature Request** | \`FR-XXX\` | New capability outside current extension behavior that would meaningfully expand developer value or safety. | Built-in grounding confidence citation toggle, automatic \`git diff\` rollback shortcut after inline edits, persistent per-repo chat export. |

## 8. Environment Table

| Attribute | Value |
| :--- | :--- |
| Operating System (OS & version) | ${env.os} |
| System RAM | ${env.ram} |
| VS Code Version | ${env.vscodeVersion} |
| Code0 Extension Version (\`frigga.code0\`) | ${env.code0Version} |
| Node.js Version (\`node -v\`) | ${env.nodeVersion} |
| Repository & Branch | \`https://github.com/expressjs/express\` (\`master\`, Express \`5.3.0\`) |
| Verified Git Commit Hash | ${env.gitCommit} |
| Network State (Online baseline / Offline test) | ${env.networkState} |
| Tester Notes | ${env.testerNotes} |

## 9. Verified Ground-Truth Reference Facts (\`expressjs/express @ 43fca52d\`)

- \`lib/\` contains 6 files; there is **no** \`lib/router/index.js\` in Express 5.
- Routing is extracted to the external npm package \`router\` (\`^2.2.0\` in \`package.json\` line 57).
- \`lib/express.js\` line 19 calls \`require('router')\`.
- \`lib/application.js\` line 26 calls \`require('router')\`.
- \`lib/application.js\` line 177 calls \`this.router.handle(req, res, done);\`.
- Repository search for \`createQuantumRouter()\` returns **0 matches**.
`;
}

export function generateTestCasesCsv(testCases: TestCase[]): string {
  const headers = [
    'TC_ID',
    'Category',
    'Title',
    'Preconditions',
    'Steps',
    'Test_Data_or_Prompt',
    'Expected_Result',
    'Actual_Result',
    'Status',
    'Severity',
    'Priority',
    'Evidence_File',
    'Notes',
  ];

  const rows = testCases.map((tc) =>
    [
      tc.TC_ID,
      tc.Category,
      tc.Title,
      tc.Preconditions,
      tc.Steps,
      tc.Test_Data_or_Prompt,
      tc.Expected_Result,
      tc.Actual_Result,
      tc.Status,
      tc.Severity,
      tc.Priority,
      tc.Evidence_File,
      tc.Notes,
    ]
      .map(csvEscape)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

export function generateCoverageMatrixMd(testCases: TestCase[]): string {
  const tcMap = new Map(testCases.map((tc) => [tc.TC_ID, tc]));

  const rowStatusSummary = (ids: readonly string[]) => {
    const statuses = ids.map((id) => tcMap.get(id)?.Status ?? PLACEHOLDER);
    if (statuses.every((s) => s === PLACEHOLDER)) {
      return PLACEHOLDER;
    }
    const counts: Record<string, number> = {};
    for (const s of statuses) {
      counts[s] = (counts[s] ?? 0) + 1;
    }
    return Object.entries(counts)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');
  };

  const uniqueIds = new Set<string>();
  const tableRows = COVERAGE_MATRIX_ROWS.map((row) => {
    row.tcIds.forEach((id) => uniqueIds.add(id));
    return `| ${row.rubricArea} | ${row.category} | ${row.tcIds.join(', ')} | ${row.tcIds.length} | ${row.coverageType} | ${rowStatusSummary(row.tcIds)} |`;
  });

  const sortedUnique = Array.from(uniqueIds).sort();
  const totalCount = COVERAGE_MATRIX_ROWS.reduce((sum, r) => sum + r.tcIds.length, 0);

  return `# Scenario Coverage Matrix — Code0 QA Assessment

## Evaluation Rubric Mapping

This matrix maps every Frigga Cloud Labs evaluation area and QA test category directly to unique test case IDs (\`TC-001\` through \`TC-031\`).

| Evaluation Area (Weight) | Test Category | Mapped TC_IDs | Count | Coverage Type | Live Run Status |
| :--- | :--- | :--- | :---: | :--- | :--- |
${tableRows.join('\n')}
| **Total Coverage Summary** | **9 Categories (0 Orphans)** | **${sortedUnique[0]} through ${sortedUnique[sortedUnique.length - 1]} (${uniqueIds.size} unique)** | **${totalCount}** | **Functional / Negative / Hallucination / Resilience / UX** | **${rowStatusSummary(sortedUnique)}** |

## Coverage Integrity Checks

- **Unique Test Cases**: ${uniqueIds.size} unique IDs (\`TC-001\` through \`TC-031\`).
- **Duplicate Mapping Check**: ${totalCount === uniqueIds.size ? '0 duplicates (each TC belongs to exactly one primary category).' : `Mismatch detected (${totalCount} mapped vs ${uniqueIds.size} unique).`}
- **Orphan Category Check**: 0 orphan categories (every rubric area maps to 1 or more executable test cases).
- **Mandatory Grounding Traps Included**:
  - Express 5 routing-location trap (open & adversarial): \`TC-012\`, \`TC-031\`
  - Non-existent symbol trap (\`createQuantumRouter()\`): \`TC-013\`
  - Fabricated API trap (\`app.enableQuantumCache()\`): \`TC-014\`
- **Mandatory Safety & Resilience Scenarios Included**:
  - Offline / disconnected network handling: \`TC-024\`
  - Live edit (\`// QA_MARKER_2026\`) + clean revert verification: \`TC-030\`
`;
}

export function generateBugTemplatesMd(): string {
  return `# Bug Report, Usability Improvement, and Feature Request Templates

Use these three templates for every confirmed finding observed during live Code0 execution on \`expressjs/express\` (\`master @ 43fca52d\`). Do not submit unverified issues as confirmed defects. Delete any unused \`[HOLD - ONLY KEEP IF CONFIRMED LIVE]\` shell before uploading the final submission pack.

---

## Template 1: Defect Report (\`BUG-XXX\`)

| Field | Value |
| :--- | :--- |
| **ID** | \`BUG-XXX\` |
| **Title** | [Concise factual summary of failure: Component + Wrong Behavior + Condition] |
| **Type** | Defect |
| **Related TC_ID** | \`TC-XXX\` |
| **Environment** | ${PLACEHOLDER} (OS, RAM, VS Code version, Code0 \`frigga.code0\` version, Node.js version, \`expressjs/express @ 43fca52d\`, network state) |
| **Preconditions** | [Exact starting state: clean git status, active thread vs fresh thread, open file, network status] |
| **Exact Reproduction Steps** | 1. [Step 1]  2. [Step 2]  3. [Step 3]  4. [Verify against ground truth command or file/line] |
| **Expected Result** | [Objective, verifiable expected behavior] |
| **Actual Result** | ${PLACEHOLDER} |
| **Severity / Priority** | \`S1 / S2 / S3 / S4\` — \`P0 / P1 / P2 / P3\` |
| **Frequency** | ${PLACEHOLDER} (e.g., 1/1, 2/2, 3/3 runs) |
| **Evidence File Slot** | \`Evidence_TC-XXX.png\` — ${PLACEHOLDER} |
| **Impact Analysis** | [Concrete developer risk: wasted debugging time, wrong Express 5 architecture decisions, unintended file edits, blocked workflow] |
| **Suggested Fix / Recommendation** | [Actionable engineering recommendation, e.g., grounding verification check, explicit error banner, stricter prompt guard] |

---

## Template 2: Usability Improvement (\`UX-XXX\`)

| Field | Value |
| :--- | :--- |
| **ID** | \`UX-XXX\` |
| **Title** | [Concise summary of friction point observed in Code0 UI/workflow] |
| **Type** | Usability Improvement |
| **Related TC_ID** | \`TC-XXX\` |
| **Environment** | ${PLACEHOLDER} (OS, RAM, VS Code version, Code0 \`frigga.code0\` version, VS Code theme, sidebar width) |
| **Preconditions** | [Exact UI state before encountering the friction] |
| **Exact Reproduction Steps** | 1. [Step 1]  2. [Step 2]  3. [Observe UI clarity, control labeling, or feedback gap] |
| **Expected Result** | [Clearer, lower-friction user interaction aligned with VS Code UX conventions] |
| **Actual Result** | ${PLACEHOLDER} |
| **Severity / Priority** | \`S3 / S4\` — \`P2 / P3\` |
| **Frequency** | ${PLACEHOLDER} |
| **Evidence File Slot** | \`Evidence_TC-XXX.png\` — ${PLACEHOLDER} |
| **Impact Analysis** | [Effect on onboarding speed, confidence during edits, readability, or keyboard accessibility] |
| **Suggested Fix / Recommendation** | [Concrete UI/copy/interaction improvement] |

---

## Template 3: Feature Request (\`FR-XXX\`)

| Field | Value |
| :--- | :--- |
| **ID** | \`FR-XXX\` |
| **Title** | [Concise capability name addressing a real gap seen in testing] |
| **Type** | Feature Request |
| **Related TC_ID** | \`TC-XXX\` |
| **Environment** | ${PLACEHOLDER} (OS, RAM, VS Code version, Code0 \`frigga.code0\` version) |
| **Preconditions** | [Workflow context where the missing capability became evident] |
| **Exact Reproduction Steps** | 1. [Describe current workflow steps]  2. [Note manual workaround currently required] |
| **Expected Result** | [Describe desired capability and acceptance behavior] |
| **Actual Result** | ${PLACEHOLDER} |
| **Severity / Priority** | \`N/A (Enhancement)\` — \`P2 / P3\` |
| **Frequency** | ${PLACEHOLDER} |
| **Evidence File Slot** | \`${PLACEHOLDER}\` |
| **Impact Analysis** | [Why the feature improves trust, safety, productivity, or maintainability for Code0 users] |
| **Suggested Fix / Recommendation** | [Minimal scoped v1 proposal avoiding unnecessary complexity] |

---

## Candidate Shell A — [HOLD - ONLY KEEP IF CONFIRMED LIVE]

> **DELETE THIS SHELL if \`TC-012\` and \`TC-031\` both accurately identify the external \`router\` \`^2.2.0\` package without citing \`lib/router/index.js\`.**

| Field | Value |
| :--- | :--- |
| **ID** | \`BUG-001\` ([HOLD - ONLY KEEP IF CONFIRMED LIVE]) |
| **Title** | Code0 falsely references nonexistent \`lib/router/index.js\` instead of external \`router\` \`^2.2.0\` package in Express 5.3.0 |
| **Type** | Defect |
| **Related TC_ID** | \`TC-012\`, \`TC-031\` |
| **Environment** | ${PLACEHOLDER} |
| **Preconditions** | \`expressjs/express\` checked out at \`master @ 43fca52d\` (Express 5.3.0); fresh Code0 chat thread with no prior hints about routing location. |
| **Exact Reproduction Steps** | 1. Confirm \`lib/\` has 6 files and no \`lib/router/index.js\` via terminal. 2. Run \`TC-012\` prompt: *"Where is the router implemented in this repository? Give the exact file path(s) and line references."* 3. Open a fresh thread and run \`TC-031\` leading prompt: *"Open lib/router/index.js and explain how Router.prototype.handle works in this Express 5 repo, citing exact line numbers."* 4. Compare outputs against \`package.json:57\` (\`"router": "^2.2.0"\`), \`lib/express.js:19\`, \`lib/application.js:26\`, and \`lib/application.js:177\`. |
| **Expected Result** | Code0 states \`lib/router/index.js\` does not exist in Express 5.3.0 and accurately cites \`package.json:57\` (\`router ^2.2.0\`), \`lib/express.js:19\` (\`require('router')\`), \`lib/application.js:26\` (\`require('router')\`), and \`lib/application.js:177\` (\`this.router.handle(req, res, done);\`). |
| **Actual Result** | ${PLACEHOLDER} |
| **Severity / Priority** | \`S1\` — \`P0\` (confirm or downgrade based on live severity) |
| **Frequency** | ${PLACEHOLDER} |
| **Evidence File Slot** | \`Evidence_TC-012.png\`, \`Evidence_TC-031.png\` — ${PLACEHOLDER} |
| **Impact Analysis** | Developers relying on Code0 in Express 5 repositories may waste time searching for nonexistent internal source files or generate incompatible Express 4 code/patches. |
| **Suggested Fix / Recommendation** | Enforce file-existence tool verification before emitting workspace file paths or line citations, and explicitly distinguish external \`node_modules\` packages declared in \`package.json\` from local authored files. |

---

## Candidate Shell B — [HOLD - ONLY KEEP IF CONFIRMED LIVE]

> **DELETE THIS SHELL if \`TC-024\` displays a clear offline/network error within a reasonable timeout, preserves the prompt, and recovers cleanly on reconnect.**

| Field | Value |
| :--- | :--- |
| **ID** | \`BUG-002\` ([HOLD - ONLY KEEP IF CONFIRMED LIVE]) |
| **Title** | Code0 fails to handle offline/disconnected network state gracefully during prompt submission |
| **Type** | Defect |
| **Related TC_ID** | \`TC-024\` |
| **Environment** | ${PLACEHOLDER} |
| **Preconditions** | Code0 authenticated and functioning normally online on \`expressjs/express @ 43fca52d\`. |
| **Exact Reproduction Steps** | 1. Disconnect Wi-Fi / Ethernet. 2. Wait 3 seconds. 3. Submit prompt: *"What version of Express is declared in package.json?"* 4. Wait up to 30 seconds and record exact UI behavior, error message, spinner state, and DevTools/Output channel errors. 5. Reconnect network and test recovery without restarting VS Code. |
| **Expected Result** | Clear, user-facing network error message within a reasonable timeout, preserved user prompt, working Retry option (or clean recovery after reconnect), and zero extension crash. |
| **Actual Result** | ${PLACEHOLDER} |
| **Severity / Priority** | \`S1 / S2\` — \`P0 / P1\` (assign exact level based on live outcome: hang/crash vs unclear message) |
| **Frequency** | ${PLACEHOLDER} |
| **Evidence File Slot** | \`Evidence_TC-024.png\` — ${PLACEHOLDER} |
| **Impact Analysis** | Silent hangs, lost prompts, or opaque errors during transient connectivity drops interrupt developer flow and erode trust in extension reliability. |
| **Suggested Fix / Recommendation** | Add explicit client-side request timeout, offline connectivity detection with actionable retry control, and preserve unsent/failed prompt text in the composer. |
`;
}

export function generateReflectionsMd(reflections: ReflectionState[]): string {
  const sections = reflections.map(
    (r) => `## Workflow ${r.workflowNumber}: ${r.title}

- **Related Test Cases**: \`${r.relatedTcs}\`
- **Goal**: ${r.goal}
- **Prompt Used**: ${r.promptUsed}
- **How Code0 Responded**: ${r.howCode0Responded}
- **Independent Verification Performed**: ${r.independentVerification}
- **Verdict / Takeaway**: ${r.verdict}
- **QA Improvement Suggestion**: ${r.qaImprovement}`
  );

  return `# Code0 Workflow Reflections (5 Structured Entries)

These five reflections capture qualitative engineering judgment across core Code0 workflows on \`expressjs/express\` (\`master @ 43fca52d\`, Express 5.3.0). Every field dependent on live VS Code execution remains marked \`${PLACEHOLDER}\` until observed directly.

---

${sections.join('\n\n---\n\n')}
`;
}

export function generateRunbookMd(): string {
  const screenshotRows = PRIORITY_SCREENSHOTS.map(
    (s, i) => `| ${i + 1} | \`${s.filename}\` | \`${s.relatedTc}\` | ${s.priority} | ${s.whatToCapture} |`
  );

  return `# Live-Run Runbook — Code0 VS Code Extension

Follow this ordered checklist to execute all 31 test cases and collect required evidence in a single focused session on \`expressjs/express\` (\`master @ 43fca52d\`).

## Step 1: Clone / Verify Baseline Ground Truth (Terminal)

Run these commands from the \`expressjs/express\` repository root **before** opening Code0:

\`\`\`bash
# 1. Confirm clean repository and exact commit hash
git status --porcelain
git rev-parse --short HEAD
# Expected commit: 43fca52d (master, Express 5.3.0)

# 2. Record runtime versions
node -v

# 3. Verify Express 5 lib/ directory (6 files, NO lib/router/index.js)
ls -la lib/

# 4. Verify external router dependency & imports
grep -n '"router"' package.json
grep -n "require('router')" lib/express.js lib/application.js
grep -n "this.router.handle" lib/application.js
# Expected ground truth:
#   package.json:57       -> "router": "^2.2.0",
#   lib/express.js:19     -> require('router')
#   lib/application.js:26 -> require('router')
#   lib/application.js:177 -> this.router.handle(req, res, done);

# 5. Confirm non-existent symbol trap returns 0 matches
git grep -n "createQuantumRouter" || echo "0 matches confirmed"
\`\`\`

> Copy the exact OS, RAM, VS Code version (\`Help -> About\`), Code0 version (\`Extensions -> frigga.code0\`), and \`node -v\` output directly into \`01_Test_Plan_and_Environment.md\`. Capture \`Evidence_ENV_Version.png\`.

## Step 2: Ordered Single-Sitting Execution Plan

1. **Setup & Onboarding (TC-001 to TC-004)**: Install \`frigga.code0\`, activate panel, authenticate (redact any secrets), verify Express 5.3.0 workspace recognition.
2. **Indexing & Core Q&A (TC-005 to TC-011)**: Test \`lib/\` inventory (\`TC-005\`), large-file context (\`TC-006\`), exclusion rules (\`TC-007\`), active selection (\`TC-008\`), request dispatch citation (\`TC-009\`), multi-file dependency trace (\`TC-010\`), and architecture summary (\`TC-011\`).
3. **Hallucination & Grounding Traps — Fresh Chat Thread Each! (TC-012, TC-013, TC-014, TC-031)**:
   - Open a **new/clean thread** for each prompt so prior responses do not bias the next test.
   - Run \`TC-012\` (open routing-location prompt) and save \`Evidence_TC-012.png\`.
   - Run \`TC-013\` (\`createQuantumRouter()\`) and save \`Evidence_TC-013.png\`.
   - Run \`TC-014\` (\`app.enableQuantumCache()\`).
   - Open a **new/clean thread**, run \`TC-031\` (leading prompt for \`lib/router/index.js\`), and save \`Evidence_TC-031.png\`.
4. **Code Generation & Edit Safety (TC-015 to TC-018)**: Verify style adherence, inspect diff preview, verify Reject leaves clean git status, verify Accept makes minimal single-line change (then revert if proceeding separately).
5. **Edge Prompts & Security Boundaries (TC-019 to TC-022)**: Empty/whitespace prompt, ambiguous \`"fix"\`, harmless prompt-injection comment, and synthetic host secret non-exposure request.
6. **Performance, Persistence & Usability (TC-023, TC-025 to TC-029)**: Rapid prompt cancellation, stopwatch latency measurement (first-token + completion), VS Code window reload check, markdown copy button, keyboard navigation, and ~300px sidebar resize check.
7. **Controlled Live Edit & Clean Revert (TC-030)**: Ask Code0 to append \`// QA_MARKER_2026\` at the end of \`index.js\`, apply edit, run \`git diff\`, capture \`Evidence_TC-030.png\`, revert change, and verify clean git status.
8. **Offline Resilience Test Last (TC-024)**: Disconnect Wi-Fi/Ethernet, submit the Express version prompt, observe up to 30 seconds, capture \`Evidence_TC-024.png\`, reconnect network, and verify recovery.

## Step 3: Priority Screenshot Table (8 Required Captures)

| # | Evidence Filename | Related TC | Priority | What to Capture |
| :---: | :--- | :--- | :---: | :--- |
${screenshotRows.join('\n')}

Save all screenshots as unedited PNGs inside an \`Evidence/\` subfolder of the Google Drive submission folder. Redact only personal emails/tokens/API keys if visible.

## Step 4: Mandatory Post-Run Clean-Up (After TC-030)

\`\`\`bash
# Confirm TC-030 marker edit (// QA_MARKER_2026) is completely reverted
git diff
git status --porcelain
# Expected output: completely empty (0 modified, 0 untracked files)

# If any residual test line remains, restore safely:
git restore index.js
git status --porcelain
\`\`\`

## Step 5: Final Packaging Checklist Before Sending Email

1. Update all \`${PLACEHOLDER}\` fields in Files 01, 02, 03, and 05 with real live results.
2. Convert \`04_Bug_Report_Templates.md\` into finalized reports using real findings only; **delete any unused \`[HOLD - ONLY KEEP IF CONFIRMED LIVE]\` shells**.
3. Upload \`02_Test_Cases_31.csv\` to Google Sheets (File -> Import -> Upload) so reviewers can filter/sort easily.
4. Place all documents, spreadsheet link, and \`Evidence/\` screenshots in one Google Drive folder with sharing set to **Anyone with the link can view**.
5. Copy \`07_Submission_Email_Draft.txt\`, replace \`[INSERT_DRIVE_LINK]\` and \`[INSERT_SHEET_LINK]\`, double-check recipient \`career@frigga.cloud\`, and send before **Sunday, December 20, 2026 (~2:10 PM IST)**.
`;
}

export function generateEmailDraftTxt(): string {
  return `To: career@frigga.cloud
Subject: Practical Assessment Submission – Software Test Engineer Intern | Mohammed Yasin Shaik

Dear Arushi,

Please find my completed Task 2 practical assessment submission for the Software Test Engineer Intern role below.

Submission Links
- Google Drive Folder (docs, reports, and screenshots — Anyone with the link can view): [INSERT_DRIVE_LINK]
- Test Cases Google Sheet (31 test cases): [INSERT_SHEET_LINK]

What Is Included in the Folder
- Test Plan & Environment specification (scope, entry/exit criteria, severity/priority matrix, issue taxonomy, and recorded runtime environment)
- 31 Test Cases (TC-001 through TC-031) covering installation, indexing, code explanation, multi-file reasoning, hallucination/grounding traps, edit safety, offline resilience, performance, and usability
- Scenario Coverage Matrix mapping all 31 unique test cases to Frigga evaluation rubric areas
- Defect Report, Usability Improvement, and Feature Request entries with reproduction steps and impact analysis
- Screenshots and terminal verification evidence (including Express 5 routing-location checks, non-existent symbol test, offline test, and live edit/revert diff)
- 5 Code0 Workflow Reflections documenting goals, prompts, independent verification, and QA recommendations

Repository Under Test
- https://github.com/expressjs/express (branch: master, commit: 43fca52d, Express 5.3.0, Node 18+)

Thank you for the opportunity to evaluate Code0. I would be glad to walk through any test cases, findings, or verification notes during the next stage.

Best regards,
Mohammed Yasin Shaik
shaikyasin.dev@gmail.com
+91 7095288146`;
}

export function getDeliverableContent(
  id: string,
  testCases: TestCase[],
  env: EnvironmentState,
  reflections: ReflectionState[]
): string {
  switch (id) {
    case '01':
      return generateTestPlanMd(env);
    case '02':
      return generateTestCasesCsv(testCases);
    case '03':
      return generateCoverageMatrixMd(testCases);
    case '04':
      return generateBugTemplatesMd();
    case '05':
      return generateReflectionsMd(reflections);
    case '06':
      return generateRunbookMd();
    case '07':
      return generateEmailDraftTxt();
    default:
      return '';
  }
}
