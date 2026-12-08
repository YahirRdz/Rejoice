import { Fragment, type ReactNode } from "react";

/** Convierte [enlace](url) y *cursiva* en elementos de React. */
export function Rich({ text }: { text: string }): ReactNode {
  return text.split(/(\[[^\]]+\]\(https?:[^)]+\)|\*[^*]+\*)/).map((part, i) => {
    const link = /^\[([^\]]+)\]\((https?:[^)]+)\)$/.exec(part);
    if (link)
      return (
        <a key={i} href={link[2]} target="_blank" rel="noreferrer">
          <Rich text={link[1]} />
        </a>
      );
    if (/^\*[^*]+\*$/.test(part)) return <i key={i}>{part.slice(1, -1)}</i>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
