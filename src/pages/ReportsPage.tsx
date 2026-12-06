import {
  CheckCircle2,
  Download,
  FileBarChart2,
  GitCommitHorizontal,
  PackageCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';
import { triggerFileDownload } from '../utils/archive';

export function ReportsPage() {
  const {
    state,
    selectedRepo,
    selectedFeature,
    addToast,
  } = useWorkspace();

  const baselineSha = state.repoShas[selectedRepo.id] || selectedRepo.defaultSha;

  const workflowStages = [
    { label: 'Repository Intake', completed: true },
    {
      label: 'Codebase Analysis',
      completed: state.analyzedRepoIds.includes(selectedRepo.id),
    },
    { label: 'Feature Discovery', completed: true },
    {
      label: 'Task Instructions',
      completed: state.taskDraft.instructionsGenerated,
    },
    {
      label: 'Reference Solution',
      completed: state.taskDraft.referenceSolutionPrepared,
    },
    {
      label: 'Test Specifications',
      completed: state.taskDraft.testSpecsGenerated,
    },
    {
      label: 'Harbor Packaging',
      completed: state.taskDraft.harborPackageBuilt,
    },
    {
      label: 'Demo Validation',
      completed: state.validationExecuted,
    },
  ];

  const completedTotal = workflowStages.filter((s) => s.completed).length;
  const completionRate = Math.round((completedTotal / workflowStages.length) * 100);

  const qualityChecklist = [
    {
      label: '40-character baseline commit SHA validated',
      done: /^[0-9a-fA-F]{40}$/.test(baselineSha.trim()),
    },
    {
      label: 'Feature scope bounded to documented repository modules',
      done: selectedFeature.targetFiles.length > 0,
    },
    {
      label: 'Acceptance criteria & behavioral requirements authored',
      done: state.taskDraft.acceptanceCriteria.length > 0,
    },
    {
      label: 'fail_to_pass.json and pass_to_pass.json manifests separated',
      done: state.taskDraft.testSpecsGenerated,
    },
    {
      label: 'Harbor v1 directory structure & Dockerfile assembled',
      done: state.taskDraft.harborPackageBuilt,
    },
    {
      label: 'NOP & Oracle validation blueprint previewed (Demo Mode)',
      done: state.validationExecuted,
    },
  ];

  const handleDownloadReport = () => {
    const markdown = `# CodeForge Autopilot — Illustrative Sample Report

> **Notice:** Generated from CodeForge Autopilot Demo Mode workspace state. Simulated results are illustrative and do not represent live container execution.

## 1. Repository & Baseline
- **Repository:** ${selectedRepo.slug}
- **Language / Runtime:** ${selectedRepo.language} (${selectedRepo.runtimeVersion})
- **Baseline Commit SHA:** \`${baselineSha}\`
- **Test Framework:** ${selectedRepo.testFramework}

## 2. Feature Task Summary
- **Task Title:** ${state.taskDraft.title}
- **Complexity:** ${state.taskDraft.complexity}
- **Description:** ${state.taskDraft.description}

### Acceptance Criteria
${state.taskDraft.acceptanceCriteria.map((c, i) => `${i + 1}. ${c}`).join('\n')}

## 3. Harbor Package Structure
\`\`\`
task-package/
  instruction.md
  task.toml
  solution/
    reference.patch
  tests/
    test_feature.py
    test_regression.py
    fail_to_pass.json
    pass_to_pass.json
  environment/
    Dockerfile
\`\`\`

## 4. Test Specification & Validation Status
- **Demo Validation Status:** ${
      state.validationExecuted
        ? `Simulated Preview Complete (${state.validationLastRunAt || 'Session'})`
        : 'Pending Demo Simulation'
    }
- **NOP Check Model:** Newly added feature tests expected to FAIL on unchanged baseline; regression suite PASS.
- **Oracle Check Model:** Reference patch expected to PASS both feature and regression suites.
- **Workflow Completion:** ${completionRate}% (${completedTotal}/${workflowStages.length} stages)
`;

    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const filename = `${selectedRepo.id}-${selectedFeature.id}-sample-report.md`;
    triggerFileDownload(blob, filename);
    addToast('Sample Report Downloaded', `Saved ${filename}.`, 'success');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#22D3EE] mb-1">
            ILLUSTRATIVE SUMMARY REPORT · DEMO MODE
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Evaluation & Package Report
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Consolidated specification summary, package structure, and illustrative validation readiness.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadReport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Download className="w-4 h-4" />
          Download Sample Report
        </button>
      </div>

      {/* Top Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-5 space-y-2">
          <div className="text-xs font-mono text-[#94A3B8]">
            Selected Repository
          </div>
          <p className="font-display font-semibold text-xl text-[#F8FAFC]">
            {selectedRepo.slug}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {selectedRepo.language} · {selectedRepo.testFramework}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-5 space-y-2">
          <div className="text-xs font-mono text-[#94A3B8] flex items-center gap-1.5">
            <GitCommitHorizontal className="w-3.5 h-3.5 text-[#8B5CF6]" />
            Baseline Commit
          </div>
          <p className="font-mono text-xs text-[#22D3EE] break-all pt-1">
            {baselineSha}
          </p>
          <p className="text-xs text-[#94A3B8]">Branch: {selectedRepo.branch}</p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-5 space-y-2">
          <div className="text-xs font-mono text-[#94A3B8]">
            Validation Status (Demo)
          </div>
          <p className="font-display font-semibold text-xl text-[#F8FAFC]">
            {state.validationExecuted ? 'Demo Simulated' : 'Preview Ready'}
          </p>
          <p className="text-xs text-[#94A3B8]">
            {state.validationExecuted
              ? 'Illustrative NOP & Oracle blueprint checked'
              : 'Run Demo Validation to preview log'}
          </p>
        </div>
      </div>

      {/* Feature Task Summary + Workflow Completion Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2.5">
              <FileBarChart2 className="w-5 h-5 text-[#8B5CF6]" />
              <h2 className="font-display font-semibold text-lg text-[#F8FAFC]">
                Feature Task Summary
              </h2>
            </div>
            <span className="font-mono text-xs text-[#22D3EE]">
              {state.taskDraft.complexity}
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-semibold text-base text-[#F8FAFC]">
              {state.taskDraft.title}
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {state.taskDraft.description}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
              Acceptance Criteria
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {state.taskDraft.acceptanceCriteria.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-800/80 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
              Test Specification Summary
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-800 bg-[#080B14] p-3.5">
                <div className="font-mono text-amber-300 mb-1">fail_to_pass.json</div>
                <p className="text-[#94A3B8]">
                  {selectedFeature.suggestedTestScenarios.length} targeted feature assertions verifying new behavior.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#080B14] p-3.5">
                <div className="font-mono text-[#22D3EE] mb-1">pass_to_pass.json</div>
                <p className="text-[#94A3B8]">
                  Baseline {selectedRepo.testFramework} regression targets guarding existing APIs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Workflow Completion + Package Structure */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
                Workflow Completion
              </h2>
              <span className="font-mono text-sm tabular-nums text-[#22D3EE]">
                {completionRate}%
              </span>
            </div>

            <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#22D3EE]"
                style={{ width: `${completionRate}%` }}
              />
            </div>

            <div className="space-y-2 pt-1">
              {workflowStages.map((stage, i) => (
                <div
                  key={stage.label}
                  className="flex items-center justify-between text-xs py-1"
                >
                  <span className="text-slate-300">
                    <span className="font-mono text-[#94A3B8] mr-2">0{i + 1}</span>
                    {stage.label}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      stage.completed ? 'text-[#22D3EE]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {stage.completed ? 'Ready' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-[#8B5CF6]" />
                <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
                  Package Structure
                </h2>
              </div>
              <Link to="/app/packages" className="text-xs text-[#22D3EE] hover:underline">
                Open Files
              </Link>
            </div>
            <pre className="rounded-xl border border-slate-800 bg-[#080B14] p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
{`task-package/
├── instruction.md
├── task.toml
├── solution/reference.patch
├── tests/
│   ├── test_feature.py
│   ├── test_regression.py
│   ├── fail_to_pass.json
│   └── pass_to_pass.json
└── environment/Dockerfile`}
            </pre>
          </div>
        </div>
      </div>

      {/* Quality Checklist */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
        <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
          Quality Checklist
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {qualityChecklist.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800 bg-[#080B14] px-4 py-3 flex items-start gap-2.5 text-xs"
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  item.done ? 'text-[#22D3EE]' : 'text-slate-600'
                }`}
              />
              <span className="text-slate-300 leading-relaxed">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
