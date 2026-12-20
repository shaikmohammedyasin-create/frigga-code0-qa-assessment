import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { DELIVERABLES, getDeliverableContent } from '../data/generators';
import { EnvironmentState, ReflectionState, TestCase } from '../data/types';
import { copyToClipboard, downloadTextFile } from '../utils/download';

interface DeliverablesViewProps {
  testCases: TestCase[];
  env: EnvironmentState;
  reflections: ReflectionState[];
  onExportAll: () => void;
  onResetAll: () => void;
}

export function DeliverablesView({
  testCases,
  env,
  reflections,
  onExportAll,
  onResetAll,
}: DeliverablesViewProps) {
  const [activeId, setActiveId] = useState('01');
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const activeMeta = DELIVERABLES.find((d) => d.id === activeId) ?? DELIVERABLES[0];
  const content = getDeliverableContent(activeMeta.id, testCases, env, reflections);

  const handleCopy = async () => {
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            All 7 Deliverable Files (Full Raw Output)
          </h1>
          <p className="text-sm text-slate-600">
            Inspect exact untruncated contents generated live from your workspace state. Copy any file or download individual deliverables for Google Drive upload.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {confirmReset ? (
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3 py-2 text-xs font-medium text-white bg-red-700 rounded-md hover:bg-red-800 whitespace-nowrap"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Baseline
            </button>
          )}
          <button
            type="button"
            onClick={onExportAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download All 7
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <nav
          aria-label="Deliverable files"
          className="lg:col-span-3 border border-slate-200 bg-white rounded-lg divide-y divide-slate-200"
        >
          {DELIVERABLES.map((file) => {
            const isActive = file.id === activeMeta.id;
            return (
              <button
                key={file.id}
                type="button"
                onClick={() => {
                  setActiveId(file.id);
                  setCopied(false);
                }}
                className={`w-full text-left px-4 py-3 transition-colors block ${
                  isActive ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <span
                  className={`block text-xs font-medium ${
                    isActive ? 'text-blue-800' : 'text-slate-900'
                  }`}
                >
                  {file.shortLabel}
                </span>
                <span className="block text-[11px] font-mono text-slate-500 truncate mt-0.5">
                  {file.filename}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="lg:col-span-9 border border-slate-200 bg-white rounded-lg overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
            <div className="min-w-0">
              <p className="text-xs font-mono font-medium text-slate-900 truncate">
                {activeMeta.filename}
              </p>
              <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                {content.split('\n').length} lines · {content.length.toLocaleString()} characters
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 bg-white text-slate-700 rounded-md hover:bg-slate-100 whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy File
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(activeMeta.filename, content, activeMeta.mimeType)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-md hover:bg-slate-800 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download
              </button>
            </div>
          </div>

          <pre className="p-5 text-xs font-mono text-slate-800 whitespace-pre-wrap overflow-x-auto leading-relaxed max-h-[68vh] overflow-y-auto">
            {content}
          </pre>
        </div>
      </div>
    </div>
  );
}
