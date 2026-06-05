"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Copy, Check } from "lucide-react";

interface Props {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = "java" }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden border border-white/10 shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1e1e2e] border-b border-white/10">
        <span className="text-xs text-zinc-400 font-mono uppercase tracking-widest">{language}</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
        >
          {copied ? (
            <><Check size={13} className="text-green-400" /><span className="text-green-400">Copied!</span></>
          ) : (
            <><Copy size={13} /><span>Copy</span></>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          fontSize: "0.82rem",
          lineHeight: "1.6",
          padding: "1.25rem 1.5rem",
          background: "#13131f",
        }}
        showLineNumbers
        lineNumberStyle={{ color: "#4a4a6a", minWidth: "2.5em" }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  );
}
