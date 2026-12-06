"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";
import { TrendingUp, Gem, PiggyBank, ArrowRight, BadgeCheck } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const rates: any[] = erp.metal_rates || [];
  const products: any[] = erp.products || [];
  const categories: any[] = erp.categories || [];
  const schemes: any[] = erp.gold_schemes || [];

  const [catId, setCatId] = useState<number | "ALL">("ALL");
  const [monthlyPlan, setMonthlyPlan] = useState<number>(500);

  const filteredProducts =
    catId === "ALL" ? products : products.filter((p) => Number(p.category_id) === catId);

  return (
    <div className="space-y-14">
      {/* Live Bullion Ticker — Deep Emerald-Obsidian with Double Gold Frame */}
      <div className="bg-[#091713] p-2 border border-[#C9A24B]/45 shadow-xl">
        <div className="border border-[#C9A24B]/25 p-6 sm:p-8 text-[#FBF9F3]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#C9A24B]/25">
            <div className="flex items-center gap-2.5 text-xs font-display font-semibold uppercase tracking-[0.18em] text-[#E8D5A3]">
              <TrendingUp className="w-4 h-4 text-[#C9A24B]" />
              <span>Today&apos;s Live Salon Bullion Rates (USD Per Gram)</span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#C9A24B]/80">
              ◆ Synced live from {BRAND_LOGO_TEXT} ERP
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {rates.slice(0, 5).map((r) => (
              <div
                key={r.id}
                className="bg-[#0F241D] border border-[#C9A24B]/35 p-4 relative group hover:border-[#C9A24B] transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#E8D5A3]">
                    {r.metal_type}
                  </span>
                  <span className="text-[10px] font-display tracking-[0.1em] text-[#C9A24B] border border-[#C9A24B]/40 px-1.5 py-0.5">
                    {r.purity}
                  </span>
                </div>
                <div className="font-display text-2xl font-semibold text-[#FBF9F3] mt-3 tracking-wide">
                  ${Number(r.rate_per_gram || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[11px] text-[#E8D5A3]/65 mt-1.5 truncate border-t border-[#C9A24B]/15 pt-2">
                  {r.notes || "Per 1 Gram"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Curated Collections — Museum-Grade Ivory Jewellery Cards */}
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#C9A24B]/30">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#C9A24B] font-semibold mb-1.5 flex items-center gap-2">
              <span>◆</span> Haute Joaillerie Vault
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#091713] tracking-[0.06em] flex items-center gap-2.5">
              <Gem className="w-5 h-5 text-[#C9A24B]" /> GIA &amp; Assay Certified Collection
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCatId("ALL")}
              className={`px-4 py-2 rounded-none text-[11px] uppercase tracking-[0.14em] font-semibold border transition ${
                catId === "ALL"
                  ? "bg-[#091713] text-[#E8D5A3] border-[#C9A24B]"
                  : "bg-white text-[#57534E] border-[#C9A24B]/35 hover:border-[#C9A24B] hover:text-[#091713]"
              }`}
            >
              All Designs
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCatId(Number(c.id))}
                className={`px-4 py-2 rounded-none text-[11px] uppercase tracking-[0.14em] font-semibold border transition ${
                  catId === Number(c.id)
                    ? "bg-[#091713] text-[#E8D5A3] border-[#C9A24B]"
                    : "bg-white text-[#57534E] border-[#C9A24B]/35 hover:border-[#C9A24B] hover:text-[#091713]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="group bg-white border border-[#C9A24B]/35 hover:border-[#C9A24B] p-6 transition flex flex-col justify-between gap-5 relative"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A24B]/60 to-transparent opacity-60 group-hover:opacity-100 transition" />
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] mb-4">
                  <span className="font-mono text-[#57534E] tracking-wider">{p.sku}</span>
                  <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.1em] text-[#091713] bg-[#FBF9F3] border border-[#C9A24B]/40 px-2 py-0.5 text-[10px]">
                    <BadgeCheck className="w-3 h-3 text-[#C9A24B]" /> {p.purity} {p.metal_type}
                  </span>
                </div>
                <div className="text-[#C9A24B] text-[9px] mb-1.5">◆</div>
                <h4 className="font-display font-semibold text-[#091713] text-base tracking-[0.04em] leading-snug">
                  {p.name}
                </h4>
                <p className="text-xs text-[#57534E] mt-2.5 leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#C9A24B]/25 flex items-center justify-between text-xs">
                <span className="text-[#57534E]">
                  Craft: <strong className="text-[#1A1A18]">{p.making_charge_value}%</strong> · Tax {p.gst_rate}%
                </span>
                <Link
                  href={`/contact?type=bridal_consultation&subject=${encodeURIComponent(`Design Inquiry: ${p.name} (${p.sku})`)}`}
                  className="font-display text-[11px] uppercase tracking-[0.14em] font-semibold text-[#091713] hover:text-[#B38B35] transition"
                >
                  Inquire &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gold Savings Scheme Interactive Calculator — Double Gold Hairline Frame */}
      <div className="bg-white p-2 border border-[#C9A24B]/40">
        <div className="border border-[#C9A24B]/25 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B38B35] border border-[#C9A24B]/40 bg-[#FBF9F3] px-3 py-1 mb-4">
              <PiggyBank className="w-3.5 h-3.5 text-[#C9A24B]" /> Atelier Gold &amp; Bridal Vault Plans
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#091713] tracking-[0.05em]">
              11+1 Atelier Gold Vault Calculator
            </h3>
            <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
              Pay 11 disciplined monthly installments in USD and unlock a 100% 12th-month maison bonus toward GIA-certified fine jewellery.
            </p>
            <div className="mt-6 space-y-3">
              {schemes.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between bg-[#FBF9F3] border border-[#C9A24B]/35 px-4 py-3.5 text-sm"
                >
                  <div>
                    <div className="font-display font-semibold text-[#091713] tracking-[0.03em]">
                      {s.scheme_name}
                    </div>
                    <div className="text-xs text-[#57534E] mt-0.5">
                      {s.duration_months} Months · {s.scheme_no}
                    </div>
                  </div>
                  <div className="text-right font-display font-semibold text-[#091713] text-base">
                    ${Number(s.monthly_amount).toLocaleString("en-US")}
                    <span className="text-xs font-body text-[#57534E]">/mo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FBF9F3] border border-[#C9A24B]/40 p-6 sm:p-8 space-y-6">
            <div>
              <label className="flex items-baseline justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-4">
                <span>Monthly Installment</span>
                <span className="font-display text-[#091713] text-2xl tracking-wide">
                  ${monthlyPlan.toLocaleString("en-US")}
                </span>
              </label>
              <input
                type="range"
                min={250}
                max={2500}
                step={50}
                value={monthlyPlan}
                onChange={(e) => setMonthlyPlan(Number(e.target.value))}
                className="w-full atelier-range"
              />
              <div className="flex justify-between text-[10px] uppercase tracking-[0.12em] text-[#57534E] mt-2">
                <span>$250</span>
                <span>$2,500</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white p-3.5 border border-[#C9A24B]/30">
                <div className="text-[10px] uppercase tracking-[0.12em] text-[#57534E]">
                  You Pay (11 Mo)
                </div>
                <div className="font-display font-semibold text-[#091713] text-sm sm:text-base mt-1">
                  ${(monthlyPlan * 11).toLocaleString("en-US")}
                </div>
              </div>
              <div className="bg-white p-3.5 border border-[#C9A24B]/30">
                <div className="text-[10px] uppercase tracking-[0.12em] text-[#57534E]">
                  Atelier Bonus
                </div>
                <div className="font-display font-semibold text-[#B38B35] text-sm sm:text-base mt-1">
                  +${monthlyPlan.toLocaleString("en-US")}
                </div>
              </div>
              <div className="bg-[#091713] text-[#FBF9F3] p-3.5 border border-[#C9A24B]">
                <div className="text-[10px] uppercase tracking-[0.12em] text-[#E8D5A3]">
                  Total Value
                </div>
                <div className="font-display font-semibold text-sm sm:text-base mt-1">
                  ${(monthlyPlan * 12).toLocaleString("en-US")}
                </div>
              </div>
            </div>

            <Link
              href={`/contact?type=gold_scheme&subject=${encodeURIComponent(`Atelier Gold Vault Plan Enrollment ($${monthlyPlan}/month)`)}`}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-xs uppercase tracking-[0.16em] font-bold transition"
            >
              Enroll in Vault Plan <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
