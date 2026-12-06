import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileCode2,
  Folder,
  FolderOpen,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CodeHighlight } from '../components/CodeHighlight';
import { useWorkspace } from '../context/WorkspaceContext';
import { PackageFileNode } from '../types/codeforge';
import { buildSampleTarArchive, triggerFileDownload } from '../utils/archive';

function findFirstFile(nodes: PackageFileNode[]): PackageFileNode | null {
  for (const node of nodes) {
    if (node.type === 'file') return node;
    if (node.children) {
      const found = findFirstFile(node.children);
      if (found) return found;
    }
  }
  return null;
}

function findFileByPath(
  nodes: PackageFileNode[],
  targetPath: string
): PackageFileNode | null {
  for (const node of nodes) {
    if (node.path === targetPath && node.type === 'file') return node;
    if (node.children) {
      const found = findFileByPath(node.children, targetPath);
      if (found) return found;
    }
  }
  return null;
}

export function TaskPackagesPage() {
  const { selectedRepo, selectedFeature, packageTree, addToast } = useWorkspace();
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'task-package': true,
    'task-package/solution': true,
    'task-package/tests': true,
    'task-package/environment': true,
  });
  const [selectedFilePath, setSelectedFilePath] = useState<string>(
    'task-package/instruction.md'
  );
  const [copied, setCopied] = useState(false);

  const activeFile =
    findFileByPath(packageTree, selectedFilePath) || findFirstFile(packageTree);

  useEffect(() => {
    setCopied(false);
  }, [selectedFilePath]);

  const toggleFolder = (path: string) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const handleCopy = async () => {
    if (!activeFile?.content) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      addToast('Code Copied', `${activeFile.name} copied to clipboard.`, 'info');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      addToast('Clipboard Unavailable', 'Could not copy automatically.', 'warning');
    }
  };

  const handleDownloadPackage = () => {
    const blob = buildSampleTarArchive(packageTree);
    const filename = `${selectedRepo.id}-${selectedFeature.id}-sample-harbor.tar`;
    triggerFileDownload(blob, filename);
    addToast(
      'Sample Package Downloaded',
      `Exported illustrative archive ${filename}.`,
      'success'
    );
  };

  const renderTree = (nodes: PackageFileNode[], depth = 0) => {
    return nodes.map((node) => {
      if (node.type === 'folder') {
        const isOpen = expandedFolders[node.path] ?? true;
        return (
          <div key={node.path}>
            <button
              type="button"
              onClick={() => toggleFolder(node.path)}
              style={{ paddingLeft: `${depth * 14 + 10}px` }}
              className="w-full flex items-center gap-2 py-1.5 pr-3 rounded-lg text-left text-xs font-medium text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              {isOpen ? (
                <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
              )}
              {isOpen ? (
                <FolderOpen className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
              ) : (
                <Folder className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
              )}
              <span className="font-mono truncate">{node.name}/</span>
            </button>
            {isOpen && node.children && (
              <div className="space-y-0.5">{renderTree(node.children, depth + 1)}</div>
            )}
          </div>
        );
      }

      const isSelected = activeFile?.path === node.path;
      return (
        <button
          key={node.path}
          type="button"
          onClick={() => setSelectedFilePath(node.path)}
          style={{ paddingLeft: `${depth * 14 + 26}px` }}
          className={`w-full flex items-center gap-2 py-1.5 pr-3 rounded-lg text-left text-xs transition-colors cursor-pointer ${
            isSelected
              ? 'bg-[#8B5CF6]/20 text-[#F8FAFC] border border-[#8B5CF6]/40'
              : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/50 border border-transparent'
          }`}
        >
          <FileCode2
            className={`w-3.5 h-3.5 shrink-0 ${
              isSelected ? 'text-[#22D3EE]' : 'text-[#94A3B8]'
            }`}
          />
          <span className="font-mono truncate">{node.name}</span>
        </button>
      );
    });
  };

  const lineCount = activeFile?.content ? activeFile.content.split('\n').length : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#22D3EE] mb-1">
            HARBOR-COMPATIBLE SAMPLE PACKAGE · ILLUSTRATIVE CONTENT
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
            Task Package Explorer
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Inspect sample Harbor task files prepared for {selectedRepo.slug} — {selectedFeature.title}.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadPackage}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-xs font-medium text-white hover:opacity-95 transition-opacity cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Download className="w-4 h-4" />
          Download Sample Package
        </button>
      </div>

      {/* IDE-Style Explorer Shell */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0D1220] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        {/* Left File Tree */}
        <div className="lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-800/80 p-3 flex flex-col justify-between bg-[#0B0F1A]">
          <div>
            <div className="px-2.5 py-2 mb-2 border-b border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
              <span>PACKAGE EXPLORER</span>
              <span>harbor/v1</span>
            </div>
            <div className="space-y-0.5">{renderTree(packageTree)}</div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-800/80 bg-[#080B14] p-3 text-[11px] text-[#94A3B8] leading-relaxed">
            Illustrative sample structure generated for UI demonstration; not fetched from a live git execution container.
          </div>
        </div>

        {/* Right File Viewer */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col min-w-0 bg-[#080B14]">
          {/* Editor Header Bar */}
          <div className="px-4 py-3 border-b border-slate-800/80 bg-[#0D1220] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs font-medium text-[#F8FAFC] truncate">
                {activeFile?.path}
              </span>
              <span className="text-slate-600">·</span>
              <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                {lineCount} lines
              </span>
              {activeFile?.size && (
                <>
                  <span className="text-slate-600">·</span>
                  <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                    {activeFile.size}
                  </span>
                </>
              )}
              {activeFile?.language && (
                <>
                  <span className="text-slate-600">·</span>
                  <span className="font-mono text-[11px] text-[#22D3EE]">
                    {activeFile.language}
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-[#111827] hover:border-[#8B5CF6] text-xs font-medium text-[#F8FAFC] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#22D3EE]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>

          {/* Code Body */}
          <div className="flex-1 p-4 overflow-auto max-h-[600px]">
            {activeFile?.content ? (
              <CodeHighlight
                code={activeFile.content}
                language={activeFile.language}
              />
            ) : (
              <p className="text-xs text-[#94A3B8]">Select a file to preview.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
