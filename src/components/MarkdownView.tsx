import React from "react";

interface MarkdownViewProps {
  text: string;
}

export default function MarkdownView({ text }: MarkdownViewProps) {
  if (!text) {
    return (
      <p className="text-neutral-500 italic font-mono text-sm leading-relaxed" id="markdown-empty-state">
        No report data available yet. Configure your venture pitch and click "Simulate Market Reaction" above to boot simulation.
      </p>
    );
  }

  // Pre-process some markdown elements to render properly
  const lines = text.split("\n");

  const parsedElements = lines.map((line, index) => {
    const trimmed = line.trim();

    // Empty lines
    if (trimmed === "") {
      return <div key={`spacer-${index}`} className="h-3" />;
    }

    // Heading 1: `# Text`
    if (trimmed.startsWith("# ")) {
      const headingText = trimmed.replace("# ", "");
      return (
        <h1
          key={`h1-${index}`}
          className="text-xl font-bold tracking-tight text-teal-400 mt-6 mb-3 pb-1 border-b border-neutral-800 flex items-center gap-2 font-sans"
          id={`md-h1-${index}`}
        >
          <span className="text-teal-500 text-sm font-mono">[Intel]</span> {processInlineMarkdown(headingText)}
        </h1>
      );
    }

    // Heading 2: `## Text`
    if (trimmed.startsWith("## ")) {
      const headingText = trimmed.replace("## ", "");
      return (
        <h2
          key={`h2-${index}`}
          className="text-base font-semibold tracking-wide text-amber-400 mt-5 mb-2 font-mono flex items-center gap-2 uppercase md:text-sm"
          id={`md-h2-${index}`}
        >
          <span className="text-amber-500 font-mono text-xs">»</span> {processInlineMarkdown(headingText)}
        </h2>
      );
    }

    // Heading 3: `### Text`
    if (trimmed.startsWith("### ")) {
      const headingText = trimmed.replace("### ", "");
      return (
        <h3
          key={`h3-${index}`}
          className="text-sm font-medium text-neutral-300 mt-4 mb-2 font-sans flex items-center gap-1"
          id={`md-h3-${index}`}
        >
          <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full" /> {processInlineMarkdown(headingText)}
        </h3>
      );
    }

    // Unordered List Items: `- Item` or `* Item`
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const itemText = trimmed.substring(2);
      return (
        <div key={`li-${index}`} className="flex items-start gap-2.5 my-1.5 pl-2 leading-relaxed" id={`md-li-${index}`}>
          <span className="text-teal-500 select-none mt-1.5 font-mono text-xs">⚡</span>
          <span className="text-neutral-300 text-sm flex-1">{processInlineMarkdown(itemText)}</span>
        </div>
      );
    }

    // Numbered lists: `1. Item` or `2. Item`
    const numListMatch = trimmed.match(/^(\d+)\.\s(.*)/);
    if (numListMatch) {
      const num = numListMatch[1];
      const itemText = numListMatch[2];
      return (
        <div key={`num-li-${index}`} className="flex items-start gap-2.5 my-1.5 pl-2 leading-relaxed" id={`md-num-li-${index}`}>
          <span className="text-amber-500 font-mono text-xs mt-1 font-semibold">{num}.</span>
          <span className="text-neutral-300 text-sm flex-1">{processInlineMarkdown(itemText)}</span>
        </div>
      );
    }

    // Blockquotes: `> Text`
    if (trimmed.startsWith("> ")) {
      const quoteText = trimmed.substring(2);
      return (
        <blockquote
          key={`quote-${index}`}
          className="border-l-2 border-teal-500/50 bg-neutral-900/60 pl-3.5 py-2.5 pr-2 my-3 rounded-r italic text-neutral-300 text-sm font-sans"
          id={`md-quote-${index}`}
        >
          {processInlineMarkdown(quoteText)}
        </blockquote>
      );
    }

    // Default paragraph line
    return (
      <p key={`p-${index}`} className="text-neutral-300 text-sm leading-relaxed my-1 font-sans" id={`md-p-${index}`}>
        {processInlineMarkdown(trimmed)}
      </p>
    );
  });

  return <div className="space-y-1 font-sans" id="markdown-scroller-content">{parsedElements}</div>;
}

// Simple and robust parser for bold text (**text**) and light italics (*text*)
function processInlineMarkdown(text: string): React.ReactNode[] {
  if (!text) return [];

  // Match and replace **word** structures gracefully
  const chunks: React.ReactNode[] = [];
  let currentIndex = 0;

  // We find ** occurrences
  const regex = /\*\*(.*?)\*\*/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const matchIndex = match.index;
    const matchedText = match[1];

    // Push any text before the bold tag
    if (matchIndex > currentIndex) {
      chunks.push(text.substring(currentIndex, matchIndex));
    }

    // Push bold segment with distinct highlight
    chunks.push(
      <strong key={`bold-${matchIndex}`} className="font-semibold text-neutral-100 text-white">
        {matchedText}
      </strong>
    );

    currentIndex = regex.lastIndex;
  }

  // Push remainder if any
  if (currentIndex < text.length) {
    chunks.push(text.substring(currentIndex));
  }

  // Fallback if no chunky bolding was found
  if (chunks.length === 0) {
    return [text];
  }

  return chunks;
}
