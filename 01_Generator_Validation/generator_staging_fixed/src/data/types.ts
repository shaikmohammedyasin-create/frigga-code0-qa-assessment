export const PLACEHOLDER = '[FILL AFTER LIVE CODE0 TEST]' as const;

export type SeverityLevel = 'S1' | 'S2' | 'S3' | 'S4';
export type PriorityLevel = 'P0' | 'P1' | 'P2' | 'P3';
export type CoverageType =
  | 'Functional'
  | 'Negative'
  | 'Hallucination'
  | 'Resilience'
  | 'UX';

export type LiveStatus =
  | typeof PLACEHOLDER
  | 'Pass'
  | 'Fail'
  | 'Blocked'
  | 'Partial';

export interface TestCase {
  TC_ID: string;
  Category: string;
  Title: string;
  Preconditions: string;
  Steps: string;
  Test_Data_or_Prompt: string;
  Expected_Result: string;
  Actual_Result: string;
  Status: LiveStatus;
  Severity: SeverityLevel;
  Priority: PriorityLevel;
  Evidence_File: string;
  Notes: string;
  Coverage_Type: CoverageType;
}

export interface CoverageRow {
  rubricArea: string;
  rubricWeight: string;
  category: string;
  tcIds: string[];
  coverageType: CoverageType;
  status: string;
}

export interface EnvironmentState {
  os: string;
  ram: string;
  vscodeVersion: string;
  code0Version: string;
  nodeVersion: string;
  gitCommit: string;
  networkState: string;
  executedAt: string;
  testerNotes: string;
}

export interface ReflectionState {
  id: string;
  workflowNumber: number;
  title: string;
  relatedTcs: string;
  goal: string;
  promptUsed: string;
  howCode0Responded: string;
  independentVerification: string;
  verdict: string;
  qaImprovement: string;
}

export interface DeliverableMeta {
  id: string;
  filename: string;
  shortLabel: string;
  title: string;
  mimeType: string;
}
