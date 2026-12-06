import {
  ArrowDown,
  ArrowRight,
  Box,
  Compass,
  Cpu,
  FileBarChart2,
  FlaskConical,
  GitBranch,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MarketingFooter } from '../components/MarketingFooter';
import { MarketingHeader } from '../components/MarketingHeader';

interface ArchitectureNode {
  id: string;
  name: string;
  layer: string;
  icon: typeof GitBranch;
  responsibilities: string[];
  exampleInput: string;
  exampleOutput: string;
  consoleLink: string;
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'repo-input',
    name: 'Repository Input',
    layer: 'Ingestion Layer',
    icon: GitBranch,
    responsibilities: [
      'Accepts repository slug and pinned 40-character commit SHA.',
      'Verifies clean baseline working tree and branch alignment.',
    ],
    exampleInput: 'pallets/click @ 9c8e4d7a2f1b608a3e54d1f9b7c3e20a14d8f5c2',
    exampleOutput: 'Verified local git snapshot + runtime fingerprint',
    consoleLink: '/app/repositories',
  },
  {
    id: 'intelligence-engine',
    name: 'Repository Intelligence Engine',
    layer: 'Static Analysis Layer',
    icon: Cpu,
    responsibilities: [
      'Constructs module dependency maps and AST symbol tables.',
      'Detects test frameworks (pytest, vitest, ctest) and entry points.',
    ],
    exampleInput: '84 Python source modules + pyproject.toml',
    exampleOutput: 'SymbolGraph + 412 indexed baseline regression tests',
    consoleLink: '/app/repositories',
  },
  {
    id: 'discovery-engine',
    name: 'Feature Discovery Engine',
    layer: 'Opportunity Synthesis',
    icon: Compass,
    responsibilities: [
      'Identifies bounded, realistic feature opportunities aligned with module boundaries.',
      'Defines acceptance criteria, expected behavior, and scope constraints.',
    ],
    exampleInput: 'SymbolGraph + formatting/context extension seams',
    exampleOutput: 'Candidate: "Add Configurable Command Output Formatting"',
    consoleLink: '/app/discovery',
  },
  {
    id: 'task-engine',
    name: 'Task Generation Engine',
    layer: 'Specification Layer',
    icon: Layers,
    responsibilities: [
      'Authors unambiguous instruction.md developer specifications.',
      'Aligns task difficulty, target file hints, and evaluation rules.',
    ],
    exampleInput: 'Selected feature candidate + custom acceptance criteria',
    exampleOutput: 'task-package/instruction.md & task.toml metadata',
    consoleLink: '/app/generator',
  },
  {
    id: 'reference-generator',
    name: 'Reference Solution Generator',
    layer: 'Oracle Synthesis',
    icon: Wrench,
    responsibilities: [
      'Produces an isolated, minimal reference implementation patch.',
      'Ensures zero modification to test files or unrelated modules.',
    ],
    exampleInput: 'Target source files + instruction.md specification',
    exampleOutput: 'solution/reference.patch (unified git diff)',
    consoleLink: '/app/packages',
  },
  {
    id: 'test-generator',
    name: 'Test Specification Generator',
    layer: 'Verification Design',
    icon: FlaskConical,
    responsibilities: [
      'Generates feature tests verifying every acceptance criterion.',
      'Separates fail-to-pass feature suites from pass-to-pass regression suites.',
    ],
    exampleInput: 'Acceptance criteria + baseline test inventory',
    exampleOutput: 'test_feature.py, test_regression.py, fail_to_pass.json, pass_to_pass.json',
    consoleLink: '/app/packages',
  },
  {
    id: 'harbor-engine',
    name: 'Harbor Packaging Engine',
    layer: 'Container Packaging',
    icon: Box,
    responsibilities: [
      'Assembles deterministic Harbor task directory structure.',
      'Generates pinned Dockerfile and harbor/v1 configuration.',
    ],
    exampleInput: 'Instructions, reference patch, test manifests, runtime base',
    exampleOutput: 'Complete Harbor-compatible task-package/ bundle',
    consoleLink: '/app/packages',
  },
  {
    id: 'validation-engine',
    name: 'Validation Engine',
    layer: 'NOP & Oracle Verification',
    icon: ShieldCheck,
    responsibilities: [
      'Executes NOP check: feature tests must fail on baseline while regression passes.',
      'Executes Oracle check: reference patch satisfies feature and regression suites.',
    ],
    exampleInput: 'Assembled Harbor package + baseline/oracle targets',
    exampleOutput: '4-stage validation log & conformance checklist',
    consoleLink: '/app/validation',
  },
  {
    id: 'evaluation-reports',
    name: 'Evaluation Reports',
    layer: 'Reporting & Export',
    icon: FileBarChart2,
    responsibilities: [
      'Aggregates repository metadata, task specs, package structure, and validation state.',
      'Exports structured engineering summaries for review.',
    ],
    exampleInput: 'Validation outcome + Harbor task metadata',
    exampleOutput: 'Downloadable Markdown/JSON evaluation report',
    consoleLink: '/app/reports',
  },
];

export function ArchitecturePage() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_NODES[0].id);
  const selected =
    ARCHITECTURE_NODES.find((n) => n.id === activeId) || ARCHITECTURE_NODES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#080B14] text-[#F8FAFC]">
      <MarketingHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-14">
        <div className="space-y-2.5 max-w-2xl mb-10">
          <p className="text-xs font-mono tracking-wider text-[#22D3EE]">
            SYSTEM ARCHITECTURE
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
            Modular pipeline from repository intake to evaluation reports.
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Click any engine node in the architecture flow to inspect its responsibilities, inputs, and outputs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Interactive Flow Diagram */}
          <div className="lg:col-span-6 space-y-2">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = node.icon;
              const active = node.id === activeId;
              return (
                <div key={node.id} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`w-full text-left rounded-xl px-4 py-3.5 border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      active
                        ? 'bg-[#111827] border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/15'
                        : 'bg-[#0D1220] border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#8B5CF6]/20 text-[#22D3EE]'
                            : 'bg-[#080B14] text-[#94A3B8]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                          {node.name}
                        </p>
                        <p className="text-xs text-[#94A3B8] truncate">{node.layer}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#94A3B8] shrink-0">
                      0{index + 1}
                    </span>
                  </button>

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <motion.div
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.15,
                      }}
                      className="py-1 text-[#6366F1]"
                      aria-hidden="true"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky Inspector Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800/80">
              <div>
                <span className="text-xs font-mono text-[#22D3EE]">
                  {selected.layer}
                </span>
                <h2 className="font-display font-bold text-2xl text-[#F8FAFC] mt-1">
                  {selected.name}
                </h2>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#111827] border border-slate-700 flex items-center justify-center text-[#8B5CF6] shrink-0">
                <selected.icon className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                Core Responsibilities
              </h3>
              <ul className="space-y-2.5">
                {selected.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-2 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="rounded-xl border border-slate-800 bg-[#080B14] p-4">
                <div className="text-[11px] font-mono text-[#94A3B8] mb-1.5">
                  Example Input
                </div>
                <p className="font-mono text-xs text-slate-200">{selected.exampleInput}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#080B14] p-4">
                <div className="text-[11px] font-mono text-[#94A3B8] mb-1.5">
                  Example Output
                </div>
                <p className="font-mono text-xs text-[#22D3EE]">{selected.exampleOutput}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
              <span className="text-xs text-[#94A3B8]">
                Explore this component in the workspace console
              </span>
              <Link
                to={selected.consoleLink}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity shrink-0"
              >
                Open Workspace View
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
