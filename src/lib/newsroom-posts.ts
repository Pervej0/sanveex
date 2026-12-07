/**
 * Newsroom announcements shipped with the codebase.
 *
 * Each post is created once if its slug is missing (see `ensureNewsroomPosts`
 * in auto-seed.ts); later edits made from the dashboard are never overwritten.
 */

const galleryImage = (index: number, alt: string) =>
  `<img src="/newsroom/rephco-partnership-${index}.webp" alt="${alt}" width="1280" height="960" loading="lazy" class="aspect-4/3 w-full rounded-xl border border-slate-200/80 object-cover" />`;

export const NEWSROOM_POSTS = [
  {
    slug: "sanveex-rephco-official-partnership",
    title:
      "A New Milestone for Sanveex Global Health: Official Partnership with Rephco Pharmaceutical Limited",
    category: "Strategic Partnership",
    type: "PRESS RELEASE",
    readTime: "2 min read",
    authorName: "Corporate Communications",
    authorRole: "Sanveex Global Health",
    isFeatured: true,
    isActive: true,
    publishedAt: new Date("2026-12-07T04:00:00Z"),
    image: "/newsroom/rephco-partnership-1.webp",
    excerpt:
      "Sanveex Global Health is pleased to announce its official partnership with Rephco Pharmaceutical Limited, authorizing Sanveex to market, sell and distribute selected pharmaceutical products manufactured by Rephco.",
    content: `
      <h2>A New Milestone for Sanveex Global Health!</h2>
      <p>We are pleased to announce our official partnership with <strong>Rephco Pharmaceutical Limited</strong>.</p>
      <p>Under this partnership, Sanveex Global Health is authorized to market, sell, and distribute selected pharmaceutical products manufactured by Rephco Pharmaceutical Limited.</p>
      <p>Together, we look forward to building new opportunities, strengthening healthcare partnerships, and contributing to better healthcare.</p>

      <h2>Partnership Signing</h2>
      <div class="not-prose mt-6 grid gap-4 sm:grid-cols-2">
        ${galleryImage(1, "Sanveex Global Health and Rephco Pharmaceutical Limited representatives exchanging the partnership agreement")}
        ${galleryImage(2, "Partnership agreement handover between Sanveex Global Health and Rephco Pharmaceutical Limited")}
        ${galleryImage(3, "Representatives of both companies holding the signed partnership agreement")}
        ${galleryImage(4, "Sanveex Global Health and Rephco Pharmaceutical Limited teams at the agreement signing")}
      </div>
    `.trim(),
  },
];
