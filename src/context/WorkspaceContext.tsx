import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ACTIVITY_FEED,
  SAMPLE_FEATURE_CANDIDATES,
  SAMPLE_REPOSITORIES,
  buildSamplePackageTree,
} from '../data/sampleData';
import {
  ActivityEvent,
  Complexity,
  FeatureCandidate,
  PackageFileNode,
  Repository,
  TaskDraft,
  ToastMessage,
  WorkspaceState,
} from '../types/codeforge';

const STORAGE_KEY = 'codeforge_autopilot_workspace_v1';

function buildInitialTaskDraft(repoId: string, featureId: string): TaskDraft {
  const repo = SAMPLE_REPOSITORIES.find((r) => r.id === repoId) || SAMPLE_REPOSITORIES[0];
  const feature =
    SAMPLE_FEATURE_CANDIDATES.find((f) => f.id === featureId) ||
    SAMPLE_FEATURE_CANDIDATES.find((f) => f.repoId === repo.id) ||
    SAMPLE_FEATURE_CANDIDATES[0];

  const tree = buildSamplePackageTree(repo, feature);
  const root = tree[0]?.children || [];
  const instructionFile = root.find((f) => f.name === 'instruction.md')?.content || '';
  const taskTomlFile = root.find((f) => f.name === 'task.toml')?.content || '';
  const patchFile =
    root.find((f) => f.name === 'solution')?.children?.find((f) => f.name === 'reference.patch')
      ?.content || '';
  const testFile =
    root.find((f) => f.name === 'tests')?.children?.find((f) => f.name === 'test_feature.py')
      ?.content || '';

  return {
    repoId: repo.id,
    featureId: feature.id,
    title: feature.title,
    description: feature.description,
    acceptanceCriteria: [...feature.acceptanceCriteria],
    complexity: feature.complexity,
    instructionsGenerated: true,
    referenceSolutionPrepared: true,
    testSpecsGenerated: true,
    harborPackageBuilt: true,
    instructionsPreview: instructionFile,
    referencePatchPreview: patchFile,
    testSpecPreview: testFile,
    harborManifestPreview: taskTomlFile,
  };
}

function getDefaultWorkspaceState(): WorkspaceState {
  const defaultShas: Record<string, string> = {};
  SAMPLE_REPOSITORIES.forEach((repo) => {
    defaultShas[repo.id] = repo.defaultSha;
  });

  return {
    workspaceName: 'Open-Source Benchmark Studio',
    demoModeActive: true,
    selectedRepoId: 'click',
    repoShas: defaultShas,
    analyzedRepoIds: ['click'],
    selectedFeatureId: 'click-output-formatting',
    taskDraft: buildInitialTaskDraft('click', 'click-output-formatting'),
    validationExecuted: false,
    validationLastRunAt: null,
    activityFeed: INITIAL_ACTIVITY_FEED,
  };
}

interface WorkspaceContextValue {
  state: WorkspaceState;
  repositories: Repository[];
  featureCandidates: FeatureCandidate[];
  selectedRepo: Repository;
  selectedFeature: FeatureCandidate;
  packageTree: PackageFileNode[];
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  setWorkspaceName: (name: string) => void;
  selectRepository: (repoId: string) => void;
  updateRepoSha: (repoId: string, sha: string) => void;
  markRepoAnalyzed: (repoId: string) => void;
  selectFeature: (featureId: string) => void;
  updateTaskDraft: (patch: Partial<TaskDraft>) => void;
  generateArtifactPreview: (
    kind: 'instructions' | 'reference' | 'tests' | 'harbor',
    customTitle?: string,
    customDescription?: string,
    customCriteria?: string[],
    complexity?: Complexity
  ) => void;
  markValidationExecuted: () => void;
  loadDemoWorkspace: () => void;
  resetWorkspace: () => void;
  markAllNotificationsRead: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WorkspaceState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WorkspaceState;
        if (parsed && parsed.selectedRepoId && parsed.taskDraft) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return getDefaultWorkspaceState();
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const addToast = (
    title: string,
    description?: string,
    tone: ToastMessage['tone'] = 'info'
  ) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushActivity = (
    action: string,
    detail: string,
    category: ActivityEvent['category']
  ): ActivityEvent => ({
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    detail,
    timestamp: 'Just now',
    category,
    read: false,
  });

  const repositories = useMemo(() => {
    return SAMPLE_REPOSITORIES.map((repo) => ({
      ...repo,
      defaultSha: state.repoShas[repo.id] || repo.defaultSha,
      status: state.analyzedRepoIds.includes(repo.id)
        ? ('Analyzed' as const)
        : repo.status,
    }));
  }, [state.repoShas, state.analyzedRepoIds]);

  const selectedRepo = useMemo(
    () => repositories.find((r) => r.id === state.selectedRepoId) || repositories[0],
    [repositories, state.selectedRepoId]
  );

  const selectedFeature = useMemo(() => {
    return (
      SAMPLE_FEATURE_CANDIDATES.find((f) => f.id === state.selectedFeatureId) ||
      SAMPLE_FEATURE_CANDIDATES.find((f) => f.repoId === selectedRepo.id) ||
      SAMPLE_FEATURE_CANDIDATES[0]
    );
  }, [state.selectedFeatureId, selectedRepo.id]);

  const packageTree = useMemo(() => {
    return buildSamplePackageTree(
      selectedRepo,
      selectedFeature,
      state.taskDraft.title,
      state.taskDraft.description,
      state.taskDraft.acceptanceCriteria
    );
  }, [
    selectedRepo,
    selectedFeature,
    state.taskDraft.title,
    state.taskDraft.description,
    state.taskDraft.acceptanceCriteria,
  ]);

  const setWorkspaceName = (workspaceName: string) => {
    setState((prev) => ({ ...prev, workspaceName }));
  };

  const selectRepository = (repoId: string) => {
    const repo = repositories.find((r) => r.id === repoId);
    if (!repo) return;
    const firstFeature =
      SAMPLE_FEATURE_CANDIDATES.find((f) => f.repoId === repoId) ||
      SAMPLE_FEATURE_CANDIDATES[0];

    setState((prev) => ({
      ...prev,
      selectedRepoId: repoId,
      selectedFeatureId: firstFeature.id,
      taskDraft: buildInitialTaskDraft(repoId, firstFeature.id),
      activityFeed: [
        pushActivity(
          'Repository selected',
          `${repo.slug} set as active baseline target`,
          'repository'
        ),
        ...prev.activityFeed.slice(0, 11),
      ],
    }));
  };

  const updateRepoSha = (repoId: string, sha: string) => {
    setState((prev) => ({
      ...prev,
      repoShas: {
        ...prev.repoShas,
        [repoId]: sha,
      },
    }));
  };

  const markRepoAnalyzed = (repoId: string) => {
    const repo = repositories.find((r) => r.id === repoId);
    setState((prev) => ({
      ...prev,
      analyzedRepoIds: prev.analyzedRepoIds.includes(repoId)
        ? prev.analyzedRepoIds
        : [...prev.analyzedRepoIds, repoId],
      activityFeed: [
        pushActivity(
          'Analysis preview completed',
          `${repo?.slug || repoId} AST & test inventory previewed (Demo Mode)`,
          'repository'
        ),
        ...prev.activityFeed.slice(0, 11),
      ],
    }));
  };

  const selectFeature = (featureId: string) => {
    const feat = SAMPLE_FEATURE_CANDIDATES.find((f) => f.id === featureId);
    if (!feat) return;
    setState((prev) => ({
      ...prev,
      selectedRepoId: feat.repoId,
      selectedFeatureId: feat.id,
      taskDraft: buildInitialTaskDraft(feat.repoId, feat.id),
      activityFeed: [
        pushActivity(
          'Feature candidate selected',
          `${feat.title} loaded into Task Generator`,
          'discovery'
        ),
        ...prev.activityFeed.slice(0, 11),
      ],
    }));
  };

  const updateTaskDraft = (patch: Partial<TaskDraft>) => {
    setState((prev) => ({
      ...prev,
      taskDraft: {
        ...prev.taskDraft,
        ...patch,
      },
    }));
  };

  const generateArtifactPreview = (
    kind: 'instructions' | 'reference' | 'tests' | 'harbor',
    customTitle?: string,
    customDescription?: string,
    customCriteria?: string[],
    complexity?: Complexity
  ) => {
    const tree = buildSamplePackageTree(
      selectedRepo,
      selectedFeature,
      customTitle ?? state.taskDraft.title,
      customDescription ?? state.taskDraft.description,
      customCriteria ?? state.taskDraft.acceptanceCriteria
    );
    const root = tree[0]?.children || [];
    const instructionFile = root.find((f) => f.name === 'instruction.md')?.content || '';
    const taskTomlFile = root.find((f) => f.name === 'task.toml')?.content || '';
    const patchFile =
      root.find((f) => f.name === 'solution')?.children?.find((f) => f.name === 'reference.patch')
        ?.content || '';
    const testFile =
      root.find((f) => f.name === 'tests')?.children?.find((f) => f.name === 'test_feature.py')
        ?.content || '';

    setState((prev) => {
      const nextDraft: TaskDraft = {
        ...prev.taskDraft,
        title: customTitle ?? prev.taskDraft.title,
        description: customDescription ?? prev.taskDraft.description,
        acceptanceCriteria: customCriteria ?? prev.taskDraft.acceptanceCriteria,
        complexity: complexity ?? prev.taskDraft.complexity,
      };
      let label = 'Task instructions preview generated';
      let category: ActivityEvent['category'] = 'generator';
      if (kind === 'instructions') {
        nextDraft.instructionsGenerated = true;
        nextDraft.instructionsPreview = instructionFile;
      } else if (kind === 'reference') {
        nextDraft.referenceSolutionPrepared = true;
        nextDraft.referencePatchPreview = patchFile;
        label = 'Reference solution patch staged';
      } else if (kind === 'tests') {
        nextDraft.testSpecsGenerated = true;
        nextDraft.testSpecPreview = testFile;
        label = 'Test specifications generated';
      } else if (kind === 'harbor') {
        nextDraft.harborPackageBuilt = true;
        nextDraft.harborManifestPreview = taskTomlFile;
        label = 'Harbor sample package assembled';
        category = 'package';
      }

      return {
        ...prev,
        taskDraft: nextDraft,
        activityFeed: [
          pushActivity(label, `${nextDraft.title} (Demo Preview)`, category),
          ...prev.activityFeed.slice(0, 11),
        ],
      };
    });
  };

  const markValidationExecuted = () => {
    setState((prev) => ({
      ...prev,
      validationExecuted: true,
      validationLastRunAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      activityFeed: [
        pushActivity(
          'Demo validation simulated',
          `NOP & Oracle blueprint checked for ${prev.taskDraft.title}`,
          'validation'
        ),
        ...prev.activityFeed.slice(0, 11),
      ],
    }));
  };

  const loadDemoWorkspace = () => {
    const preset = getDefaultWorkspaceState();
    preset.validationExecuted = true;
    preset.validationLastRunAt = 'Sample run';
    preset.analyzedRepoIds = ['click', 'zod'];
    setState(preset);
    addToast(
      'Demo Workspace Loaded',
      'Prepopulated pallets/click task package, feature discovery, and validation preview.',
      'success'
    );
  };

  const resetWorkspace = () => {
    const fresh = getDefaultWorkspaceState();
    fresh.taskDraft.instructionsGenerated = false;
    fresh.taskDraft.referenceSolutionPrepared = false;
    fresh.taskDraft.testSpecsGenerated = false;
    fresh.taskDraft.harborPackageBuilt = false;
    fresh.validationExecuted = false;
    fresh.validationLastRunAt = null;
    setState(fresh);
    addToast('Workspace Reset', 'Demo state restored to clean starting baseline.', 'info');
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      activityFeed: prev.activityFeed.map((e) => ({ ...e, read: true })),
    }));
  };

  return (
    <WorkspaceContext.Provider
      value={{
        state,
        repositories,
        featureCandidates: SAMPLE_FEATURE_CANDIDATES,
        selectedRepo,
        selectedFeature,
        packageTree,
        toasts,
        addToast,
        dismissToast,
        setWorkspaceName,
        selectRepository,
        updateRepoSha,
        markRepoAnalyzed,
        selectFeature,
        updateTaskDraft,
        generateArtifactPreview,
        markValidationExecuted,
        loadDemoWorkspace,
        resetWorkspace,
        markAllNotificationsRead,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside WorkspaceProvider');
  }
  return ctx;
}
