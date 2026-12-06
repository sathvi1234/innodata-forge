import {
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  FlaskConical,
  Loader2,
  Wrench,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CodeHighlight } from '../components/CodeHighlight';
import { useWorkspace } from '../context/WorkspaceContext';
import { Complexity } from '../types/codeforge';

type ActivePreviewTab = 'instructions' | 'reference' | 'tests' | 'harbor';

export function TaskGeneratorPage() {
  const {
    state,
    repositories,
    featureCandidates,
    selectedRepo,
    selectedFeature,
    selectRepository,
    selectFeature,
    updateTaskDraft,
    generateArtifactPreview,
    addToast,
  } = useWorkspace();

  const [title, setTitle] = useState(state.taskDraft.title);
  const [description, setDescription] = useState(state.taskDraft.description);
  const [criteriaText, setCriteriaText] = useState(
    state.taskDraft.acceptanceCriteria.join('\n')
  );
  const [complexity, setComplexity] = useState<Complexity>(
    state.taskDraft.complexity
  );
  const [loadingKind, setLoadingKind] = useState<ActivePreviewTab | null>(null);
  const [activeTab, setActiveTab] = useState<ActivePreviewTab>('instructions');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTitle(state.taskDraft.title);
    setDescription(state.taskDraft.description);
    setCriteriaText(state.taskDraft.acceptanceCriteria.join('\n'));
    setComplexity(state.taskDraft.complexity);
  }, [
    state.taskDraft.repoId,
    state.taskDraft.featureId,
    state.taskDraft.title,
    state.taskDraft.description,
    state.taskDraft.complexity,
  ]);

  const repoFeatures = featureCandidates.filter((f) => f.repoId === selectedRepo.id);

  const runGeneratorAction = (kind: ActivePreviewTab, label: string) => {
    const parsedCriteria = criteriaText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    setLoadingKind(kind);
    setActiveTab(kind);

    setTimeout(() => {
      generateArtifactPreview(
        kind,
        title,
        description,
        parsedCriteria,
        complexity
      );
      setLoadingKind(null);
      addToast('Demo Artifact Generated', `${label} preview updated.`, 'success');
    }, 700);
  };

  const currentPreviewContent =
    activeTab === 'instructions'
      ? state.taskDraft.instructionsPreview
      : activeTab === 'reference'
      ? state.taskDraft.referencePatchPreview
      : activeTab === 'tests'
      ? state.taskDraft.testSpecPreview
      : state.taskDraft.harborManifestPreview;

  const currentPreviewLang =
    activeTab === 'instructions'
      ? 'markdown'
      : activeTab === 'reference'
      ? 'diff'
      : activeTab === 'tests'
      ? 'python'
      : 'toml';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentPreviewContent);
      setCopied(true);
      addToast('Copied to Clipboard', 'Sample preview content copied.', 'info');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      addToast('Clipboard Unavailable', 'Unable to access clipboard in this context.', 'warning');
    }
  };

  const completedStages = [
    state.taskDraft.instructionsGenerated,
    state.taskDraft.referenceSolutionPrepared,
    state.taskDraft.testSpecsGenerated,
    state.taskDraft.harborPackageBuilt,
  ].filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] mb-1">
            <span>DEMO MODE</span>
            <span className="text-slate-600">·</span>
            <span className="text-[#94A3B8]">
              Simulated Task Synthesis ({completedStages}/4 artifacts ready)
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Generate a Feature Development Task.
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Configure task instructions, acceptance criteria, and synthesize illustrative Harbor artifacts.
          </p>
        </div>

        <Link
          to="/app/packages"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-700 bg-[#111827] hover:bg-slate-800 text-xs font-medium text-[#F8FAFC] transition-colors self-start sm:self-auto"
        >
          Inspect Full Package Tree
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Main Split: Form Controls & Live Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <div className="xl:col-span-6 rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="gen-repo"
                className="block text-xs font-medium text-[#94A3B8]"
              >
                Repository
              </label>
              <select
                id="gen-repo"
                value={selectedRepo.id}
                onChange={(e) => selectRepository(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
              >
                {repositories.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.slug} ({r.language})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="gen-feature"
                className="block text-xs font-medium text-[#94A3B8]"
              >
                Feature Candidate
              </label>
              <select
                id="gen-feature"
                value={selectedFeature.id}
                onChange={(e) => selectFeature(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
              >
                {repoFeatures.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="gen-title"
                className="block text-xs font-medium text-[#94A3B8]"
              >
                Task Title
              </label>
              <input
                id="gen-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  updateTaskDraft({ title: e.target.value });
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="gen-complexity"
                className="block text-xs font-medium text-[#94A3B8]"
              >
                Complexity
              </label>
              <select
                id="gen-complexity"
                value={complexity}
                onChange={(e) => {
                  const val = e.target.value as Complexity;
                  setComplexity(val);
                  updateTaskDraft({ complexity: val });
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
                <option value="Architectural">Architectural</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="gen-desc"
              className="block text-xs font-medium text-[#94A3B8]"
            >
              Task Description
            </label>
            <textarea
              id="gen-desc"
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                updateTaskDraft({ description: e.target.value });
              }}
              className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6] leading-relaxed"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="gen-criteria"
              className="block text-xs font-medium text-[#94A3B8]"
            >
              Acceptance Criteria (one requirement per line)
            </label>
            <textarea
              id="gen-criteria"
              rows={4}
              value={criteriaText}
              onChange={(e) => {
                setCriteriaText(e.target.value);
                updateTaskDraft({
                  acceptanceCriteria: e.target.value
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean),
                });
              }}
              className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080B14] font-mono text-xs text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6] leading-relaxed"
            />
          </div>

          {/* 4 Generator Buttons */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={loadingKind !== null}
              onClick={() =>
                runGeneratorAction('instructions', 'Task Instructions')
              }
              className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:border-[#8B5CF6] text-xs font-medium text-[#F8FAFC] transition-colors cursor-pointer disabled:opacity-60"
            >
              <span className="flex items-center gap-2">
                {loadingKind === 'instructions' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#22D3EE]" />
                ) : (
                  <FileText className="w-4 h-4 text-[#8B5CF6]" />
                )}
                Generate Task Instructions
              </span>
              {state.taskDraft.instructionsGenerated && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE]" />
              )}
            </button>

            <button
              type="button"
              disabled={loadingKind !== null}
              onClick={() =>
                runGeneratorAction('reference', 'Reference Solution')
              }
              className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:border-[#8B5CF6] text-xs font-medium text-[#F8FAFC] transition-colors cursor-pointer disabled:opacity-60"
            >
              <span className="flex items-center gap-2">
                {loadingKind === 'reference' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#22D3EE]" />
                ) : (
                  <Wrench className="w-4 h-4 text-[#6366F1]" />
                )}
                Prepare Reference Solution
              </span>
              {state.taskDraft.referenceSolutionPrepared && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE]" />
              )}
            </button>

            <button
              type="button"
              disabled={loadingKind !== null}
              onClick={() => runGeneratorAction('tests', 'Test Specifications')}
              className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-[#111827] hover:border-[#8B5CF6] text-xs font-medium text-[#F8FAFC] transition-colors cursor-pointer disabled:opacity-60"
            >
              <span className="flex items-center gap-2">
                {loadingKind === 'tests' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#22D3EE]" />
                ) : (
                  <FlaskConical className="w-4 h-4 text-[#22D3EE]" />
                )}
                Generate Test Specifications
              </span>
              {state.taskDraft.testSpecsGenerated && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE]" />
              )}
            </button>

            <button
              type="button"
              disabled={loadingKind !== null}
              onClick={() => runGeneratorAction('harbor', 'Harbor Package')}
              className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60"
            >
              <span className="flex items-center gap-2">
                {loadingKind === 'harbor' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Box className="w-4 h-4" />
                )}
                Build Harbor Package
              </span>
              {state.taskDraft.harborPackageBuilt && (
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Generated Preview Panel */}
        <div className="xl:col-span-6 rounded-2xl border border-slate-800/80 bg-[#0D1220] overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {[
                { id: 'instructions', label: 'instruction.md' },
                { id: 'reference', label: 'reference.patch' },
                { id: 'tests', label: 'test_feature.py' },
                { id: 'harbor', label: 'task.toml' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as ActivePreviewTab)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#111827] text-[#22D3EE] border border-slate-700'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-800 bg-[#080B14] text-xs text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#22D3EE]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="px-4 py-2 bg-[#080B14]/70 border-b border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
            <span>DEMO PREVIEW · Illustrative Generated Content</span>
            <span>{selectedRepo.slug}</span>
          </div>

          <div className="p-4 bg-[#080B14] min-h-[420px] max-h-[540px] overflow-auto">
            {loadingKind ? (
              <div className="h-64 flex flex-col items-center justify-center gap-3 text-xs text-[#94A3B8]">
                <Loader2 className="w-6 h-6 animate-spin text-[#8B5CF6]" />
                <span>Synthesizing demo preview artifact...</span>
              </div>
            ) : (
              <CodeHighlight
                code={currentPreviewContent}
                language={currentPreviewLang}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
