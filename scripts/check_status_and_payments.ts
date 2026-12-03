import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const firms = await prisma.lawFirm.findMany({
    include: { city: true, leadEvents: true },
    orderBy: [{ city: { name: "asc" } }, { name: "asc" }],
  });

  const paidOrClaimed = firms.filter((f) => f.isClaimed || f.tier !== "FREE");
  const uncontacted = firms.filter(
    (f) =>
      !f.leadEvents.some((e) =>
        ["OUTREACH_EMAIL_SENT", "MANUAL_OUTREACH_FORM", "MANUAL_OUTREACH_SOCIAL"].includes(e.eventType)
      )
  );

  const routableUncontacted = uncontacted.filter(
    (f) => !(f.partnerEmail || f.email || "").startsWith("unverified@") && (f.partnerEmail || f.email)
  );
  const unroutableUncontacted = uncontacted.filter(
    (f) => (f.partnerEmail || f.email || "").startsWith("unverified@") || !(f.partnerEmail || f.email)
  );

  const eventCounts: Record<string, number> = {};
  for (const f of firms) {
    for (const e of f.leadEvents) {
      eventCounts[e.eventType] = (eventCounts[e.eventType] || 0) + 1;
    }
  }

  const allLeadEvents = await prisma.leadEvent.groupBy({
    by: ["eventType"],
    _count: { eventType: true },
  });

  console.log("=== PAYMENT & CLAIM STATUS ===");
  console.log("Total Claimed/Paid Firms:", paidOrClaimed.length);
  if (paidOrClaimed.length > 0) {
    console.table(
      paidOrClaimed.map((f) => ({
        name: f.name,
        city: f.city.name,
        tier: f.tier,
        isClaimed: f.isClaimed,
      }))
    );
  }

  console.log("\n=== ALL LEAD & TRACKING EVENTS ===");
  console.table(allLeadEvents.map((e) => ({ eventType: e.eventType, count: e._count.eventType })));

  console.log("\n=== UNCONTACTED SUMMARY ===");
  console.log("Total Uncontacted Firms:", uncontacted.length);
  console.log("  -> Ready for Direct Email (Active MX):", routableUncontacted.length);
  console.log("  -> Unverified / Use Form or Social:", unroutableUncontacted.length);

  console.log("\n--- 1. READY FOR DIRECT EMAIL (Active MX) ---");
  routableUncontacted.forEach((f, i) => {
    console.log(`${i + 1}. [${f.city.name}] ${f.name} (${f.managingPartnerName}) => ${f.partnerEmail || f.email}`);
  });

  console.log("\n--- 2. FORM / LINKEDIN / FB ONLY (No Active Email Found) ---");
  unroutableUncontacted.forEach((f, i) => {
    console.log(`${i + 1}. [${f.city.name}] ${f.name} (${f.managingPartnerName}) => ${f.websiteUrl}`);
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
