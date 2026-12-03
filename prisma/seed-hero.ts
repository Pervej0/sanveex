/**
 * Hero slider content.
 *
 * Restores clean, Sanveex-specific hero slides aligned with the
 * Sanveex Global Health Business Portfolio.
 *
 * Idempotent: run it any time with `npm run seed:hero`.
 */
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

const slides = [
  {
    subtitle: "Connecting People with Science",
    title: "Quality-assured medicines for a healthier Bangladesh",
    description:
      "Sanveex Global Health markets and distributes quality-assured therapies with Rephco Pharmaceuticals Ltd. across Respiratory & Allergy, Anti-infective and Bone Health — backed by regulatory compliance and supply-chain accountability.",
    buttonText: "Explore our portfolio",
    buttonLink: "/products",
    secondaryButtonText: "About Sanveex",
    secondaryButtonLink: "/about/overview",
    backgroundImage: "/hero1.jpeg",
    isActive: true,
    order: 0,
  },
  {
    subtitle: "Biologics & Critical Care · Ichor Biologics Collaboration",
    title: "Expanding institutional access to specialty & biological medicines",
    description:
      "Extending beyond conventional pharmaceuticals into hospital and ICU care — preparing institutional access to plasma-derived Human Albumin 20% (HEMALB) alongside our upcoming specialty pipeline.",
    buttonText: "View products",
    buttonLink: "/products",
    secondaryButtonText: "Partner with us",
    secondaryButtonLink: "/contact",
    backgroundImage: "/hero2.jpeg",
    isActive: true,
    order: 1,
  },
];

async function main() {
  const existing = await prisma.slide.findMany({ orderBy: { order: "asc" } });

  if (existing.length === 0) {
    for (const slide of slides) {
      await prisma.slide.create({ data: slide });
    }
    console.log(`[seed:hero] Created ${slides.length} hero slides.`);
    return;
  }

  const [primary, secondary, ...rest] = existing;

  await prisma.slide.update({ where: { id: primary.id }, data: slides[0] });
  if (secondary) {
    await prisma.slide.update({
      where: { id: secondary.id },
      data: slides[1],
    });
  } else {
    await prisma.slide.create({ data: slides[1] });
  }

  for (const slide of rest) {
    await prisma.slide.update({
      where: { id: slide.id },
      data: { isActive: false, order: (slide.order ?? 0) + 10 },
    });
    console.log(
      `[seed:hero] Deactivated spare slide "${slide.title}" (kept for reuse).`,
    );
  }

  console.log("[seed:hero] Hero slides updated.");
}

main()
  .catch((error) => {
    console.error("[seed:hero] Failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
