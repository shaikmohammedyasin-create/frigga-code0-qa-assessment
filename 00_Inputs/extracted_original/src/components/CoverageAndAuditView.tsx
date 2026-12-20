import { CheckCircle2, AlertCircle } from 'lucide-react';
import { COVERAGE_MATRIX_ROWS, PRIORITY_SCREENSHOTS } from '../data/testCases';
import { PLACEHOLDER, TestCase } from '../data/types';
import { AuditResult } from '../utils/audit';

interface CoverageAndAuditViewProps {
  testCases: TestCase[];
  auditResults: AuditResult[];
}

export function CoverageAndAuditView({
  testCases,
  auditResults,
}: CoverageAndAuditViewProps) {
  const tcMap = new Map(testCases.map((tc) => [tc.TC_ID, tc]));

  const summarizeStatus = (ids: readonly string[]) => {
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
      .join(' · ');
  };

  const allUniqueIds = Array.from(
    new Set(COVERAGE_MATRIX_ROWS.flatMap((row) => row.tcIds))
  ).sort();
  const totalMapped = COVERAGE_MATRIX_ROWS.reduce((sum, r) => sum + r.tcIds.length, 0);

  return (
    <div className="space-y-10">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Scenario Coverage Matrix & Self-Audit
        </h1>
        <p className="text-sm text-slate-600">
          Maps every Frigga Cloud Labs evaluation rubric area directly to unique test case IDs with zero orphan categories.
        </p>
      </div>

      {/* Coverage Matrix Table */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900">
          Rubric Coverage Matrix (03_Scenario_Coverage_Matrix.md)
        </h2>
        <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-2.5 px-4">Evaluation Area</th>
                  <th className="py-2.5 px-4">Test Category</th>
                  <th className="py-2.5 px-4">Mapped TC IDs</th>
                  <th className="py-2.5 px-4 text-right w-20">Count</th>
                  <th className="py-2.5 px-4 w-32">Coverage Type</th>
                  <th className="py-2.5 px-4 w-52">Live Run Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COVERAGE_MATRIX_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-4 text-slate-700 whitespace-nowrap">
                      {row.rubricArea}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {row.category}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-700">
                      {row.tcIds.join(', ')}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-900">
                      {row.tcIds.length}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {row.coverageType}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600 font-mono">
                      {summarizeStatus(row.tcIds)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-300 bg-slate-50 font-medium text-slate-900">
                  <td className="py-3 px-4">Total Coverage Summary</td>
                  <td className="py-3 px-4">9 Categories (0 Orphans)</td>
                  <td className="py-3 px-4 font-mono text-xs">
                    {allUniqueIds[0]}–{allUniqueIds[allUniqueIds.length - 1]} ({allUniqueIds.length} unique)
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">
                    {totalMapped}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">
                    All 5 types
                  </td>
                  <td className="py-3 px-4 text-xs font-mono text-slate-700">
                    {summarizeStatus(allUniqueIds)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* Priority Screenshot Checklist */}
      <section className="space-y-3 border-t border-slate-200 pt-8">
        <h2 className="text-base font-semibold text-slate-900">
          Priority Evidence Captures (8 Required Screenshots)
        </h2>
        <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-2.5 px-4 w-12">#</th>
                  <th className="py-2.5 px-4 w-56">Evidence File</th>
                  <th className="py-2.5 px-4 w-32">Related TC</th>
                  <th className="py-2.5 px-4">What to Capture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PRIORITY_SCREENSHOTS.map((shot, idx) => (
                  <tr key={shot.filename} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-4 font-mono text-xs tabular-nums text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                      {shot.filename}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {shot.relatedTc}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 text-xs leading-relaxed">
                      {shot.whatToCapture}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Automated Self-Audit Table */}
      <section className="space-y-3 border-t border-slate-200 pt-8">
        <h2 className="text-base font-semibold text-slate-900">
          Automated Pack Integrity Self-Audit
        </h2>
        <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                  <th className="py-2.5 px-4 w-72">Verification Check</th>
                  <th className="py-2.5 px-4 w-28">Result</th>
                  <th className="py-2.5 px-4">Observed Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {auditResults.map((item) => (
                  <tr key={item.label}>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {item.label}
                    </td>
                    <td className="py-2.5 px-4">
                      {item.passed ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Check
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600 font-mono">
                      {item.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
