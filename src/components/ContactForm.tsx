"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(
    APP_CONFIG.inquiryTypes[0]?.value || "general"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    const qType = searchParams.get("type");
    const qSubject = searchParams.get("subject");
    if (qType) setInquiryType(qType);
    if (qSubject) setSubject(qSubject);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const cleanMetadata: Record<string, string> = {};
    for (const [k, v] of Object.entries(extra)) {
      if (v.trim()) cleanMetadata[k] = v.trim();
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          inquiry_type: inquiryType,
          subject,
          message,
          metadata: Object.keys(cleanMetadata).length > 0 ? cleanMetadata : undefined,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setResult({
          type: "success",
          message:
            json.message ||
            "Your message has been delivered to our Laravel ERP Admin Panel!",
          ref: json.data?.reference_code,
        });
        setName("");
        setEmail("");
        setPhone("");
        setOrganization("");
        setSubject("");
        setMessage("");
        setExtra({});
      } else {
        setResult({
          type: "error",
          message:
            json.message ||
            "Please check your form details or verify the Laravel backend server is running.",
        });
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while sending inquiry to the ERP backend.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-none border border-[#C9A24B]/35 bg-[#FBF9F3]/40 px-4 py-2.5 text-sm text-[#1A1A18] placeholder:text-[#57534E]/60 focus:outline-none focus:bg-white focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B]/40 transition";
  const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#091713] mb-1.5";

  return (
    <div className="bg-white p-1.5 border border-[#C9A24B]/40">
      <form
        onSubmit={handleSubmit}
        className="border border-[#C9A24B]/25 p-6 sm:p-8 space-y-6"
      >
        <div className="border-b border-[#C9A24B]/25 pb-5">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#C9A24B] font-semibold mb-1">
            ◆ Private Concierge Desk
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#091713] tracking-[0.06em]">
            Send Us an Inquiry
          </h2>
          <p className="text-sm text-[#57534E] mt-1.5">
            Every submission is logged immediately in the {APP_CONFIG.brand} Laravel Admin Panel under Contact Inquiries.
          </p>
        </div>

        {result && (
          <div
            className={`rounded-none p-4 border flex items-start gap-3 text-sm ${
              result.type === "success"
                ? "bg-[#091713] border-[#C9A24B] text-[#FBF9F3]"
                : "bg-rose-50 border-rose-300 text-rose-900"
            }`}
          >
            {result.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-semibold">{result.message}</div>
              {result.ref && (
                <div className="text-xs mt-1.5 font-mono bg-[#0F241D] text-[#E8D5A3] inline-block px-2.5 py-1 border border-[#C9A24B]/40">
                  Reference ID: {result.ref}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (212) 555-0194"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Organization / Affiliation</label>
            <input
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Company, family, or institute name"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label className={labelClass}>Inquiry Category</label>
            <select
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className={`${inputClass} bg-white`}
            >
              {APP_CONFIG.inquiryTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {APP_CONFIG.extraFields.map((field) => (
            <div key={field.key}>
              <label className={labelClass}>{field.label}</label>
              <input
                type="text"
                value={extra[field.key] || ""}
                onChange={(e) =>
                  setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
                }
                placeholder={field.placeholder}
                className={inputClass}
              />
            </div>
          ))}
        </div>

        <div>
          <label className={labelClass}>Subject *</label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="How can our atelier concierge assist you?"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Message *</label>
          <textarea
            required
            rows={5}
            minLength={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share relevant details, preferred dates, or bespoke design questions..."
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-none bg-[#C9A24B] hover:bg-[#B38B35] text-[#091713] text-xs uppercase tracking-[0.16em] font-bold transition disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Submitting to ERP...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Submit Inquiry
            </>
          )}
        </button>
      </form>
    </div>
  );
}
