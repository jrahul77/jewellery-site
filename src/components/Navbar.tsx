"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, Radio } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#091713]/95 backdrop-blur-md border-b border-[#C9A24B]/35">
      {/* Thin Champagne-Gold Top Announcement Strip */}
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#C9A24B] text-[#091713] text-[11px] sm:text-xs py-1.5 px-4 text-center font-medium tracking-[0.08em]">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="text-[#091713]/70 hidden sm:inline">◆</span>
            <span>{cms.announcement_bar}</span>
            <span className="text-[#091713]/70 hidden sm:inline">◆</span>
            <Link
              href="/contact"
              className="uppercase font-bold tracking-[0.14em] underline underline-offset-4 decoration-[#091713]/60 hover:decoration-[#091713] transition"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      {/* Main Centered Maison Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 grid grid-cols-2 lg:grid-cols-12 items-center gap-4">
        {/* Left Navigation (Desktop) */}
        <nav className="hidden lg:flex lg:col-span-4 items-center gap-5">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[11px] uppercase tracking-[0.14em] font-medium transition ${
                  active
                    ? "text-[#E8D5A3]"
                    : "text-[#FBF9F3]/75 hover:text-[#E8D5A3]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A24B]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Center Engraved Cinzel Wordmark + Diamond Emblem */}
        <div className="lg:col-span-4 flex lg:justify-center">
          <Link href="/" className="group inline-flex flex-col items-start lg:items-center">
            <div className="flex items-center gap-2.5">
              <span className="text-[#C9A24B] text-[10px] transition-transform duration-300 group-hover:rotate-90">
                ◆
              </span>
              <span className="font-display text-base sm:text-lg lg:text-xl font-semibold tracking-[0.18em] uppercase text-[#FBF9F3] group-hover:text-[#E8D5A3] transition">
                {cms.logo_text || cms.site_name}
              </span>
              <span className="text-[#C9A24B] text-[10px] transition-transform duration-300 group-hover:-rotate-90">
                ◆
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C9A24B]/80 mt-0.5 hidden sm:block max-w-[260px] truncate">
              {cms.tagline}
            </span>
          </Link>
        </div>

        {/* Right Utility & CTA (Desktop) */}
        <div className="hidden lg:flex lg:col-span-4 items-center justify-end gap-3">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] font-semibold px-2.5 py-1 rounded-none border ${
              connected
                ? "bg-[#0F241D] text-[#E8D5A3] border-[#C9A24B]/45"
                : "bg-[#0F241D]/60 text-[#FBF9F3]/60 border-[#C9A24B]/25"
            }`}
          >
            <Radio
              className={`w-3 h-3 ${
                connected ? "text-[#C9A24B] animate-pulse" : "text-[#FBF9F3]/40"
              }`}
            />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href="https://jewellery.themestacker.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#E8D5A3] hover:text-[#FBF9F3] px-3 py-2 rounded-none border border-[#C9A24B]/35 hover:border-[#C9A24B] transition"
          >
            ERP Admin <ExternalLink className="w-3 h-3" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-4 py-2 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-[11px] uppercase tracking-[0.14em] font-bold transition whitespace-nowrap"
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden justify-end">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="p-2 rounded-none border border-[#C9A24B]/35 text-[#E8D5A3] hover:bg-[#0F241D] transition"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-[#C9A24B]/30 bg-[#091713] px-5 py-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#C9A24B]/20">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#C9A24B]">
              ◆ Maison Navigation
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] font-semibold px-2 py-0.5 border ${
                connected
                  ? "bg-[#0F241D] text-[#E8D5A3] border-[#C9A24B]/45"
                  : "bg-[#0F241D]/60 text-[#FBF9F3]/60 border-[#C9A24B]/25"
              }`}
            >
              <Radio className="w-3 h-3 text-[#C9A24B]" />
              {connected ? "ERP Live" : "ERP Preview"}
            </span>
          </div>

          <div className="space-y-1">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2.5 text-xs uppercase tracking-[0.16em] transition border-l-2 ${
                    active
                      ? "border-[#C9A24B] bg-[#0F241D] text-[#E8D5A3] font-semibold"
                      : "border-transparent text-[#FBF9F3]/80 hover:border-[#C9A24B]/50 hover:bg-[#0F241D]/50 hover:text-[#FBF9F3]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#C9A24B]/20 flex flex-col gap-2.5">
            <a
              href="https://jewellery.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2.5 rounded-none text-[11px] uppercase tracking-[0.14em] font-semibold border border-[#C9A24B]/40 text-[#E8D5A3] hover:bg-[#0F241D] transition"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href={cms.hero_cta_link || "/contact"}
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-[11px] uppercase tracking-[0.14em] font-bold transition"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
