import type { ReactNode } from "react";

const TOKEN = /(\/\/.*$)|\b(export|const|async|await|if|return|new)\b|\b(\d+)\b|("[^"]*")|\b([A-Za-z_]\w*)(?=\()/g;

/** Tiny syntax highlighter for the decorative code snippets. */
export function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const cls = m[1] ? "tok-dim" : m[2] ? "tok-key" : m[3] ? "tok-num" : m[4] ? "tok-str" : "tok-fn";
    out.push(
      <span key={m.index} className={cls}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

export function CodeBlock({ lines, caretLine, className = "" }: { lines: string[]; caretLine?: number; className?: string }) {
  return (
    <pre className={`overflow-x-auto font-mono text-[10px] leading-[1.75] text-fg-2 sm:text-[12.5px] ${className}`}>
      <code>
        {lines.map((line, i) => (
          <span key={i} className="flex">
            <span className="tok-dim mr-4 inline-block w-4 shrink-0 select-none text-right">{i + 1}</span>
            <span className="code-line">
              {highlight(line)}
              {caretLine === i && <span className="caret" aria-hidden="true" />}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}
