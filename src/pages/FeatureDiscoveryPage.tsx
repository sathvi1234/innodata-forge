import { ArrowRight, CheckCircle2, Compass, FileCode, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';
import { FeatureCandidate } from '../types/codeforge';

export function FeatureDiscoveryPage() {
  const {
    repositories,
    featureCandidates,
    selectedRepo,
    selectedFeature,
    selectFeature,
    addToast,
  } = useWorkspace();

  const [repoFilter, setRepoFilter] = useState<string>(selectedRepo.id);
  const [inspectedId, setInspectedId] = useState<string>(selectedFeature.id);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);
  const navigate = useNavigate();

  const visibleCandidates =
    repoFilter === 'all'
      ? featureCandidates
      : featureCandidates.filter((f) => f.repoId === repoFilter);

  const inspectedCandidate: FeatureCandidate =
    featureCandidates.find((f) => f.id === inspectedId) ||
    visibleCandidates[0] ||
    featureCandidates[0];

  const handleSelectCandidate = (candidate: FeatureCandidate) => {
    selectFeature(candidate.id);
    addToast(
      'Feature Selected',
      `"${candidate.title}" loaded into Task Generator.`,
      'success'
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#22D3EE] mb-1">
            DEMO DISCOVERY WORKSPACE
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Discover Feature Opportunities.
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Review repository-grounded feature candidates, inspect implementation scope, and select a task target.
          </p>
        </div>

        {/* Repository Filter Segmented Buttons */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-slate-800 bg-[#0D1220]">
          <button
            type="button"
            onClick={() => setRepoFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              repoFilter === 'all'
                ? 'bg-[#111827] text-[#F8FAFC] border border-slate-700'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            All Repositories
          </button>
          {repositories.map((repo) => (
            <button
              key={repo.id}
              type="button"
              onClick={() => setRepoFilter(repo.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                repoFilter === repo.id
                  ? 'bg-[#111827] text-[#F8FAFC] border border-slate-700'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {repo.slug}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Candidate List */}
        <div
          className={`${
            drawerOpen ? 'xl:col-span-7' : 'xl:col-span-12'
          } space-y-4`}
        >
          {visibleCandidates.map((cand) => {
            const repo = repositories.find((r) => r.id === cand.repoId);
            const isInspected = drawerOpen && cand.id === inspectedCandidate.id;
            const isActiveSelected = cand.id === selectedFeature.id;

            return (
              <div
                key={cand.id}
                onClick={() => {
                  setInspectedId(cand.id);
                  setDrawerOpen(true);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setInspectedId(cand.id);
                    setDrawerOpen(true);
                  }
                }}
                className={`rounded-2xl border p-6 transition-all cursor-pointer ${
                  isInspected
                    ? 'bg-[#111827] border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/10'
                    : 'bg-[#0D1220] border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs text-[#94A3B8]">
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-[#22D3EE]">{repo?.slug}</span>
                    <span>·</span>
                    <span>{cand.complexity}</span>
                    <span>·</span>
                    <span>{cand.estimatedEffort}</span>
                  </div>
                  {isActiveSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Active Selection
                    </span>
                  )}
                </div>

                <h2 className="font-display font-semibold text-lg text-[#F8FAFC]">
                  {cand.title}
                </h2>
                <p className="text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {cand.description}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-mono text-[#94A3B8] mb-1.5">
                      Implementation Scope
                    </p>
                    <p className="text-slate-300 line-clamp-2">
                      {cand.implementationScope[0]}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[#94A3B8] mb-1.5">
                      Key Acceptance Criterion
                    </p>
                    <p className="text-slate-300 line-clamp-2">
                      {cand.acceptanceCriteria[0]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Side Panel */}
        <AnimatePresence>
          {drawerOpen && (
            <motion.aside
              key={inspectedCandidate.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.18 }}
              className="xl:col-span-5 xl:sticky xl:top-24 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
                    <Compass className="w-3.5 h-3.5" />
                    <span>
                      {
                        repositories.find((r) => r.id === inspectedCandidate.repoId)
                          ?.slug
                      }
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-[#94A3B8]">
                      {inspectedCandidate.complexity}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#F8FAFC] mt-1.5">
                    {inspectedCandidate.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60 cursor-pointer"
                  aria-label="Close detail panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5 text-sm">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                    Expected Behavior
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {inspectedCandidate.expectedBehavior.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                    Acceptance Criteria
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {inspectedCandidate.acceptanceCriteria.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                    Implementation Scope & Target Files
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300 mb-3">
                    {inspectedCandidate.implementationScope.map((scope) => (
                      <li key={scope}>• {scope}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {inspectedCandidate.targetFiles.map((file) => (
                      <span
                        key={file}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#94A3B8] bg-[#080B14] border border-slate-800 rounded px-2 py-1"
                      >
                        <FileCode className="w-3 h-3 text-[#6366F1]" />
                        {file}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                    Suggested Test Scenarios
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                    {inspectedCandidate.suggestedTestScenarios.map((test) => (
                      <li
                        key={test}
                        className="rounded-lg bg-[#080B14] border border-slate-800/80 px-3 py-2 text-slate-300"
                      >
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectCandidate(inspectedCandidate)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Select Feature
                </button>
                <Link
                  to="/app/generator"
                  onClick={() => handleSelectCandidate(inspectedCandidate)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:underline"
                >
                  Open in Task Generator
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
