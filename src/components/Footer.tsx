import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#06100D] text-[#FBF9F3]/75 border-t border-[#C9A24B]/40">
      {/* Centered Maison Crest Band */}
      <div className="border-b border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 text-[#C9A24B] text-xs tracking-[0.3em] uppercase mb-2">
            <span className="h-px w-10 bg-[#C9A24B]/40" />
            <span>◆</span>
            <span className="h-px w-10 bg-[#C9A24B]/40" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.2em] uppercase text-[#FBF9F3]">
            {cms.site_name}
          </div>
          <p className="text-xs sm:text-sm text-[#E8D5A3]/75 mt-2 max-w-xl leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
        </div>
      </div>

      {/* Gold-Accented Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <h4 className="font-display text-[#E8D5A3] font-semibold text-xs uppercase tracking-[0.18em] flex items-center gap-2">
            <span className="text-[#C9A24B] text-[9px]">◆</span> The Atelier
          </h4>
          <p className="text-sm text-[#FBF9F3]/65 leading-relaxed">
            {cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#C9A24B] hover:text-[#E8D5A3] border-b border-[#C9A24B]/40 pb-1 transition"
          >
            Manage Content in Laravel CMS <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div>
          <h4 className="font-display text-[#E8D5A3] font-semibold text-xs uppercase tracking-[0.18em] mb-4 flex items-center gap-2">
            <span className="text-[#C9A24B] text-[9px]">◆</span> Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-[#E8D5A3] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-[#E8D5A3] transition">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#E8D5A3] transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#E8D5A3] transition">
                Contact &amp; Inquiries
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9A24B] hover:text-[#E8D5A3] transition"
              >
                ERP Admin Portal ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[#E8D5A3] font-semibold text-xs uppercase tracking-[0.18em] mb-4 flex items-center gap-2">
            <span className="text-[#C9A24B] text-[9px]">◆</span> Legal &amp; Governance
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#E8D5A3] transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#E8D5A3] transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#E8D5A3] transition">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[#E8D5A3] font-semibold text-xs uppercase tracking-[0.18em] mb-4 flex items-center gap-2">
            <span className="text-[#C9A24B] text-[9px]">◆</span> Salon Concierge
          </h4>
          <ul className="space-y-3 text-sm text-[#FBF9F3]/70">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-[#C9A24B] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-[#E8D5A3] transition break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-[#C9A24B] shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-[#C9A24B] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-[#C9A24B] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF9F3]/50 tracking-[0.06em]">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel ERP Backend.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#E8D5A3] transition">
              Privacy Policy
            </Link>
            <span className="text-[#C9A24B]/40">◆</span>
            <Link href="/terms-of-service" className="hover:text-[#E8D5A3] transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
