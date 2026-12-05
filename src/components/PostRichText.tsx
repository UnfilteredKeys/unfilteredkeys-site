import { Link } from "react-router-dom";
import type { ReactNode } from "react";

// Renders inline **bold**, *italic* and [text](href) markup from post data.
const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

export default function PostRichText({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (part.startsWith("**")) return <strong key={i} className="font-semibold text-[#1a3a5c]">{part.slice(2, -2)}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = "font-medium text-[#8a4a16] underline decoration-[#b5621e]/60 underline-offset-4 hover:text-[#b5621e]";
          return href.startsWith("/")
            ? <Link key={i} to={href} className={cls}>{label}</Link>
            : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
