"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";

const ADVERTISER_TYPES = [
  "1-5 Attorney Law Firm",
  "Associated Pro (Chiro / Bail / Mediator / Probate)",
  "Display / Banner Advertiser",
] as const;

const TARGET_PACKAGES = [
  "Top 3 Featured Sponsor ($150/mo Founders)",
  "Verified Premier Partner ($50/mo Founders)",
  "Category / Courthouse Banner Ad ($195/mo)",
  "Custom Multi-City Package",
] as const;

export default function AdvertiseInquiryForm() {
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [advertiserType, setAdvertiserType] = useState<string>(
    ADVERTISER_TYPES[0]
  );
  const [targetPackage, setTargetPackage] = useState<string>(
    TARGET_PACKAGES[0]
  );
  const [notes, setNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    const summaryParts = [
      `Business/Firm: ${businessName.trim()}`,
      `Advertiser Type: ${advertiserType}`,
      `Target Package: ${targetPackage}`,
      notes.trim() ? `Target City / Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "AD_SPONSORSHIP_INQUIRY",
          targetType: "LAW_FIRM",
          prospectName: contactName.trim(),
          prospectPhone: phone.trim(),
          prospectEmail: email.trim(),
          prospectIssueSummary: summaryParts.join(" | "),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit inquiry right now. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-bold text-white">
          Sponsorship Inquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
          Thank you, <span className="font-semibold text-white">{contactName}</span>.
          We have logged your inquiry for{" "}
          <span className="font-semibold text-amber-400">{businessName}</span>{" "}
          ({targetPackage}). Our Tarrant County partnerships team will reach out
          within one business day to confirm availability.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setBusinessName("");
            setContactName("");
            setEmail("");
            setPhone("");
            setNotes("");
          }}
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-white"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl backdrop-blur-sm sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">
            Reserve Placement or Request Custom Media Kit
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Lock in Founders pricing or inquire about exclusive Courthouse &amp;
            Practice Hub banners.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Flat-Rate • No Fee-Splitting
        </span>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="businessName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Business / Firm Name *
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Carter & Vance Law PLLC"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          />
        </div>

        <div>
          <label
            htmlFor="contactName"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Contact Name *
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="e.g. Jordan Carter, Esq."
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jordan@firmname.com"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Direct Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(817) 555-0192"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          />
        </div>

        <div>
          <label
            htmlFor="advertiserType"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Advertiser Type *
          </label>
          <select
            id="advertiserType"
            name="advertiserType"
            value={advertiserType}
            onChange={(e) => setAdvertiserType(e.target.value)}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          >
            {ADVERTISER_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="targetPackage"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Target Package *
          </label>
          <select
            id="targetPackage"
            name="targetPackage"
            value={targetPackage}
            onChange={(e) => setTargetPackage(e.target.value)}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          >
            {TARGET_PACKAGES.map((pkg) => (
              <option key={pkg} value={pkg}>
                {pkg}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="notes"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
        >
          Target City, Practice Area &amp; Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us which Tarrant County cities (e.g., Fort Worth, Arlington, Southlake) or courthouse guides you want to sponsor..."
          className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          No long-term contracts. Cancel anytime. Texas Disciplinary Rules of
          Professional Conduct Rule 7.03 compliant.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Sponsorship Inquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
