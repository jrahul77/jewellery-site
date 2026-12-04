export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-[#57534E] leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-display text-lg sm:text-xl font-semibold text-[#091713] tracking-[0.08em] uppercase pt-6 border-t border-[#C9A24B]/30 first:border-t-0 first:pt-0 flex items-center gap-2.5"
            >
              <span className="text-[#C9A24B] text-[10px]">◆</span>
              <span>{trimmed.replace(/^##\s+/, "")}</span>
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="font-display text-base sm:text-lg font-semibold text-[#091713] tracking-[0.05em]"
            >
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={idx} className="space-y-2.5 pl-2 text-sm sm:text-base">
              {lines.map((l, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#C9A24B] text-[9px] mt-2 shrink-0">◆</span>
                  <span>{l.trim().replace(/^-\s+/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-base whitespace-pre-line text-[#57534E]">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
