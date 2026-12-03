import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { formatPhoneNumber } from "@/lib/utils";

export interface PremiumAdBannerProps {
  placement: "homepage" | "directory" | "courthouse" | "firm";
  cityName?: string;
  practiceAreaName?: string;
  featuredFirm?: {
    name: string;
    slug: string;
    tagline: string | null;
    phone: string;
    managingPartnerName: string;
    city: { name: string };
    attorneyCount: number;
    websiteUrl: string;
  } | null;
}

const PLACEMENT_CONTEXT: Record<PremiumAdBannerProps["placement"], string> = {
  homepage: "Tarrant County Homepage",
  directory: "Local Practice Directory",
  courthouse: "Courthouse Resource Guide",
  firm: "Boutique Firm Profile",
};

export default function PremiumAdBanner({
  placement,
  cityName,
  practiceAreaName,
  featuredFirm,
}: PremiumAdBannerProps) {
  if (featuredFirm) {
    const formattedPhone = formatPhoneNumber(featuredFirm.phone);

    return (
      <section
        aria-label="Sponsored Featured Law Firm"
        className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 p-5 shadow-lg shadow-amber-950/10 sm:p-6"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-0.5 text-xs font-semibold text-amber-300">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                Premium Featured Spotlight
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Sponsored Placement
              </span>
            </div>

            <div>
              <Link
                href={`/firm/${featuredFirm.slug}`}
                className="group inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white transition-colors hover:text-amber-400 sm:text-2xl"
              >
                {featuredFirm.name}
                <ArrowRight className="h-4 w-4 text-amber-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
              {featuredFirm.tagline && (
                <p className="mt-1 max-w-2xl text-sm text-slate-300">
                  {featuredFirm.tagline}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Managing Partner:{" "}
                <strong className="font-medium text-slate-200">
                  {featuredFirm.managingPartnerName}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                {featuredFirm.city.name}, TX
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                {featuredFirm.attorneyCount}{" "}
                {featuredFirm.attorneyCount === 1 ? "Attorney" : "Attorneys"}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
            <a
              href={`tel:${featuredFirm.phone.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              <Phone className="h-4 w-4" />
              {formattedPhone}
            </a>
            <Link
              href={`/firm/${featuredFirm.slug}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-amber-500/40 hover:text-white"
            >
              View Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const locationLabel = cityName ? `${cityName}, TX` : "Tarrant County";
  const scopeText = practiceAreaName
    ? `${practiceAreaName} in ${locationLabel}`
    : cityName
      ? `${locationLabel} Legal Directory`
      : PLACEMENT_CONTEXT[placement];

  return (
    <section
      aria-label="Premium Spotlight Sponsorship Available"
      className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-5 shadow-md sm:p-6"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-xs font-semibold text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              Premium Exclusive Spotlight Available
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
              <Building2 className="h-3.5 w-3.5" />
              1–5 Attorney Firms &amp; Local Partners Only
            </span>
          </div>

          <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Claim the Top Spotlight for{" "}
            <span className="text-amber-400">{scopeText}</span>
          </h3>
          <p className="max-w-2xl text-sm text-slate-400">
            Put your boutique practice or local legal-adjacent business directly in front of
            high-intent Tarrant County clients—with zero billboard-mill competition and flat-rate
            Texas Bar compliant pricing.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="/advertise#packages"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-amber-400 md:w-auto"
          >
            Reserve This Spotlight
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
