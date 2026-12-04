"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="p-1.5 border border-[#C9A24B]/40 bg-white">
      <div className="divide-y divide-[#C9A24B]/25 border border-[#C9A24B]/25 bg-[#FBF9F3]/50">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className={isOpen ? "bg-white" : "bg-transparent"}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white transition"
              >
                <span className="flex items-start gap-3.5">
                  <span
                    className={`mt-1 text-[10px] shrink-0 transition-colors ${
                      isOpen ? "text-[#C9A24B]" : "text-[#C9A24B]/55"
                    }`}
                  >
                    ◆
                  </span>
                  <span className="font-display font-semibold text-[#091713] text-sm sm:text-base tracking-[0.04em]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C9A24B] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pl-12 text-sm text-[#57534E] leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
