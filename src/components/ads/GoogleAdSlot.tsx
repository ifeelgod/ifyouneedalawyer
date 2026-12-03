"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export interface GoogleAdSlotProps {
  slotId?: string;
  format?: "leaderboard" | "rectangle" | "infeed";
  className?: string;
}

const FORMAT_CONFIG: Record<
  NonNullable<GoogleAdSlotProps["format"]>,
  { minHeightClass: string; adFormat: string; label: string }
> = {
  leaderboard: {
    minHeightClass: "min-h-[90px]",
    adFormat: "horizontal",
    label: "728×90 Leaderboard",
  },
  rectangle: {
    minHeightClass: "min-h-[250px]",
    adFormat: "rectangle",
    label: "300×250 Rectangle",
  },
  infeed: {
    minHeightClass: "min-h-[120px]",
    adFormat: "fluid",
    label: "In-Feed Placement",
  },
};

export default function GoogleAdSlot({
  slotId,
  format = "leaderboard",
  className,
}: GoogleAdSlotProps) {
  const adsenseId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID;
  const pushedRef = useRef(false);
  const config = FORMAT_CONFIG[format];

  useEffect(() => {
    if (!adsenseId || pushedRef.current) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch (err) {
      console.error("AdSense initialization error:", err);
    }
  }, [adsenseId, slotId]);

  if (adsenseId) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/40 p-2",
          config.minHeightClass,
          className
        )}
      >
        <div className="mb-1 flex items-center justify-between px-1">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            ADVERTISEMENT
          </span>
        </div>
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={adsenseId}
          {...(slotId ? { "data-ad-slot": slotId } : {})}
          data-ad-format={config.adFormat}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/60 px-5 py-4 backdrop-blur-sm transition-colors hover:border-slate-700",
        config.minHeightClass,
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded bg-slate-800/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          ADVERTISEMENT
        </span>
        <span className="text-[11px] font-medium text-slate-500">
          {config.label}
        </span>
      </div>

      <div className="my-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400">
            <Megaphone className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">
              Sponsored Display Placement • Available via Google Ads or Direct Buy
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Reach high-intent Tarrant County legal consumers across city hubs and courthouse guides.
            </p>
          </div>
        </div>

        <Link
          href="/advertise"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400 transition-colors hover:border-amber-400/60 hover:bg-amber-500/20 sm:self-center"
        >
          Advertise Here
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
