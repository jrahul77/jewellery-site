"use client";

import { useState } from "react";
import Link from "next/link";
import { TrendingUp, Gem, PiggyBank, ArrowRight, BadgeCheck } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const rates: any[] = erp.metal_rates || [];
  const products: any[] = erp.products || [];
  const categories: any[] = erp.categories || [];
  const schemes: any[] = erp.gold_schemes || [];

  const [catId, setCatId] = useState<number | "ALL">("ALL");
  const [monthlyPlan, setMonthlyPlan] = useState<number>(10000);

  const filteredProducts =
    catId === "ALL" ? products : products.filter((p) => Number(p.category_id) === catId);

  return (
    <div className="space-y-10">
      {/* Live Bullion Ticker */}
      <div className="rounded-2xl bg-[#3A0909] text-amber-50 p-6 shadow-lg border border-yellow-600/30">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-yellow-400">
            <TrendingUp className="w-4 h-4" /> Today&apos;s Live Showroom Bullion Rates (Per Gram)
          </div>
          <span className="text-[11px] text-amber-200/80">Synced live from thrumble.jewellery ERP</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {rates.slice(0, 5).map((r) => (
            <div key={r.id} className="rounded-xl bg-white/5 border border-yellow-500/20 p-4">
              <div className="text-xs font-semibold text-yellow-300">{r.metal_type} · {r.purity}</div>
              <div className="text-xl font-extrabold text-white mt-1">
                ₹{Number(r.rate_per_gram || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[11px] text-amber-200/70 mt-0.5 truncate">{r.notes || "Per 1 Gram"}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Curated Collections */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-[#450A0A] flex items-center gap-2">
            <Gem className="w-5 h-5 text-yellow-600" /> BIS HUID Hallmarked Collection
          </h3>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCatId("ALL")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                catId === "ALL" ? "bg-[#450A0A] text-white border-[#450A0A]" : "bg-white text-slate-700 border-amber-200"
              }`}
            >
              All Designs
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCatId(Number(c.id))}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                  catId === Number(c.id) ? "bg-[#450A0A] text-white border-[#450A0A]" : "bg-white text-slate-700 border-amber-200"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-amber-200/80 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-mono text-slate-500">{p.sku}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-yellow-800 bg-yellow-50 px-2 py-0.5 rounded-full">
                    <BadgeCheck className="w-3 h-3" /> {p.purity} {p.metal_type}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-base">{p.name}</h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{p.description}</p>
              </div>
              <div className="pt-3 border-t border-amber-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Making: <strong>{p.making_charge_value}%</strong> · GST {p.gst_rate}%</span>
                <Link
                  href={`/contact?type=bridal_consultation&subject=${encodeURIComponent(`Design Inquiry: ${p.name} (${p.sku})`)}`}
                  className="font-bold text-[#450A0A] hover:text-yellow-700"
                >
                  Inquire &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gold Savings Scheme Interactive Calculator */}
      <div className="bg-white rounded-2xl border border-amber-200 p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-800 bg-yellow-50 px-3 py-1 rounded-full mb-3">
            <PiggyBank className="w-4 h-4" /> Monthly Gold Savings Plans
          </span>
          <h3 className="text-2xl font-bold text-[#450A0A]">11+1 Suvarna Accumulation Calculator</h3>
          <p className="text-sm text-slate-600 mt-2">
            Pay 11 disciplined monthly installments and unlock a 100% 12th-month showroom bonus toward BIS hallmarked jewellery.
          </p>
          <div className="mt-5 space-y-3">
            {schemes.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl bg-amber-50/70 border border-amber-200/70 px-4 py-3 text-sm">
                <div>
                  <div className="font-bold text-slate-900">{s.scheme_name}</div>
                  <div className="text-xs text-slate-500">{s.duration_months} Months · {s.scheme_no}</div>
                </div>
                <div className="text-right font-extrabold text-[#450A0A]">
                  ₹{Number(s.monthly_amount).toLocaleString("en-IN")}/mo
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFBF2] border border-amber-200 p-6 space-y-4">
          <label className="block text-xs font-bold uppercase text-slate-600">
            Choose Monthly Installment: <span className="text-[#450A0A] text-base">₹{monthlyPlan.toLocaleString("en-IN")}</span>
          </label>
          <input
            type="range"
            min={2000}
            max={50000}
            step={1000}
            value={monthlyPlan}
            onChange={(e) => setMonthlyPlan(Number(e.target.value))}
            className="w-full accent-yellow-600"
          />
          <div className="grid grid-cols-3 gap-3 text-center pt-2">
            <div className="bg-white rounded-xl p-3 border border-amber-100">
              <div className="text-[11px] text-slate-500">You Pay (11 Mo)</div>
              <div className="font-bold text-slate-900 mt-0.5">₹{(monthlyPlan * 11).toLocaleString("en-IN")}</div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-amber-100">
              <div className="text-[11px] text-slate-500">Showroom Bonus</div>
              <div className="font-bold text-emerald-700 mt-0.5">+₹{monthlyPlan.toLocaleString("en-IN")}</div>
            </div>
            <div className="bg-[#450A0A] text-white rounded-xl p-3">
              <div className="text-[11px] text-amber-200">Total Value</div>
              <div className="font-extrabold mt-0.5">₹{(monthlyPlan * 12).toLocaleString("en-IN")}</div>
            </div>
          </div>
          <Link
            href={`/contact?type=gold_scheme&subject=${encodeURIComponent(`Gold Savings Plan Enrollment (₹${monthlyPlan}/month)`)}`}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-semibold transition"
          >
            Enroll in Gold Plan <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
