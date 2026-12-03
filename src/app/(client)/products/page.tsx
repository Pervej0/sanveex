import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  FileCheck2,
  FlaskConical,
  Truck,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";
import ProductListing from "@/components/products/ProductListing";
import { company, pipelineDisclaimer } from "@/lib/company";

export const metadata: Metadata = {
  title: "Pharmaceutical Products & Portfolio",
  description:
    "Explore Sanveex Global Health's portfolio of quality-assured medicines marketed with Rephco Pharmaceuticals Ltd. across Respiratory & Allergy, Anti-infective and Bone Health, plus our Ichor Biologics collaboration and upcoming pipeline.",
};

const trustPillars = [
  {
    icon: ShieldCheck,
    title: "Manufacturing Partner",
    desc: "Marketed & distributed with Rephco Pharmaceuticals Ltd.",
  },
  {
    icon: FlaskConical,
    title: "Biologics & Critical Care",
    desc: "Ichor Biologics collaboration (HEMALB)",
  },
  {
    icon: FileCheck2,
    title: "Quality & Compliance",
    desc: "Patient safety & DGDA regulatory alignment",
  },
  {
    icon: Truck,
    title: "Supply-Chain Integrity",
    desc: "Documentation, storage & batch traceability",
  },
];

export default function ProductsPage() {
  const { biologicsCollaboration, pipeline, therapeuticSegments } = company;

  return (
    <div className="bg-background">
      {/* ================= Hero / Banner ================= */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 py-16 text-white lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(86,174,184,0.18),rgba(255,255,255,0))]" />
        <div className="container-x relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumbs"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-navy-200"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-navy-400" />
            <span className="text-brand-teal-300">Products &amp; Portfolio</span>
          </nav>

          <div className="max-w-3xl">
            <span className="eyebrow mb-4 text-xs text-brand-teal-300">
              Current Product Portfolio · Bangladesh
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Quality-Assured Pharmaceutical &amp; Biological Portfolio
            </h1>
            <p className="mt-5 text-base leading-relaxed text-navy-100 sm:text-lg">
              Sanveex Global Health markets and distributes quality-assured medicines with{" "}
              <strong className="font-semibold text-white">
                {company.manufacturer.name}
              </strong>{" "}
              across Respiratory &amp; Allergy, Anti-infective and Bone Health, while expanding
              into specialty medicines, plasma-derived biologics and critical-care therapeutics.
            </p>
          </div>

          {/* Quick trust strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            {trustPillars.map((pillar) => (
              <div key={pillar.title} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-teal-300 backdrop-blur">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">{pillar.title}</h2>
                  <p className="mt-0.5 text-xs text-navy-200">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Product Catalogue ================= */}
      <section className="py-12 lg:py-20">
        <div className="container-x">
          <ProductListing />
        </div>
      </section>

      {/* ================= Biologics Collaboration Spotlight (HEMALB) ================= */}
      <section className="border-t border-border bg-navy-950 py-14 text-white lg:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="eyebrow text-brand-teal-300">
                {biologicsCollaboration.partner} Collaboration
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {biologicsCollaboration.genericName} ·{" "}
                <span className="text-brand-teal-300">
                  {biologicsCollaboration.brand}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {biologicsCollaboration.summary} Sanveex Global Health is preparing
                institutional pathways across hospitals, ICU departments and specialist
                care centres in Bangladesh.
              </p>
              <div className="mt-6">
                <Link
                  href="/products/hemalb"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-teal-400 px-6 text-sm font-bold text-navy-950 transition-colors hover:bg-brand-teal-300"
                >
                  <span>View HEMALB Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {biologicsCollaboration.pillars.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2 text-brand-teal-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= Pipeline & Therapeutic Segments ================= */}
      <section className="border-t border-border bg-white py-14 lg:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Upcoming Pipeline */}
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-teal-600">
                Pipeline · Upcoming Products
              </span>
              <h2 className="mt-3 text-2xl font-bold text-navy-800 sm:text-3xl">
                Planned Portfolio Expansion
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Proposed product introductions remain subject to composition verification,
                applicable Bangladesh regulatory requirements, and commercial arrangements.
              </p>

              <div className="mt-6 space-y-3">
                {pipeline.map((item) => (
                  <div
                    key={item.brand}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-slate-50/70 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-navy-900">
                          {item.brand}
                        </h3>
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                          <Clock className="h-3 w-3" />
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-brand-teal-700">
                        {item.composition}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.strengths.map((str) => (
                        <span
                          key={str}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-navy-800"
                        >
                          {str}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {pipelineDisclaimer}
              </p>
            </div>

            {/* Scientific Fields & Therapeutic Segments */}
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-teal-600">
                Scientific Fields
              </span>
              <h2 className="mt-3 text-2xl font-bold text-navy-800 sm:text-3xl">
                Six Focus Therapeutic Segments
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Building a diversified portfolio spanning everyday clinical practice,
                specialty therapeutics and hospital critical care.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {therapeuticSegments.map((seg, idx) => (
                  <div
                    key={seg.name}
                    className="rounded-xl border border-border bg-white p-4 transition-colors hover:border-brand-teal-400"
                  >
                    <span className="text-[10px] font-bold tracking-[0.14em] text-brand-teal-600">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-navy-900">
                      {seg.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {seg.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Regulatory & Contact CTA ================= */}
      <section className="border-t border-border bg-navy-50/60 py-12 lg:py-16">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-navy-200/80 bg-white p-8 shadow-sm md:flex-row md:items-center lg:p-10">
            <div className="max-w-2xl">
              <span className="eyebrow mb-2 text-brand-teal-600">
                Medical &amp; Commercial Inquiries
              </span>
              <h2 className="text-2xl font-bold text-navy-800 sm:text-3xl">
                Need prescribing info or distribution partnership?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Our medical affairs and business development teams provide product
                documentation, institutional supply details and partnership support.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-700"
              >
                Inquire with Commercial Team
              </Link>
              <a
                href={`mailto:${company.contact.businessEmail}`}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-5 text-sm font-semibold text-navy-800 transition-colors hover:border-navy-200"
              >
                {company.contact.businessEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
