/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CoverageAndAuditView } from './components/CoverageAndAuditView';
import { DeliverablesView } from './components/DeliverablesView';
import { OverviewAndPlanView } from './components/OverviewAndPlanView';
import { TemplatesAndRunbookView } from './components/TemplatesAndRunbookView';
import { TestCasesView } from './components/TestCasesView';
import {
  DELIVERABLES,
  generateTestCasesCsv,
  getDeliverableContent,
} from './data/generators';
import {
  BASE_TEST_CASES,
  INITIAL_ENVIRONMENT,
  INITIAL_REFLECTIONS,
} from './data/testCases';
import {
  EnvironmentState,
  PLACEHOLDER,
  ReflectionState,
  TestCase,
} from './data/types';
import { runSelfAudit } from './utils/audit';
import { downloadTextFile } from './utils/download';

type ActiveSection =
  | 'plan'
  | 'cases'
  | 'coverage'
  | 'templates'
  | 'deliverables';

const STORAGE_KEY = 'code0_qa_pack_state_v1';

interface SavedState {
  env: EnvironmentState;
  testCases: TestCase[];
  reflections: ReflectionState[];
}

function loadInitialState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        env: INITIAL_ENVIRONMENT,
        testCases: BASE_TEST_CASES,
        reflections: INITIAL_REFLECTIONS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    const validCases =
      Array.isArray(parsed.testCases) && parsed.testCases.length === 31
        ? parsed.testCases
        : BASE_TEST_CASES;
    const validEnv =
      parsed.env && typeof parsed.env === 'object'
        ? { ...INITIAL_ENVIRONMENT, ...parsed.env }
        : INITIAL_ENVIRONMENT;
    const validReflections =
      Array.isArray(parsed.reflections) && parsed.reflections.length === 5
        ? parsed.reflections
        : INITIAL_REFLECTIONS;
    return {
      env: validEnv,
      testCases: validCases,
      reflections: validReflections,
    };
  } catch {
    return {
      env: INITIAL_ENVIRONMENT,
      testCases: BASE_TEST_CASES,
      reflections: INITIAL_REFLECTIONS,
    };
  }
}

export default function App() {
  const [section, setSection] = useState<ActiveSection>('plan');
  const [state, setState] = useState<SavedState>(loadInitialState);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted iframe contexts
    }
  }, [state]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  const handleChangeEnv = (field: keyof EnvironmentState, value: string) => {
    setState((prev) => ({
      ...prev,
      env: {
        ...prev.env,
        [field]: value,
      },
    }));
  };

  const handleUpdateTestCase = (
    tcId: string,
    patch: Partial<
      Pick<TestCase, 'Actual_Result' | 'Status' | 'Evidence_File' | 'Notes'>
    >
  ) => {
    setState((prev) => ({
      ...prev,
      testCases: prev.testCases.map((tc) =>
        tc.TC_ID === tcId ? { ...tc, ...patch } : tc
      ),
    }));
  };

  const handleUpdateReflection = (
    id: string,
    field: 'howCode0Responded' | 'verdict' | 'qaImprovement',
    value: string
  ) => {
    setState((prev) => ({
      ...prev,
      reflections: prev.reflections.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      ),
    }));
  };

  const handleExportCsv = () => {
    downloadTextFile(
      '02_Test_Cases_31.csv',
      generateTestCasesCsv(state.testCases),
      'text/csv;charset=utf-8'
    );
    showToast('Downloaded 02_Test_Cases_31.csv');
  };

  const handleExportAll = () => {
    DELIVERABLES.forEach((file, index) => {
      window.setTimeout(() => {
        const content = getDeliverableContent(
          file.id,
          state.testCases,
          state.env,
          state.reflections
        );
        downloadTextFile(file.filename, content, file.mimeType);
      }, index * 140);
    });
    showToast('Exporting all 7 deliverable files');
  };

  const handleResetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      env: INITIAL_ENVIRONMENT,
      testCases: BASE_TEST_CASES,
      reflections: INITIAL_REFLECTIONS,
    });
    showToast('Reset to clean unexecuted baseline');
  };

  const executedCount = useMemo(
    () =>
      state.testCases.filter(
        (tc) => tc.Status !== PLACEHOLDER || tc.Actual_Result !== PLACEHOLDER
      ).length,
    [state.testCases]
  );

  const auditResults = useMemo(
    () => runSelfAudit(state.testCases, state.env, state.reflections),
    [state.testCases, state.env, state.reflections]
  );

  const navItems: Array<{ id: ActiveSection; label: string }> = [
    { id: 'plan', label: 'Test Plan' },
    { id: 'cases', label: 'Test Cases' },
    { id: 'coverage', label: 'Coverage' },
    { id: 'templates', label: 'Templates' },
    { id: 'deliverables', label: 'Deliverables' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-zone single-row header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setSection('plan')}
            className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Code0 QA Pack
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'text-slate-900 border-blue-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <button
            type="button"
            onClick={handleExportAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Export All Files
          </button>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Mobile sections"
          className="md:hidden flex items-center gap-4 px-4 pb-2.5 overflow-x-auto text-xs font-medium"
        >
          {navItems.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`pb-1 whitespace-nowrap shrink-0 border-b-2 ${
                  active
                    ? 'text-slate-900 border-blue-700'
                    : 'text-slate-600 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {section === 'plan' && (
          <OverviewAndPlanView
            env={state.env}
            onChangeEnv={handleChangeEnv}
            executedCount={executedCount}
            totalCount={state.testCases.length}
          />
        )}
        {section === 'cases' && (
          <TestCasesView
            testCases={state.testCases}
            onUpdateTestCase={handleUpdateTestCase}
            onExportCsv={handleExportCsv}
          />
        )}
        {section === 'coverage' && (
          <CoverageAndAuditView
            testCases={state.testCases}
            auditResults={auditResults}
          />
        )}
        {section === 'templates' && (
          <TemplatesAndRunbookView
            reflections={state.reflections}
            onUpdateReflection={handleUpdateReflection}
          />
        )}
        {section === 'deliverables' && (
          <DeliverablesView
            testCases={state.testCases}
            env={state.env}
            reflections={state.reflections}
            onExportAll={handleExportAll}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Mohammed Yasin Shaik · Task 2 Practical Assessment · Frigga Cloud Labs
          </span>
          <span className="font-mono">
            Target: expressjs/express (master @ 43fca52d · Express 5.3.0)
          </span>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-slate-900 text-white text-xs font-medium rounded-md border border-slate-800"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
