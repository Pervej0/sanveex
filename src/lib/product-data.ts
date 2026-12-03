/**
 * Sanveex Global Health — product catalogue.
 *
 * Single source of truth for:
 *   1. `prisma/seed-products.ts` (writes the catalogue into MongoDB), and
 *   2. the public site fallback (`listProducts` / listing / detail page),
 *      so the website never renders empty if the database is unreachable.
 *
 * Portfolio aligned with the Sanveex Global Health Business Portfolio:
 *   - Current Portfolio (Marketed & distributed with Rephco Pharmaceuticals Ltd.):
 *       • Mont-R (Montelukast Sodium 10 mg) — Respiratory & Allergy
 *       • Xonad (Fexofenadine Hydrochloride 120 mg) — Respiratory & Allergy
 *       • Keor DS (Cefixime Trihydrate 400 mg) — Anti-infective
 *       • Deon D3 (Cholecalciferol 200,000 IU) — Bone Health
 *       • Calci D Plus (Calcium + Vitamin D3 500 mg + 200 IU) — Bone Health
 *   - Biological Collaboration (Ichor Biologics — in preparation):
 *       • HEMALB (Human Albumin 20%) — Biological & Critical Care
 */

export type ProductSpec = { label: string; value: string };
export type ProductLink = { label: string; link: string };

export type SanveexCategory = {
  name: string;
  slug: string;
  description: string;
  order: number;
};

export type SanveexProduct = {
  name: string;
  slug: string;
  brandBangla?: string;
  genericName: string;
  genericBangla?: string;
  strength: string;
  therapeuticClass: string;
  dosageForm: string;
  dosageFormBangla?: string;
  packSize: string;
  packSizeBangla?: string;
  /** Category slug — resolved to a Category document during seeding. */
  category: string;
  /** Short summary used on cards and search results. */
  description: string;
  /** Long-form HTML used on the product detail page. */
  content: string;
  image: string;
  gallery: string[];
  features: string[];
  specifications: ProductSpec[];
  clinical: ProductSpec[];
  links: ProductLink[];
  isActive: boolean;
  isFeatured: boolean;
  order: number;
};

export const categories: SanveexCategory[] = [
  {
    name: "Respiratory & Allergy",
    slug: "respiratory-allergy",
    description:
      "Allergy management and respiratory healthcare formulations for asthma and allergic rhinitis.",
    order: 1,
  },
  {
    name: "Anti-infective",
    slug: "anti-infective",
    description:
      "Quality-assured pharmaceutical solutions for bacterial and infectious conditions.",
    order: 2,
  },
  {
    name: "Bone Health",
    slug: "bone-health",
    description:
      "Calcium and vitamin D3 supplementation supporting musculoskeletal and skeletal integrity.",
    order: 3,
  },
  {
    name: "Biological & Critical Care",
    slug: "biological-critical-care",
    description:
      "Plasma-derived biological medicines and hospital-based critical-care therapeutics.",
    order: 4,
  },
];

export const products: SanveexProduct[] = [
  {
    name: "Mont-R",
    slug: "mont-r",
    genericName: "Montelukast Sodium",
    strength: "10 mg",
    therapeuticClass: "Leukotriene Receptor Antagonist (LTRA)",
    dosageForm: "Film-coated Tablet",
    packSize: "Prescription Pack",
    category: "respiratory-allergy",
    description:
      "Montelukast Sodium 10 mg — a selective leukotriene receptor antagonist for the prophylaxis and chronic management of asthma, exercise-induced bronchoconstriction, and allergic rhinitis.",
    content:
      "<p><strong>Mont-R</strong> contains Montelukast Sodium 10 mg, a selective cysteinyl leukotriene receptor antagonist (CysLT<sub>1</sub>) designed to inhibit leukotriene-mediated bronchoconstriction, airway inflammation and edema.</p>" +
      "<p>Indicated for the prophylaxis and chronic treatment of asthma, prevention of exercise-induced bronchoconstriction, and symptomatic relief of seasonal and perennial allergic rhinitis in appropriate patient populations.</p>" +
      "<p>Marketed and distributed nationwide across Bangladesh by <strong>Sanveex Global Health</strong> in partnership with <strong>Rephco Pharmaceuticals Ltd.</strong> under WHO-GMP quality standards.</p>",
    image: "/products/mont-r.webp",
    gallery: [],
    features: [
      "Selective CysLT1 receptor blockade targeting airway inflammation and bronchospasm",
      "Convenient once-daily dosing schedule supporting patient adherence",
      "Dual utility across chronic asthma maintenance and allergic rhinitis",
      "Marketed & distributed with Rephco Pharmaceuticals Ltd.",
      "Backed by Sanveex batch documentation and pharmacovigilance oversight",
    ],
    specifications: [
      { label: "Brand Name", value: "Mont-R" },
      { label: "Generic Name", value: "Montelukast Sodium" },
      { label: "Strength", value: "10 mg" },
      { label: "Therapeutic Segment", value: "Respiratory & Allergy" },
      { label: "Therapeutic Class", value: "Leukotriene Receptor Antagonist (LTRA)" },
      { label: "Dosage Form", value: "Film-coated Tablet" },
      { label: "Manufacturing Partner", value: "Rephco Pharmaceuticals Ltd." },
      {
        label: "Marketed & Distributed By",
        value: "Sanveex Global Health, Bangladesh",
      },
    ],
    clinical: [
      {
        label: "Composition",
        value:
          "Each film-coated tablet contains Montelukast Sodium equivalent to Montelukast 10 mg.",
      },
      {
        label: "Indications",
        value:
          "Prophylaxis and chronic management of bronchial asthma, prevention of exercise-induced bronchoconstriction (EIB), and relief of seasonal and perennial allergic rhinitis as directed by a registered physician.",
      },
      {
        label: "Dosage & Administration",
        value:
          "Adults and adolescents (15 years and older): One 10 mg tablet once daily in the evening, or as prescribed by a registered physician. Refer to approved prescribing information for full posology.",
      },
      {
        label: "Contraindications & Precautions",
        value:
          "Contraindicated in patients with known hypersensitivity to montelukast or any excipient. Not indicated for the reversal of acute asthma attacks; patients should keep rescue bronchodilator therapy accessible.",
      },
      {
        label: "Storage & Handling",
        value:
          "Store below 30°C in a dry place, protected from light and moisture. Keep all medicines out of the reach of children.",
      },
    ],
    links: [],
    isActive: true,
    isFeatured: true,
    order: 1,
  },

  {
    name: "Xonad",
    slug: "xonad",
    genericName: "Fexofenadine Hydrochloride",
    strength: "120 mg",
    therapeuticClass: "Second-Generation Non-Sedating H1 Antihistamine",
    dosageForm: "Film-coated Tablet",
    packSize: "Prescription Pack",
    category: "respiratory-allergy",
    description:
      "Fexofenadine Hydrochloride 120 mg — a fast-acting, once-daily non-sedating H1 antihistamine for 24-hour relief of seasonal allergic rhinitis and chronic idiopathic urticaria.",
    content:
      "<p><strong>Xonad</strong> delivers Fexofenadine Hydrochloride 120 mg, a peripherally selective second-generation histamine H<sub>1</sub>-receptor antagonist engineered to relieve allergic symptoms without causing daytime drowsiness.</p>" +
      "<p>Indicated for the relief of sneezing, rhinorrhea, itchy/watery eyes, and nasal or throat pruritus associated with seasonal allergic rhinitis, as well as uncomplicated skin manifestations of chronic idiopathic urticaria.</p>" +
      "<p>Marketed and distributed across Bangladesh by <strong>Sanveex Global Health</strong> in partnership with <strong>Rephco Pharmaceuticals Ltd.</strong></p>",
    image: "/products/xonad.webp",
    gallery: [],
    features: [
      "Non-sedating second-generation profile preserving daytime alertness",
      "24-hour symptom coverage with convenient once-daily 120 mg dosing",
      "Rapid relief from sneezing, rhinorrhea, ocular itching and hives",
      "Marketed & distributed with Rephco Pharmaceuticals Ltd.",
      "Quality-assured supply with documented distribution traceability",
    ],
    specifications: [
      { label: "Brand Name", value: "Xonad" },
      { label: "Generic Name", value: "Fexofenadine Hydrochloride" },
      { label: "Strength", value: "120 mg" },
      { label: "Therapeutic Segment", value: "Respiratory & Allergy" },
      {
        label: "Therapeutic Class",
        value: "Second-Generation Non-Sedating H1 Antihistamine",
      },
      { label: "Dosage Form", value: "Film-coated Tablet" },
      { label: "Manufacturing Partner", value: "Rephco Pharmaceuticals Ltd." },
      {
        label: "Marketed & Distributed By",
        value: "Sanveex Global Health, Bangladesh",
      },
    ],
    clinical: [
      {
        label: "Composition",
        value:
          "Each film-coated tablet contains Fexofenadine Hydrochloride 120 mg.",
      },
      {
        label: "Indications",
        value:
          "Symptomatic relief of seasonal allergic rhinitis and chronic idiopathic urticaria in adults and adolescents aged 12 years and older.",
      },
      {
        label: "Dosage & Administration",
        value:
          "Adults and adolescents (12 years and older): One 120 mg tablet once daily with water, or as directed by a registered physician. Avoid concurrent administration with fruit juices or aluminium/magnesium antacids.",
      },
      {
        label: "Contraindications & Precautions",
        value:
          "Contraindicated in patients with hypersensitivity to fexofenadine or any tablet excipient. Exercise clinical judgement in patients with impaired renal function.",
      },
      {
        label: "Storage & Handling",
        value:
          "Store below 30°C in a dry place, protected from light. Keep out of the reach of children.",
      },
    ],
    links: [],
    isActive: true,
    isFeatured: true,
    order: 2,
  },

  {
    name: "Keor DS",
    slug: "keor-ds",
    genericName: "Cefixime Trihydrate",
    strength: "400 mg",
    therapeuticClass: "Third-Generation Oral Cephalosporin",
    dosageForm: "Oral Solid Dosage",
    packSize: "Prescription Pack",
    category: "anti-infective",
    description:
      "Cefixime Trihydrate 400 mg — a broad-spectrum, third-generation oral cephalosporin antibiotic for respiratory tract, urinary tract and susceptible bacterial infections.",
    content:
      "<p><strong>Keor DS</strong> contains Cefixime Trihydrate 400 mg, an orally active third-generation cephalosporin with broad bactericidal activity against a wide range of Gram-positive and Gram-negative pathogens, supported by strong beta-lactamase stability.</p>" +
      "<p>Indicated in susceptible bacterial infections including upper and lower respiratory tract infections, acute otitis media, uncomplicated urinary tract infections, and enteric fever as determined by a registered physician.</p>" +
      "<p>Marketed and distributed across Bangladesh by <strong>Sanveex Global Health</strong> in partnership with <strong>Rephco Pharmaceuticals Ltd.</strong></p>",
    image: "/products/keor-ds.webp",
    gallery: [],
    features: [
      "Broad-spectrum third-generation oral cephalosporin with high beta-lactamase stability",
      "Convenient 400 mg double-strength dosing option for adult regimens",
      "Reliable tissue penetration across respiratory and urinary tracts",
      "Marketed & distributed with Rephco Pharmaceuticals Ltd.",
      "Promoted ethically strictly in accordance with approved prescribing information",
    ],
    specifications: [
      { label: "Brand Name", value: "Keor DS" },
      { label: "Generic Name", value: "Cefixime Trihydrate" },
      { label: "Strength", value: "400 mg" },
      { label: "Therapeutic Segment", value: "Anti-infective" },
      { label: "Therapeutic Class", value: "Third-Generation Cephalosporin" },
      { label: "Dosage Form", value: "Oral Solid Dosage" },
      { label: "Manufacturing Partner", value: "Rephco Pharmaceuticals Ltd." },
      {
        label: "Marketed & Distributed By",
        value: "Sanveex Global Health, Bangladesh",
      },
    ],
    clinical: [
      {
        label: "Composition",
        value: "Each unit contains Cefixime Trihydrate equivalent to Cefixime 400 mg.",
      },
      {
        label: "Indications",
        value:
          "Treatment of infections caused by cefixime-susceptible organisms including pharyngitis, tonsillitis, acute bronchitis, acute exacerbations of chronic bronchitis, uncomplicated urinary tract infections, and other approved bacterial indications.",
      },
      {
        label: "Dosage & Administration",
        value:
          "Adults: Typically 400 mg daily as a single dose or in divided doses as prescribed by a registered physician. Complete the full prescribed course to prevent antimicrobial resistance.",
      },
      {
        label: "Contraindications & Precautions",
        value:
          "Contraindicated in patients with known allergy to cephalosporin antibiotics. Use with caution in penicillin-sensitive patients and in severe renal impairment where dose adjustment is required.",
      },
      {
        label: "Storage & Handling",
        value:
          "Store in a cool, dry place below 30°C, protected from light and moisture. Keep out of the reach of children.",
      },
    ],
    links: [],
    isActive: true,
    isFeatured: true,
    order: 3,
  },

  {
    name: "Deon D3",
    slug: "deon-d3",
    genericName: "Cholecalciferol",
    strength: "200,000 IU",
    therapeuticClass: "High-Potency Vitamin D3 Supplement",
    dosageForm: "High-Potency Supplement",
    packSize: "Prescription Pack",
    category: "bone-health",
    description:
      "Cholecalciferol 200,000 IU — a high-potency vitamin D3 formulation designed for the correction and prevention of vitamin D deficiency and support of optimal bone mineral density.",
    content:
      "<p><strong>Deon D3</strong> provides Cholecalciferol (Vitamin D<sub>3</sub>) 200,000 IU, supporting rapid restoration of serum 25-hydroxyvitamin D levels in patients presenting with clinically significant vitamin D deficiency.</p>" +
      "<p>Adequate vitamin D<sub>3</sub> is critical for intestinal calcium and phosphorus absorption, bone mineralisation, musculoskeletal strength, and endocrine balance in adults and elderly populations.</p>" +
      "<p>Marketed and distributed across Bangladesh by <strong>Sanveex Global Health</strong> in partnership with <strong>Rephco Pharmaceuticals Ltd.</strong></p>",
    image: "/products/deon-d3.webp",
    gallery: [],
    features: [
      "High-potency Cholecalciferol 200,000 IU for targeted deficiency correction",
      "Supports calcium homeostasis and skeletal mineralisation",
      "Convenient intermittent physician-guided dosing improving compliance",
      "Marketed & distributed with Rephco Pharmaceuticals Ltd.",
      "Quality-assured formulation with batch-level traceability",
    ],
    specifications: [
      { label: "Brand Name", value: "Deon D3" },
      { label: "Generic Name", value: "Cholecalciferol (Vitamin D3)" },
      { label: "Strength", value: "200,000 IU" },
      { label: "Therapeutic Segment", value: "Bone Health" },
      { label: "Therapeutic Class", value: "Vitamin D3 Supplement" },
      { label: "Dosage Form", value: "High-Potency Supplement" },
      { label: "Manufacturing Partner", value: "Rephco Pharmaceuticals Ltd." },
      {
        label: "Marketed & Distributed By",
        value: "Sanveex Global Health, Bangladesh",
      },
    ],
    clinical: [
      {
        label: "Composition",
        value: "Contains Cholecalciferol (Vitamin D3) 200,000 IU.",
      },
      {
        label: "Indications",
        value:
          "Treatment and prevention of clinically confirmed vitamin D deficiency, osteomalacia, and as adjunctive therapy in osteoporosis under physician supervision.",
      },
      {
        label: "Dosage & Administration",
        value:
          "To be administered strictly in accordance with a registered physician's prescription and serum 25(OH)D assessment.",
      },
      {
        label: "Contraindications & Precautions",
        value:
          "Contraindicated in hypercalcaemia, hypervitaminosis D, nephrolithiasis, or hypersensitivity to cholecalciferol. Monitor serum calcium and renal function during high-dose therapy.",
      },
      {
        label: "Storage & Handling",
        value:
          "Store below 30°C away from direct light and moisture. Keep all medicines out of the reach of children.",
      },
    ],
    links: [],
    isActive: true,
    isFeatured: true,
    order: 4,
  },

  {
    name: "Calci D Plus",
    slug: "calci-d-plus",
    genericName: "Calcium + Vitamin D3",
    strength: "500 mg + 200 IU",
    therapeuticClass: "Calcium & Vitamin D3 Supplement",
    dosageForm: "Film-coated Tablet",
    packSize: "Prescription Pack",
    category: "bone-health",
    description:
      "Calcium 500 mg + Vitamin D3 200 IU — a synergistic bone-mineral formulation for the prevention and management of osteoporosis, osteomalacia, calcium deficiency, and increased skeletal demand.",
    content:
      "<p><strong>Calci D Plus</strong> combines elemental Calcium 500 mg with Cholecalciferol (Vitamin D<sub>3</sub>) 200 IU in a balanced oral formulation engineered to promote optimal intestinal calcium uptake and bone matrix mineralisation.</p>" +
      "<p>Indicated for the prevention and treatment of osteoporosis, osteomalacia, rickets, hypocalcaemia, and heightened calcium needs during rapid adolescent growth, pregnancy, lactation, and post-menopausal bone preservation.</p>" +
      "<p>Marketed and distributed across Bangladesh by <strong>Sanveex Global Health</strong> in partnership with <strong>Rephco Pharmaceuticals Ltd.</strong></p>",
    image: "/products/calci-d-plus.webp",
    gallery: [],
    features: [
      "Synergistic 500 mg elemental calcium with 200 IU bioavailable Vitamin D3",
      "Supports prevention and management of osteoporosis and osteomalacia",
      "Addresses increased mineral demands during pregnancy, lactation and ageing",
      "Marketed & distributed with Rephco Pharmaceuticals Ltd.",
      "Quality-assured manufacturing with documented batch release",
    ],
    specifications: [
      { label: "Brand Name", value: "Calci D Plus" },
      { label: "Generic Name", value: "Calcium + Vitamin D3" },
      { label: "Strength", value: "500 mg + 200 IU" },
      { label: "Therapeutic Segment", value: "Bone Health" },
      {
        label: "Therapeutic Class",
        value: "Calcium & Vitamin D3 Supplement",
      },
      { label: "Dosage Form", value: "Film-coated Tablet" },
      { label: "Manufacturing Partner", value: "Rephco Pharmaceuticals Ltd." },
      {
        label: "Marketed & Distributed By",
        value: "Sanveex Global Health, Bangladesh",
      },
    ],
    clinical: [
      {
        label: "Composition",
        value:
          "Each tablet provides 500 mg elemental Calcium combined with 200 IU Vitamin D3 (Cholecalciferol).",
      },
      {
        label: "Indications",
        value:
          "Prevention and treatment of osteoporosis, osteomalacia, rickets, dietary calcium deficiency, and increased calcium demand during pregnancy, lactation, and rapid growth.",
      },
      {
        label: "Dosage & Administration",
        value:
          "1 tablet once or twice daily with meals, or as directed by a registered physician.",
      },
      {
        label: "Contraindications & Precautions",
        value:
          "Contraindicated in hypercalcaemia, hypercalciuria, severe renal impairment, and calcium nephrolithiasis. Space administration by at least 2 hours from tetracycline or fluoroquinolone antibiotics.",
      },
      {
        label: "Storage & Handling",
        value:
          "Store below 30°C in a dry place, protected from direct light. Keep out of the reach of children.",
      },
    ],
    links: [],
    isActive: true,
    isFeatured: true,
    order: 5,
  },

  {
    name: "HEMALB",
    slug: "hemalb",
    genericName: "Human Albumin 20%",
    strength: "20% Solution",
    therapeuticClass: "Plasma-Derived Biological Medicine · Critical Care",
    dosageForm: "Intravenous Solution",
    packSize: "Hospital & ICU Supply (In Preparation)",
    category: "biological-critical-care",
    description:
      "Human Albumin 20% (HEMALB) — a plasma-derived biological medicine for selected critical-care, ICU and hospital settings, developed under the Ichor Biologics collaboration.",
    content:
      "<p><strong>HEMALB (Human Albumin 20%)</strong> is a plasma-derived biological medicine used in selected critical-care and hospital settings where restoration and maintenance of circulating blood volume and oncotic pressure are clinically indicated.</p>" +
      "<p>Sanveex Global Health is advancing a strategic collaboration with <strong>Ichor Biologics</strong> to expand reliable institutional access to quality-assured Human Albumin across hospitals, ICU departments, and specialist care centres in Bangladesh.</p>" +
      "<p><em>Collaboration status: Documentation, regulatory formalities, cold-chain standards, and institutional engagement are in preparation. Full commercial availability is subject to completion of all applicable regulatory requirements.</em></p>",
    image: "/products/hemalb.webp",
    gallery: [],
    features: [
      "Plasma-derived Human Albumin 20% for hospital and ICU critical-care settings",
      "Strategic biological collaboration with Ichor Biologics (in preparation)",
      "Dedicated institutional engagement with hospitals, ICUs and relevant specialists",
      "Strict supply-chain integrity covering documentation, storage and traceability",
      "Aligned with Bangladesh regulatory requirements and patient safety standards",
    ],
    specifications: [
      { label: "Brand Name", value: "HEMALB" },
      { label: "Generic Name", value: "Human Albumin 20%" },
      { label: "Strength", value: "20% Solution" },
      { label: "Therapeutic Segment", value: "Biological Products & Critical Care" },
      { label: "Therapeutic Class", value: "Plasma-Derived Biological Medicine" },
      { label: "Collaboration Partner", value: "Ichor Biologics" },
      {
        label: "Availability Status",
        value: "Collaboration in preparation (subject to regulatory formalities)",
      },
      {
        label: "Commercial & Institutional Partner",
        value: "Sanveex Global Health, Bangladesh",
      },
    ],
    clinical: [
      {
        label: "Product Overview",
        value:
          "Human Albumin 20% is a plasma-derived biological medicine intended for specialist hospital and intensive-care administration under strict medical supervision.",
      },
      {
        label: "Institutional Focus",
        value:
          "Focused on hospital-based critical-care settings, ICU departments, hepatology, surgical, and specialist clinical pathways requiring quality-assured Human Albumin.",
      },
      {
        label: "Supply-Chain Integrity",
        value:
          "Supported by end-to-end documentation, controlled storage, batch traceability, and institutional distribution standards.",
      },
      {
        label: "Regulatory Notice",
        value:
          "Documentation and administrative formalities for the Ichor Biologics / HEMALB collaboration are in progress. Full-scale commercial activities remain subject to completed regulatory requirements.",
      },
    ],
    links: [],
    isActive: true,
    isFeatured: true,
    order: 6,
  },
];

export const productsBySlug = Object.fromEntries(
  products.map((p) => [p.slug, p]),
) as Record<string, SanveexProduct>;
