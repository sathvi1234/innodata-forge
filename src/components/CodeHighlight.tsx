import React from 'react';

type Lang = 'markdown' | 'toml' | 'diff' | 'python' | 'json' | 'dockerfile' | undefined;

function renderHighlightedLine(line: string, lang: Lang): React.ReactNode {
  if (lang === 'diff') {
    if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('diff --git')) {
      return <span className="text-[#22D3EE] font-semibold">{line}</span>;
    }
    if (line.startsWith('@@')) {
      return <span className="text-[#8B5CF6]">{line}</span>;
    }
    if (line.startsWith('+')) {
      return <span className="text-emerald-300 bg-emerald-500/10 block -mx-3 px-3">{line}</span>;
    }
    if (line.startsWith('-')) {
      return <span className="text-rose-300 bg-rose-500/10 block -mx-3 px-3">{line}</span>;
    }
    return <span className="text-slate-300">{line}</span>;
  }

  if (lang === 'markdown') {
    if (line.startsWith('#')) {
      return <span className="text-[#22D3EE] font-semibold">{line}</span>;
    }
    if (line.startsWith('>')) {
      return <span className="text-[#8B5CF6]">{line}</span>;
    }
    if (/^\s*[-*\d+\.]\s/.test(line)) {
      return <span className="text-slate-200">{line}</span>;
    }
    return <span className="text-slate-300">{line}</span>;
  }

  if (lang === 'toml') {
    if (line.trim().startsWith('[')) {
      return <span className="text-[#8B5CF6] font-semibold">{line}</span>;
    }
    const eqIdx = line.indexOf('=');
    if (eqIdx > 0) {
      return (
        <>
          <span className="text-[#22D3EE]">{line.slice(0, eqIdx)}</span>
          <span className="text-slate-400">=</span>
          <span className="text-emerald-300">{line.slice(eqIdx + 1)}</span>
        </>
      );
    }
    return <span className="text-slate-300">{line}</span>;
  }

  if (lang === 'json') {
    const match = line.match(/^(\s*)"([^"]+)"(\s*:\s*)(.*)$/);
    if (match) {
      return (
        <>
          <span>{match[1]}</span>
          <span className="text-[#22D3EE]">"{match[2]}"</span>
          <span className="text-slate-400">{match[3]}</span>
          <span className="text-amber-200">{match[4]}</span>
        </>
      );
    }
    return <span className="text-slate-300">{line}</span>;
  }

  if (lang === 'dockerfile') {
    const kwMatch = line.match(/^(FROM|WORKDIR|RUN|COPY|CMD|ENV|ARG|EXPOSE)(\s+)(.*)$/);
    if (kwMatch) {
      return (
        <>
          <span className="text-[#8B5CF6] font-semibold">{kwMatch[1]}</span>
          <span>{kwMatch[2]}</span>
          <span className="text-slate-200">{kwMatch[3]}</span>
        </>
      );
    }
    return <span className="text-slate-300">{line}</span>;
  }

  if (lang === 'python') {
    if (line.trim().startsWith('#') || line.trim().startsWith('"""')) {
      return <span className="text-slate-500">{line}</span>;
    }
    if (/^\s*(def |class |import |from |return |assert |@)/.test(line)) {
      return <span className="text-[#22D3EE]">{line}</span>;
    }
    return <span className="text-slate-200">{line}</span>;
  }

  return <span className="text-slate-200">{line}</span>;
}

export function CodeHighlight({
  code,
  language,
}: {
  code: string;
  language?: Lang;
}) {
  const lines = code.split('\n');

  return (
    <div className="font-mono text-xs leading-6 overflow-x-auto">
      {lines.map((line, index) => (
        <div key={index} className="flex">
          <span className="select-none w-10 shrink-0 text-right pr-4 text-slate-600 tabular-nums">
            {index + 1}
          </span>
          <span className="flex-1 whitespace-pre">
            {renderHighlightedLine(line, language)}
          </span>
        </div>
      ))}
    </div>
  );
}
