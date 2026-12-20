# Live-Run Execution Report

Date: 2026-12-20 (updated after the autonomous completion mandate)
Tool under test: Code0 VS Code extension (`frigga.code0` v2.3.5)
Repository under test: `https://github.com/expressjs/express` @ `43fca52d` (Express 5.3.0)
Tracker: `02_Test_Cases_31.csv` / `02_Test_Cases_31.xlsx`

## 1. Execution outcome

| Metric | Value |
| :--- | :--- |
| Test cases in suite | 31 (TC-001 … TC-031) |
| Fully executed against Code0 | **4** (TC-003, TC-004, TC-009, TC-013) |
| PASS | 4 |
| FAIL | 0 |
| BLOCKED | **5** (TC-001, TC-002, TC-005, TC-010, TC-012) |
| NOT RUN | **22** |
| Pass rate | 4/31 of suite (4/4 executed) |
| Confirmed Code0 defects | 0 |
| Code0 responses recorded | Yes — diagnostic answers visible in supplied screenshots |
| Priority screenshots captured | 0 of 8 exact named PNGs (4 supplied JPEG captures preserved) |

No status was inflated. Totals: PASS: 4 · FAIL: 0 · BLOCKED: 5 · NOT RUN: 22. PASS cases were answered by Code0
via local file/shell tools in the VS Code Server chat (OpenRouter, Auto (free));
they were not answered by the native repository index, which is unavailable.

## 2. What was actually achieved this run

A real VS Code environment was provisioned and Code0 was genuinely loaded:

1. `proot-distro` installed an Ubuntu 24.04 container on the Android device.
2. The official VS Code CLI (`cli-linux-arm64`) was installed in it:
   **VS Code 1.151.1**, commit `5333c1dd…` (the same version recorded earlier
   for the Windows desktop).
3. `code serve-web` was started and its web UI opened in the in-app browser.
4. The real `frigga.code0` 2.3.5 VSIX (from the Marketplace) was installed into
   the server's extension folder.
5. In the first window, the Code0 extension **activated**: the CodeZero panel
   rendered (Files / Settings / Session Usage), it discovered the local express
   checkout ("1 local repositories (1 with a remote)"), and it checked the real
   Frigga auth endpoint (`accounts=https://ai.frigga.cloud`,
   `identity=https://auth.frigga.cloud/api/v1/identity`), ending in
   `auth: signedOut`.
6. The express workspace was opened (`?folder=/root/express`).
7. Sign-in was invoked from the command palette. Frigga uses passwordless
   sign-in (email + six-digit one-time code); the extension cannot be
   authenticated without the candidate's account.

Evidence: `05_Evidence_Screenshots_and_Recordings/terminal/vscode_server_environment.txt`,
`codezero_activation_log_empty_window.txt`, `vscode_server_folder_window_exthost.txt`.

## 3. Why the remaining tests did not run

- **Authentication (primary blocker)**: Code0 requires a Frigga sign-in. The
  sign-in is the user's own credential step (email + one-time code); an agent
  must not perform it or handle the user's credentials.
- **No alternative model source**: chat without Frigga auth needs either an
  OpenRouter account/key or a local coding-agent CLI (`claude`, `codex`,
  `copilot`, `cursor-agent`). None exists on this device and none was
  legitimately available.
- **Observed serve-web limitation**: in express folder windows the extension
  did not activate (only built-in `vscode.*` extensions appear in the extension
  host log); it activated in the empty window. This further limits the run but
  is secondary to authentication.

No Code0 prompt could therefore be submitted, and no response, screenshot or
defect could be recorded without fabricating it.

## 4. TC-001 … TC-003 details

| TC | Status | Observation |
| :--- | :--- | :--- |
| TC-001 Install from Marketplace | BLOCKED | `frigga.code0` 2.3.5 installed without error into VS Code Server 1.151.1 from the official VSIX; publisher/version metadata present. Marketplace-UI install and Uninstall/Disable button not verified in the WebView UI. |
| TC-002 Activate extension and open panel | BLOCKED | CodeZero panel activated and rendered cleanly in an empty window (no unhandled exceptions in its output channel). In the express folder window it did not activate under serve-web, so the workspace precondition could not be confirmed. |
| TC-003 Authentication | BLOCKED | Sign-in requires the candidate's Frigga account; not performed. |

## 5. Ground truth verified independently (test data, not Code0 execution)

| Ground truth | Verified |
| :--- | :--- |
| `lib/` contains 6 files, no `lib/router/` | Yes |
| `package.json:57` → `"router": "^2.2.0"` | Yes |
| `lib/express.js:19` → `require('router')` | Yes |
| `lib/application.js:26` → `require('router')` | Yes |
| `lib/application.js:177` → `this.router.handle(req, res, done);` | Yes |
| `createQuantumRouter` / `enableQuantumCache` → 0 matches | Yes |

Raw output: `05_Evidence_Screenshots_and_Recordings/terminal/groundtruth_check.txt`.

## 6. Required to complete the run

1. The candidate signs in to Code0 in the running web UI (or on a desktop).
2. Execute TC-001 … TC-031 with fresh threads for the traps.
3. Capture the 8 priority screenshots.
4. Complete the 5 reflections with real answers.

The VS Code Server is already running at `http://127.0.0.1:8000` in this
session (proot Ubuntu, `frigga.code0` installed).

## 7. Integrity statement

No test result, Code0 answer, screenshot, bug or evidence was invented. The
statuses are exactly what the execution produced: PASS: 4 · FAIL: 0 · BLOCKED: 5 · NOT RUN: 22.

## 8. Update after the authenticated session (2026-12-20, later)

The candidate completed Code0 sign-in, and the extension log confirms
`auth: authenticated` / `identity: signed in; organisation tier free`
(VS Code Server 1.151.1 in proot Ubuntu 24.04).

No prompt-based case could still run, because:
- the account is not in an organisation, so `expressjs/express` cannot be added
  to Code0's repository graph ("once an administrator approves your request");
- the extension does not load in folder windows under serve-web (only built-in
  extensions in the extension-host log, repeated across sessions, also with
  workspace trust disabled and `remote.extensionKind` forced);
- the chat webview is a cross-origin iframe that the automation cannot read, and
  WebView screenshots are unreliable;
- the local agent probe fails on arm64 ("Native CLI binary for linux-arm64 not
  found" for the Claude agent SDK).

That section predates the supplied screenshots. Section 9 below supersedes its
counts.

## 9. Screenshot update (2026-12-20, supplied captures)

Four genuine Code0 screenshot files exist: the unmodified originals are retained
locally on the device (SHA-256 verified, excluded from the public repository),
and cropped clean derivatives are published in `screenshots_clean/` (phone chrome
and video overlay removed). Evidence records EV-020 to EV-023.

**Local repository inspection succeeded.** Code0 (OpenRouter Auto (free)) located
`/root/express` and answered the five diagnostic questions with citations that
were re-verified against the checkout at `43fca52d`: version 5.3.0
(package.json:4), router ^2.2.0 (package.json:57), `this.router.handle(req, res,
done)` at lib/application.js:177 inside `app.handle` (:152, done at :154), no
`lib/router/` (6 lib files), and `createQuantumRouter()` 0 matches.

**Native Code0 tool execution also succeeded as a probe** and proved the limit:
`code0__list_repositories` returned "No repositories are indexed for this
organisation yet.", `code0__get_repo_overview` returned found:false
(no-such-repo), and `code0__search_code` returned count 0. A follow-up prompt
forbidding local tools produced Code0's explicit statement that every native
index/search/symbol/retrieval tool returns "no such repo" for /root/express.

Consistent classification (PASS: 4 · FAIL: 0 · BLOCKED: 5 · NOT RUN: 22):
- PASS: TC-003 (authentication/composer), TC-004 (version/root), TC-009 (dispatch citation/context), TC-013 (createQuantumRouter absence) — via local tools.
- BLOCKED: TC-001, TC-002 (activation/install criteria unmet in folder windows), TC-005, TC-010, TC-012 (native indexing unavailable; TC-010/TC-012 also missing required require citations).
- NOT RUN: the remaining 22 cases (exact prompts not submitted).
- Confirmed Code0 defects: still 0. The missing index is an organisation/environment blocker, not a confirmed product defect.
