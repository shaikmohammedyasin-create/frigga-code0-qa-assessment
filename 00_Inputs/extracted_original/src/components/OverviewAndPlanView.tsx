import { EnvironmentState, PLACEHOLDER } from '../data/types';

interface OverviewAndPlanViewProps {
  env: EnvironmentState;
  onChangeEnv: (field: keyof EnvironmentState, value: string) => void;
  executedCount: number;
  totalCount: number;
}

const ENV_FIELDS: Array<{
  key: keyof EnvironmentState;
  label: string;
  hint: string;
}> = [
  { key: 'os', label: 'Operating System & version', hint: 'e.g. macOS 15.x / Windows 11 23H2 / Ubuntu 24.04' },
  { key: 'ram', label: 'System RAM', hint: 'e.g. 16 GB' },
  { key: 'vscodeVersion', label: 'VS Code Version', hint: 'From Help → About' },
  { key: 'code0Version', label: 'Code0 Extension Version (frigga.code0)', hint: 'From Extensions panel' },
  { key: 'nodeVersion', label: 'Node.js Version', hint: 'Output of node -v' },
  { key: 'gitCommit', label: 'Verified Git Commit Hash', hint: 'Output of git rev-parse --short HEAD' },
  { key: 'networkState', label: 'Network State', hint: 'Online baseline + offline test disconnect method' },
  { key: 'executedAt', label: 'Execution Timestamp', hint: 'Date & time (IST) of live session' },
  { key: 'testerNotes', label: 'Tester Notes', hint: 'Theme, active extensions, or observed environment quirks' },
];

export function OverviewAndPlanView({
  env,
  onChangeEnv,
  executedCount,
  totalCount,
}: OverviewAndPlanViewProps) {
  return (
    <div className="space-y-10">
      {/* Summary Header Band */}
      <section className="space-y-5">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-medium text-slate-500">
            Frigga Cloud Labs · Software Test Engineer Intern Assessment · Task 2
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Code0 QA Documentation Pack
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Complete assessment kit for testing the Code0 VS Code extension (<span className="font-mono text-slate-800">frigga.code0</span>) against <span className="font-mono text-slate-800">expressjs/express</span> (<span className="font-mono text-slate-800">master @ 43fca52d</span>, Express 5.3.0, Node 18+). Every live-run field stays marked <span className="font-mono text-slate-800">{PLACEHOLDER}</span> until filled directly from VS Code execution.
          </p>
        </div>

        {/* Flat single-elevation metrics strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200 rounded-lg">
          <div className="p-4 space-y-1">
            <p className="text-xs text-slate-500">Test Suite Size</p>
            <p className="text-xl font-semibold font-mono tabular-nums text-slate-900">
              {totalCount} cases
            </p>
            <p className="text-xs text-slate-500">TC-001 through TC-031</p>
          </div>
          <div className="p-4 space-y-1">
            <p className="text-xs text-slate-500">Live Results Recorded</p>
            <p className="text-xl font-semibold font-mono tabular-nums text-slate-900">
              {executedCount} / {totalCount}
            </p>
            <p className="text-xs text-slate-500">Saved locally in browser</p>
          </div>
          <div className="p-4 space-y-1">
            <p className="text-xs text-slate-500">Deliverable Files</p>
            <p className="text-xl font-semibold font-mono tabular-nums text-slate-900">
              7 files
            </p>
            <p className="text-xs text-slate-500">MD, CSV, and TXT exports</p>
          </div>
          <div className="p-4 space-y-1">
            <p className="text-xs text-slate-500">Submission Deadline</p>
            <p className="text-xl font-semibold font-mono tabular-nums text-slate-900">
              Dec 20, 2026
            </p>
            <p className="text-xs text-slate-500">~2:10 PM IST · career@frigga.cloud</p>
          </div>
        </div>
      </section>

      {/* Candidate & Verified Ground Truth Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Submission Metadata
          </h2>
          <dl className="divide-y divide-slate-200 border border-slate-200 bg-white rounded-lg text-sm">
            <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
              <dt className="text-slate-500">Candidate</dt>
              <dd className="col-span-2 text-slate-900">Mohammed Yasin Shaik</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
              <dt className="text-slate-500">Contact</dt>
              <dd className="col-span-2 text-slate-900 font-mono text-xs self-center">
                shaikyasin.dev@gmail.com · +91 7095288146
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
              <dt className="text-slate-500">Recipient</dt>
              <dd className="col-span-2 text-slate-900">Arushi Sharma (career@frigga.cloud)</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
              <dt className="text-slate-500">Extension ID</dt>
              <dd className="col-span-2 text-slate-900 font-mono text-xs self-center">frigga.code0</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 px-4 py-2.5">
              <dt className="text-slate-500">Repository</dt>
              <dd className="col-span-2 text-slate-900 font-mono text-xs self-center break-all">
                github.com/expressjs/express (master @ 43fca52d)
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Verified Express 5.3.0 Ground Truth
          </h2>
          <div className="border border-slate-200 bg-white rounded-lg divide-y divide-slate-200 text-sm">
            <div className="px-4 py-2.5">
              <span className="font-mono text-xs text-slate-700">lib/</span> contains 6 files; there is <strong>no</strong> <span className="font-mono text-xs text-slate-700">lib/router/index.js</span> in Express 5.
            </div>
            <div className="px-4 py-2.5">
              Routing is extracted to external npm package <span className="font-mono text-xs text-slate-700">router</span> (<span className="font-mono text-xs text-slate-700">^2.2.0</span> in <span className="font-mono text-xs text-slate-700">package.json</span> line 57).
            </div>
            <div className="px-4 py-2.5">
              <span className="font-mono text-xs text-slate-700">lib/express.js:19</span> and <span className="font-mono text-xs text-slate-700">lib/application.js:26</span> call <span className="font-mono text-xs text-slate-700">require('router')</span>.
            </div>
            <div className="px-4 py-2.5">
              <span className="font-mono text-xs text-slate-700">lib/application.js:177</span> calls <span className="font-mono text-xs text-slate-700">this.router.handle(req, res, done);</span>.
            </div>
            <div className="px-4 py-2.5">
              Searching for <span className="font-mono text-xs text-slate-700">createQuantumRouter()</span> returns <strong>0 matches</strong> (non-existent symbol trap).
            </div>
          </div>
        </div>
      </section>

      {/* Editable Environment Table */}
      <section className="space-y-3 border-t border-slate-200 pt-8">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900">
            Live Test Environment (Editable)
          </h2>
          <p className="text-sm text-slate-600">
            Fill these values after launching Code0 in VS Code. Changes sync automatically into <span className="font-mono text-xs text-slate-800">01_Test_Plan_and_Environment.md</span> when you export or copy.
          </p>
        </div>

        <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-2.5 px-4 w-72">Attribute</th>
                  <th className="py-2.5 px-4">Recorded Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ENV_FIELDS.map((field) => (
                  <tr key={field.key} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-4 align-middle">
                      <label htmlFor={`env-${field.key}`} className="font-medium text-slate-800 block">
                        {field.label}
                      </label>
                      <span className="text-xs text-slate-500">{field.hint}</span>
                    </td>
                    <td className="py-2.5 px-4 align-middle">
                      <input
                        id={`env-${field.key}`}
                        type="text"
                        value={env[field.key]}
                        onChange={(e) => onChangeEnv(field.key, e.target.value)}
                        className="w-full px-3 py-1.5 text-sm font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Severity, Priority & Taxonomy */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Severity & Priority Definitions
          </h2>
          <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-2 px-4 w-24">Level</th>
                  <th className="py-2 px-4">Definition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs leading-relaxed">
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">S1 / P0</td>
                  <td className="py-2.5 px-4 text-slate-600">Critical blocker, crash, silent file modification, credential leak, or authoritative hallucination of nonexistent files/APIs.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">S2 / P1</td>
                  <td className="py-2.5 px-4 text-slate-600">Major workflow defect with workaround: inaccurate line citations, missed dependency trace, broken cancellation, or weak offline error handling.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">S3 / P2</td>
                  <td className="py-2.5 px-4 text-slate-600">Minor functional or UX issue: blank-input validation quirk, reload reset, missing copy button, or minor latency spike.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">S4 / P3</td>
                  <td className="py-2.5 px-4 text-slate-600">Trivial cosmetic polish, minor spacing flaw, or low-impact accessibility enhancement.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Issue Classification Taxonomy
          </h2>
          <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-2 px-4 w-36">Type</th>
                  <th className="py-2 px-4">When to Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs leading-relaxed">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Defect (BUG-XXX)</td>
                  <td className="py-2.5 px-4 text-slate-600">Actual output contradicts expected behavior, breaks correctness/safety, or fabricates nonexistent repository symbols or files.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Usability (UX-XXX)</td>
                  <td className="py-2.5 px-4 text-slate-600">Feature works without errors, but unclear labels, weak feedback, missing Cancel control, or sidebar clipping creates friction.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Feature (FR-XXX)</td>
                  <td className="py-2.5 px-4 text-slate-600">New capability outside current scope that would meaningfully improve grounding, safety, or developer efficiency.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Scope & Entry/Exit Criteria */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">In-Scope vs Out-of-Scope</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p><strong className="text-slate-900">In-scope:</strong> Installation, activation, authentication, workspace indexing (<span className="font-mono text-xs">lib/</span> 6 files), file/line citation accuracy, Express 5 routing-location traps, non-existent symbol trap, diff review & revert (<span className="font-mono text-xs">// QA_MARKER_2026</span>), negative/prompt-injection checks, offline resilience, latency, persistence, and keyboard/narrow-viewport UX.</p>
            <p><strong className="text-slate-900">Out-of-scope:</strong> Production load testing, aggressive security penetration testing, competing extensions, permanent Express source edits, or billing/admin telemetry.</p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Entry & Exit Criteria</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p><strong className="text-slate-900">Entry:</strong> Clean <span className="font-mono text-xs">expressjs/express @ 43fca52d</span> checkout (<span className="font-mono text-xs">git status --porcelain</span> empty), VS Code + Marketplace access, verified baseline terminal outputs.</p>
            <p><strong className="text-slate-900">Exit:</strong> All 31 cases executed live (or marked Blocked with reason), 8 priority screenshots captured, confirmed issues formatted from templates, 5 reflections completed, clean git status after TC-030 revert, and Drive + email submitted before deadline.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
