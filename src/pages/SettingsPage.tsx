import { RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';

export function SettingsPage() {
  const {
    state,
    setWorkspaceName,
    loadDemoWorkspace,
    resetWorkspace,
    addToast,
  } = useWorkspace();
  const [nameInput, setNameInput] = useState(state.workspaceName);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setWorkspaceName(nameInput.trim());
    addToast('Workspace Updated', 'Workspace name saved locally.', 'success');
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <p className="text-xs font-mono text-[#22D3EE] mb-1">
          WORKSPACE CONFIGURATION
        </p>
        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
          Settings
        </h1>
        <p className="text-sm text-[#94A3B8] mt-1">
          Manage your local browser workspace state and demo data presets.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4"
      >
        <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
          Workspace Identity
        </h2>
        <div className="space-y-1.5">
          <label
            htmlFor="ws-name"
            className="block text-xs font-medium text-[#94A3B8]"
          >
            Workspace Label
          </label>
          <input
            id="ws-name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080B14] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity cursor-pointer"
        >
          Save Changes
        </button>
      </form>

      <div className="rounded-2xl border border-slate-800/80 bg-[#0D1220] p-6 space-y-4">
        <h2 className="font-display font-semibold text-base text-[#F8FAFC]">
          Demo Mode & Persistence
        </h2>
        <p className="text-sm text-[#94A3B8] leading-relaxed">
          All repository selections, feature specifications, generated task previews, and simulated validation states are stored in <code className="text-slate-200">localStorage</code> so your progress persists across page navigation without requiring credentials or API keys.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={loadDemoWorkspace}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-[#111827] hover:border-[#22D3EE] text-xs font-medium text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
            Explore Demo Workspace (Load Sample Data)
          </button>
          <button
            type="button"
            onClick={resetWorkspace}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-800 bg-[#080B14] hover:border-slate-700 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo State
          </button>
        </div>
      </div>
    </div>
  );
}
