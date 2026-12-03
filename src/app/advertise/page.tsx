import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Ban,
  Building2,
  Check,
  ExternalLink,
  Gavel,
  LayoutGrid,
  MapPin,
  Minus,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import AdvertiseInquiryForm from "@/components/AdvertiseInquiryForm";

export const metadata: Metadata = {
  title:
    "Advertise & Sponsor | Reach High-Intent Tarrant County Legal Consumers | IfYouNeedALawyer.com",
  description:
    "Sponsor Tarrant County's boutique 1–5 attorney law firm directory. Flat-rate, TDRPC Rule 7.03 compliant featured placements, Verified Premier Partner profiles, and Courthouse Guide banner ads.",
  openGraph: {
    title:
      "Advertise & Sponsor | Reach High-Intent Tarrant County Legal Consumers | IfYouNeedALawyer.com",
    description:
      "Reach high-intent Tarrant County legal consumers with zero billboard-mill competition. Lock in Founders Rates starting at $50/mo.",
    type: "website",
  },
};

const METRICS = [
  {
    value: "77+",
    label: "Vetted 1–5 Attorney Firms",
    sublabel: "Strict boutique cap—never crowded out",
    icon: Building2,
  },
  {
    value: "16",
    label: "Tarrant County Cities",
    sublabel: "Fort Worth, Arlington, Southlake, Keller & more",
    icon: MapPin,
  },
  {
    value: "0%",
    label: "Billboard Mill Competition",
    sublabel: "Mega-firms & national aggregators excluded",
    icon: Ban,
  },
  {
    value: "Rule 7.03",
    label: "TDRPC Flat-Rate Compliant",
    sublabel: "Fixed monthly advertising—zero fee splitting",
    icon: Scale,
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Top-of-Page Spotlight Placement",
    premier: false,
    top3: true,
    banner: true,
  },
  {
    feature: "Direct Phone & Website Clicks (Zero Lead Reselling)",
    premier: true,
    top3: true,
    banner: true,
  },
  {
    feature: "Verified Premier Badge & Managing Partner Bio",
    premier: true,
    top3: true,
    banner: false,
  },
  {
    feature: "Exclusive City + Practice Area Lock (Max 3 Firms)",
    premier: false,
    top3: true,
    banner: false,
  },
  {
    feature: "Courthouse Guide & Associated Pro Sidebar Banners",
    premier: false,
    top3: false,
    banner: true,
  },
  {
    feature: "TDRPC Rule 7.03 Flat-Rate Compliant",
    premier: true,
    top3: true,
    banner: true,
  },
];

export default function AdvertisePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              Founders Rate Sponsorships Open
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Reach High-Intent{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                Tarrant County
              </span>{" "}
              Legal Consumers
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              IfYouNeedALawyer.com connects local residents directly with vetted
              1–5 attorney boutique law firms and trusted ancillary professionals.
              No national mega-firms. No shared lead auctions. Just flat-rate,
              Texas Bar compliant visibility.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#packages"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/15 transition-colors hover:bg-amber-400 sm:w-auto"
              >
                View Sponsorship Packages
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#inquire"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-white sm:w-auto"
              >
                Request Custom Multi-City Plan
              </a>
            </div>
          </div>

          {/* Why Advertise Metrics Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold tracking-tight text-amber-400">
                      {item.value}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{item.sublabel}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing / Sponsorship Packages */}
      <section
        id="packages"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Transparent Flat-Rate Pricing
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Choose Your Placement Tier
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Lock in Founders Rates before standard Tarrant County pricing takes
            effect. Month-to-month flexibility with zero hidden referral fees.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Top 3 Featured City Sponsor (Highlighted) */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-amber-500/70 bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/20 p-7 shadow-xl shadow-amber-950/20 lg:order-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
                  <Award className="h-3.5 w-3.5" />
                  Most Popular
                </span>
                <span className="text-xs font-medium text-amber-300">
                  Max 3 Per City/Practice
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-white">
                Top 3 Featured City Sponsor
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Command the top spotlight on high-intent city &amp; practice area
                directory pages across Tarrant County.
              </p>

              <div className="mt-6 flex items-baseline gap-2.5">
                <span className="text-4xl font-extrabold text-white">$150</span>
                <span className="text-sm text-slate-400">/mo</span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">
                  Founders Rate
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400 line-through">
                Regularly $395/mo
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Pinned in the Top 3 Featured Spotlight above organic listings
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Gold-bordered Premium Banner rotation on target city hubs
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Direct one-click phone reveal &amp; website link tracking
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Includes full Verified Premier Partner profile benefits
                  </span>
                </li>
              </ul>
            </div>

            <a
              href="https://buy.stripe.com/cNidRb4Z3cfM54n1tjfIs01"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Claim Top 3 Spotlight
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Card 2: Verified Premier Partner */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-7 lg:order-1">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Boutique Entry Tier
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-white">
                Verified Premier Partner
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Establish trust and stand out in organic search results with a
                verified profile and priority lead routing.
              </p>

              <div className="mt-6 flex items-baseline gap-2.5">
                <span className="text-4xl font-extrabold text-white">$50</span>
                <span className="text-sm text-slate-400">/mo</span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">
                  Founders Rate
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500 line-through">
                Regularly $149/mo
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Verified Premier Partner badge &amp; Texas Bar number display
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Enhanced firm bio, managing partner spotlight &amp; intake CTA
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Direct prospect inquiries sent straight to your inbox
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Listed ahead of unclaimed directory entries
                  </span>
                </li>
              </ul>
            </div>

            <a
              href="https://buy.stripe.com/8x29AVfDH7ZwcwP3BrfIs00"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 hover:text-white"
            >
              Become a Premier Partner
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Card 3: Premium Display & Courthouse Banner Ads */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-7 lg:order-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                  <LayoutGrid className="h-3.5 w-3.5 text-amber-400" />
                  High-Visibility Display
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-white">
                Premium Display &amp; Courthouse Banner Ads
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Ideal for boutique firms, chiropractors, bail bondsmen,
                mediators, and probate CPAs/realtors.
              </p>

              <div className="mt-6 flex items-baseline gap-2.5">
                <span className="text-4xl font-extrabold text-white">$195</span>
                <span className="text-sm text-slate-400">/mo</span>
                <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-400">
                  Exclusive Slot
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Per Courthouse Guide or Practice Hub
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Exclusive banner space on Tarrant County Courthouse Guides
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Featured placement on Practice Area Hubs &amp; Associated Pro
                    sidebars
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Custom creative &amp; direct click-through to your landing page
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Zero programmatic ad clutter—100% share of voice
                  </span>
                </li>
              </ul>
            </div>

            <a
              href="#inquire"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-slate-800 px-5 py-3.5 text-sm font-semibold text-amber-300 transition-colors hover:border-amber-400 hover:bg-slate-800/80 hover:text-amber-200"
            >
              Reserve Banner Placement
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="border-y border-slate-800/80 bg-slate-900/30 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Compare Sponsorship Benefits
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Every tier is engineered for local Tarrant County ROI without
              competing against 50-attorney billboard firms.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60">
                  <th className="px-6 py-4 font-semibold text-slate-300">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center font-semibold text-emerald-400">
                    Verified Premier
                    <span className="block text-xs font-normal text-slate-400">
                      $50/mo
                    </span>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold text-amber-400">
                    Top 3 Featured
                    <span className="block text-xs font-normal text-slate-400">
                      $150/mo
                    </span>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold text-slate-200">
                    Display &amp; Courthouse
                    <span className="block text-xs font-normal text-slate-400">
                      $195/mo
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="transition-colors hover:bg-slate-800/30"
                  >
                    <td className="px-6 py-4 font-medium text-slate-200">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.premier ? (
                        <Check className="mx-auto h-5 w-5 text-emerald-400" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-slate-600" />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.top3 ? (
                        <Check className="mx-auto h-5 w-5 text-amber-400" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-slate-600" />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.banner ? (
                        <Check className="mx-auto h-5 w-5 text-amber-400" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-slate-600" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Compliance & Inquiry Section */}
      <section
        id="inquire"
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center gap-2.5 text-amber-400">
              <Gavel className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">
                Built for Texas Bar Compliance
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              All sponsorships on IfYouNeedALawyer.com are flat-rate monthly
              advertising fees in accordance with Texas Disciplinary Rules of
              Professional Conduct (TDRPC) Rule 7.03. We never charge per-lead
              or percentage-of-fee referral splits.{" "}
              <Link
                href="/texas-bar-compliance"
                className="font-medium text-amber-400 underline-offset-4 hover:underline"
              >
                Read our compliance standards →
              </Link>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <TrendingUp className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">
                Ancillary &amp; Local Service Partners
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Chiropractors, bail bond agencies, family mediators, and probate
              CPAs/realtors can sponsor high-intent Courthouse Guides and
              Associated Pro sidebars where Tarrant County residents actively
              seek post-incident support.
            </p>
          </div>
        </div>

        <AdvertiseInquiryForm />
      </section>
    </main>
  );
}
