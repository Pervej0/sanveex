/**
 * Home-page defaults.
 *
 * The hero slider is database-driven, but the home page is the first thing a
 * visitor (or a search engine) sees — it must never render an empty banner.
 * These three slides are used whenever no active slides exist yet.
 */

export type DefaultSlide = {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  backgroundImage: string;
};

export const defaultSlides: DefaultSlide[] = [
  {
    id: "default-1",
    subtitle: "Connecting People with Science",
    title: "Quality-assured medicines for a healthier Bangladesh",
    description:
      "Sanveex Global Health is a partnership-driven pharmaceutical marketing and distribution company delivering WHO-GMP quality formulations with Rephco Pharmaceuticals Ltd. across hospitals, pharmacies and healthcare institutions.",
    buttonText: "Explore our portfolio",
    buttonLink: "/products",
    secondaryButtonText: "About Sanveex",
    secondaryButtonLink: "/about/overview",
    backgroundImage: "/hero1.jpeg",
  },
  {
    id: "default-2",
    subtitle: "Biologics & Critical Care · Ichor Biologics Collaboration",
    title: "Expanding access to specialty & plasma-derived therapeutics",
    description:
      "Extending beyond conventional pharmaceuticals into hospital and ICU care — preparing institutional pathways for Human Albumin 20% (HEMALB) alongside our Respiratory, Anti-infective and Bone Health portfolio.",
    buttonText: "View products",
    buttonLink: "/products",
    secondaryButtonText: "Medical information",
    secondaryButtonLink: "/products/medical-info",
    backgroundImage: "/hero2.jpeg",
  },
  {
    id: "default-3",
    subtitle: "Quality & Compliance",
    title: "Patient safety remains our highest priority",
    description:
      "Guided by Bangladesh regulatory responsibility, complete documentation, supply-chain traceability and ethical promotion supported strictly by approved product information.",
    buttonText: "Our quality standards",
    buttonLink: "/products/quality",
    secondaryButtonText: "Partner with us",
    secondaryButtonLink: "/contact",
    backgroundImage: "/about.jpeg",
  },
];

/** Question/answer set shown when the FAQ collection is empty. */
export const defaultFaqs = [
  {
    id: "default-faq-1",
    question: "Where can I obtain Sanveex Global Health products?",
    answer:
      "Sanveex products — marketed and distributed in partnership with Rephco Pharmaceuticals Ltd. — are supplied through licensed pharmacies, hospitals and healthcare institutions across Bangladesh. Contact our commercial team if you need assistance locating a distributor in your area.",
  },
  {
    id: "default-faq-2",
    question: "Which therapeutic segments does Sanveex serve?",
    answer:
      "Our portfolio and strategic pipeline span six scientific fields: Respiratory & Allergy (Mont-R, Xonad), Anti-infective (Keor DS), Bone Health (Deon D3, Calci D Plus), Specialty Medicines, Biological Products and Critical Care (including HEMALB Human Albumin 20% in collaboration with Ichor Biologics).",
  },
  {
    id: "default-faq-3",
    question: "How do I report a side effect or quality complaint?",
    answer:
      "Patient safety remains our highest priority. Contact our pharmacovigilance team at info@sanveex.com with the product name, batch number and event details. We acknowledge reports within one business day and comply fully with DGDA reporting requirements.",
  },
  {
    id: "default-faq-4",
    question:
      "How can an international manufacturer or local distributor partner with Sanveex?",
    answer:
      "We bridge reputable local and international manufacturers with Bangladesh's healthcare sector through medical marketing, regulatory coordination, distribution management and account management. Reach out to masnad.ali@sanveex.com or use our contact form to discuss partnership opportunities.",
  },
];

export const defaultFaqSection = {
  title: "Questions from healthcare professionals & partners",
  description:
    "Answers to the questions we receive most often from clinicians, hospitals, pharmacists and pharmaceutical partners about our portfolio, quality systems and collaboration channels.",
  buttonText: "Still have a question? Contact our team",
  buttonLink: "/contact",
};
