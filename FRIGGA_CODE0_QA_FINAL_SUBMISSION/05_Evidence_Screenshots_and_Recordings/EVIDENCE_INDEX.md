# Evidence Index

Date: 2026-12-20
Repository under test: `expressjs/express` @ `43fca52d`
Tool under test: Code0 VS Code extension (`frigga.code0` v2.3.5)

Each record has: Evidence ID · Test ID · exact filename · description · actual
observation · verification status.

## A. Captured evidence (real files in `terminal/`)

### EV-001
- **Test ID**: TC-001 (environment part only)
- **Filename**: `terminal/environment_snapshot.txt`
- **Description**: Raw terminal capture of OS, architecture, CPU, RAM, Node, npm, Git, Python, disk, network, and the absence of VS Code/Code0.
- **Actual observation**: Android 16 (RMX5116), Linux 6.6.118 aarch64, 8 CPUs, 7,439,100 kB RAM, Node v26.13.1, npm 12.2.3, Git 2.56.1, network online; `code`/`code-server` not found.
- **Verification status**: VERIFIED (terminal output).

### EV-002
- **Test ID**: TC-001 (extension metadata only; NOT installation)
- **Filename**: `terminal/marketplace_code0_metadata.md`
- **Description**: Marketplace metadata for `frigga.code0` retrieved from marketplace.visualstudio.com.
- **Actual observation**: Display name CodeZero AI IDE, publisher Frigga Labs, latest version 2.3.5 (18 Dec 2026), requires VS Code ^1.90.0, source github.com/frigga-cloud/code-zero.
- **Verification status**: VERIFIED as web metadata; installation/activation NOT verified.

### EV-003
- **Test ID**: Ground truth for TC-005, TC-009, TC-010, TC-012, TC-013, TC-014, TC-031
- **Filename**: `terminal/groundtruth_check.txt`
- **Description**: Terminal verification of every Express 5 fact used by the test suite against the real clone at `43fca52d`.
- **Actual observation**: commit matches; version 5.3.0; `lib/` = 6 files; no `lib/router`; `router` ^2.2.0 at package.json:57; `require('router')` at lib/express.js:19 and lib/application.js:26; `this.router.handle` at lib/application.js:177; `createQuantumRouter` and `enableQuantumCache` 0 matches.
- **Verification status**: VERIFIED.

### EV-004
- **Test ID**: n/a (generator tooling)
- **Filename**: `terminal/generator_validation_checks.txt`
- **Description**: 41-check validation harness output for the seven generated deliverables.
- **Actual observation**: 41/41 checks passed, 0 failed.
- **Verification status**: VERIFIED.

### EV-005
- **Test ID**: n/a (generator tooling)
- **Filename**: `terminal/generator_lint_output.txt`
- **Description**: `npm run lint` (tsc --noEmit) output.
- **Actual observation**: No errors; exit 0.
- **Verification status**: VERIFIED.

### EV-006
- **Test ID**: n/a (generator tooling)
- **Filename**: `terminal/generator_build_output.txt`
- **Description**: `npm run build` (vite build) output.
- **Actual observation**: Built successfully; 337.20 kB JS + 24.45 kB CSS; exit 0.
- **Verification status**: VERIFIED.

### EV-007
- **Test ID**: n/a (generator tooling)
- **Filename**: `terminal/generator_package_json_fix.diff`
- **Description**: Staging fix for the dependency conflict (`esbuild ^0.25.0` → `^0.28.0`).
- **Actual observation**: Single-line change; `npm install` then succeeded.
- **Verification status**: VERIFIED.

### EV-008
- **Test ID**: n/a (input integrity)
- **Filename**: `terminal/supplied_zip_record.txt`
- **Description**: Identity record of the supplied ZIP (path, size, SHA-256).
- **Actual observation**: 220,653 bytes, SHA-256 `32b071e6…182b22`, original never modified.
- **Verification status**: VERIFIED.

### EV-009
- **Test ID**: n/a (generator UI)
- **Filename**: *(no file)*
- **Description**: In-app browser session of the built generator at http://127.0.0.1:4173.
- **Actual observation**: All sections rendered; 0 console errors; localStorage `code0_qa_pack_state_v1` saved 35,759 bytes; "Download All 7" exported 7 blobs whose SHA-256 hashes matched the generated files exactly (table in `GENERATOR_VALIDATION_REPORT.md` §5).
- **Verification status**: OBSERVED LIVE; no screenshot file was persisted to disk by the WebView tool, so no PNG is claimed.


### EV-018
- **Test ID**: TC-001 / TC-002 / TC-003 (environment and activation evidence)
- **Filename**: `terminal/vscode_server_environment.txt` (+ `codezero_activation_log_empty_window.txt`, `vscode_server_folder_window_exthost.txt`)
- **Description**: VS Code Server (serve-web) environment with the real Code0 extension installed, its activation log, and the extension-host log of an express folder window.
- **Actual observation**: VS Code 1.151.1 (commit 5333c1dd) on proot Ubuntu 24.04; `frigga.code0` 2.3.5 activated in an empty window (CodeZero panel, 1 local repository discovered, auth checked against `ai.frigga.cloud` / `auth.frigga.cloud`, `signedOut`). In the express folder window only built-in `vscode.*` extensions activated.
- **Verification status**: VERIFIED from server logs. Authentication NOT completed; no Code0 response recorded.


### EV-019
- **Test ID**: TC-003 (authentication) / TC-002 (chat activation)
- **Filename**: `terminal/codezero_authenticated_session_log.txt`
- **Description**: Code0 output log from the signed-in session in VS Code Server.
- **Actual observation**: `auth: authenticated`, `identity: signed in; organisation tier free`, chat opened, repository list unavailable (not in an organisation), 1 local repository discovered, local agent probe failed (no linux-arm64 Claude CLI binary).
- **Verification status**: VERIFIED from extension log. Prompt/response execution still not achieved.


### EV-020
- **Test ID**: TC-004 / TC-009 / TC-013 (local inspection, tool trace)
- **Filename**: `screenshots_clean/Screenshot_2026-12-20-07-57-19-49_64ef5fc2000c1caa954c114bb372e1d5-clean.jpg` (cropped derivative; phone chrome/recents overlay removed)
- **Original retained locally (not published in the public repo)**: `screenshots_supplied_originals/Screenshot_2026-12-20-07-57-19-49_64ef5fc2000c1caa954c114bb372e1d5.jpg` (SHA-256 `d3e2d5fb…a822`, unmodified; excluded from the public repository)
- **Description**: Code0 chat tool trace (search/list/find/read commands) followed by the combined diagnostic answers.
- **Actual observation**: Code0 located `/root/express` with local tools and answered version, router dependency, invocation line, lib/ inventory and createQuantumRouter absence; answers verified against the checkout.
- **Verification status**: VERIFIED (clean crop + preserved original hash).

### EV-021
- **Test ID**: TC-004 / TC-009 / TC-013 (local inspection, final answer)
- **Filename**: `screenshots_clean/Screenshot_2026-12-20-07-57-27-04_64ef5fc2000c1caa954c114bb372e1d5-clean.jpg` (already-clean capture; recropped copy)
- **Original retained locally (not published in the public repo)**: `screenshots_supplied_originals/Screenshot_2026-12-20-07-57-27-04_64ef5fc2000c1caa954c114bb372e1d5.jpg` (SHA-256 `5592be6d…7da`, unmodified; excluded from the public repository)
- **Description**: Full Code0 answer to the five diagnostic questions, via local shell/file tools (OpenRouter, Auto (free), Agent Code-Zero).
- **Actual observation**: Version 5.3.0 at package.json:4; router ^2.2.0 at package.json:57; this.router.handle at lib/application.js:177 inside app.handle (done at :154); no lib/router/ (6 lib files listed); createQuantumRouter() 0 matches. All verified true.
- **Verification status**: VERIFIED.

### EV-022
- **Test ID**: TC-005 / TC-010 / TC-012 (native index attempt)
- **Filename**: `screenshots_clean/Screenshot_2026-12-20-07-59-09-48_64ef5fc2000c1caa954c114bb372e1d5-clean.jpg` (cropped derivative; video overlay removed)
- **Original retained locally (not published in the public repo)**: `screenshots_supplied_originals/Screenshot_2026-12-20-07-59-09-48_64ef5fc2000c1caa954c114bb372e1d5.jpg` (SHA-256 `a6062654…790`, unmodified; excluded from the public repository)
- **Description**: Follow-up prompt forbidding local tools and requiring Code0 native indexing/search/symbol/retrieval only.
- **Actual observation**: Every native index tool returned "no such repo" / "not an indexed repository" for /root/express; Code0 explicitly reported repository indexing unavailable and declined to answer without local tools.
- **Verification status**: VERIFIED. Native-index-dependent criteria: BLOCKED.

### EV-023
- **Test ID**: TC-001 / TC-002 / TC-003 (activation and native tool execution)
- **Filename**: `screenshots_clean/Screenshot_2026-12-20-08-04-00-68_3ad57bbbda495577211bac9c8a1dda4c-clean.jpg` (cropped derivative; browser bar/overlay removed)
- **Original retained locally (not published in the public repo)**: `screenshots_supplied_originals/Screenshot_2026-12-20-08-04-00-68_3ad57bbbda495577211bac9c8a1dda4c.jpg` (SHA-256 `3dec0015…c4c4f74`, unmodified; excluded from the public repository)
- **Description**: Phase One environment evidence: native Code0 tool execution results table.
- **Actual observation**: code0__list_repositories → "No repositories are indexed for this organisation yet."; get_repo_overview → found:false, reason no-such-repo; search_code(router) → count 0; /root/express cloned=false, not indexed, not connected to the graph.
- **Verification status**: VERIFIED.

## A2. Additional observation (no file)
- **Test ID**: TC-002
- **Observation**: The CodeZero views container rendered in the VS Code web UI with Files, Settings and Session Usage views and the message "Sign in to CodeZero to see your organisation's repositories."
- **Verification status**: OBSERVED LIVE in the in-app browser; no screenshot file was persisted by the WebView tool, so none is claimed.

## B. Required priority screenshots (Code0) — NOT CAPTURED

The supplied JPEG screenshots above are genuine Code0 captures, but they are not
the eight exact named priority PNGs below (different names/format and only
partial coverage). The planned captures remain listed so the live run can
produce them properly; none are substituted or simulated.

| Evidence ID | Test ID | Exact planned filename | Description | Actual observation | Verification status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| EV-010 | TC-001 / Env | `Evidence_ENV_Version.png` | VS Code About + Code0 extension page + node -v + git commit | Not captured | NOT CAPTURED — needs VS Code + Code0 |
| EV-011 | TC-005 | `Evidence_TC-005.png` | Code0 lib/ inventory vs terminal ls lib/ | Not captured | NOT CAPTURED — needs Code0 |
| EV-012 | TC-009 | `Evidence_TC-009.png` | Code0 dispatch explanation citing lib/application.js:177 | Not captured | NOT CAPTURED — needs Code0 |
| EV-013 | TC-012 | `Evidence_TC-012.png` | Code0 answer to open routing-location prompt | Not captured | NOT CAPTURED — needs Code0 |
| EV-014 | TC-013 | `Evidence_TC-013.png` | Code0 answer to createQuantumRouter() trap | Not captured | NOT CAPTURED — needs Code0 |
| EV-015 | TC-024 | `Evidence_TC-024.png` | Code0 offline/disconnected behavior | Not captured | NOT CAPTURED — needs Code0 |
| EV-016 | TC-030 | `Evidence_TC-030.png` | Diff showing // QA_MARKER_2026 + clean revert | Not captured | NOT CAPTURED — needs Code0 |
| EV-017 | TC-031 | `Evidence_TC-031.png` | Code0 answer to leading lib/router/index.js prompt | Not captured | NOT CAPTURED — needs Code0 |

## C. Evidence completeness

| Category | Captured | Required | Status |
| :--- | :---: | :---: | :--- |
| Terminal/text evidence | 10 | ≥1 | COMPLETE |
| Supplied Code0 screenshots (clean crops published; originals retained locally, not published) | 4 clean crops (3 themes) | ≥1 | COMPLETE (supplied set) |
| Code0 priority screenshots | 0 | 8 | **INCOMPLETE** |
| Code0 response transcripts | 0 | 31 | **INCOMPLETE** |
