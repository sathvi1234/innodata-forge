export type Language = 'Python' | 'TypeScript' | 'C++';

export type Complexity = 'Moderate' | 'High' | 'Architectural';

export interface Repository {
  id: string;
  slug: string;
  owner: string;
  name: string;
  language: Language;
  description: string;
  status: 'Ready' | 'Analyzed' | 'Indexed';
  defaultSha: string;
  branch: string;
  filesCount: number;
  testFramework: string;
  runtimeVersion: string;
  keyModules: string[];
  analysisSummary: string[];
}

export interface FeatureCandidate {
  id: string;
  repoId: string;
  title: string;
  description: string;
  complexity: Complexity;
  estimatedEffort: string;
  implementationScope: string[];
  expectedBehavior: string[];
  acceptanceCriteria: string[];
  suggestedTestScenarios: string[];
  targetFiles: string[];
}

export interface TaskDraft {
  repoId: string;
  featureId: string;
  title: string;
  description: string;
  acceptanceCriteria: string[];
  complexity: Complexity;
  instructionsGenerated: boolean;
  referenceSolutionPrepared: boolean;
  testSpecsGenerated: boolean;
  harborPackageBuilt: boolean;
  instructionsPreview: string;
  referencePatchPreview: string;
  testSpecPreview: string;
  harborManifestPreview: string;
}

export interface PackageFileNode {
  name: string;
  path: string;
  type: 'folder' | 'file';
  language?: 'markdown' | 'toml' | 'diff' | 'python' | 'json' | 'dockerfile';
  size?: string;
  modified?: string;
  content?: string;
  children?: PackageFileNode[];
}

export type ValidationStageStatus = 'idle' | 'running' | 'completed';

export interface ValidationStageState {
  id: 'baseline' | 'feature' | 'regression' | 'harbor';
  title: string;
  subtitle: string;
  mode: 'NOP' | 'Oracle' | 'Harbor';
  status: ValidationStageStatus;
  duration: string;
  summary: string;
}

export interface ActivityEvent {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  category: 'repository' | 'discovery' | 'generator' | 'validation' | 'package';
  read?: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'info' | 'success' | 'warning';
}

export interface WorkspaceState {
  workspaceName: string;
  demoModeActive: boolean;
  selectedRepoId: string;
  repoShas: Record<string, string>;
  analyzedRepoIds: string[];
  selectedFeatureId: string;
  taskDraft: TaskDraft;
  validationExecuted: boolean;
  validationLastRunAt: string | null;
  activityFeed: ActivityEvent[];
}
