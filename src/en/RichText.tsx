import React from "react";

// Renders inline **bold** and [label](href) from data.en.ts without external markdown deps.
const TOKEN_RE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    if (match[1] !== undefined) {
      nodes.push(<strong key={`b-${idx++}`}>{match[1]}</strong>);
    } else if (match[2] !== undefined && match[3] !== undefined) {
      const href = match[3];
      const ext = /^https?:\/\//.test(href);
      nodes.push(
        <a
          key={`a-${idx++}`}
          href={href}
          target={ext ? "_blank" : undefined}
          rel={ext ? "noreferrer" : undefined}
        >
          {match[2]}
        </a>,
      );
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }
  return <>{nodes}</>;
}
