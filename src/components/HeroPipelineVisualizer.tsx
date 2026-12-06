import { CheckCircle2, FileCode2, GitBranch, Layers, PackageCheck, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const STAGES = [
  {
    id: 'analyze',
    label: 'Repository Analysis',
    detail: 'pallets/click · 84 modules indexed',
    icon: GitBranch,
  },
  {
    id: 'discover',
    label: 'Feature Discovery',
    detail: 'Output Formatting candidate ranked',
    icon: Layers,
  },
  {
    id: 'package',
    label: 'Harbor Assembly',
    detail: 'instruction.md + task.toml + patch',
    icon: PackageCheck,
  },
  {
    id: 'validate',
    label: 'Validation Pipeline',
    detail: 'NOP fail / Oracle pass verified',
    icon: ShieldCheck,
  },
];

export function HeroPipelineVisualizer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [autoCycle]);

  return (
    <div className="relative rounded-2xl border border-slate-800/80 bg-[#0D1220]/90 backdrop-blur-xl p-5 shadow-2xl overflow-hidden">
      {/* Soft ambient corner glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#8B5CF6]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#22D3EE]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Window Chrome */}
      <div className="relative flex items-center justify-between pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#94A3B8]">codeforge-pipeline</span>
          <span className="text-slate-600">·</span>
          <span className="text-xs font-mono text-[#22D3EE]">pallets/click</span>
        </div>
        <button
          type="button"
          onClick={() => setAutoCycle((c) => !c)}
          className="text-[11px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] px-2 py-1 rounded border border-slate-800 bg-[#111827] transition-colors cursor-pointer"
        >
          {autoCycle ? 'Demo Preview · Auto' : 'Demo Preview · Paused'}
        </button>
      </div>

      {/* Connected Node Pipeline */}
      <div className="relative py-5">
        <svg
          className="hidden sm:block absolute top-[46px] left-10 right-10 w-[calc(100%-5rem)] h-6 pointer-events-none"
          viewBox="0 0 600 24"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="12"
            x2="600"
            y2="12"
            stroke="#1E293B"
            strokeWidth="2"
          />
          <motion.line
            x1="0"
            y1="12"
            x2="600"
            y2="12"
            stroke="url(#hero-line-grad)"
            strokeWidth="2"
            strokeDasharray="6 6"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -48 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          />
          <defs>
            <linearGradient id="hero-line-grad" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setAutoCycle(false);
                  setActiveIndex(idx);
                }}
                className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#111827] border-[#8B5CF6]/70 shadow-lg shadow-[#8B5CF6]/10'
                    : 'bg-[#080B14]/80 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isActive
                        ? 'bg-[#8B5CF6]/20 text-[#22D3EE]'
                        : isCompleted
                        ? 'bg-slate-800 text-[#8B5CF6]'
                        : 'bg-slate-900 text-[#94A3B8]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-[#94A3B8]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#F8FAFC] leading-snug">
                  {stage.label}
                </p>
                <p className="text-[11px] text-[#94A3B8] mt-1 line-clamp-1">
                  {stage.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Detail Panels + Floating Code Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Left: Feature Candidates & Task Package Assembly */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-xl border border-slate-800/80 bg-[#080B14]/85 p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-medium text-[#F8FAFC]">
                Discovered Feature Candidates
              </span>
              <span className="text-[11px] font-mono text-[#22D3EE]">Sample AST</span>
            </div>
            <div className="space-y-2">
              {[
                {
                  title: 'Configurable Output Formatting',
                  scope: 'core.py · formatting.py',
                  active: true,
                },
                {
                  title: 'Hierarchical Envvar Prefixing',
                  scope: 'core.py · decorators.py',
                  active: false,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`rounded-lg px-3 py-2 border text-xs ${
                    item.active
                      ? 'border-[#6366F1]/50 bg-[#111827]/90'
                      : 'border-slate-800/70 bg-[#0D1220]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#F8FAFC] truncate">{item.title}</span>
                    {item.active && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] font-mono text-[#94A3B8] mt-0.5">{item.scope}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-[#080B14]/85 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#F8FAFC]">
                Harbor Package Manifest
              </span>
              <span className="text-[11px] font-mono text-[#94A3B8]">harbor/v1</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px] text-[#94A3B8]">
              <div className="flex items-center gap-1.5 truncate">
                <FileCode2 className="w-3 h-3 text-[#8B5CF6] shrink-0" />
                <span>instruction.md</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <FileCode2 className="w-3 h-3 text-[#6366F1] shrink-0" />
                <span>task.toml</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <FileCode2 className="w-3 h-3 text-[#22D3EE] shrink-0" />
                <span>reference.patch</span>
              </div>
              <div className="flex items-center gap-1.5 truncate">
                <FileCode2 className="w-3 h-3 text-[#22D3EE] shrink-0" />
                <span>test_feature.py</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Code Snippet Panel & Validation Check */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex-1 rounded-xl border border-slate-800/80 bg-[#080B14] p-3.5 font-mono text-[11px] leading-relaxed overflow-hidden"
          >
            <div className="flex items-center justify-between text-[#94A3B8] pb-2 mb-2 border-b border-slate-800/80">
              <span>
                {activeIndex === 0
                  ? 'baseline_snapshot.json'
                  : activeIndex === 1
                  ? 'src/click/formatting.py'
                  : activeIndex === 2
                  ? 'task-package/task.toml'
                  : 'tests/test_feature.py'}
              </span>
              <span className="text-[#8B5CF6]">Preview</span>
            </div>
            {activeIndex === 0 && (
              <pre className="text-slate-300 overflow-x-auto">
                <code>{`{
  "repository": "pallets/click",
  "commit": "9c8e4d7a2f1b608a...",
  "modules_indexed": 84,
  "test_runner": "pytest",
  "baseline_tests": 412
}`}</code>
              </pre>
            )}
            {activeIndex === 1 && (
              <pre className="text-slate-300 overflow-x-auto">
                <code>{`class OutputFormatter:
    @staticmethod
    def format_json(data, sort_keys=True):
        return json.dumps(
            data, indent=2, sort_keys=sort_keys
        )`}</code>
              </pre>
            )}
            {activeIndex === 2 && (
              <pre className="text-slate-300 overflow-x-auto">
                <code>{`[task]
id = "click-output-formatting"
repository = "pallets/click"
schema_version = "harbor/v1"

[evaluation]
mode = "nop_and_oracle"`}</code>
              </pre>
            )}
            {activeIndex === 3 && (
              <pre className="text-slate-300 overflow-x-auto">
                <code>{`def test_output_format_json(runner):
    res = runner.invoke(
        inspect, ["--format", "json"]
    )
    assert res.exit_code == 0
    assert json.loads(res.output)["ok"]`}</code>
              </pre>
            )}
          </motion.div>

          {/* Validation Bar */}
          <div className="rounded-xl border border-slate-800/80 bg-[#080B14]/85 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-4">
              <span className="text-[#94A3B8]">
                NOP <span className="font-mono text-amber-300 ml-1">Baseline Fail</span>
              </span>
              <span className="text-slate-700">/</span>
              <span className="text-[#94A3B8]">
                Oracle <span className="font-mono text-[#22D3EE] ml-1">Patch Pass</span>
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#94A3B8]">Illustrative</span>
          </div>
        </div>
      </div>
    </div>
  );
}
