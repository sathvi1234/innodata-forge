import {
  ArrowRight,
  Box,
  CheckCircle2,
  Compass,
  FileCheck2,
  FlaskConical,
  GitBranch,
  ScanSearch,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MarketingFooter } from '../components/MarketingFooter';
import { MarketingHeader } from '../components/MarketingHeader';

interface WorkflowStep {
  step: string;
  id: string;
  title: string;
  icon: typeof GitBranch;
  summary: string;
  inputs: string[];
  outputs: string[];
  artifactTitle: string;
  artifactBody: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    id: 'intake',
    title: 'Repository Intake',
    icon: GitBranch,
    summary:
      'Registers an open-source repository target, validates a pinned 40-character baseline commit SHA, and initializes an isolated workspace snapshot.',
    inputs: [
      'Repository identifier (e.g. pallets/click)',
      '40-character baseline commit SHA',
      'Primary language & build configuration',
    ],
    outputs: [
      'Immutable commit snapshot metadata',
      'Toolchain & runtime container profile',
      'Verified checkout baseline',
    ],
    artifactTitle: 'intake_manifest.json',
    artifactBody: `{
  "repository": "pallets/click",
  "commit_sha": "9c8e4d7a2f1b608a3e54d1f9b7c3e20a14d8f5c2",
  "branch": "main",
  "runtime": "python:3.12"
}`,
  },
  {
    step: '02',
    id: 'analysis',
    title: 'Codebase Analysis',
    icon: ScanSearch,
    summary:
      'Parses module graphs, public symbols, dependency manifests, and existing test runners to map safe extension seams.',
    inputs: [
      'Pinned repository file tree',
      'Package manifests (pyproject.toml, package.json, CMakeLists.txt)',
      'Existing test directory layout',
    ],
    outputs: [
      'Module & symbol dependency graph',
      'Identified public extension points',
      'Baseline regression suite inventory',
    ],
    artifactTitle: 'ast_index_summary.txt',
    artifactBody: `Indexed 84 Python modules in src/click/
Public decorators: 19 in src/click/decorators.py
Formatting hooks: HelpFormatter, Context.make_formatter
Baseline tests: 412 pytest cases discovered`,
  },
  {
    step: '03',
    id: 'discovery',
    title: 'Feature Discovery',
    icon: Compass,
    summary:
      'Synthesizes self-contained feature candidates grounded in repository conventions, complete with behavioral specs and complexity estimates.',
    inputs: [
      'Codebase symbol & hook map',
      'Target complexity tier',
      'Regression boundary constraints',
    ],
    outputs: [
      'Ranked feature candidates',
      'Target file implementation scope',
      'Test scenarios & acceptance criteria',
    ],
    artifactTitle: 'candidate_spec.json',
    artifactBody: `{
  "id": "click-output-formatting",
  "title": "Add Configurable Command Output Formatting",
  "complexity": "Moderate",
  "target_files": ["src/click/core.py", "src/click/formatting.py"]
}`,
  },
  {
    step: '04',
    id: 'reference',
    title: 'Reference Implementation',
    icon: Wrench,
    summary:
      'Constructs a clean, minimal reference solution diff against the pinned commit SHA so evaluators can verify solvability and test precision.',
    inputs: [
      'Selected feature specification',
      'Target module source files',
      'Repository style & typing rules',
    ],
    outputs: [
      'Unified git diff (solution/reference.patch)',
      'Updated public exports & docstrings',
      'Patch applicability verification',
    ],
    artifactTitle: 'solution/reference.patch',
    artifactBody: `diff --git a/src/click/formatting.py b/src/click/formatting.py
+class OutputFormatter:
+    @staticmethod
+    def format_json(data, sort_keys=True) -> str:
+        return json.dumps(data, indent=2, sort_keys=sort_keys)`,
  },
  {
    step: '05',
    id: 'tests',
    title: 'Test Generation',
    icon: FlaskConical,
    summary:
      'Generates deterministic feature assertions and partitions them from existing regression suites using fail-to-pass and pass-to-pass manifests.',
    inputs: [
      'Acceptance criteria & edge cases',
      'Existing baseline test inventory',
      'Target test runner (pytest / vitest / ctest)',
    ],
    outputs: [
      'tests/test_feature.py',
      'tests/test_regression.py',
      'fail_to_pass.json & pass_to_pass.json',
    ],
    artifactTitle: 'tests/fail_to_pass.json',
    artifactBody: `{
  "expected_on_nop": "FAIL",
  "expected_on_oracle": "PASS",
  "tests": [
    "tests/test_feature.py::test_output_format_json_serialization",
    "tests/test_feature.py::test_output_format_table_alignment"
  ]
}`,
  },
  {
    step: '06',
    id: 'packaging',
    title: 'Harbor Packaging',
    icon: Box,
    summary:
      'Assembles the complete Harbor-compatible task directory including instruction.md, task.toml, solution patch, test suite, and Dockerfile.',
    inputs: [
      'Generated task instructions & task metadata',
      'Reference patch & partitioned test manifests',
      'Base container image specification',
    ],
    outputs: [
      'Harbor-compatible task-package/ directory',
      'Deterministic environment/Dockerfile',
      'Exportable package archive',
    ],
    artifactTitle: 'task-package/task.toml',
    artifactBody: `[task]
id = "click-output-formatting"
repository = "pallets/click"
schema_version = "harbor/v1"

[environment]
workdir = "/workspace"
test_runner = "pytest"`,
  },
  {
    step: '07',
    id: 'validation',
    title: 'Validation & Reporting',
    icon: FileCheck2,
    summary:
      'Runs dual-mode checks (NOP on unchanged baseline, Oracle with reference patch) and emits an auditable validation and quality report.',
    inputs: [
      'Assembled Harbor task package',
      'NOP & Oracle evaluation profiles',
      'Quality checklist rubric',
    ],
    outputs: [
      'Baseline / Feature / Regression check results',
      'Harbor schema conformance status',
      'Downloadable engineering summary report',
    ],
    artifactTitle: 'validation_summary.txt',
    artifactBody: `1. Baseline Test Check   [NOP]    -> Regression PASS
2. Feature Test Check    [NOP]    -> Feature FAIL (Expected)
3. Feature + Regression  [Oracle] -> All Suites PASS
4. Harbor Package Check           -> Schema harbor/v1 Ready`,
  },
];

export function WorkflowPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = WORKFLOW_STEPS[selectedIdx];

  return (
    <div className="min-h-screen flex flex-col bg-[#080B14] text-[#F8FAFC]">
      <MarketingHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#22D3EE]">
              SEVEN-STAGE WORKFLOW EXPLORER
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
              From source commit to validated Harbor package.
            </h1>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Select any stage node below to inspect what it performs, its required inputs, generated outputs, and illustrative technical artifacts.
            </p>
          </div>
          <Link
            to="/app/generator"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-sm font-medium text-white hover:opacity-95 transition-opacity self-start lg:self-auto shrink-0"
          >
            Try in Task Generator
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Connected 7-Node Interactive Pipeline */}
        <div className="relative mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isSelected = index === selectedIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedIdx(index)}
                  className={`relative text-left rounded-xl p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#111827] border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/15'
                      : 'bg-[#0D1220] border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected
                          ? 'bg-[#8B5CF6]/20 text-[#22D3EE]'
                          : 'bg-[#080B14] text-[#94A3B8]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                      {step.step}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#F8FAFC] leading-snug">
                    {step.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Stage Inspector */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
              <div>
                <span className="text-xs font-mono text-[#22D3EE]">
                  Stage {current.step} of 07
                </span>
                <h2 className="font-display font-bold text-2xl text-[#F8FAFC] mt-1">
                  {current.title}
                </h2>
                <p className="text-sm text-[#94A3B8] mt-2 max-w-3xl leading-relaxed">
                  {current.summary}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={selectedIdx === 0}
                  onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
                  className="px-3 py-1.5 rounded-lg border border-slate-700 bg-[#111827] text-xs font-medium text-[#F8FAFC] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={selectedIdx === WORKFLOW_STEPS.length - 1}
                  onClick={() =>
                    setSelectedIdx((i) => Math.min(WORKFLOW_STEPS.length - 1, i + 1))
                  }
                  className="px-3 py-1.5 rounded-lg border border-slate-700 bg-[#111827] text-xs font-medium text-[#F8FAFC] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Stage
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  Stage Inputs
                </h3>
                <ul className="space-y-2.5">
                  {current.inputs.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-slate-800/80 bg-[#080B14] px-3.5 py-2.5 text-sm text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  Stage Outputs
                </h3>
                <ul className="space-y-2.5">
                  {current.outputs.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-slate-800/80 bg-[#080B14] px-3.5 py-2.5 text-sm text-slate-300 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  Example Artifact · {current.artifactTitle}
                </h3>
                <div className="rounded-xl border border-slate-800 bg-[#080B14] p-4 font-mono text-xs text-slate-200 overflow-x-auto h-[calc(100%-2rem)]">
                  <pre className="leading-relaxed">
                    <code>{current.artifactBody}</code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <MarketingFooter />
    </div>
  );
}
