import React from 'react';

/**
 * Renders a subset of Markdown safely (no raw HTML): **bold**, bullet lists (- or *).
 */
function renderInline(s: string): React.ReactNode {
  const parts = s.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    const m = p.match(/^\*\*(.+)\*\*$/);
    if (m) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {m[1]}
        </strong>
      );
    }
    return <span key={i}>{p}</span>;
  });
}

export function ChatMarkdown({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n');
  const out: React.ReactNode[] = [];
  let listBuf: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listBuf.length === 0) return;
    out.push(
      <ul key={`ul-${key++}`} className="list-disc list-inside space-y-1 my-2 text-slate-800">
        {listBuf.map((line, j) => (
          <li key={j} className="leading-relaxed">
            {renderInline(line)}
          </li>
        ))}
      </ul>,
    );
    listBuf = [];
  };

  for (const line of lines) {
    const bullet = line.match(/^\s*[-*]\s+(.+)$/);
    if (bullet) {
      listBuf.push(bullet[1]);
    } else {
      flushList();
      if (line.trim() === '') continue;
      out.push(
        <p key={`p-${key++}`} className="mb-2 last:mb-0 leading-relaxed">
          {renderInline(line)}
        </p>,
      );
    }
  }
  flushList();

  return <div className={className}>{out}</div>;
}
