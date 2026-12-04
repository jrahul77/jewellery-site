import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F3] text-[#1A1A18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Regal Concierge Header */}
        <section className="bg-[#091713] text-[#FBF9F3] py-14 sm:py-16 border-b border-[#C9A24B]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border border-[#C9A24B]/35 p-2">
              <div className="border border-[#C9A24B]/20 px-6 sm:px-12 py-10 text-center max-w-4xl mx-auto">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] px-4 py-1 border border-[#C9A24B]/45 bg-[#0F241D] text-[#E8D5A3] mb-4">
                  ◆ Direct ERP Contact Desk ◆
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[0.06em] text-[#FBF9F3]">
                  Contact {cms.site_name}
                </h1>
                <p className="text-[#E8D5A3]/75 mt-3 max-w-2xl mx-auto text-sm sm:text-base font-light">
                  Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-1.5 border border-[#C9A24B]/40">
                <div className="border border-[#C9A24B]/25 p-6 sm:p-7 space-y-5">
                  <div className="border-b border-[#C9A24B]/25 pb-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#C9A24B] font-semibold mb-1">
                      ◆ Salon Directory
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#091713] tracking-[0.05em]">
                      Reach Us Directly
                    </h2>
                  </div>

                  <div className="space-y-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <Mail className="w-4 h-4 mt-1 shrink-0 text-[#C9A24B]" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#57534E]">
                          Email
                        </div>
                        <a
                          href={`mailto:${cms.contact_email}`}
                          className="font-semibold text-[#091713] hover:text-[#B38B35] transition break-all"
                        >
                          {cms.contact_email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone className="w-4 h-4 mt-1 shrink-0 text-[#C9A24B]" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#57534E]">
                          Phone
                        </div>
                        <div className="font-semibold text-[#091713]">{cms.contact_phone}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#C9A24B]" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#57534E]">
                          Flagship Address
                        </div>
                        <div className="text-[#57534E] leading-relaxed">{cms.contact_address}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock className="w-4 h-4 mt-1 shrink-0 text-[#C9A24B]" />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#57534E]">
                          Operating Hours
                        </div>
                        <div className="text-[#57534E]">{cms.business_hours}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#091713] text-[#FBF9F3] border border-[#C9A24B]/40 p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-display font-semibold text-[#E8D5A3] text-xs uppercase tracking-[0.14em]">
                  <ShieldCheck className="w-4 h-4 text-[#C9A24B]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#FBF9F3]/75 leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#0F241D] border border-[#C9A24B]/35 text-[#E8D5A3] px-1.5 py-0.5 font-mono">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#E8D5A3]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white border border-[#C9A24B]/35 p-8 text-sm text-[#57534E]">
                    Loading atelier concierge form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
