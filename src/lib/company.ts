/**
 * Canonical corporate details for Sanveex Global Health.
 *
 * Kept in one place so the header, footer, product pages, seed scripts and
 * structured data (SEO) always agree. Aligned with the Sanveex Global Health
 * Business Portfolio.
 */

export const company = {
  legalName: "Sanveex Global Health",
  shortName: "Sanveex",
  tagline: "Connecting People with Science.",
  motto: "Building Partnerships. Expanding Access. Advancing Healthcare.",
  secondaryMotto: "Building Relationships. Creating Opportunities.",
  safetyPledge: "Patient safety remains our highest priority.",
  establishedNote: "Pharmaceutical Marketing & Distribution",
  summary:
    "An emerging, partnership-driven pharmaceutical marketing and distribution company based in Bangladesh, focused on improving access to quality-assured medicines and healthcare solutions across pharmaceutical, specialty medicine, biological and critical-care segments.",

  /** Corporate and Registered offices in Dhaka, Bangladesh. */
  address: {
    corporateTitle: "Corporate Office",
    corporateLine: "Matrichhaya, 24 Tejkunipara, Farmgate, Dhaka-1215, Bangladesh",
    registeredTitle: "Registered Office",
    line1: "3/8, 4th Floor, Pirerbag, 60 Feet Road, Mirpur",
    line2: "Dhaka-1216",
    country: "Bangladesh",
    full: "3/8, 4th Floor, Pirerbag, 60 Feet Road, Mirpur, Dhaka-1216, Bangladesh",
  },

  contact: {
    phone: "+880 1996 716929",
    phoneHref: "+8801996716929",
    email: "info@sanveex.com",
    businessEmail: "masnad.ali@sanveex.com",
    supportEmail: "info@sanveex.com",
    website: "www.sanveex.com",
    hours: "Sun – Thu, 9:00 AM – 6:00 PM (BST)",
  },

  /** Primary contract manufacturing & commercial portfolio partner. */
  manufacturer: {
    name: "Rephco Pharmaceuticals Ltd.",
    address: "Bangladesh",
    licence: "WHO-GMP & DGDA Authorised",
  },

  /** Strategic partner ecosystem. */
  partners: {
    manufacturing: {
      name: "Rephco Pharmaceuticals Ltd.",
      role: "Marketing & distribution portfolio manufacturing partner",
    },
    biologics: {
      name: "Ichor Biologics",
      product: "Human Albumin 20% (HEMALB)",
      role: "Plasma-derived biological medicine collaboration (in preparation)",
    },
  },

  regulatory: {
    mfgLicence: "WHO-GMP & DGDA Authorised",
    authority: "Directorate General of Drug Administration (DGDA), Bangladesh",
    qualityStandard: "WHO-GMP compliant manufacturing",
  },

  foundingPrinciples: [
    {
      title: "Quality-driven",
      description: "Safe, effective, quality-assured products.",
    },
    {
      title: "Strong partnerships",
      description:
        "Enduring alliances with manufacturers and healthcare stakeholders.",
    },
    {
      title: "Sustainable development",
      description: "Long-term, ethical commercial growth.",
    },
  ],

  milestones: [
    {
      step: "01",
      title: "Business Establishment",
      description: "Corporate foundation and operational framework.",
    },
    {
      step: "02",
      title: "Market Development",
      description:
        "Relationships with physicians, specialists and healthcare institutions.",
    },
    {
      step: "03",
      title: "Portfolio Development",
      description: "Expansion across selected therapeutic segments.",
    },
    {
      step: "04",
      title: "Strategic Partnerships",
      description:
        "Relationships with pharmaceutical manufacturers and biological product suppliers.",
    },
    {
      step: "05",
      title: "Business Expansion",
      description:
        "Preparing for sustainable growth through diversified products and distribution opportunities.",
    },
  ],

  offerings: [
    {
      title: "Pharmaceutical Marketing",
      description:
        "Brand development through structured marketing, medical engagement and promotion.",
    },
    {
      title: "Biological & Specialty Medicines",
      description:
        "Access to specialized products, biological medicines and critical-care therapeutics.",
    },
    {
      title: "Distribution & Commercial Operations",
      description:
        "Reliable channels to hospitals, pharmacies and healthcare institutions.",
    },
    {
      title: "International Business Development",
      description:
        "Manufacturer relationships for sourcing, distribution and long-term opportunities.",
    },
  ],

  whyPartner: [
    {
      title: "Business Development",
      description: "Identify opportunities and build sustainable partnerships.",
    },
    {
      title: "Medical Marketing",
      description:
        "Structured promotion and professional healthcare engagement.",
    },
    {
      title: "Market Intelligence",
      description: "Monitor developments, competition and opportunities.",
    },
    {
      title: "Regulatory Coordination",
      description: "Product documentation and Bangladesh requirements.",
    },
    {
      title: "Distribution Management",
      description: "Availability through appropriate commercial channels.",
    },
    {
      title: "Account Management",
      description:
        "Partner communication, performance monitoring and growth.",
    },
  ],

  therapeuticSegments: [
    {
      name: "Respiratory & Allergy",
      description: "Allergy management and respiratory healthcare.",
    },
    {
      name: "Anti-infective",
      description: "Pharmaceutical solutions for infectious conditions.",
    },
    {
      name: "Bone Health",
      description: "Calcium and vitamin D supplementation.",
    },
    {
      name: "Specialty Medicines",
      description: "Specialized therapeutic products.",
    },
    {
      name: "Biological Products",
      description: "Plasma-derived biological medicines.",
    },
    {
      name: "Critical Care",
      description: "Hospital-based and critical-care therapeutics.",
    },
  ],

  pipeline: [
    {
      brand: "Synaprox Plus",
      composition: "Naproxen + Esomeprazole",
      strengths: ["375 mg", "500 mg"],
      status: "Upcoming",
      segment: "Specialty Medicines",
    },
    {
      brand: "Imped Plus",
      composition: "Subject to composition verification",
      strengths: ["Under verification"],
      status: "Upcoming",
      segment: "Specialty Medicines",
    },
  ],

  biologicsCollaboration: {
    brand: "HEMALB",
    genericName: "Human Albumin 20%",
    partner: "Ichor Biologics",
    summary:
      "A plasma-derived biological medicine used in selected critical-care and hospital settings.",
    pillars: [
      {
        title: "Product availability",
        description: "Access to quality-assured Human Albumin.",
      },
      {
        title: "Institutional engagement",
        description: "Hospitals, ICU departments and relevant specialists.",
      },
      {
        title: "Market development",
        description: "Awareness and institutional distribution opportunities.",
      },
      {
        title: "Supply-chain integrity",
        description:
          "Documentation, storage, traceability and distribution standards.",
      },
    ],
  },

  stats: [
    { value: "WHO-GMP", label: "Quality-Driven Manufacturing" },
    { value: "DGDA", label: "Regulatory Compliance" },
    { value: "6", label: "Therapeutic Segments" },
    { value: "100%", label: "Batch Traceability" },
  ],
} as const;

export const legalDisclaimer =
  "This information is intended for healthcare professionals and is not a substitute for professional medical advice. Always prescribe, dispense and use medicines in accordance with the prescribing information approved by the Directorate General of Drug Administration (DGDA).";

export const productDisclaimer =
  "Prescription-only medicine. To be used strictly as directed by a registered physician. Keep all medicines out of the reach of children. Store in a cool, dry place away from direct light.";

export const pipelineDisclaimer =
  "Product introduction is subject to composition verification, applicable regulatory requirements, and commercial arrangements.";
