import {
  ArrowRight,
  CheckCircle2,
  FolderGit2,
  GitCommitHorizontal,
  Loader2,
  Play,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';

export function RepositoriesPage() {
  const {
    state,
    repositories,
    selectedRepo,
    selectRepository,
    updateRepoSha,
    markRepoAnalyzed,
    addToast,
  } = useWorkspace();

  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<number>(0);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);

  const currentSha = state.repoShas[selectedRepo.id] ?? selectedRepo.defaultSha;
  const isShaValid = /^[0-9a-fA-F]{40}$/.test(currentSha.trim());

  const handleStartAnalysis = () => {
    if (!isShaValid) {
      addToast(
        'Invalid Commit SHA',
        'Please enter a valid 40-character hexadecimal Git commit SHA.',
        'warning'
      );
      return;
    }

    setAnalyzing(true);
    setAnalysisStep(1);
    setAnalysisLogs([
      `[DEMO PREVIEW] Initializing local simulation for ${selectedRepo.slug}`,
      `[DEMO PREVIEW] Pinning baseline commit ${currentSha.slice(0, 12)}…`,
    ]);

    setTimeout(() => {
      setAnalysisStep(2);
      setAnalysisLogs((prev) => [
        ...prev,
        `[DEMO PREVIEW] Scanning ${selectedRepo.filesCount} ${selectedRepo.language} modules…`,
        `[DEMO PREVIEW] Key entry points indexed: ${selectedRepo.keyModules.join(', ')}`,
      ]);
    }, 650);

    setTimeout(() => {
      setAnalysisStep(3);
      setAnalysisLogs((prev) => [
        ...prev,
        `[DEMO PREVIEW] Discovered test framework: ${selectedRepo.testFramework}`,
        `[DEMO PREVIEW] Sample analysis complete. Ready for Feature Discovery.`,
      ]);
      markRepoAnalyzed(selectedRepo.id);
      setAnalyzing(false);
      addToast(
        'Analysis Preview Complete',
        `${selectedRepo.slug} demo snapshot indexed.`,
        'success'
      );
    }, 1450);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#22D3EE] mb-1">
            DEMO PREVIEW · REPOSITORY MANAGEMENT
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Repository Explorer
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Select an example open-source repository, verify its 40-character baseline commit SHA, and preview codebase indexing.
          </p>
        </div>

        <Link
          to="/app/discovery"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity self-start sm:self-auto"
        >
          Proceed to Feature Discovery
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 3 Approved Repository Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {repositories.map((repo) => {
          const isSelected = repo.id === selectedRepo.id;
          const shaValue = state.repoShas[repo.id] ?? repo.defaultSha;
          const validSha = /^[0-9a-fA-F]{40}$/.test(shaValue.trim());

          return (
            <div
              key={repo.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                isSelected
                  ? 'bg-[#111827] border-[#8B5CF6] shadow-xl shadow-[#8B5CF6]/10'
                  : 'bg-[#0D1220] border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#080B14] border border-slate-800 flex items-center justify-center text-[#22D3EE] shrink-0">
                      <FolderGit2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display font-semibold text-base text-[#F8FAFC] truncate">
                        {repo.slug}
                      </h2>
                      <p className="text-xs text-[#94A3B8]">
                        {repo.language} · {repo.status}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-1" />
                  )}
                </div>

                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {repo.description}
                </p>

                <div className="space-y-1.5">
                  <label
                    htmlFor={`sha-${repo.id}`}
                    className="flex items-center justify-between text-xs text-[#94A3B8]"
                  >
                    <span>Baseline Commit SHA (40 chars)</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        validSha ? 'text-[#22D3EE]' : 'text-amber-400'
                      }`}
                    >
                      {shaValue.trim().length}/40
                    </span>
                  </label>
                  <input
                    id={`sha-${repo.id}`}
                    type="text"
                    value={shaValue}
                    onChange={(e) => updateRepoSha(repo.id, e.target.value)}
                    spellCheck={false}
                    className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] font-mono text-xs text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#94A3B8]">
                  {repo.testFramework}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    selectRepository(repo.id);
                    setAnalysisLogs([]);
                    setAnalysisStep(0);
                    addToast(
                      'Repository Selected',
                      `${repo.slug} loaded into workspace.`,
                      'success'
                    );
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6]/60 text-[#F8FAFC]'
                      : 'bg-[#080B14] border border-slate-700 hover:border-[#8B5CF6] text-[#F8FAFC]'
                  }`}
                >
                  {isSelected ? 'Selected Repository' : 'Select Repository'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Repository Details & Analysis Preview */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <span className="text-[#22D3EE]">DEMO PREVIEW</span>
              <span>·</span>
              <span>Active Selection</span>
              <span>·</span>
              <span>{selectedRepo.runtimeVersion}</span>
            </div>
            <h2 className="font-display font-bold text-xl text-[#F8FAFC]">
              {selectedRepo.slug}
            </h2>
            <p className="text-xs font-mono text-[#94A3B8] flex items-center gap-1.5 break-all">
              <GitCommitHorizontal className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
              {currentSha}
            </p>
          </div>

          <button
            type="button"
            disabled={analyzing}
            onClick={handleStartAnalysis}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-sm font-medium text-white hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer shrink-0 self-start lg:self-auto"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Running Analysis Preview...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start Analysis Preview
              </>
            )}
          </button>
        </div>

        {/* Details & Simulated Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2.5">
                Key Target Modules
              </h3>
              <ul className="space-y-2">
                {selectedRepo.keyModules.map((mod) => (
                  <li
                    key={mod}
                    className="rounded-lg border border-slate-800 bg-[#080B14] px-3 py-2 font-mono text-xs text-slate-300"
                  >
                    {mod}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2.5">
                Sample Codebase Findings
              </h3>
              <ul className="space-y-2 text-xs text-[#94A3B8] leading-relaxed">
                {selectedRepo.analysisSummary.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-1.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col rounded-xl border border-slate-800 bg-[#080B14] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-mono text-[#94A3B8]">
                <Terminal className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Simulated Frontend Analysis Stream</span>
              </div>
              <span className="font-mono text-[11px] text-amber-300">
                DEMO PREVIEW (Not connected to live git backend)
              </span>
            </div>

            {/* Step progress strip */}
            <div className="px-4 py-3 border-b border-slate-800/80 grid grid-cols-3 gap-2 text-[11px] font-mono">
              {[
                '1. Commit Pin',
                '2. AST Indexing',
                '3. Test Discovery',
              ].map((label, i) => {
                const active = analysisStep >= i + 1;
                return (
                  <div
                    key={label}
                    className={`px-2.5 py-1.5 rounded border text-center ${
                      active
                        ? 'border-[#22D3EE]/50 bg-[#22D3EE]/10 text-[#22D3EE]'
                        : 'border-slate-800 text-[#94A3B8]'
                    }`}
                  >
                    {label}
                  </div>
                );
              })}
            </div>

            <div className="p-4 font-mono text-xs text-slate-300 space-y-2 min-h-[180px]">
              {analysisLogs.length === 0 ? (
                <p className="text-[#94A3B8]">
                  Click &ldquo;Start Analysis Preview&rdquo; to simulate repository indexing for {selectedRepo.slug}.
                </p>
              ) : (
                analysisLogs.map((log, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {log}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
