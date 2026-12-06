import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Play,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';
import { ValidationStageState } from '../types/codeforge';

const INITIAL_STAGES: ValidationStageState[] = [
  {
    id: 'baseline',
    title: 'Baseline Test Check',
    subtitle: 'Verify clean checkout & existing suite',
    mode: 'NOP',
    status: 'idle',
    duration: 'Sample: 1.4s',
    summary: 'Existing regression suite expected to pass on baseline SHA.',
  },
  {
    id: 'feature',
    title: 'Feature Test Check',
    subtitle: 'NOP fails / Oracle passes feature specs',
    mode: 'Oracle',
    status: 'idle',
    duration: 'Sample: 0.9s',
    summary: 'New feature tests fail on baseline and pass with reference patch.',
  },
  {
    id: 'regression',
    title: 'Regression Test Check',
    subtitle: 'Ensure zero regressions after reference patch',
    mode: 'Oracle',
    status: 'idle',
    duration: 'Sample: 1.8s',
    summary: 'Existing repository tests remain green after applying patch.',
  },
  {
    id: 'harbor',
    title: 'Harbor Package Check',
    subtitle: 'Validate task.toml, manifests, and Dockerfile',
    mode: 'Harbor',
    status: 'idle',
    duration: 'Sample: 0.5s',
    summary: 'Confirms harbor/v1 directory completeness and manifest structure.',
  },
];

export function ValidationCenterPage() {
  const {
    state,
    selectedRepo,
    selectedFeature,
    markValidationExecuted,
    addToast,
  } = useWorkspace();

  const [stages, setStages] = useState<ValidationStageState[]>(() =>
    INITIAL_STAGES.map((s) => ({
      ...s,
      status: state.validationExecuted ? 'completed' : 'idle',
    }))
  );
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>(() =>
    state.validationExecuted
      ? [
          `[DEMO SIMULATION] Loaded previous illustrative run for ${selectedRepo.slug}`,
          `[DEMO SIMULATION] Stage 1/4 Baseline Test Check: Illustrative PASS (not live-executed)`,
          `[DEMO SIMULATION] Stage 2/4 Feature Test Check (NOP -> Oracle): Illustrative Fail-to-Pass transition modeled`,
          `[DEMO SIMULATION] Stage 3/4 Regression Test Check: Illustrative PASS (not live-executed)`,
          `[DEMO SIMULATION] Stage 4/4 Harbor Package Check: Schema harbor/v1 layout complete`,
        ]
      : []
  );

  const runDemoValidation = () => {
    setRunning(true);
    setLogs([
      `[DEMO SIMULATION] Starting illustrative validation walkthrough for ${selectedRepo.slug} (${selectedFeature.id})`,
      `[DEMO SIMULATION] Note: Frontend simulation only — no live containers or test suites are executed.`,
    ]);
    setStages(
      INITIAL_STAGES.map((s, idx) => ({
        ...s,
        status: idx === 0 ? 'running' : 'idle',
      }))
    );

    const stepUpdates = [
      {
        delay: 550,
        idx: 0,
        log: `[DEMO SIMULATION] 1. Baseline Test Check [NOP]: Simulated pass-to-pass baseline check on ${selectedRepo.defaultSha.slice(0, 10)}.`,
      },
      {
        delay: 1150,
        idx: 1,
        log: `[DEMO SIMULATION] 2. Feature Test Check [NOP -> Oracle]: Simulated fail on unchanged baseline, pass after solution/reference.patch.`,
      },
      {
        delay: 1750,
        idx: 2,
        log: `[DEMO SIMULATION] 3. Regression Test Check [Oracle]: Simulated zero-regression pass across ${selectedRepo.testFramework} targets.`,
      },
      {
        delay: 2350,
        idx: 3,
        log: `[DEMO SIMULATION] 4. Harbor Package Check: Verified sample instruction.md, task.toml, tests/, and environment/Dockerfile layout.`,
      },
    ];

    stepUpdates.forEach((step, i) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step.log]);
        setStages((prev) =>
          prev.map((item, idx) => {
            if (idx <= step.idx) return { ...item, status: 'completed' };
            if (idx === step.idx + 1) return { ...item, status: 'running' };
            return item;
          })
        );

        if (i === stepUpdates.length - 1) {
          setRunning(false);
          markValidationExecuted();
          addToast(
            'Demo Validation Simulated',
            'Illustrative 4-stage pipeline walkthrough completed.',
            'success'
          );
        }
      }, step.delay);
    });
  };

  const allCompleted = stages.every((s) => s.status === 'completed');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#22D3EE] mb-1">
            DEMO SIMULATION · ILLUSTRATIVE VALIDATION WORKFLOW
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Validation Center
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Preview the four-stage NOP, Oracle, and Harbor verification workflow for {selectedRepo.slug}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={running}
            onClick={runDemoValidation}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-sm font-medium text-white hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            {running ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Simulating Validation...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Run Demo Validation
              </>
            )}
          </button>
          <Link
            to="/app/reports"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-[#F8FAFC] transition-colors"
          >
            View Reports
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Explicit Illustrative Notice */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 flex items-start gap-3 text-xs text-amber-200">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Illustrative Demo Simulation:</strong> Validation runs displayed here animate the CodeForge Autopilot verification sequence in your browser using sample specifications. No real Docker builds or live test executions are performed.
        </p>
      </div>

      {/* 4 Validation Pipeline Stages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stages.map((stage, idx) => (
          <div
            key={stage.id}
            className={`rounded-2xl border p-5 transition-all ${
              stage.status === 'running'
                ? 'bg-[#111827] border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/15'
                : stage.status === 'completed'
                ? 'bg-[#111827]/90 border-[#22D3EE]/50'
                : 'bg-[#0D1220] border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                0{idx + 1} · {stage.mode}
              </span>
              {stage.status === 'running' ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#8B5CF6]" />
              ) : stage.status === 'completed' ? (
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE]" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-slate-600" />
              )}
            </div>
            <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
              {stage.title}
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">{stage.subtitle}</p>
            <p className="text-[11px] font-mono text-[#94A3B8] mt-4 pt-3 border-t border-slate-800/80">
              {stage.status === 'completed'
                ? `Simulated (${stage.duration})`
                : stage.status === 'running'
                ? 'Simulating...'
                : 'Pending Demo Run'}
            </p>
          </div>
        ))}
      </div>

      {/* NOP & Oracle Explanation + Execution Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: NOP & Oracle Explanations + Suite Summary */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
            <h2 className="font-display font-semibold text-lg text-[#F8FAFC]">
              Evaluation Methodology
            </h2>
            <div className="rounded-xl border border-slate-800 bg-[#080B14] p-4 space-y-1.5">
              <div className="text-xs font-mono text-amber-300">NOP Evaluation</div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Checks that newly added feature tests fail on the unchanged baseline commit while existing regression tests pass.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#080B14] p-4 space-y-1.5">
              <div className="text-xs font-mono text-[#22D3EE]">Oracle Evaluation</div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Checks that applying the reference implementation patch satisfies both newly added feature tests and existing regression tests.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
                Test Suite Summary (Illustrative)
              </h2>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                {selectedRepo.testFramework}
              </span>
            </div>

            <div className="divide-y divide-slate-800/80 text-xs">
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-mono text-slate-300">tests/test_feature.py</span>
                <span className="text-[#94A3B8]">
                  {selectedFeature.suggestedTestScenarios.length} illustrative specs
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-mono text-slate-300">tests/test_regression.py</span>
                <span className="text-[#94A3B8]">Baseline suite wrapper</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-mono text-slate-300">fail_to_pass.json</span>
                <span className="text-amber-300 font-mono">NOP: FAIL / Oracle: PASS</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-mono text-slate-300">pass_to_pass.json</span>
                <span className="text-[#22D3EE] font-mono">NOP: PASS / Oracle: PASS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Simulated Execution Log + Validation Checklist */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-slate-800/80 bg-[#080B14] overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800 bg-[#0D1220] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-mono text-[#F8FAFC]">
                <Terminal className="w-4 h-4 text-[#8B5CF6]" />
                <span>Simulated Execution Log</span>
              </div>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                Illustrative Output
              </span>
            </div>
            <div className="p-4 font-mono text-xs text-slate-300 space-y-2 min-h-[220px] max-h-[280px] overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-[#94A3B8]">
                  Press &ldquo;Run Demo Validation&rdquo; to preview the simulated 4-stage verification sequence.
                </p>
              ) : (
                logs.map((entry, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {entry}
                  </p>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
                Validation Checklist & Sample Summary
              </h2>
              <span className="text-xs font-mono text-[#22D3EE]">
                {allCompleted ? 'Demo Blueprint Verified' : 'Awaiting Simulation'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                'Baseline commit SHA pinned (40 chars)',
                'Feature tests isolated from regression suite',
                'NOP profile models baseline feature failure',
                'Oracle profile models patch convergence',
                'task.toml conforms to harbor/v1 layout',
                'Dockerfile specifies deterministic workdir',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-slate-800 bg-[#080B14] px-3.5 py-2.5 flex items-center gap-2.5 text-slate-300"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      allCompleted ? 'text-[#22D3EE]' : 'text-slate-600'
                    }`}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
