import prisma from "../src/lib/prisma";
import { NEWSROOM_POSTS } from "../src/lib/newsroom-posts";

export const relevantArticles = [
  ...NEWSROOM_POSTS,
  {
    slug: "rephco-pharmaceuticals-commercial-partnership",
    title:
      "Sanveex Global Health Strengthens Commercial Portfolio with Rephco Pharmaceuticals Ltd.",
    category: "Strategic Partnership",
    type: "PRESS RELEASE",
    readTime: "4 min read",
    authorName: "Corporate Communications",
    authorRole: "Sanveex Global Health",
    isFeatured: true,
    isActive: true,
    publishedAt: new Date("2026-03-18T09:00:00Z"),
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=1200",
    excerpt:
      "Sanveex Global Health markets and distributes a focused, quality-assured portfolio with Rephco Pharmaceuticals Ltd. spanning Respiratory & Allergy, Anti-infective and Bone Health across Bangladesh.",
    content: `
      <h2>A Partnership-Driven Commercial Foundation</h2>
      <p>Sanveex Global Health continues to expand access to quality-assured pharmaceutical products across Bangladesh through its commercial marketing and distribution partnership with <strong>Rephco Pharmaceuticals Ltd.</strong></p>

      <p>Anchored in our founding principles — quality-driven selection, strong partnerships and sustainable development — the current commercial portfolio addresses high-priority everyday clinical needs:</p>
      <ul>
        <li><strong>Respiratory &amp; Allergy:</strong> <em>Mont-R</em> (Montelukast Sodium 10 mg) and <em>Xonad</em> (Fexofenadine Hydrochloride 120 mg).</li>
        <li><strong>Anti-infective:</strong> <em>Keor DS</em> (Cefixime Trihydrate 400 mg).</li>
        <li><strong>Bone Health:</strong> <em>Deon D3</em> (Cholecalciferol 200,000 IU) and <em>Calci D Plus</em> (Calcium 500 mg + Vitamin D3 200 IU).</li>
      </ul>

      <blockquote>
        "Patient safety remains our highest priority. Working alongside Rephco Pharmaceuticals Ltd. allows us to pair reliable manufacturing with disciplined medical promotion, regulatory documentation and accountable distribution."
        <cite>— Commercial &amp; Medical Affairs Directorate, Sanveex Global Health</cite>
      </blockquote>

      <h2>Quality, Compliance &amp; Nationwide Reach</h2>
      <p>Every formulation in our portfolio is supported by structured regulatory coordination, batch documentation, traceability and ethical promotion grounded strictly in approved prescribing information.</p>
    `.trim(),
  },
  {
    slug: "ichor-biologics-hemalb-collaboration-preparation",
    title:
      "Advancing Critical-Care Access: Ichor Biologics Collaboration for Human Albumin 20% (HEMALB)",
    category: "Biologics & Critical Care",
    type: "PRESS RELEASE",
    readTime: "5 min read",
    authorName: "Specialty & Biologics Division",
    authorRole: "Institutional Business",
    isFeatured: true,
    isActive: true,
    publishedAt: new Date("2026-03-10T10:00:00Z"),
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
    excerpt:
      "Sanveex Global Health is preparing institutional pathways with Ichor Biologics to bring plasma-derived Human Albumin 20% (HEMALB) to hospitals, ICU departments and critical-care specialists in Bangladesh.",
    content: `
      <h2>Extending Focus Beyond Conventional Pharmaceuticals</h2>
      <p>To address critical hospital and intensive-care needs in Bangladesh, Sanveex Global Health is advancing a strategic biological collaboration with <strong>Ichor Biologics</strong> centred on <strong>HEMALB (Human Albumin 20%)</strong> — a plasma-derived biological medicine used in selected critical-care and hospital settings.</p>

      <h2>Four Operational Pillars for HEMALB</h2>
      <ul>
        <li><strong>Product Availability:</strong> Supporting dependable institutional access to quality-assured Human Albumin 20%.</li>
        <li><strong>Institutional Engagement:</strong> Collaborating directly with hospitals, ICU departments and relevant medical specialists.</li>
        <li><strong>Market Development:</strong> Building clinical awareness and structured institutional distribution pathways.</li>
        <li><strong>Supply-Chain Integrity:</strong> Upholding strict documentation, controlled storage, batch traceability and distribution standards.</li>
      </ul>

      <p><em>Work-through status: Documentation and administrative formalities for the Ichor Biologics / HEMALB collaboration are underway. Full-scale commercial activities remain subject to completion of all applicable Bangladesh regulatory requirements.</em></p>
    `.trim(),
  },
  {
    slug: "clinical-review-montelukast-mont-r",
    title:
      "Clinical Review: Montelukast Sodium 10 mg (Mont-R) in Asthma and Allergic Rhinitis Management",
    category: "Clinical Guidance",
    type: "CLINICAL UPDATE",
    readTime: "5 min read",
    authorName: "Medical Affairs Team",
    authorRole: "Respiratory & Allergy",
    isFeatured: true,
    isActive: true,
    publishedAt: new Date("2026-02-25T10:30:00Z"),
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200",
    excerpt:
      "Evaluating selective leukotriene receptor antagonist therapy with Mont-R (Montelukast Sodium 10 mg) in managing chronic asthma, exercise-induced bronchoconstriction and allergic rhinitis.",
    content: `
      <h2>Targeting Cysteinyl Leukotriene Pathways</h2>
      <p>Cysteinyl leukotrienes play a central role in airway smooth muscle bronchoconstriction, vascular permeability and eosinophilic inflammation in patients with asthma and allergic rhinitis.</p>

      <h2>Clinical Role of Mont-R (Montelukast Sodium 10 mg)</h2>
      <p><strong>Mont-R</strong> provides selective CysLT1 receptor antagonism in a convenient once-daily oral 10 mg tablet, supporting controller therapy in adults and adolescents alongside physician-guided asthma management plans.</p>
      <ul>
        <li><strong>Nocturnal &amp; Baseline Control:</strong> Helps reduce nighttime symptoms and airway hyperresponsiveness.</li>
        <li><strong>Exercise-Induced Bronchoconstriction:</strong> Protects against exercise-triggered airflow decline when used as prescribed.</li>
        <li><strong>Dual Upper &amp; Lower Airway Coverage:</strong> Addresses concomitant seasonal and perennial allergic rhinitis symptoms.</li>
      </ul>

      <p><em>Marketed and distributed in Bangladesh by Sanveex Global Health with Rephco Pharmaceuticals Ltd.</em></p>
    `.trim(),
  },
  {
    slug: "bone-health-deon-d3-calci-d-plus",
    title:
      "Comprehensive Bone Health Support: High-Potency Cholecalciferol (Deon D3) and Calcium + Vitamin D3 (Calci D Plus)",
    category: "Therapeutic Focus",
    type: "CLINICAL UPDATE",
    readTime: "5 min read",
    authorName: "Medical Affairs Team",
    authorRole: "Bone Health Segment",
    isFeatured: false,
    isActive: true,
    publishedAt: new Date("2026-01-22T11:00:00Z"),
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200",
    excerpt:
      "Addressing widespread Vitamin D deficiency and osteopenia across Bangladesh through complementary options: Deon D3 (Cholecalciferol 200,000 IU) and Calci D Plus (Calcium 500 mg + Vitamin D3 200 IU).",
    content: `
      <h2>Addressing Subclinical Vitamin D &amp; Calcium Deficiency</h2>
      <p>Vitamin D deficiency and inadequate dietary calcium intake remain widespread across South Asia, contributing to osteopenia, osteoporosis, musculoskeletal weakness and elevated fracture risk among older adults and post-menopausal women.</p>

      <h2>Complementary Bone Health Formulations</h2>
      <ul>
        <li><strong>Deon D3 (Cholecalciferol 200,000 IU):</strong> High-potency vitamin D3 formulated for physician-guided correction of clinically confirmed vitamin D deficiency.</li>
        <li><strong>Calci D Plus (Calcium 500 mg + Vitamin D3 200 IU):</strong> Balanced daily mineral and vitamin D3 supplementation supporting ongoing bone mineralisation, pregnancy, lactation and age-related skeletal preservation.</li>
      </ul>

      <p><em>Marketed and distributed by Sanveex Global Health with Rephco Pharmaceuticals Ltd. Always prescribe and dispense in accordance with approved prescribing information.</em></p>
    `.trim(),
  },
  {
    slug: "fexofenadine-non-sedating-relief-xonad",
    title:
      "Non-Sedating Allergy Care: Fexofenadine Hydrochloride 120 mg (Xonad) for Daytime Relief",
    category: "Respiratory & Allergy",
    type: "CLINICAL UPDATE",
    readTime: "4 min read",
    authorName: "Medical Affairs Team",
    authorRole: "Respiratory & Allergy",
    isFeatured: false,
    isActive: true,
    publishedAt: new Date("2026-01-10T14:20:00Z"),
    image:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=1200",
    excerpt:
      "Why peripherally selective H1 receptor antagonists like Xonad (Fexofenadine Hydrochloride 120 mg) deliver dependable 24-hour symptom relief in allergic rhinitis without daytime sedation.",
    content: `
      <h2>Avoiding First-Generation Antihistamine Sedation</h2>
      <p>Unlike first-generation antihistamines that cross the blood-brain barrier and cause drowsiness, <strong>Xonad</strong> (Fexofenadine Hydrochloride 120 mg) offers peripherally selective H1 receptor blockade that preserves daytime alertness and productivity.</p>

      <h3>Clinical Highlights:</h3>
      <ul>
        <li><strong>24-Hour Coverage:</strong> Once-daily 120 mg dosing for continuous relief of sneezing, rhinorrhea and itchy/watery eyes.</li>
        <li><strong>Non-Sedating Profile:</strong> Minimal central nervous system penetration for working adults and students.</li>
        <li><strong>Broad Allergic Utility:</strong> Indicated for seasonal allergic rhinitis and chronic idiopathic urticaria.</li>
      </ul>

      <p><em>Marketed and distributed by Sanveex Global Health with Rephco Pharmaceuticals Ltd.</em></p>
    `.trim(),
  },
  {
    slug: "dgda-compliance-supply-chain-accountability",
    title:
      "Quality & Compliance First: Documentation, Traceability and Ethical Promotion at Sanveex",
    category: "Regulatory Affairs",
    type: "PRESS RELEASE",
    readTime: "4 min read",
    authorName: "Regulatory & Quality Directorate",
    authorRole: "Quality & Compliance",
    isFeatured: false,
    isActive: true,
    publishedAt: new Date("2025-12-18T09:45:00Z"),
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1200",
    excerpt:
      "How Sanveex Global Health upholds patient safety through Bangladesh regulatory responsibility, complete product documentation, supply-chain accountability and approved-information promotion.",
    content: `
      <h2>Patient Safety Remains Our Highest Priority</h2>
      <p>Across every therapeutic segment — from our commercial portfolio with <strong>Rephco Pharmaceuticals Ltd.</strong> to our upcoming biological collaboration with <strong>Ichor Biologics</strong> — Sanveex Global Health embeds quality and regulatory compliance into every step of commercial operations.</p>

      <h2>Five Core Compliance Pillars</h2>
      <ul>
        <li><strong>Patient Safety First:</strong> Pharmacovigilance vigilance and rapid escalation of any safety or quality signal.</li>
        <li><strong>Bangladesh Regulatory Responsibility:</strong> Full coordination with Directorate General of Drug Administration (DGDA) requirements.</li>
        <li><strong>Documentation &amp; Traceability:</strong> Auditable batch documentation and controlled storage records.</li>
        <li><strong>Ethical Promotion:</strong> Medical engagement supported strictly by approved product information.</li>
        <li><strong>Supply-Chain Accountability:</strong> End-to-end oversight across hospital, ICU and pharmacy distribution channels.</li>
      </ul>
    `.trim(),
  },
];

const LEGACY_ARTICLE_SLUGS = [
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

  await prisma.article.updateMany({
    where: { slug: { in: LEGACY_ARTICLE_SLUGS } },
    data: { isActive: false, isFeatured: false },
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
