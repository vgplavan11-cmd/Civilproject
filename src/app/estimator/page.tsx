import React from "react";
import Link from "next/link";
import { ArrowRight, Ruler } from "lucide-react";
import CostEstimator from "@/components/CostEstimator";
import CivilInvestmentStackingCards from "@/components/CivilInvestmentStackingCards";
import { companyInfo } from "@/data/companyData";

export const metadata = {
  title: "Online Quotation & Cost Calculator | Elite Home",
  description:
    "Calculate indicative construction estimates and request a tailored quotation from Elite Home based on your plot area, building type, floors, and requirements.",
};

export default function EstimatorPage() {
  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      {/* 1. Interactive Cost Calculator - Viewport Fitted */}
      <section className="bg-[#f7f6f3] border-b border-neutral-200 pt-28 sm:pt-32 pb-14 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-950 text-white text-[11px] font-semibold tracking-wide uppercase mb-3 shadow-xs">
              <Ruler className="w-3.5 h-3.5 text-amber-400" />
              <span>Free Quotation &amp; Cost Estimate</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-light text-neutral-950 tracking-tight leading-[1.1]">
              Online Quotation &amp; <span className="font-editorial italic font-semibold text-[#9e7339]">Cost Calculator</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-normal">
              Plan your residential or commercial build with transparent pricing. Estimates shown are indicative prices, subject to final site inspection and quotation.
            </p>
          </div>

          <CostEstimator />
        </div>
      </section>

      {/* 2. Construction Cost Stages */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Stage-Wise Construction Planning
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Every project executed by Elite Home follows proper planning, reliable materials, and transparent communication across every stage.
            </p>
          </div>

          <CivilInvestmentStackingCards />
        </div>
      </section>

      {/* 3. Site Visit & Quotation CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="p-8 sm:p-12 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50">
            <Ruler className="w-10 h-10 text-neutral-950 mx-auto mb-3" />
            <h3 className="text-2xl font-black text-slate-950">
              Ready for a Site Visit &amp; Detailed Quotation?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl mx-auto leading-relaxed">
              Our team will visit your plot, understand your exact construction requirements and budget, and provide a clear, transparent quotation.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold px-6 py-3 rounded-lg shadow-sm"
              >
                <span>Schedule a Site Visit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={`tel:${companyInfo.contact.phone.replace(/[^0-9+]/g, "")}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-neutral-950 border border-slate-300 text-xs font-bold px-6 py-3 rounded-lg"
              >
                <span>Call {companyInfo.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
