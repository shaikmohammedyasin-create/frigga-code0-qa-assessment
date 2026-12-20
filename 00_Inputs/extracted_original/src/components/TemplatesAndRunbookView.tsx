import { Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import {
  generateBugTemplatesMd,
  generateEmailDraftTxt,
  generateRunbookMd,
} from '../data/generators';
import { ReflectionState } from '../data/types';
import { copyToClipboard, downloadTextFile } from '../utils/download';

interface TemplatesAndRunbookViewProps {
  reflections: ReflectionState[];
  onUpdateReflection: (
    id: string,
    field: 'howCode0Responded' | 'verdict' | 'qaImprovement',
    value: string
  ) => void;
}

type SubTab = 'templates' | 'reflections' | 'runbook' | 'email';

const BASELINE_COMMANDS = `# 1. Confirm clean repository and exact commit hash
git status --porcelain
git rev-parse --short HEAD

# 2. Record Node.js version
node -v

# 3. Verify Express 5 lib/ directory (6 files, NO lib/router/index.js)
ls -la lib/

# 4. Verify external router dependency & imports
grep -n '"router"' package.json
grep -n "require('router')" lib/express.js lib/application.js
grep -n "this.router.handle" lib/application.js

# 5. Confirm non-existent symbol trap returns 0 matches
git grep -n "createQuantumRouter" || echo "0 matches confirmed"`;

const CLEANUP_COMMANDS = `# Verify TC-030 marker edit (// QA_MARKER_2026) is completely reverted
git diff
git status --porcelain

# If any residual test line remains, restore safely:
git restore index.js
git status --porcelain`;

export function TemplatesAndRunbookView({
  reflections,
  onUpdateReflection,
}: TemplatesAndRunbookViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('reflections');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  const tabs: Array<{ id: SubTab; label: string }> = [
    { id: 'reflections', label: 'Workflow Reflections (5)' },
    { id: 'templates', label: 'Bug & UX Templates' },
    { id: 'runbook', label: 'Live-Run Runbook' },
    { id: 'email', label: 'Email Draft' },
  ];

  const emailDraft = generateEmailDraftTxt();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Templates, Reflections & Runbook
        </h1>
        <p className="text-sm text-slate-600">
          Structured issue report templates, live-editable Code0 workflow reflections, terminal verification commands, and ready-to-send submission email draft.
        </p>
      </div>

      {/* Segmented interactive filter tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              subTab === tab.id
                ? 'bg-white text-slate-900 border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'reflections' && (
        <div className="space-y-6">
          {reflections.map((wf) => (
            <article
              key={wf.id}
              className="border border-slate-200 bg-white rounded-lg p-5 space-y-4"
            >
              <div className="border-b border-slate-200 pb-3 space-y-1">
                <p className="text-xs font-mono text-slate-500">
                  Workflow {wf.workflowNumber} · Related: {wf.relatedTcs}
                </p>
                <h2 className="text-base font-semibold text-slate-900">
                  {wf.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500">Goal</p>
                  <p className="text-slate-700 leading-relaxed">{wf.goal}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500">
                    Independent Verification Performed
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    {wf.independentVerification}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-500">Prompt Used</p>
                  <button
                    type="button"
                    onClick={() => handleCopy(`prompt-${wf.id}`, wf.promptUsed)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800"
                  >
                    {copiedKey === `prompt-${wf.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy Prompt
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-slate-50 border border-slate-200 rounded-md text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {wf.promptUsed}
                </pre>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${wf.id}-resp`}
                    className="text-xs font-medium text-slate-600 block"
                  >
                    How Code0 Responded
                  </label>
                  <textarea
                    id={`${wf.id}-resp`}
                    rows={3}
                    value={wf.howCode0Responded}
                    onChange={(e) =>
                      onUpdateReflection(wf.id, 'howCode0Responded', e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${wf.id}-verdict`}
                    className="text-xs font-medium text-slate-600 block"
                  >
                    Verdict / Takeaway
                  </label>
                  <textarea
                    id={`${wf.id}-verdict`}
                    rows={3}
                    value={wf.verdict}
                    onChange={(e) =>
                      onUpdateReflection(wf.id, 'verdict', e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${wf.id}-qa`}
                    className="text-xs font-medium text-slate-600 block"
                  >
                    QA Improvement Suggestion
                  </label>
                  <textarea
                    id={`${wf.id}-qa`}
                    rows={3}
                    value={wf.qaImprovement}
                    onChange={(e) =>
                      onUpdateReflection(wf.id, 'qaImprovement', e.target.value)
                    }
                    className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {subTab === 'templates' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Includes Defect (<span className="font-mono text-xs">BUG-XXX</span>), Usability Improvement (<span className="font-mono text-xs">UX-XXX</span>), Feature Request (<span className="font-mono text-xs">FR-XXX</span>), and two <span className="font-mono text-xs">[HOLD - ONLY KEEP IF CONFIRMED LIVE]</span> candidate shells for <span className="font-mono text-xs">TC-012 / TC-031</span> and <span className="font-mono text-xs">TC-024</span>.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('templates-md', generateBugTemplatesMd())}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 bg-white text-slate-700 rounded-md hover:bg-slate-50 whitespace-nowrap"
              >
                {copiedKey === 'templates-md' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Markdown
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    '04_Bug_Report_Templates.md',
                    generateBugTemplatesMd(),
                    'text/markdown;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-md hover:bg-slate-800 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download .md
              </button>
            </div>
          </div>
          <pre className="p-5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {generateBugTemplatesMd()}
          </pre>
        </div>
      )}

      {subTab === 'runbook' && (
        <div className="space-y-6">
          <div className="border border-slate-200 bg-white rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold text-slate-900">
                1. Baseline Ground-Truth Commands (Run Before Testing)
              </h2>
              <button
                type="button"
                onClick={() => handleCopy('baseline-cmd', BASELINE_COMMANDS)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
              >
                {copiedKey === 'baseline-cmd' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Commands
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-slate-100 rounded-md text-xs font-mono overflow-x-auto leading-relaxed">
              {BASELINE_COMMANDS}
            </pre>
          </div>

          <div className="border border-slate-200 bg-white rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold text-slate-900">
                2. Clean-Up Commands (Verify After TC-030 Revert)
              </h2>
              <button
                type="button"
                onClick={() => handleCopy('cleanup-cmd', CLEANUP_COMMANDS)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
              >
                {copiedKey === 'cleanup-cmd' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Commands
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-slate-100 rounded-md text-xs font-mono overflow-x-auto leading-relaxed">
              {CLEANUP_COMMANDS}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Full Runbook (06_Live_Run_Runbook.md)
              </h2>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    '06_Live_Run_Runbook.md',
                    generateRunbookMd(),
                    'text/markdown;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-md hover:bg-slate-800 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download .md
              </button>
            </div>
            <pre className="p-5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
              {generateRunbookMd()}
            </pre>
          </div>
        </div>
      )}

      {subTab === 'email' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              Ready to copy-paste as a reply to <span className="font-mono text-xs text-slate-800">career@frigga.cloud</span>. Replace only <span className="font-mono text-xs text-slate-800">[INSERT_DRIVE_LINK]</span> and <span className="font-mono text-xs text-slate-800">[INSERT_SHEET_LINK]</span>.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('email-txt', emailDraft)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 bg-white text-slate-700 rounded-md hover:bg-slate-50 whitespace-nowrap"
              >
                {copiedKey === 'email-txt' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    '07_Submission_Email_Draft.txt',
                    emailDraft,
                    'text/plain;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-md hover:bg-slate-800 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download .txt
              </button>
            </div>
          </div>

          <pre className="p-6 bg-white border border-slate-200 rounded-lg text-sm font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
            {emailDraft}
          </pre>
        </div>
      )}
    </div>
  );
}
