import prisma from "@/lib/prisma";
import { company } from "@/lib/company";
import { categories, products } from "@/lib/product-data";
import { NEWSROOM_POSTS } from "@/lib/newsroom-posts";

const LEGACY_PRODUCT_SLUGS = ["montilet-10", "adcal-d", "xofedin-120"];
const LEGACY_CATEGORY_SLUGS = ["bone-nutritional-health"];
// Old demo/legacy articles, permanently removed from the newsroom.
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

const HERO_SLIDES = [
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

const section = (heading: string, body: string) =>
  `<h2>${heading}</h2>${body}`;
const list = (items: string[]) =>
  `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const CORE_PAGES = [
  {
    slug: "/about/overview",
    title: "Company Overview",
    description:
      "Sanveex Global Health — Connecting People with Science. A partnership-driven pharmaceutical marketing and distribution company in Bangladesh.",
    keywords:
      "Sanveex Global Health, Rephco Pharmaceuticals Ltd., Ichor Biologics, pharmaceutical distribution Bangladesh",
    content:
      section(
        "Who We Are",
        `<p><strong>Sanveex Global Health</strong> (<em>Connecting People with Science</em>) is an emerging, partnership-driven pharmaceutical marketing and distribution company based in Bangladesh.</p>
         <p>We are focused on improving access to quality-assured medicines and healthcare solutions across pharmaceutical, specialty medicine, biological and critical-care segments.</p>`,
      ) +
      section(
        "What We Offer",
        list(
          company.offerings.map(
            (o) => `<strong>${o.title}</strong> — ${o.description}`,
          ),
        ),
      ) +
      section(
        "Our Five Milestones",
        list(
          company.milestones.map(
            (m) => `<strong>${m.step}. ${m.title}</strong> — ${m.description}`,
          ),
        ),
      ) +
      section(
        "Strategic Partnerships",
        list([
          `<strong>${company.partners.manufacturing.name}</strong> — ${company.partners.manufacturing.role} across Respiratory &amp; Allergy (Mont-R, Xonad), Anti-infective (Keor DS) and Bone Health (Deon D3, Calci D Plus).`,
          `<strong>${company.partners.biologics.name}</strong> — ${company.partners.biologics.role} for ${company.partners.biologics.product} in hospital and ICU settings.`,
          "<strong>International Manufacturers</strong> — building a reliable manufacturer-to-market bridge connecting reputable global suppliers with Bangladesh's healthcare sector.",
        ]),
      ) +
      section(
        "Why Partner with Sanveex",
        list(
          company.whyPartner.map(
            (w) => `<strong>${w.title}</strong> — ${w.description}`,
          ),
        ),
      ) +
      section(
        "Offices",
        list([
          `<strong>${company.address.corporateTitle}:</strong> ${company.address.corporateLine}`,
          `<strong>${company.address.registeredTitle}:</strong> ${company.address.full}`,
          `<strong>Business Development:</strong> <a href="mailto:${company.contact.businessEmail}">${company.contact.businessEmail}</a>`,
        ]),
      ),
  },
  {
    slug: "/about/leadership",
    title: "Leadership Team",
    description:
      "Team skills, leadership experience and connection ecosystem across multinational pharma, leading local pharma and MedTech.",
    keywords: "Sanveex leadership, pharmaceutical management Bangladesh",
    content:
      section(
        "Team Skills &amp; Industry Experience",
        `<p>Sanveex Global Health's team and leadership bring combined experience spanning multinational pharmaceutical companies, leading local pharmaceutical organizations, and MedTech. Each function is structured for disciplined execution, quality assurance and regulatory accountability.</p>`,
      ) +
      section(
        "Core Expertise Areas",
        list([
          "<strong>Pharmaceutical Product Management</strong> — portfolio selection, lifecycle planning and brand positioning.",
          "<strong>Brand Strategy &amp; Development</strong> — structured clinical differentiation and long-term brand equity.",
          "<strong>Strategic Marketing &amp; Sales</strong> — ethical commercial execution across retail and institutional channels.",
          "<strong>Medical Promotion &amp; Professional Engagement</strong> — evidence-based engagement with physicians and specialists.",
          "<strong>Business Development</strong> — local and international manufacturer alliances and sourcing partnerships.",
          "<strong>Market Research &amp; Commercial Planning</strong> — market intelligence, competitive tracking and launch planning.",
          "<strong>Distribution Management</strong> — reliable commercial availability across hospitals, ICUs, clinics and pharmacies.",
        ]),
      ) +
      section(
        "Connection Ecosystem",
        list([
          `<strong>Manufacturers:</strong> ${company.partners.manufacturing.name} (marketing and distribution portfolio) and ${company.partners.biologics.name} (HEMALB collaboration in preparation).`,
          "<strong>Customers:</strong> Physicians, specialists, hospitals, ICU departments, clinics, pharmacies and healthcare institutions.",
          "<strong>International:</strong> Strategic relationships with international pharmaceutical manufacturers.",
        ]),
      ),
  },
  {
    slug: "/about/mission-and-values",
    title: "Mission & Values",
    description:
      "Patient safety remains our highest priority — guided by our founding principles: Quality-driven, Strong partnerships and Sustainable development.",
    keywords: "Sanveex mission, founding principles, values, corporate governance",
    content:
      section(
        "Our Guiding Pledge",
        `<blockquote><p><strong>“${company.safetyPledge}”</strong></p></blockquote>
         <p>${company.motto} We work to improve access to quality-assured medicines and healthcare solutions across pharmaceutical, specialty medicine, biological and critical-care segments in Bangladesh.</p>`,
      ) +
      section(
        "Founding Principles",
        list(
          company.foundingPrinciples.map(
            (p) => `<strong>${p.title}</strong> — ${p.description}`,
          ),
        ),
      ) +
      section(
        "Quality &amp; Compliance Commitments",
        list([
          "<strong>Patient safety first.</strong> No commercial target outranks a safety obligation.",
          "<strong>Bangladesh regulatory responsibility.</strong> Full alignment with Directorate General of Drug Administration (DGDA) requirements.",
          "<strong>Documentation and traceability.</strong> Complete batch records and supply-chain accountability.",
          "<strong>Ethical, approved-information promotion.</strong> We communicate only what is supported by approved prescribing information.",
          "<strong>Supply-chain accountability.</strong> Controlled storage, handling and distribution integrity from manufacturer to healthcare institution.",
        ]),
      ),
  },
  {
    slug: "/about/speech",
    title: "Board Message",
    description:
      "A message from Sanveex Global Health on connecting people with science, enduring partnerships and patient safety.",
    keywords: "Sanveex board message",
    content:
      section(
        "Building Relationships. Creating Opportunities.",
        `<p>Sanveex Global Health was established with a clear purpose: <em>Connecting People with Science</em> by improving access to quality-assured medicines across Bangladesh. Clinicians and healthcare institutions deserve dependable supply backed by transparent documentation and ethical medical engagement.</p>
         <p>Through our marketing and distribution partnership with <strong>${company.manufacturer.name}</strong> — and our biological collaboration in preparation with <strong>${company.partners.biologics.name}</strong> for Human Albumin 20% (HEMALB) — we are building a sustainable, partnership-led model across both everyday clinical therapies and hospital critical care.</p>`,
      ) +
      section(
        "What we commit to",
        list([
          "Keeping patient safety as our highest priority in every operational decision.",
          "Transparent, approved-information communication with physicians, specialists and institutions.",
          "Disciplined regulatory coordination, documentation and supply-chain traceability.",
          "Sustainable, long-term commercial alliances with local and international manufacturers.",
        ]),
      ),
  },
  {
    slug: "/products/quality",
    title: "Quality Assurance",
    description:
      "How Sanveex Global Health assures batch quality: WHO-GMP partnerships, documentation, traceability and recall readiness.",
    keywords: "WHO-GMP, quality assurance, pharmaceutical quality Bangladesh",
    content:
      section(
        "Quality is a system, not a certificate",
        `<p>Sanveex Global Health markets and distributes our commercial pharmaceutical portfolio in partnership with <strong>${company.manufacturer.name}</strong> and is preparing plasma-derived biological supply with <strong>${company.partners.biologics.name}</strong>. Our operations align with WHO Good Manufacturing Practice (WHO-GMP) quality standards and the regulatory requirements of the ${company.regulatory.authority}.</p>`,
      ) +
      section(
        "What we verify before release",
        list([
          "Valid marketing authorisation for the specific strength and pack.",
          "Batch manufacturing and analytical records reviewed against specification.",
          "Assay, dissolution, uniformity of mass and microbiological results within limits.",
          "Correct artwork, labelling, and approved pack configuration.",
          "Storage and transport conditions maintained from factory to warehouse.",
        ]),
      ),
  },
  {
    slug: "/science/overview",
    title: "R&D Overview",
    description:
      "Scientific fields, five-step market strategy and upcoming pipeline at Sanveex Global Health.",
    keywords: "pharmaceutical R&D, therapeutic segments, Sanveex pipeline",
    content:
      section(
        "Scientific Fields &amp; Therapeutic Segments",
        `<p>Sanveex Global Health builds a diversified portfolio focused on unmet healthcare needs across six core therapeutic segments in Bangladesh:</p>` +
          list(
            company.therapeuticSegments.map(
              (s) => `<strong>${s.name}</strong> — ${s.description}`,
            ),
          ),
      ) +
      section(
        "Strategy to Enter the Market — Five-Step Operating Approach",
        list([
          "<strong>01. Understand the market</strong> — identify healthcare needs, opportunities and evolving therapeutic requirements.",
          "<strong>02. Build partnerships</strong> — engage manufacturers, medical professionals and institutional stakeholders.",
          "<strong>03. Develop market presence</strong> — use structured promotion and consistent professional engagement.",
          "<strong>04. Maintain standards</strong> — manage documentation, regulatory needs, quality assurance and supply-chain accountability.",
          "<strong>05. Long-term growth</strong> — build sustainable commercial relationships and continuous business development.",
        ]),
      ) +
      section(
        "Work-Through Plan &amp; Upcoming Pipeline",
        list([
          "<strong>01. Foundation</strong> — documentation and administrative formalities for the Ichor Biologics / HEMALB (Human Albumin 20%) collaboration.",
          "<strong>02. Preparation</strong> — preliminary marketing and initial engagement with healthcare professionals, hospitals and ICU departments.",
          "<strong>03. Launch</strong> — full-scale HEMALB commercial activities, subject to completed regulatory formalities.",
          "<strong>04. Expansion</strong> — introduce upcoming pipeline products <em>Synaprox Plus</em> (Naproxen + Esomeprazole 375 mg &amp; 500 mg) and <em>Imped Plus</em> following composition verification and regulatory steps.",
          "<strong>05. Growth</strong> — diversify portfolio, build international manufacturer partnerships and expand institutional hospital business.",
        ]),
      ),
  },
];

function sanitizeLegacyText(text: string): string {
  return text
    .replace(/Amulet Pharmaceuticals Ltd\.?/gi, company.manufacturer.name)
    .replace(/Amulet Pharmaceuticals/gi, company.manufacturer.name)
    .replace(/Amulet Pharma/gi, company.manufacturer.name)
    .replace(/Amulet/gi, "Rephco")
    .replace(/,?\s*Singdighi,?\s*Mawna,?\s*Sreepur,?\s*Gazipur,?\s*Bangladesh/gi, ", Bangladesh")
    .replace(/\s*\(?(?:Active\s+)?(?:Mfg\.?\s*)?Licen[cs]es?\s*(?:No\.?\s*)?418\s*(?:&amp;|&)\s*287\)?/gi, "");
}

function hasLegacyText(value?: string | null): boolean {
  if (!value) return false;
  return /amulet|singdighi|418\s*(?:&amp;|&)\s*287/i.test(value);
}

async function needsMigration(): Promise<boolean> {
  const [montR, overviewPage, legacyActiveProducts] =
    await Promise.all([
      prisma.product.findUnique({ where: { slug: "mont-r" } }),
      prisma.page.findUnique({ where: { slug: "/about/overview" } }),
      prisma.product.count({
        where: { slug: { in: LEGACY_PRODUCT_SLUGS }, isActive: true },
      }),
    ]);

  if (!montR?.isActive || !overviewPage || legacyActiveProducts > 0) {
    return true;
  }

  // Also check if any Slide, AboutSection, SiteContent, or Page still mentions Amulet
  const [slides, about, siteContent, pages] = await Promise.all([
    prisma.slide.findMany({ where: { isActive: true } }),
    prisma.aboutSection.findFirst(),
    prisma.siteContent.findFirst(),
    prisma.page.findMany({ where: { isActive: true } }),
  ]);

  if (slides.some((s) => hasLegacyText(s.title) || hasLegacyText(s.description))) {
    return true;
  }
  if (about && (hasLegacyText(about.title) || hasLegacyText(about.description))) {
    return true;
  }
  if (
    siteContent &&
    (hasLegacyText(siteContent.description) || hasLegacyText(siteContent.title))
  ) {
    return true;
  }
  if (pages.some((p) => hasLegacyText(p.content) || hasLegacyText(p.description))) {
    return true;
  }

  return false;
}

/**
 * Removes demo/legacy articles and creates newsroom posts whose slug is
 * missing; never overwrites dashboard edits.
 */
async function ensureNewsroomPosts() {
  const removed = await prisma.article.deleteMany({
    where: { slug: { in: LEGACY_ARTICLE_SLUGS } },
  });
  if (removed.count > 0) {
    console.log(`[auto-seed] Deleted ${removed.count} demo newsroom article(s).`);
  }

  for (const post of NEWSROOM_POSTS) {
    const existing = await prisma.article.findUnique({ where: { slug: post.slug } });
    if (existing) continue;
    await prisma.article.create({ data: post });
    console.log(`[auto-seed] Published newsroom post: ${post.title}`);
  }
}

async function performAutoSeed() {
  await ensureNewsroomPosts();

  if (!(await needsMigration())) {
    console.log("[auto-seed] Rephco portfolio already synced — skipping.");
    return;
  }

  console.log("[auto-seed] First run detected — syncing Rephco portfolio & deck content...");

  // 1. Categories & Products
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        order: category.order,
        isActive: true,
      },
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        order: category.order,
        isActive: true,
      },
    });
  }
  await prisma.category.updateMany({
    where: { slug: { in: LEGACY_CATEGORY_SLUGS } },
    data: { isActive: false },
  });

  for (const product of products) {
    const category = await prisma.category.findUnique({
      where: { slug: product.category },
    });
    const data = {
      name: product.name,
      slug: product.slug,
      genericName: product.genericName,
      description: product.description,
      content: product.content,
      image: product.image,
      gallery: product.gallery,
      features: product.features,
      specifications: {
        strength: product.strength,
        packSize: product.packSize,
        dosageForm: product.dosageForm,
        therapeuticClass: product.therapeuticClass,
        brandBangla: product.brandBangla,
        genericBangla: product.genericBangla,
        dosageFormBangla: product.dosageFormBangla,
        packSizeBangla: product.packSizeBangla,
        specs: product.specifications,
        clinical: product.clinical,
      },
      links: product.links,
      categoryId: category?.id ?? null,
      isActive: product.isActive,
      isFeatured: product.isFeatured,
      order: product.order,
    };
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: data,
      create: data,
    });
  }
  await prisma.product.updateMany({
    where: { slug: { in: LEGACY_PRODUCT_SLUGS } },
    data: { isActive: false, isFeatured: false },
  });

  // 2. Hero Slides
  const existingSlides = await prisma.slide.findMany({ orderBy: { order: "asc" } });
  if (existingSlides.length === 0) {
    for (const slide of HERO_SLIDES) {
      await prisma.slide.create({ data: slide });
    }
  } else {
    const [primary, secondary, ...rest] = existingSlides;
    await prisma.slide.update({ where: { id: primary.id }, data: HERO_SLIDES[0] });
    if (secondary) {
      await prisma.slide.update({ where: { id: secondary.id }, data: HERO_SLIDES[1] });
    } else {
      await prisma.slide.create({ data: HERO_SLIDES[1] });
    }
    for (const extra of rest) {
      if (hasLegacyText(extra.title) || hasLegacyText(extra.description)) {
        await prisma.slide.update({
          where: { id: extra.id },
          data: { isActive: false },
        });
      }
    }
  }

  // 3. Core Pages
  for (const page of CORE_PAGES) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {
        title: page.title,
        description: page.description,
        keywords: page.keywords,
        content: page.content,
        isActive: true,
      },
      create: {
        title: page.title,
        slug: page.slug,
        description: page.description,
        keywords: page.keywords,
        content: page.content,
        layout: "default",
        isActive: true,
      },
    });
  }

  // Sanitize any other custom Page documents that still reference Amulet
  const allPages = await prisma.page.findMany();
  for (const p of allPages) {
    if (hasLegacyText(p.content) || hasLegacyText(p.description) || hasLegacyText(p.title)) {
      await prisma.page.update({
        where: { id: p.id },
        data: {
          title: sanitizeLegacyText(p.title),
          description: p.description ? sanitizeLegacyText(p.description) : p.description,
          content: p.content ? sanitizeLegacyText(p.content) : p.content,
        },
      });
    }
  }

  // 4. SiteContent, AboutSection, WhyChooseUs, DepartmentSection, FAQs
  const siteContent = await prisma.siteContent.findFirst();
  if (siteContent) {
    await prisma.siteContent.update({
      where: { id: siteContent.id },
      data: {
        tagline: company.tagline,
        title: `${company.legalName} — ${company.tagline}`,
        description: company.summary,
        address: company.address.full,
      },
    });
  }

  const about = await prisma.aboutSection.findFirst();
  if (about && (hasLegacyText(about.title) || hasLegacyText(about.description))) {
    await prisma.aboutSection.update({
      where: { id: about.id },
      data: {
        eyebrow: "Who We Are",
        title:
          "Connecting People with Science through enduring healthcare partnerships",
        description: [
          "Sanveex Global Health is an emerging, partnership-driven pharmaceutical marketing and distribution company based in Bangladesh, focused on improving access to quality-assured medicines and healthcare solutions across pharmaceutical, specialty medicine, biological and critical-care segments.",
          "We market and distribute our core pharmaceutical portfolio with Rephco Pharmaceuticals Ltd. and are advancing a biological collaboration with Ichor Biologics for Human Albumin 20% (HEMALB) — guided by quality, strong partnerships, sustainable development and the pledge that patient safety remains our highest priority.",
        ].join("\n"),
      },
    });
  }

  const whyItems = await prisma.whyChooseUs.findMany();
  for (const item of whyItems) {
    if (hasLegacyText(item.title) || hasLegacyText(item.description)) {
      await prisma.whyChooseUs.update({
        where: { id: item.id },
        data: {
          title: sanitizeLegacyText(item.title),
          description: sanitizeLegacyText(item.description),
        },
      });
    }
  }

  const deptSection = await prisma.departmentSection.findFirst();
  if (deptSection && (hasLegacyText(deptSection.title) || hasLegacyText(deptSection.subtitle))) {
    await prisma.departmentSection.update({
      where: { id: deptSection.id },
      data: {
        title: sanitizeLegacyText(deptSection.title),
        subtitle: sanitizeLegacyText(deptSection.subtitle),
      },
    });
  }

  const faqs = await prisma.faq.findMany();
  for (const faq of faqs) {
    if (hasLegacyText(faq.question) || hasLegacyText(faq.answer)) {
      await prisma.faq.update({
        where: { id: faq.id },
        data: {
          question: sanitizeLegacyText(faq.question),
          answer: sanitizeLegacyText(faq.answer),
        },
      });
    }
  }

  console.log("[auto-seed] Rephco portfolio & site content synced successfully.");
}

const globalForSeed = globalThis as unknown as {
  __sanveexAutoSeedPromise?: Promise<void>;
};

export function runAutoSeedOnce(): Promise<void> {
  if (!globalForSeed.__sanveexAutoSeedPromise) {
    globalForSeed.__sanveexAutoSeedPromise = performAutoSeed().catch((error) => {
      console.error(
        "[auto-seed] Failed to sync database (will retry on next restart):",
        error instanceof Error ? error.message : error,
      );
      globalForSeed.__sanveexAutoSeedPromise = undefined;
    });
  }
  return globalForSeed.__sanveexAutoSeedPromise;
}
