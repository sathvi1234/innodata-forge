import {
  ArrowRight,
  Compass,
  Cpu,
  FileCode,
  GitFork,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeroPipelineVisualizer } from '../components/HeroPipelineVisualizer';
import { MarketingFooter } from '../components/MarketingFooter';
import { MarketingHeader } from '../components/MarketingHeader';
import { useWorkspace } from '../context/WorkspaceContext';

const CAPABILITIES = [
  {
    id: 'intelligence',
    number: '01',
    title: 'Repository Intelligence',
    summary:
      'Indexes repository AST structure, module boundaries, commit baselines, and existing test runners into a deterministic workspace graph.',
    icon: GitFork,
    highlights: [
      'Deterministic 40-char commit SHA pinning',
      'Public API & decorator entry-point mapping',
      'Test runner discovery (pytest, vitest, ctest)',
    ],
    sampleSnippet: `RepoGraph {
  target: "pallets/click",
  modules: 84,
  entryPoints: ["click.core.Context", "click.decorators"],
  regressionSuite: "pytest tests/"
}`,
  },
  {
    id: 'discovery',
    number: '02',
    title: 'Feature Discovery',
    summary:
      'Surfaces realistic, self-contained feature opportunities grounded in real architectural seams with clear scope and acceptance criteria.',
    icon: Compass,
    highlights: [
      'Scoped to real modules without breaking public contracts',
      'Explicit behavioral specifications & edge cases',
      'Complexity estimation & agent horizon sizing',
    ],
    sampleSnippet: `Candidate: "Add Configurable Command Output Formatting"
Scope: ["src/click/core.py", "src/click/formatting.py"]
Modes: ["plain", "json", "table"]
Complexity: Moderate (45-60 min horizon)`,
  },
  {
    id: 'reference',
    number: '03',
    title: 'Reference Solution Organization',
    summary:
      'Structures clean instruction specifications, minimal reference diffs, and reproducible Harbor-compatible task directory bundles.',
    icon: FileCode,
    highlights: [
      'Standardized task.toml & instruction.md generation',
      'Isolated solution/reference.patch verification diff',
      'Reproducible Docker environment pinning',
    ],
    sampleSnippet: `task-package/
├── instruction.md
├── task.toml
├── solution/reference.patch
├── tests/{test_feature.py, test_regression.py}
└── environment/Dockerfile`,
  },
  {
    id: 'validation',
    number: '04',
    title: 'Automated Validation',
    summary:
      'Separates fail-to-pass feature checks from pass-to-pass regression checks across NOP baseline and Oracle reference evaluations.',
    icon: ShieldCheck,
    highlights: [
      'NOP check ensures feature tests fail on baseline',
      'Oracle check validates reference patch passes all suites',
      'Structured pass/fail manifests and audit reports',
    ],
    sampleSnippet: `Validation Matrix (Demo Specification):
  NOP Baseline   -> feature: FAIL | regression: PASS
  Oracle Patch   -> feature: PASS | regression: PASS
  Harbor Schema  -> valid (harbor/v1)`,
  },
];

const TECH_STACK = ['PYTHON', 'GIT', 'PYTEST', 'HARBOR', 'DOCKER', 'OPEN SOURCE'];

export function LandingPage() {
  const [activeCapId, setActiveCapId] = useState(CAPABILITIES[0].id);
  const { loadDemoWorkspace } = useWorkspace();
  const navigate = useNavigate();

  const activeCapability =
    CAPABILITIES.find((c) => c.id === activeCapId) || CAPABILITIES[0];

  const handleDemoLaunch = () => {
    loadDemoWorkspace();
    navigate('/app');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080B14] text-[#F8FAFC]">
      <MarketingHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-800/60">
          {/* Subtle ambient radial gradient */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[480px] bg-gradient-to-b from-[#8B5CF6]/12 via-[#6366F1]/5 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-mono tracking-[0.18em] text-[#22D3EE] font-medium">
                AI-POWERED DEVELOPER AUTOMATION
              </p>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-tight text-balance">
                From Open-Source Code to{' '}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent">
                  Intelligent Coding Challenges
                </span>
                .
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
                Transform existing repositories into structured feature-development tasks with reference implementations, automated tests, reproducible packaging, and evaluation-ready workflows.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/platform"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-sm font-medium text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Platform
                </Link>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] hover:opacity-95 text-sm font-medium text-white shadow-xl shadow-[#8B5CF6]/20 transition-opacity whitespace-nowrap shrink-0"
                >
                  Launch Console
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleDemoLaunch}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#22D3EE] hover:text-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore Demo Workspace
                </button>
              </div>

              {/* 4 Pillar list under buttons */}
              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                  <span>Repository Intelligence</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#6366F1] shrink-0" />
                  <span>Automated Task Generation</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#22D3EE] shrink-0" />
                  <span>Test-Driven Validation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                  <span>Harbor-Compatible Packaging</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroPipelineVisualizer />
            </div>
          </div>
        </section>

        {/* Technology Strip */}
        <section className="border-b border-slate-800/60 bg-[#0D1220]/60">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-center sm:justify-between gap-4">
            <span className="text-xs text-[#94A3B8] font-medium">
              Built for reproducible benchmark ecosystems
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 font-mono text-xs tracking-wider text-[#94A3B8]">
              {TECH_STACK.map((item, index) => (
                <span key={item} className="flex items-center gap-3 sm:gap-5">
                  <span className="text-[#F8FAFC]/85">{item}</span>
                  {index < TECH_STACK.length - 1 && (
                    <span className="text-slate-700" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Product Introduction — Interactive Capabilities */}
        <section id="capabilities" className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-mono tracking-wider text-[#8B5CF6]">
              CORE CAPABILITIES
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-balance">
              One intelligent pipeline. Multiple engineering capabilities.
            </h2>
            <p className="text-[#94A3B8] text-base leading-relaxed">
              Inspect how CodeForge Autopilot turns raw source trees into verified, containerized coding tasks ready for automated evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left interactive capability cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                const active = cap.id === activeCapId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveCapId(cap.id)}
                    className={`text-left rounded-2xl p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                      active
                        ? 'bg-[#111827] border-[#8B5CF6]/70 shadow-lg shadow-[#8B5CF6]/10'
                        : 'bg-[#0D1220]/70 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                            active
                              ? 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40 text-[#22D3EE]'
                              : 'bg-[#080B14] border-slate-800 text-[#94A3B8]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                          {cap.number}
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-lg text-[#F8FAFC]">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                        {cap.summary}
                      </p>
                    </div>
                    <span
                      className={`mt-5 inline-flex items-center gap-1.5 text-xs font-medium ${
                        active ? 'text-[#22D3EE]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {active ? 'Inspecting specification' : 'Select capability'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right contextual inspection pane */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div>
                    <span className="text-xs font-mono text-[#22D3EE]">
                      {activeCapability.number}. Specification Focus
                    </span>
                    <h3 className="font-display font-semibold text-xl text-[#F8FAFC] mt-1">
                      {activeCapability.title}
                    </h3>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                  {activeCapability.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl border border-slate-800 bg-[#080B14] p-4 font-mono text-xs text-slate-300 overflow-x-auto">
                  <div className="text-[11px] text-[#94A3B8] mb-2">
                    Illustrative Artifact Preview
                  </div>
                  <pre className="leading-relaxed">
                    <code>{activeCapability.sampleSnippet}</code>
                  </pre>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-4">
                <Link
                  to="/workflow"
                  className="text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  Explore 7-Step Workflow
                </Link>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111827] border border-slate-700 hover:border-[#8B5CF6] text-xs font-medium text-[#F8FAFC] transition-colors"
                >
                  Open in Console
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Demo Journey CTA Band */}
        <section className="border-t border-slate-800/60 bg-[#0D1220]/70">
          <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                Ready to walk through an end-to-end task pipeline?
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                Launch the interactive workspace with prepopulated sample repositories (pallets/click, colinhacks/zod, open-source-parsers/jsoncpp) and inspect Harbor task packaging immediately.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/architecture"
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-sm font-medium text-[#F8FAFC] transition-colors"
              >
                View Architecture
              </Link>
              <button
                type="button"
                onClick={handleDemoLaunch}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-sm font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
              >
                Explore Demo Workspace
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
