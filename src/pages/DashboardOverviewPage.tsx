import {
  ArrowRight,
  Box,
  CheckCircle2,
  Compass,
  GitBranch,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';

const TIMELINE_SERIES = [
  { label: 'Mon', repos: 1, candidates: 2, packages: 1 },
  { label: 'Tue', repos: 2, candidates: 3, packages: 2 },
  { label: 'Wed', repos: 2, candidates: 4, packages: 3 },
  { label: 'Thu', repos: 3, candidates: 5, packages: 4 },
  { label: 'Fri', repos: 3, candidates: 5, packages: 5 },
];

export function DashboardOverviewPage() {
  const {
    state,
    repositories,
    featureCandidates,
    selectedRepo,
    selectedFeature,
    selectRepository,
    selectFeature,
    addToast,
  } = useWorkspace();

  const pipelineSteps = [
    { label: 'Repository Intake', done: true },
    {
      label: 'Codebase Analysis',
      done: state.analyzedRepoIds.includes(selectedRepo.id),
    },
    { label: 'Feature Discovery', done: Boolean(selectedFeature) },
    {
      label: 'Task Instructions',
      done: state.taskDraft.instructionsGenerated,
    },
    {
      label: 'Reference Patch',
      done: state.taskDraft.referenceSolutionPrepared,
    },
    { label: 'Test Specs', done: state.taskDraft.testSpecsGenerated },
    { label: 'Harbor Package', done: state.taskDraft.harborPackageBuilt },
    { label: 'Demo Validation', done: state.validationExecuted },
  ];

  const completedCount = pipelineSteps.filter((s) => s.done).length;
  const progressPct = Math.round((completedCount / pipelineSteps.length) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] mb-1.5">
            <span>ILLUSTRATIVE DEMO WORKSPACE</span>
            <span className="text-slate-600">·</span>
            <span className="text-[#94A3B8]">{selectedRepo.slug}</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Welcome to CodeForge.
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Your automated coding task generation workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/app/repositories"
            className="px-3.5 py-2 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-[#F8FAFC] transition-colors"
          >
            Switch Repository
          </Link>
          <Link
            to="/app/generator"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity"
          >
            Open Task Generator
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Link
          to="/app/repositories"
          className="rounded-2xl border border-slate-800/80 bg-[#111827]/80 hover:border-slate-700 p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
            <span>Repositories</span>
            <GitBranch className="w-4 h-4 text-[#8B5CF6]" />
          </div>
          <p className="font-display font-bold text-3xl tabular-nums text-[#F8FAFC]">
            03
          </p>
          <p className="text-xs text-[#94A3B8] mt-2">
            Illustrative sample set · Python, TS, C++
          </p>
        </Link>

        <Link
          to="/app/discovery"
          className="rounded-2xl border border-slate-800/80 bg-[#111827]/80 hover:border-slate-700 p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
            <span>Feature Candidates</span>
            <Compass className="w-4 h-4 text-[#6366F1]" />
          </div>
          <p className="font-display font-bold text-3xl tabular-nums text-[#F8FAFC]">
            05
          </p>
          <p className="text-xs text-[#94A3B8] mt-2">
            Illustrative sample set · Scoped specs
          </p>
        </Link>

        <Link
          to="/app/packages"
          className="rounded-2xl border border-slate-800/80 bg-[#111827]/80 hover:border-slate-700 p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
            <span>Task Packages</span>
            <Box className="w-4 h-4 text-[#22D3EE]" />
          </div>
          <p className="font-display font-bold text-3xl tabular-nums text-[#F8FAFC]">
            05
          </p>
          <p className="text-xs text-[#94A3B8] mt-2">
            Illustrative sample set · Harbor v1 layout
          </p>
        </Link>

        <Link
          to="/app/validation"
          className="rounded-2xl border border-slate-800/80 bg-[#111827]/80 hover:border-slate-700 p-5 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
            <span>Validation Runs</span>
            <ShieldCheck className="w-4 h-4 text-[#22D3EE]" />
          </div>
          <p className="font-display font-bold text-3xl text-[#F8FAFC]">
            Preview
          </p>
          <p className="text-xs text-[#94A3B8] mt-2">
            {state.validationExecuted
              ? `Demo run simulated (${state.validationLastRunAt})`
              : 'Interactive NOP / Oracle simulation ready'}
          </p>
        </Link>
      </div>

      {/* Main Split: Pipeline Progress & Repository Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pipeline Progress */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-semibold text-lg text-[#F8FAFC]">
                Active Pipeline Progress
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {selectedRepo.slug} · {selectedFeature.title}
              </p>
            </div>
            <span className="font-mono text-sm tabular-nums text-[#22D3EE]">
              {progressPct}%
            </span>
          </div>

          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#22D3EE] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {pipelineSteps.map((step, i) => (
              <div
                key={step.label}
                className={`rounded-xl border px-3 py-2.5 text-xs ${
                  step.done
                    ? 'border-[#8B5CF6]/40 bg-[#111827] text-[#F8FAFC]'
                    : 'border-slate-800/80 bg-[#080B14] text-[#94A3B8]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[11px] tabular-nums text-[#94A3B8]">
                    0{i + 1}
                  </span>
                  {step.done && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE]" />
                  )}
                </div>
                <p className="font-medium leading-snug">{step.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Repository Activity Timeline Visualization */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-semibold text-lg text-[#F8FAFC]">
                Repository Activity Timeline
              </h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Illustrative sample workspace progression
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8]">Demo Data</span>
          </div>

          <div className="grid grid-cols-5 gap-3 items-end h-40 pt-4 border-b border-slate-800/80 pb-3">
            {TIMELINE_SERIES.map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1 h-28">
                  <div
                    className="w-2.5 rounded-t bg-[#8B5CF6]/80"
                    style={{ height: `${(bar.repos / 5) * 100}%` }}
                    title={`Repositories: ${bar.repos}`}
                  />
                  <div
                    className="w-2.5 rounded-t bg-[#6366F1]/85"
                    style={{ height: `${(bar.candidates / 5) * 100}%` }}
                    title={`Candidates: ${bar.candidates}`}
                  />
                  <div
                    className="w-2.5 rounded-t bg-[#22D3EE]/85"
                    style={{ height: `${(bar.packages / 5) * 100}%` }}
                    title={`Packages: ${bar.packages}`}
                  />
                </div>
                <span className="text-[11px] font-mono text-[#94A3B8]">{bar.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-[#8B5CF6]" />
                Repos
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-[#6366F1]" />
                Candidates
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-[#22D3EE]" />
                Packages
              </span>
            </div>
            <Link to="/app/reports" className="text-[#22D3EE] hover:underline">
              View Reports
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Repository Selection Panel + Task Package Overview + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Repository Selection Panel */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
              Repository Selection
            </h2>
            <Link to="/app/repositories" className="text-xs text-[#22D3EE] hover:underline">
              Manage
            </Link>
          </div>
          <div className="space-y-2.5">
            {repositories.map((repo) => {
              const active = repo.id === selectedRepo.id;
              return (
                <button
                  key={repo.id}
                  type="button"
                  onClick={() => {
                    selectRepository(repo.id);
                    addToast('Repository Selected', `${repo.slug} set as active target.`, 'success');
                  }}
                  className={`w-full text-left rounded-xl p-3.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111827] border-[#8B5CF6]'
                      : 'bg-[#080B14]/70 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#F8FAFC]">
                      {repo.slug}
                    </span>
                    <span className="text-[11px] font-mono text-[#22D3EE]">
                      {repo.language}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-1 line-clamp-1">
                    {repo.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Task Package Overview */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
              Task Package Overview
            </h2>
            <Link to="/app/packages" className="text-xs text-[#22D3EE] hover:underline">
              Explorer
            </Link>
          </div>
          <div className="space-y-2">
            {featureCandidates.map((cand) => {
              const active = cand.id === selectedFeature.id;
              return (
                <button
                  key={cand.id}
                  type="button"
                  onClick={() => {
                    selectFeature(cand.id);
                    addToast('Task Package Focused', cand.title, 'info');
                  }}
                  className={`w-full text-left rounded-xl px-3.5 py-2.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111827] border-[#6366F1]'
                      : 'bg-[#080B14]/70 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#F8FAFC] truncate">
                      {cand.title}
                    </span>
                    <span className="text-[11px] font-mono text-[#94A3B8] shrink-0">
                      {cand.repoId}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#94A3B8] mt-0.5">
                    {cand.complexity} · {cand.estimatedEffort}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
              Recent Activity Feed
            </h2>
            <span className="text-[11px] font-mono text-[#94A3B8]">Session Log</span>
          </div>
          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {state.activityFeed.slice(0, 6).map((evt) => (
              <div
                key={evt.id}
                className="rounded-xl border border-slate-800/80 bg-[#080B14]/70 px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#F8FAFC]">
                    {evt.action}
                  </span>
                  <span className="text-[11px] text-[#94A3B8] shrink-0">
                    {evt.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-[#94A3B8] mt-1 leading-relaxed">
                  {evt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
