import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F3] text-[#1A1A18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#091713] text-[#FBF9F3] py-14 border-b border-[#C9A24B]/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border border-[#C9A24B]/35 p-2">
              <div className="border border-[#C9A24B]/20 px-6 sm:px-10 py-10 text-center">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A24B] mb-3">
                  <Shield className="w-4 h-4" /> Legal &amp; Privacy Governance
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[0.08em] text-[#FBF9F3]">
                  Privacy Policy
                </h1>
                <p className="text-[#E8D5A3]/75 mt-2.5 text-xs uppercase tracking-[0.14em]">
                  {cms.site_name} · Managed via Laravel Website CMS
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-2 border border-[#C9A24B]/40">
              <div className="border border-[#C9A24B]/25 p-6 sm:p-10">
                <MarkdownRenderer content={cms.privacy_policy_content} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
