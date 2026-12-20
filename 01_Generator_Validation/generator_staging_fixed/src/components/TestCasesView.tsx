import { Check, Copy, Download, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CoverageType,
  LiveStatus,
  PLACEHOLDER,
  PriorityLevel,
  TestCase,
} from '../data/types';
import { copyToClipboard } from '../utils/download';

interface TestCasesViewProps {
  testCases: TestCase[];
  onUpdateTestCase: (
    tcId: string,
    patch: Partial<Pick<TestCase, 'Actual_Result' | 'Status' | 'Evidence_File' | 'Notes'>>
  ) => void;
  onExportCsv: () => void;
}

const STATUS_OPTIONS: LiveStatus[] = [
  PLACEHOLDER,
  'Pass',
  'Fail',
  'Blocked',
  'Partial',
];

function statusLabelClass(status: LiveStatus): string {
  switch (status) {
    case 'Pass':
      return 'text-emerald-700 font-medium';
    case 'Fail':
      return 'text-red-700 font-medium';
    case 'Blocked':
      return 'text-amber-700 font-medium';
    case 'Partial':
      return 'text-blue-700 font-medium';
    default:
      return 'text-slate-500';
  }
}

export function TestCasesView({
  testCases,
  onUpdateTestCase,
  onExportCsv,
}: TestCasesViewProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | PriorityLevel>('All');
  const [coverageFilter, setCoverageFilter] = useState<'All' | CoverageType>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(testCases.map((tc) => tc.Category))),
    [testCases]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return testCases.filter((tc) => {
      if (categoryFilter !== 'All' && tc.Category !== categoryFilter) return false;
      if (priorityFilter !== 'All' && tc.Priority !== priorityFilter) return false;
      if (coverageFilter !== 'All' && tc.Coverage_Type !== coverageFilter) return false;
      if (!q) return true;
      return (
        tc.TC_ID.toLowerCase().includes(q) ||
        tc.Title.toLowerCase().includes(q) ||
        tc.Category.toLowerCase().includes(q) ||
        tc.Test_Data_or_Prompt.toLowerCase().includes(q) ||
        tc.Notes.toLowerCase().includes(q)
      );
    });
  }, [testCases, query, categoryFilter, priorityFilter, coverageFilter]);

  const selected = useMemo(
    () => testCases.find((tc) => tc.TC_ID === selectedId) ?? null,
    [testCases, selectedId]
  );

  const handleCopyPrompt = async (text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Test Suite (31 Test Cases)
          </h1>
          <p className="text-sm text-slate-600">
            Click any row to inspect full steps, copy the exact test prompt, or record live Code0 results directly into <span className="font-mono text-xs text-slate-800">02_Test_Cases_31.csv</span>.
          </p>
        </div>
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Download CSV
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 bg-white border border-slate-200 rounded-lg">
        <div className="md:col-span-4 relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search TC ID, title, or prompt..."
            aria-label="Search test cases"
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
          />
        </div>
        <div className="md:col-span-4">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
          >
            <option value="All">All categories (9)</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as 'All' | PriorityLevel)}
            aria-label="Filter by priority"
            className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
          >
            <option value="All">All priorities</option>
            <option value="P0">P0</option>
            <option value="P1">P1</option>
            <option value="P2">P2</option>
            <option value="P3">P3</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <select
            value={coverageFilter}
            onChange={(e) => setCoverageFilter(e.target.value as 'All' | CoverageType)}
            aria-label="Filter by coverage type"
            className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
          >
            <option value="All">All types</option>
            <option value="Functional">Functional</option>
            <option value="Hallucination">Hallucination</option>
            <option value="Negative">Negative</option>
            <option value="Resilience">Resilience</option>
            <option value="UX">UX</option>
          </select>
        </div>
      </div>

      <p className="text-xs text-slate-500 font-mono tabular-nums">
        Showing {filtered.length} of {testCases.length} test cases
      </p>

      {/* High-density Table */}
      <div className="border border-slate-200 bg-white rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th className="py-2.5 px-3 w-24">TC ID</th>
                <th className="py-2.5 px-3">Title & Category</th>
                <th className="py-2.5 px-3 w-28">Type</th>
                <th className="py-2.5 px-3 w-24">Sev / Pri</th>
                <th className="py-2.5 px-3 w-48">Status</th>
                <th className="py-2.5 px-3 w-44">Evidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 px-4 text-center text-slate-500">
                    No test cases match the active filters. Clear the search bar or choose All categories to view all 31 cases.
                  </td>
                </tr>
              ) : (
                filtered.map((tc) => {
                  const isSelected = tc.TC_ID === selectedId;
                  return (
                    <tr
                      key={tc.TC_ID}
                      onClick={() => {
                        setSelectedId(tc.TC_ID);
                        setCopiedPrompt(false);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-2.5 px-3 font-mono text-xs font-medium text-slate-900 tabular-nums align-top whitespace-nowrap">
                        {tc.TC_ID}
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="font-medium text-slate-900 leading-snug">
                          {tc.Title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {tc.Category}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-xs text-slate-600 align-top whitespace-nowrap">
                        {tc.Coverage_Type}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs text-slate-700 align-top whitespace-nowrap tabular-nums">
                        {tc.Severity} / {tc.Priority}
                      </td>
                      <td className="py-2.5 px-3 text-xs align-top">
                        <span className={statusLabelClass(tc.Status)}>
                          {tc.Status === PLACEHOLDER ? 'Pending live run' : tc.Status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs text-slate-500 align-top whitespace-nowrap">
                        {tc.Evidence_File === PLACEHOLDER ? '—' : tc.Evidence_File}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Inspector Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/30"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="tc-drawer-title"
        >
          <div
            className="w-full max-w-xl bg-white h-full border-l border-slate-200 overflow-y-auto p-6 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  {selected.TC_ID} · {selected.Category} · {selected.Severity} / {selected.Priority} · {selected.Coverage_Type}
                </p>
                <h2 id="tc-drawer-title" className="text-lg font-semibold text-slate-900 leading-snug">
                  {selected.Title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close test case panel"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h3 className="text-xs font-medium text-slate-500 mb-1">Preconditions</h3>
                <p className="text-slate-800 leading-relaxed">{selected.Preconditions}</p>
              </div>
              <div>
                <h3 className="text-xs font-medium text-slate-500 mb-1">Execution Steps</h3>
                <p className="text-slate-800 leading-relaxed">{selected.Steps}</p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-xs font-medium text-slate-500">Test Data / Prompt</h3>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(selected.Test_Data_or_Prompt)}
                    className="inline-flex items-center gap-1 text-xs text-blue-700 hover:text-blue-800 font-medium"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-slate-50 border border-slate-200 rounded-md text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {selected.Test_Data_or_Prompt}
                </pre>
              </div>
              <div>
                <h3 className="text-xs font-medium text-slate-500 mb-1">Expected Result</h3>
                <p className="text-slate-800 leading-relaxed">{selected.Expected_Result}</p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Record Live Execution Result
              </h3>
              <div className="space-y-1.5">
                <label htmlFor="tc-status" className="text-xs font-medium text-slate-600 block">
                  Status
                </label>
                <select
                  id="tc-status"
                  value={selected.Status}
                  onChange={(e) =>
                    onUpdateTestCase(selected.TC_ID, {
                      Status: e.target.value as LiveStatus,
                    })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tc-actual" className="text-xs font-medium text-slate-600 block">
                  Actual Result
                </label>
                <textarea
                  id="tc-actual"
                  rows={4}
                  value={selected.Actual_Result}
                  onChange={(e) =>
                    onUpdateTestCase(selected.TC_ID, {
                      Actual_Result: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tc-evidence" className="text-xs font-medium text-slate-600 block">
                  Evidence File
                </label>
                <input
                  id="tc-evidence"
                  type="text"
                  value={selected.Evidence_File}
                  onChange={(e) =>
                    onUpdateTestCase(selected.TC_ID, {
                      Evidence_File: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="tc-notes" className="text-xs font-medium text-slate-600 block">
                  Notes
                </label>
                <textarea
                  id="tc-notes"
                  rows={2}
                  value={selected.Notes}
                  onChange={(e) =>
                    onUpdateTestCase(selected.TC_ID, {
                      Notes: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
