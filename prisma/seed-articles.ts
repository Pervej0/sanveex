import prisma from "../src/lib/prisma";
import { NEWSROOM_POSTS } from "../src/lib/newsroom-posts";

export const relevantArticles = NEWSROOM_POSTS;

const LEGACY_ARTICLE_SLUGS = [
  "rephco-pharmaceuticals-commercial-partnership",
  "ichor-biologics-hemalb-collaboration-preparation",
  "clinical-review-montelukast-mont-r",
  "bone-health-deon-d3-calci-d-plus",
  "fexofenadine-non-sedating-relief-xonad",
  "dgda-compliance-supply-chain-accountability",
  "jpm-conference",
  "acquisition",
  "clinical-data",
  "nationwide-cold-chain-expansion",
  "clinical-review-montelukast-montilet-10",
  "who-gmp-cleanroom-manufacturing-gazipur",
  "bone-health-calcium-vitamin-d3-adcal-d",
  "fexofenadine-efficacy-profile-xofedin-120",
  "dgda-serialization-2d-datamatrix-tracking",
];

async function seedArticles() {
  console.log("🌱 Seeding Sanveex news & clinical articles...");

  for (const article of relevantArticles) {
    const upserted = await prisma.article.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        category: article.category,
        type: article.type,
        readTime: article.readTime,
        authorName: article.authorName,
        authorRole: article.authorRole,
        isFeatured: article.isFeatured,
        isActive: article.isActive,
        publishedAt: article.publishedAt,
        image: article.image,
        excerpt: article.excerpt,
        content: article.content,
      },
      create: {
        slug: article.slug,
        title: article.title,
        category: article.category,
        type: article.type,
        readTime: article.readTime,
        authorName: article.authorName,
        authorRole: article.authorRole,
        isFeatured: article.isFeatured,
        isActive: article.isActive,
        publishedAt: article.publishedAt,
        image: article.image,
        excerpt: article.excerpt,
        content: article.content,
      },
    });

    console.log(`✅ Seeded article: [${upserted.category}] ${upserted.title}`);
  }

  await prisma.article.deleteMany({
    where: { slug: { in: LEGACY_ARTICLE_SLUGS } },
  });

  console.log(
    `✨ Successfully seeded ${relevantArticles.length} Sanveex news & clinical articles!`,
  );
}

seedArticles()
  .catch((e) => {
    console.error("❌ Error seeding articles:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
