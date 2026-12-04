import Link from "next/link";
import {
  ArrowRight,
  Star,
  Layers,
  ShieldCheck,
  Database,
  CheckCircle2,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F3] text-[#1A1A18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Hero Section — Opulent Dark Emerald-Velvet Gallery with Double Gold Hairline Frame */}
        <section className="relative overflow-hidden bg-[#091713] text-[#FBF9F3] py-10 sm:py-14 lg:py-16">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(201,162,75,0.14),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Outer Gold Hairline Frame */}
            <div className="border border-[#C9A24B]/40 p-2 sm:p-3">
              {/* Inner Gold Hairline Frame */}
              <div className="border border-[#C9A24B]/20 px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 pb-10 sm:pb-12 relative">
                {/* Corner Diamond Ornaments */}
                <span className="absolute top-3 left-3 text-[#C9A24B]/60 text-[10px] select-none">◆</span>
                <span className="absolute top-3 right-3 text-[#C9A24B]/60 text-[10px] select-none">◆</span>
                <span className="absolute bottom-3 left-3 text-[#C9A24B]/60 text-[10px] select-none">◆</span>
                <span className="absolute bottom-3 right-3 text-[#C9A24B]/60 text-[10px] select-none">◆</span>

                {/* Centered Gallery Presentation */}
                <div className="max-w-4xl mx-auto text-center space-y-6">
                  {cms.hero_badge && (
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#C9A24B]/45 bg-[#0F241D]/80 text-[#E8D5A3] text-[11px] uppercase tracking-[0.2em] font-medium">
                      <span className="text-[#C9A24B] text-[9px]">◆</span>
                      <span>{cms.hero_badge}</span>
                      <span className="text-[#C9A24B] text-[9px]">◆</span>
                    </div>
                  )}

                  <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[0.06em] leading-[1.14] text-[#FBF9F3]">
                    {cms.hero_title}
                  </h1>

                  {/* Soft Gold Accent Ornament */}
                  <div className="flex items-center justify-center gap-4 py-1">
                    <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C9A24B]/70" />
                    <span className="text-[#E8D5A3] text-xs">◆</span>
                    <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C9A24B]/70" />
                  </div>

                  <p className="text-sm sm:text-base lg:text-lg text-[#FBF9F3]/75 max-w-2xl mx-auto leading-relaxed font-light">
                    {cms.hero_subtitle}
                  </p>

                  {/* Primary & Secondary CTAs */}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                    <Link
                      href={cms.hero_cta_link || "/contact"}
                      className="inline-flex items-center gap-2.5 px-8 py-4 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-xs uppercase tracking-[0.16em] font-bold transition"
                    >
                      {cms.hero_cta_text || "Get Started"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {cms.hero_secondary_cta_text && (
                      <Link
                        href={cms.hero_secondary_cta_link || "#erp-showcase"}
                        className="inline-flex items-center gap-2.5 px-8 py-4 rounded-none border border-[#C9A24B]/60 hover:border-[#E8D5A3] bg-transparent hover:bg-[#C9A24B]/10 text-[#E8D5A3] text-xs uppercase tracking-[0.16em] font-semibold transition"
                      >
                        {cms.hero_secondary_cta_text}
                      </Link>
                    )}
                  </div>

                  {/* Subtle Trust Provenance Row */}
                  <div className="pt-3 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-[#E8D5A3]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A24B]" /> Powered by Laravel ERP Backend
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A24B]" /> Admin-Editable CMS
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A24B]" /> Real-Time Contact Inbox Sync
                    </span>
                  </div>
                </div>

                {/* Optional Hero Image from CMS */}
                {cms.hero_image_url ? (
                  <div className="mt-10 max-w-4xl mx-auto p-1.5 border border-[#C9A24B]/40">
                    <img
                      src={cms.hero_image_url}
                      alt={cms.site_name}
                      className="w-full h-56 sm:h-72 object-cover"
                    />
                  </div>
                ) : null}

                {/* Bottom Champagne-Gold-Bordered "Live Atelier Ledger" Strip */}
                <div className="mt-12 border border-[#C9A24B]/40 bg-[#0F241D]/75">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 border-b border-[#C9A24B]/25 text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#E8D5A3] font-semibold flex items-center gap-2">
                      <Database className="w-3.5 h-3.5 text-[#C9A24B]" />
                      Live Atelier Ledger · {cms.site_name}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="text-[#C9A24B]">
                        ◆ {connected ? "Live API Connected" : "Atelier Ready"}
                      </span>
                      <a
                        href={`${apiBaseUrl}/website-cms`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FBF9F3]/80 hover:text-[#E8D5A3] underline underline-offset-4 transition"
                      >
                        Edit CMS
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-[#C9A24B]/30">
                    {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                      <div key={idx} className="px-6 py-6 text-center">
                        <div className="font-display text-2xl sm:text-3xl font-semibold text-[#E8D5A3] tracking-[0.06em]">
                          {st.value}
                          <span className="text-[#C9A24B]">{st.suffix || ""}</span>
                        </div>
                        <div className="text-[11px] uppercase tracking-[0.14em] text-[#FBF9F3]/70 mt-1.5">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid — Warm Ivory Gallery */}
        <section className="py-20 sm:py-24 bg-[#FBF9F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B38B35] mb-3">
                <Layers className="w-3.5 h-3.5 text-[#C9A24B]" />
                <span>Integrated ERP Modules</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091713] tracking-[0.06em]">
                {cms.features_section_title}
              </h2>
              <div className="flex items-center justify-center gap-3 my-4">
                <span className="h-px w-12 bg-[#C9A24B]/50" />
                <span className="text-[#C9A24B] text-[10px]">◆</span>
                <span className="h-px w-12 bg-[#C9A24B]/50" />
              </div>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group bg-white border border-[#C9A24B]/30 hover:border-[#C9A24B] p-7 transition flex flex-col justify-between gap-5 relative"
                >
                  <span className="absolute top-2.5 right-3 text-[#C9A24B]/40 group-hover:text-[#C9A24B] text-[9px] transition">
                    ◆
                  </span>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-[#C9A24B]/20">
                      <span className="w-10 h-10 bg-[#091713] border border-[#C9A24B]/60 flex items-center justify-center font-display text-[#E8D5A3] font-semibold text-sm tracking-wider">
                        0{idx + 1}
                      </span>
                      {feat.badge && (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 border border-[#C9A24B]/40 bg-[#FBF9F3] text-[#091713]">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#091713] tracking-[0.04em]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#57534E] mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section
          id="erp-showcase"
          className="py-20 sm:py-24 bg-[#FFFFFF] border-y border-[#C9A24B]/35"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B38B35] mb-2.5">
                  <Database className="w-3.5 h-3.5 text-[#C9A24B]" />
                  <span>Connected Laravel ERP Data</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091713] tracking-[0.06em]">
                  {cms.showcase_title}
                </h2>
                <p className="text-sm sm:text-base text-[#57534E] mt-3 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="text-xs text-[#57534E] shrink-0">
                <span className="uppercase tracking-[0.12em] text-[10px] block mb-1 text-[#B38B35]">
                  Live API Endpoint
                </span>
                <code className="bg-[#FBF9F3] border border-[#C9A24B]/40 px-3 py-1.5 font-mono text-[#091713] inline-block">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Workflow Steps — Regal 4-Step "Bespoke Atelier Process" on Deep Forest Velvet */}
        <section className="py-20 sm:py-24 bg-[#0F241D] text-[#FBF9F3] border-b border-[#C9A24B]/35">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#C9A24B] font-semibold mb-2">
                ◆ Bespoke Atelier Process ◆
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FBF9F3] tracking-[0.06em]">
                How We Deliver Seamless Results
              </h2>
              <p className="text-sm sm:text-base text-[#E8D5A3]/75 mt-3 leading-relaxed">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="bg-[#091713]/80 border border-[#C9A24B]/35 p-7 flex flex-col items-start relative group hover:border-[#C9A24B] transition"
                >
                  {/* Gold-Outlined Diamond Step Marker */}
                  <div className="w-11 h-11 border border-[#C9A24B] bg-[#0F241D] rotate-45 flex items-center justify-center mb-7 ml-1.5 mt-1">
                    <span className="-rotate-45 font-display text-sm font-semibold text-[#E8D5A3] tracking-wider">
                      {ws.step}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[#E8D5A3] text-base tracking-[0.06em] uppercase">
                    {ws.title}
                  </h3>
                  <div className="w-8 h-px bg-[#C9A24B]/50 my-3" />
                  <p className="text-sm text-[#FBF9F3]/75 leading-relaxed">
                    {ws.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials — Warm Ivory Salon Patron Reviews with Gold Double-Lines */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 sm:py-24 bg-[#FBF9F3]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B38B35] mb-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#C9A24B]" />
                  <span>Salon Patronage</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091713] tracking-[0.06em]">
                  Trusted by Clients &amp; Stakeholders
                </h2>
                <div className="flex items-center justify-center gap-3 mt-4">
                  <span className="h-px w-12 bg-[#C9A24B]/50" />
                  <span className="text-[#C9A24B] text-[10px]">◆</span>
                  <span className="h-px w-12 bg-[#C9A24B]/50" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-1.5 border border-[#C9A24B]/40 flex flex-col"
                  >
                    <div className="border border-[#C9A24B]/25 p-7 flex-1 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex gap-1 text-[#C9A24B]">
                            {Array.from({ length: t.rating || 5 }).map((_, s) => (
                              <Star key={s} className="w-3.5 h-3.5 fill-[#C9A24B]" />
                            ))}
                          </div>
                          <span className="text-[#C9A24B]/50 text-[10px]">◆</span>
                        </div>
                        <p className="text-sm text-[#1A1A18] leading-relaxed italic">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                      </div>
                      <div className="pt-4 border-t border-[#C9A24B]/25">
                        <div className="font-display font-semibold text-[#091713] text-sm tracking-[0.06em]">
                          {t.name}
                        </div>
                        <div className="text-xs text-[#57534E] mt-0.5">
                          {t.role} · {t.organization}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#C9A24B]/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#B38B35] font-semibold mb-2">
                ◆ Atelier Concierge Guide ◆
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#091713] tracking-[0.06em]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-[#57534E] mt-2.5">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner — Deep Emerald-Obsidian Private Salon Invitation Card */}
        <section className="py-16 sm:py-20 bg-[#FBF9F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#091713] p-2.5 border border-[#C9A24B]/50 shadow-2xl">
              <div className="border border-[#C9A24B]/25 px-8 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative">
                <span className="absolute top-3 left-3 text-[#C9A24B]/60 text-[10px]">◆</span>
                <span className="absolute top-3 right-3 text-[#C9A24B]/60 text-[10px]">◆</span>
                <span className="absolute bottom-3 left-3 text-[#C9A24B]/60 text-[10px]">◆</span>
                <span className="absolute bottom-3 right-3 text-[#C9A24B]/60 text-[10px]">◆</span>

                <div className="max-w-2xl">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[#C9A24B] font-semibold mb-2">
                    ◆ Private Salon Invitation
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#FBF9F3] tracking-[0.06em]">
                    {cms.cta_banner_title}
                  </h2>
                  <p className="text-[#E8D5A3]/75 mt-3 text-sm sm:text-base leading-relaxed">
                    {cms.cta_banner_subtitle}
                  </p>
                </div>

                <Link
                  href={cms.cta_banner_button_link || "/contact"}
                  className="shrink-0 inline-flex items-center gap-2.5 px-8 py-4 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-xs uppercase tracking-[0.16em] font-bold transition"
                >
                  {cms.cta_banner_button_text || "Contact Us"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
