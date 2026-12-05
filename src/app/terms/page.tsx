import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Hammer, Layers, AlertCircle } from "lucide-react";
import { companyInfo } from "@/data/companyData";

export const metadata = {
  title: "Civil Contract Terms & Warranty Conditions | Elite Homes",
  description: "Standard turnkey civil contracting terms, 10-Year Structural Guarantee conditions, milestone billing protocols, and material testing policies.",
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 pt-28 sm:pt-32 pb-8 sm:pb-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-black mb-4 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Construction Service Terms
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            {companyInfo.name} &bull; {companyInfo.tagline}
          </p>
        </div>
      </section>

      {/* Terms Body */}
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-xs sm:text-sm text-slate-700 space-y-8 leading-relaxed">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-950 mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-neutral-950" />
              1. Project Scope &amp; Quotations
            </h2>
            <p>
              All online estimates provided on our website are indicative prices, subject to final site inspection, measurements, and a formal written quotation agreed upon prior to construction.
            </p>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-950 mb-2 flex items-center gap-2">
              <Hammer className="w-4 h-4 text-neutral-950" />
              2. Stage-Wise Execution &amp; Communication
            </h2>
            <p>
              Construction work is executed in clear, planned stages—from site visit and foundation work through masonry, electrical, plumbing, finishing, and final inspection—with transparent communication throughout.
            </p>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-950 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-neutral-950" />
              3. Materials &amp; Workmanship
            </h2>
            <p>
              Elite Home focuses on reliable construction materials and supervised workmanship tailored to the customer&apos;s agreed specifications and budget.
            </p>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-950 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-neutral-950" />
              4. Customizations &amp; Updates
            </h2>
            <p>
              Any requested changes to layouts, finishes, or scope during construction are discussed and documented transparently before execution.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <h3 className="font-bold text-slate-900 text-sm">General &amp; Quotation Enquiries</h3>
            <p className="text-xs text-slate-600">
              For clarifications or quotation discussions, please write to{" "}
              <a href={`mailto:${companyInfo.contact.email}`} className="text-neutral-950 font-semibold underline hover:text-black">
                {companyInfo.contact.email}
              </a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
