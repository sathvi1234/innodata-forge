import { ArrowRight, Box, CheckCircle2, Code2, Cpu, GitBranch, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MarketingFooter } from '../components/MarketingFooter';
import { MarketingHeader } from '../components/MarketingHeader';

const MODULES = [
  {
    number: '01',
    title: 'Repository Intelligence',
    description:
      'Clones and pins target open-source repositories at an exact 40-character commit SHA, maps language toolchains, and indexes test suites.',
    icon: GitBranch,
    specs: ['Python / TypeScript / C++ adapters', 'Dependency & build manifest detection', 'Baseline test inventory'],
  },
  {
    number: '02',
    title: 'Feature Discovery Engine',
    description:
      'Identifies high-signal feature additions that fit the repository architecture, avoiding trivial renames or ambiguous refactors.',
    icon: Cpu,
    specs: ['Bounded implementation scope', 'Testable acceptance criteria', 'Difficulty & horizon calibration'],
  },
  {
    number: '03',
    title: 'Reference & Test Generation',
    description:
      'Produces clear developer-facing task instructions, an isolated reference patch, and paired fail-to-pass / pass-to-pass test specs.',
    icon: Code2,
    specs: ['instruction.md prompt authoring', 'solution/reference.patch isolation', 'Zero-leakage test harnesses'],
  },
  {
    number: '04',
    title: 'Harbor Packaging & Validation',
    description:
      'Assembles deterministic Harbor task bundles with Docker environments and validates NOP vs. Oracle outcomes before benchmark release.',
    icon: Box,
    specs: ['harbor/v1 task.toml schema', 'NOP baseline failure verification', 'Oracle reference pass verification'],
  },
];

export function PlatformPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B14] text-[#F8FAFC]">
      <MarketingHeader />

      <main className="flex-1">
        <section className="border-b border-slate-800/60 bg-[#0D1220]/50">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <p className="text-xs font-mono tracking-wider text-[#22D3EE] mb-3">
              PLATFORM OVERVIEW
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight max-w-3xl text-balance">
              Reproducible coding task engineering from real open-source repositories.
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] mt-5 max-w-2xl leading-relaxed">
              CodeForge Autopilot bridges raw source repositories and standardized agent evaluation harnesses. Every stage outputs inspectable artifacts rather than opaque black-box scores.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/app"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-sm font-medium text-white hover:opacity-95 transition-opacity"
              >
                Launch Console
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/workflow"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-sm font-medium text-[#F8FAFC] transition-colors"
              >
                Inspect 7-Step Workflow
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.number}
                  className="rounded-2xl border border-slate-800/80 bg-[#111827]/70 p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#080B14] border border-slate-800 flex items-center justify-center text-[#8B5CF6]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                        {mod.number}
                      </span>
                    </div>
                    <h2 className="font-display font-semibold text-xl text-[#F8FAFC]">
                      {mod.title}
                    </h2>
                    <p className="text-sm text-[#94A3B8] mt-2.5 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-slate-800/80 space-y-2">
                    {mod.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
                <ShieldCheck className="w-4 h-4" />
                <span>EVALUATION INTEGRITY</span>
              </div>
              <h2 className="font-display font-bold text-2xl">
                Built around NOP & Oracle dual-verification
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                A coding benchmark task is only valid when newly added feature tests fail against the unmodified repository baseline (NOP) while existing regression tests pass, and both suites pass once the reference implementation patch (Oracle) is applied.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/app/validation"
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-sm font-medium text-[#F8FAFC] transition-colors"
              >
                Open Validation Center
              </Link>
              <Link
                to="/app/packages"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-sm font-medium text-white hover:opacity-95 transition-opacity"
              >
                Explore Task Packages
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
