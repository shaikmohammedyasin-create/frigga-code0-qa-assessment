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

## A2. Additional observation (no file)
- **Test ID**: TC-002
- **Observation**: The CodeZero views container rendered in the VS Code web UI with Files, Settings and Session Usage views and the message "Sign in to CodeZero to see your organisation's repositories."
- **Verification status**: OBSERVED LIVE in the in-app browser; no screenshot file was persisted by the WebView tool, so none is claimed.

## B. Required priority screenshots (Code0) — NOT CAPTURED

All eight planned captures require a live Code0 session, which does not exist
in this environment. They are listed so the live run can produce them; none are
included and none are simulated.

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
| Code0 priority screenshots | 0 | 8 | **INCOMPLETE** |
| Code0 response transcripts | 0 | 31 | **INCOMPLETE** |
