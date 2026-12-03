import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, MapPin, Phone, ExternalLink, HelpCircle, ArrowLeft } from "lucide-react";
import LawFirmCard from "@/components/LawFirmCard";
import AssociatedProCard from "@/components/AssociatedProCard";
import PremiumAdBanner from "@/components/ads/PremiumAdBanner";
import GoogleAdSlot from "@/components/ads/GoogleAdSlot";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getPracticeDetails(courtType: string) {
  if (courtType.includes("Criminal") || courtType.includes("Jail")) {
    return {
      slug: "criminal-defense-dwi",
      label: "criminal defense & DWI",
      titleLabel: "Criminal Defense & DWI",
    };
  }
  if (courtType.includes("Probate")) {
    return {
      slug: "probate-estate-planning",
      label: "probate & estate planning",
      titleLabel: "Probate & Estate Planning",
    };
  }
  return {
    slug: "family-law",
    label: "family law",
    titleLabel: "Family Law",
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const courthouse = await prisma.courthouse.findUnique({
    where: { slug },
    include: {
      county: true,
      city: true,
    },
  });

  if (!courthouse) {
    return {
      title: "Courthouse Guide Not Found | IfYouNeedALawyer.com",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ifyouneedalawyer.com";
  const pageUrl = `${baseUrl}/courthouses/${courthouse.slug}`;
  const locationName = courthouse.city?.name || courthouse.county.name;
  const practice = getPracticeDetails(courthouse.courtType);

  const title = `${courthouse.name} Guide, Parking & Nearby 1–5 Attorney Lawyers | IfYouNeedALawyer.com`;
  const description = `Procedural survival guide for ${courthouse.name} (${courthouse.address}). Parking, security protocols, docket lookup, and vetted 1–5 attorney ${practice.label} lawyers near ${locationName}, TX.`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      type: "website",
    },
  };
}

export default async function CourthouseGuidePage({ params }: PageProps) {
  const { slug } = await params;

  const courthouse = await prisma.courthouse.findUnique({
    where: { slug },
    include: {
      county: true,
      city: true,
    },
  });

  if (!courthouse) {
    notFound();
  }

  // Find 1-5 lawyer firms in this city matching the court type
  const practice = getPracticeDetails(courthouse.courtType);
  const matchingPractice = practice.slug;

  const nearbyFirms = await prisma.lawFirm.findMany({
    where: {
      countyId: courthouse.countyId,
      practiceAreas: {
        some: {
          practiceArea: { slug: matchingPractice },
        },
      },
    },
    include: {
      city: true,
      practiceAreas: {
        include: { practiceArea: true },
      },
    },
    take: 3,
  });

  const nearbyPros = await prisma.associatedPro.findMany({
    where: {
      countyId: courthouse.countyId,
      linkedPracticeSlug: matchingPractice,
    },
    include: { city: true },
    take: 2,
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ifyouneedalawyer.com";
  const pageUrl = `${baseUrl}/courthouses/${courthouse.slug}`;
  const locationCity = courthouse.city?.name || "Fort Worth";

  const faqs = [
    {
      question: `Where should I park when visiting ${courthouse.name}?`,
      answer: courthouse.parkingGuide,
    },
    {
      question: `How do I look up a court docket or case status at ${courthouse.name}?`,
      answer: courthouse.docketUrl
        ? `You can search official court dockets and case records online through the ${courthouse.name} Clerk / Docket Portal at ${courthouse.docketUrl}, or call the courthouse directly at ${courthouse.phone}.`
        : `You can check your docket status or confirm hearing times by calling ${courthouse.name} directly at ${courthouse.phone} or speaking with a local ${practice.label} attorney.`,
    },
    {
      question: `How do I hire a nearby 1–5 attorney ${practice.label} lawyer for ${courthouse.name}?`,
      answer: `IfYouNeedALawyer.com lists vetted 1–5 attorney boutique and solo ${practice.label} firms near ${courthouse.name} (${courthouse.address}) in ${courthouse.county.name} County. Unlike high-volume billboard firms, every listed practice is capped at 1 to 5 attorneys so you work directly with an experienced local lawyer.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Courthouse", "GovernmentBuilding"],
        name: courthouse.name,
        url: pageUrl,
        telephone: courthouse.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: courthouse.address,
          addressLocality: locationCity,
          addressRegion: "TX",
          addressCountry: "US",
        },
        ...(courthouse.docketUrl ? { sameAs: courthouse.docketUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${courthouse.county.name} County Courthouses`,
            item: `${baseUrl}/#courthouses`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: courthouse.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Directory</span>
      </Link>

      {/* Guide Header */}
      <div className="border border-slate-800 rounded-3xl bg-slate-900/90 p-8 sm:p-10 space-y-4 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Building2 className="w-3.5 h-3.5" />
          <span>Tarrant County Procedural Survival Guide</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {courthouse.name}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 pt-2">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400" />
            {courthouse.address}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-emerald-400" />
            {courthouse.phone}
          </span>
          {courthouse.docketUrl && (
            <a
              href={courthouse.docketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-amber-400 hover:underline font-semibold"
            >
              <span>Official Clerk / Docket Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Instructions & Parking */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-3">
          <h3 className="text-lg font-bold text-white">Parking & Security Protocols</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{courthouse.parkingGuide}</p>
        </div>

        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-3">
          <h3 className="text-lg font-bold text-white">Courtroom Survival Tips</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{courthouse.survivalTips}</p>
        </div>
      </div>

      {/* Nearby Small Firms */}
      <div className="space-y-6 pt-6">
        <PremiumAdBanner
          placement="courthouse"
          cityName={locationCity}
          practiceAreaName={courthouse.name}
          featuredFirm={nearbyFirms.find((f) => f.tier === "FEATURED_SPONSOR") || null}
        />

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Immediate Representation
            </span>
            <h2 className="text-2xl font-bold text-white">
              Vetted 1–5 Lawyer Practices Minutes From {courthouse.name}
            </h2>
          </div>
        </div>

        <div className="space-y-4">
          {nearbyFirms.map((f) => (
            <LawFirmCard
              key={f.id}
              firm={f}
              practiceAreaSlug={matchingPractice}
              citySlug={f.city.slug}
            />
          ))}
        </div>

        <GoogleAdSlot format="leaderboard" slotId={`courthouse-mid-${slug}`} />
      </div>

      {/* Nearby Associated Pros */}
      {nearbyPros.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-slate-800">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Support Services
            </span>
            <h2 className="text-xl font-bold text-white">
              Licensed Associated Specialists (Bail, Mediation, Rehabilitation)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {nearbyPros.map((pro) => (
              <AssociatedProCard
                key={pro.id}
                pro={pro}
                practiceAreaSlug={matchingPractice}
              />
            ))}
          </div>
        </div>
      )}

      {/* Frequently Asked Questions (AISEO & Structured Data Match) */}
      <section className="space-y-6 pt-8 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <h2 className="text-2xl font-bold text-white">
            Frequently Asked Questions — {courthouse.name}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-2"
            >
              <h3 className="text-base font-bold text-white">{faq.question}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
