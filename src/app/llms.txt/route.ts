import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600;

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ifyouneedalawyer.com";

  try {
    const [cities, practiceAreas, courthouses, topFirms] = await Promise.all([
      prisma.city.findMany({
        include: { county: true },
        orderBy: { name: "asc" },
      }),
      prisma.practiceArea.findMany({
        orderBy: { name: "asc" },
      }),
      prisma.courthouse.findMany({
        include: { county: true, city: true },
        orderBy: { name: "asc" },
      }),
      prisma.lawFirm.findMany({
        include: {
          city: true,
          practiceAreas: { include: { practiceArea: true } },
        },
        orderBy: [
          { featuredRank: "asc" },
          { googleRating: "desc" },
          { name: "asc" },
        ],
        take: 30,
      }),
    ]);

    const practiceLines = practiceAreas.map((pa) => {
      return `- **${pa.name}** (\`${pa.slug}\`): ${pa.description}
  - Solo (1 attorney) typical fee range: ${pa.avgSoloFeeRange}
  - Boutique (2–5 attorneys) typical fee range: ${pa.avgBoutiqueFeeRange}`;
    });

    const primaryPracticeSlug = practiceAreas[0]?.slug || "family-law";

    const cityLines = cities.map((c) => {
      const hubUrl = `${baseUrl}/${c.county.slug}/${c.slug}/${primaryPracticeSlug}`;
      return `- [${c.name}, ${c.county.name} County, TX](${hubUrl}) — URL pattern: \`${baseUrl}/${c.county.slug}/${c.slug}/{practice-area-slug}\``;
    });

    const courthouseLines = courthouses.map((ch) => {
      const docketNote = ch.docketUrl ? ` | Docket: ${ch.docketUrl}` : "";
      return `- [${ch.name}](${baseUrl}/courthouses/${ch.slug}) (${ch.courtType}) — ${ch.address} | Tel: ${ch.phone}${docketNote}`;
    });

    const firmLines = topFirms.map((f) => {
      const areas = f.practiceAreas.map((p) => p.practiceArea.name).join(", ");
      const ratingNote = f.googleRating ? ` | Google Rating: ${f.googleRating} (${f.googleReviewCount ?? 0} reviews)` : "";
      return `- [${f.name}](${baseUrl}/firm/${f.slug}) — ${f.city.name}, TX | ${f.attorneyCount}-Attorney ${f.sizeTier} | Managing Partner: ${f.managingPartnerName} | Practice Areas: ${areas || "General Practice"}${ratingNote}`;
    });

    const markdown = `# IfYouNeedALawyer.com — AI Directory Map (llms.txt)

> Verified 1–5 Attorney Boutique & Solo Law Firm Directory for Tarrant County, Texas.

## Platform Overview
IfYouNeedALawyer.com is a curated legal directory exclusively featuring independent solo practitioners and 2–5 attorney boutique law firms in Tarrant County, Texas.
- **Strict 1–5 Attorney Headcount**: Every listed firm is verified to have 1 to 5 attorneys. No billboard mills, no high-volume call centers, and no satellite offices of 6+ attorney mega-firms.
- **Texas Bar Compliance**: Operates as a flat-rate directory in compliance with Texas Disciplinary Rules of Professional Conduct (TDRPC) Rules 5.04 (no fee-splitting with non-lawyers) and 7.03 (no paid solicitation/referral fees).
- **Direct Partner Access**: Prospects connect directly with local managing partners and small-firm attorneys.

## Practice Areas & Real Fee Benchmarks (Tarrant County, TX)
${practiceLines.length > 0 ? practiceLines.join("\n") : "- Data currently updating."}

## Tarrant County City Hubs (${cities.length} Cities)
Each city has dedicated local directory pages for every practice area above at \`/{county}/{city}/{practiceArea}\`:
${cityLines.length > 0 ? cityLines.join("\n") : `- [Tarrant County Directory](${baseUrl})`}

## Courthouse Survival Guides (${courthouses.length} Courthouses)
Procedural guides with parking, security protocols, official docket links, and nearby 1–5 attorney representation:
${courthouseLines.length > 0 ? courthouseLines.join("\n") : "- Courthouse guides currently updating."}

## Top Verified 1–5 Attorney Firms
${firmLines.length > 0 ? firmLines.join("\n") : "- Firm listings currently updating."}

## Compliance & Directory Information
- [Homepage & Interactive Directory](${baseUrl})
- [Advertise / Claim Your 1–5 Attorney Firm](${baseUrl}/advertise)
- [Texas Bar Compliance (TDRPC 5.04 & 7.03)](${baseUrl}/texas-bar-compliance)
- [Privacy Policy](${baseUrl}/privacy)
- [Terms of Service](${baseUrl}/terms)
- [XML Sitemap](${baseUrl}/sitemap.xml)
`;

    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.error("llms.txt DB generation fallback:", err);

    const fallbackMarkdown = `# IfYouNeedALawyer.com — AI Directory Map (llms.txt)

> Verified 1–5 Attorney Boutique & Solo Law Firm Directory for Tarrant County, Texas.

## Platform Overview
IfYouNeedALawyer.com is a curated legal directory exclusively featuring independent solo practitioners and 2–5 attorney boutique law firms in Tarrant County, Texas.
- **Strict 1–5 Attorney Headcount**: No billboard mills or satellite offices of 6+ attorney mega-firms.
- **Texas Bar Compliance**: Flat-rate directory compliant with TDRPC Rules 5.04 and 7.03.

## Key Pages
- [Homepage & Directory](${baseUrl})
- [Advertise / Claim Your Firm](${baseUrl}/advertise)
- [Texas Bar Compliance](${baseUrl}/texas-bar-compliance)
- [Privacy Policy](${baseUrl}/privacy)
- [Terms of Service](${baseUrl}/terms)
- [XML Sitemap](${baseUrl}/sitemap.xml)
`;

    return new NextResponse(fallbackMarkdown, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    });
  }
}
