import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F3] text-[#1A1A18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Regal Maison Page Banner */}
        <section className="bg-[#091713] text-[#FBF9F3] py-14 sm:py-18 border-b border-[#C9A24B]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border border-[#C9A24B]/35 p-2">
              <div className="border border-[#C9A24B]/20 px-6 sm:px-12 py-12 text-center max-w-4xl mx-auto">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] px-4 py-1 border border-[#C9A24B]/45 bg-[#0F241D] text-[#E8D5A3] mb-5">
                  ◆ About {cms.site_name} ◆
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[0.06em] text-[#FBF9F3]">
                  {cms.about_title}
                </h1>
                <div className="flex items-center justify-center gap-3 my-4">
                  <span className="h-px w-14 bg-[#C9A24B]/60" />
                  <span className="text-[#C9A24B] text-[10px]">◆</span>
                  <span className="h-px w-14 bg-[#C9A24B]/60" />
                </div>
                <p className="text-sm sm:text-lg text-[#E8D5A3]/80 leading-relaxed max-w-2xl mx-auto font-light">
                  {cms.about_subtitle}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Heritage Story & Mission / Vision */}
        <section className="py-18 sm:py-20 bg-[#FBF9F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#B38B35] font-semibold mb-2">
                  ◆ Heritage &amp; Provenance
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#091713] tracking-[0.06em]">
                  Our Story
                </h2>
              </div>
              <p className="text-[#57534E] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="border border-[#C9A24B]/35 p-4 bg-white text-center"
                  >
                    <div className="font-display text-2xl font-semibold text-[#091713]">
                      {s.value}
                      <span className="text-[#C9A24B]">{s.suffix || ""}</span>
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.1em] text-[#57534E] mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white p-1.5 border border-[#C9A24B]/40">
                <div className="border border-[#C9A24B]/25 p-6">
                  <div className="flex items-center gap-2.5 font-display font-semibold text-[#091713] tracking-[0.06em] uppercase text-sm mb-3">
                    <Target className="w-4 h-4 text-[#C9A24B]" /> Our Mission
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed">{cms.mission}</p>
                </div>
              </div>

              <div className="bg-[#091713] p-1.5 border border-[#C9A24B]/45 text-[#FBF9F3]">
                <div className="border border-[#C9A24B]/25 p-6">
                  <div className="flex items-center gap-2.5 font-display font-semibold text-[#E8D5A3] tracking-[0.06em] uppercase text-sm mb-3">
                    <Eye className="w-4 h-4 text-[#C9A24B]" /> Our Vision
                  </div>
                  <p className="text-sm text-[#FBF9F3]/80 leading-relaxed">{cms.vision}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-18 sm:py-20 bg-[#0F241D] text-[#FBF9F3] border-y border-[#C9A24B]/35">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A24B] mb-2">
                  <HeartHandshake className="w-4 h-4" /> Guiding Principles
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FBF9F3] tracking-[0.06em]">
                  Core Values We Live By
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-[#091713] border border-[#C9A24B]/35 p-7"
                  >
                    <div className="text-[#C9A24B] text-[10px] mb-3">◆</div>
                    <h3 className="font-display font-semibold text-[#E8D5A3] text-lg tracking-[0.05em]">
                      {v.title}
                    </h3>
                    <div className="w-8 h-px bg-[#C9A24B]/50 my-3" />
                    <p className="text-sm text-[#FBF9F3]/75 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-18 sm:py-20 bg-[#FBF9F3]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B38B35] mb-2">
                  <Users className="w-4 h-4 text-[#C9A24B]" /> Maison Leadership
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#091713] tracking-[0.06em]">
                  Meet Our Leadership Team
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-1.5 border border-[#C9A24B]/40"
                  >
                    <div className="border border-[#C9A24B]/25 p-7 h-full">
                      <div className="w-12 h-12 bg-[#091713] border border-[#C9A24B] flex items-center justify-center font-display text-[#E8D5A3] font-semibold text-base tracking-wider mb-5">
                        {member.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <h3 className="font-display font-semibold text-[#091713] text-lg tracking-[0.04em]">
                        {member.name}
                      </h3>
                      <div className="text-[11px] uppercase tracking-[0.14em] font-semibold mt-1 text-[#B38B35]">
                        {member.role}
                      </div>
                      <div className="w-8 h-px bg-[#C9A24B]/40 my-3.5" />
                      <p className="text-sm text-[#57534E] leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-14 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-xs uppercase tracking-[0.16em] font-bold transition"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
