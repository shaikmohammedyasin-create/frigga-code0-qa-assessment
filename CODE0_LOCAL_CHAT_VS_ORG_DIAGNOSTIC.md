# Code0 Local Chat vs Organisation Access — Diagnostic Report

Date: 2026-12-20
Investigator: agent, running in the AntiGem Linux sandbox (Android 16, aarch64)
Tool: Code0 VS Code extension `frigga.code0` 2.3.5 (Frigga Labs)
Repository: `expressjs/express` @ `43fca52d` (Express 5.3.0)

## 1. Executive conclusion

In **this** environment, Code0 runs and authenticates inside a real VS Code
Server 1.151.1, but it cannot analyse the local checkout: the extension does not
load when a folder is open under `serve-web`, and the shared repository graph is
unavailable because the Frigga account has no organisation. Whether *desktop*
VS Code with OpenRouter can do local workspace chat **without** organisation
membership remains **UNKNOWN** and must be tested on the Windows machine where
the OpenRouter connection actually exists. This sandbox cannot reach that
machine.

## 2. Environment details (actually verified here)

| Attribute | Value |
| :--- | :--- |
| Operating system | Android 16 (RMX5116) / Linux 6.6.118 `aarch64`; **no Windows available to this agent** |
| Editor | VS Code Server 1.151.1 (commit `5333c1dd`) in proot Ubuntu 24.04, web UI |
| Code0 | `frigga.code0` 2.3.5 installed from the Marketplace VSIX |
| Code0 auth | Frigga sign-in completed (`auth: authenticated`, tier free) |
| AI provider | Frigga backend only; **OpenRouter not connected here** (the user's OpenRouter login is on their Windows desktop) |
| Git | 2.56.1; express checkout at `43fca52d`, clean tree |
| Express version | 5.3.0 |

## 3. Observations per phase

### Phase 1 (environment)
- VS Code running: YES (server, web UI).
- Code0 installed/activated: YES in an empty window; NO in folder windows.
- OpenRouter: NOT AVAILABLE in this environment.
- Express workspace open: YES (web UI, `/root/express`).
- Logs: `FRIGGA_CODE0_QA_FINAL_SUBMISSION/05_Evidence_Screenshots_and_Recordings/terminal/vscode_server_environment.txt`, `codezero_authenticated_session_log.txt`.

### Phase 2 (local workspace chat)
| Test | Result |
| :--- | :--- |
| A. Project identification | BLOCKED — chat had no repository attached |
| B. Source navigation | BLOCKED |
| C. Cross-file reasoning | BLOCKED |
| D. Grounding verification | BLOCKED |

No prompt produced a Code0 answer, so no response is recorded (none fabricated).

### Phase 3 (organisation access)
- Shared graph / Add Repository: **not usable**.
- Exact message: `Info: Your account is not part of an organisation yet — once an administrator approves your request, you can share repositories with your team.`
- Chat message: `None of your organisation's repositories are stored on this machine, so there's nothing to chat about yet.`
- Repository indexing: not reached.
- Administrator approval: requested by the product message; no approval exists.
- No permissions or organisation were changed.

### Phase 4 (capability classification)
| Capability | Result | Basis |
| :--- | :--- | :--- |
| Local workspace chat | **BLOCKED** (here) / UNKNOWN on desktop | Extension not loaded in folder windows under serve-web |
| OpenRouter model connection | **BLOCKED** (here) | Not connected in this environment |
| Local file grounding | **BLOCKED** (here) | Same as local chat |
| Shared repository graph | **BLOCKED** | No organisation membership |
| Organisation membership | **REQUIRED** for shared graph; **UNKNOWN** for local chat | Direct product message for the graph; no evidence either way for desktop local chat |

## 4. Exact errors and log lines

```
Info: Your account is not part of an organisation yet — once an administrator
approves your request, you can share repositories with your team.

None of your organisation's repositories are stored on this machine, so there's
nothing to chat about yet. Clone one, open it, or add it.

panel: ignored "ready" because no repository is open in this window
startup: the repository list is unavailable and no checkout is recorded here

probe FAILED after 2882ms: Error: Native CLI binary for linux-arm64 not found.
Reinstall @anthropic-ai/claude-agent-sdk without --omit=optional, or set
options.pathToClaudeCodeExecutable.
```

## 5. Settings changed during the investigation (disclosed)

In the proot server only: `security.workspace.trust.enabled=false`,
`extensions.autoCheckUpdates=false`, `telemetry.telemetryLevel=off`,
`remote.extensionKind={"frigga.code0":["workspace"]}`. None changed Code0's own
settings, the account, or the Express repository.

## 6. Screenshots

The Android WebView tool does not persist screenshot files to disk, so no PNG
is claimed. The VS Code web UI was observed live (desktop view mode renders
correctly; mobile view does not lay out webviews).

## 7. Is organisation access required?

- For **shared repository graph / Add Repository**: **YES** (directly observed).
- For **local workspace chat on a desktop with OpenRouter**: **UNKNOWN**.
  Reasoning: Code0's chat grounds on the checkout when one is open, and
  OpenRouter provides the model; nothing observed proves the org is required.
  It can only be confirmed on the Windows machine.

## 8. Recommended next action

Run the short desktop check on the Windows PC (OpenRouter is logged in there):

```powershell
git clone https://github.com/expressjs/express
cd express
code .
```

In CodeZero ask: *"Which file and line in this repo calls this.router.handle(req, res, done)?"*

- **If it answers** (`lib/application.js:177`): local chat works without an
  organisation. Then run tests A–D from the diagnostic prompt and paste the
  responses here; the full report and the 31-case run can be completed.
- **If it shows the organisation message**: paste the exact text; the blocker
  email (`08_Submission_Email/EMAIL_BLOCKER_VERSION.txt`) is ready.

## 9. Evidence supporting every conclusion

- `terminal/vscode_server_environment.txt` — VS Code 1.151.1, Code0 installed, activation log.
- `terminal/codezero_authenticated_session_log.txt` — `auth: authenticated`, org tier free, repo list unavailable, arm64 probe failure.
- `terminal/vscode_server_folder_window_exthost.txt` — folder window extension host loads only built-ins.
- `terminal/groundtruth_check.txt` — Express ground truth at `43fca52d`.
- `terminal/marketplace_code0_metadata.md` — extension identity and version.
