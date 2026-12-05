"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Calculator,
  ChevronDown,
  Phone,
  Star,
  MapPin,
  ExternalLink,
  Award,
  Ruler,
} from "lucide-react";
import { civilServices } from "@/data/servicesData";
import { companyInfo } from "@/data/companyData";
import JournalSpreadCarousel from "@/components/ui/journal-spread-carousel";
import { CIVIL_JOURNAL_SPREADS } from "@/data/journalData";
import CivilInteractiveStrip from "@/components/ui/CivilInteractiveStrip";
import CivilLifecyclePipeline from "@/components/ui/CivilLifecyclePipeline";

export default function HomePage() {
  return (
    <div className="bg-white min-h-screen">
      {/* =========================================================================
          1. HERO SECTION
         ========================================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-screen bg-white text-neutral-950 flex flex-col justify-center overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20">
        {/* Background photograph */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/portfolio/hall-exterior.jpg"
            alt="Elite Home Construction Project"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/65 via-transparent to-white pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Headline, Narrative, Highlights & CTA buttons */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.14] text-neutral-950">
                Building Spaces,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-950 via-neutral-800 to-amber-700">
                  Elevating Lives.
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base lg:text-lg text-neutral-700 leading-relaxed max-w-2xl font-medium">
                At Elite Home, we believe every building begins with a vision. We provide construction solutions focused on quality workmanship, proper planning, reliable materials and customer satisfaction. From the initial planning stage to the final handover, we aim to make every construction journey smooth and dependable.
              </p>

              {/* Buttons: Explore Our Projects, Get a Free Quotation, Contact Us */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full sm:w-auto pt-1">
                <Link
                  href="/projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-black text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-black/25 active:scale-95 transition-all"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/estimator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
                >
                  <Calculator className="w-4 h-4 text-neutral-950" />
                  <span>Get a Free Quotation</span>
                </Link>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm px-6 py-3.5 rounded-xl border border-neutral-300 shadow-sm backdrop-blur-md transition-all active:scale-95"
                >
                  <Phone className="w-4 h-4 text-neutral-950" />
                  <span>Contact Us</span>
                </Link>
              </div>

              {/* Highlights Strip */}
              <div className="w-full pt-3">
                <div className="bg-white/85 backdrop-blur-md border border-neutral-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xl flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                  {companyInfo.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200 text-xs font-bold text-neutral-900"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Floating Glassmorphic Highlights */}
            <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end w-full space-y-4">
              <div className="w-full max-w-md bg-white/85 backdrop-blur-xl border border-white/80 rounded-2xl p-4 sm:p-5 shadow-xl flex items-center gap-4 hover:scale-[1.02] hover:bg-white/95 transition-all duration-300 anim-float-card-1">
                <div className="w-12 h-12 rounded-xl bg-neutral-950 text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-neutral-950">Quality Construction</span>
                    <span className="text-[10px] font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-300">
                      Supervised
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-1 leading-snug">
                    Focused on quality workmanship, proper planning, and clean execution at every stage.
                  </p>
                </div>
              </div>

              <div className="w-full max-w-md bg-white/85 backdrop-blur-xl border border-white/80 rounded-2xl p-4 sm:p-5 shadow-xl flex items-center gap-4 hover:scale-[1.02] hover:bg-white/95 transition-all duration-300 lg:translate-x-3 anim-float-card-2">
                <div className="w-12 h-12 rounded-xl bg-neutral-950 text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                  <Ruler className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-neutral-950">Transparent Pricing</span>
                    <span className="text-[10px] font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-300">
                      Clear Quotes
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-1 leading-snug">
                    Honest cost estimation and clear communication tailored to your requirements and budget.
                  </p>
                </div>
              </div>

              <div className="w-full max-w-md bg-white/85 backdrop-blur-xl border border-white/80 rounded-2xl p-4 sm:p-5 shadow-xl flex items-center gap-4 hover:scale-[1.02] hover:bg-white/95 transition-all duration-300 anim-float-card-3">
                <div className="w-12 h-12 rounded-xl bg-neutral-950 text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-neutral-950">Reliable Materials</span>
                    <span className="text-[10px] font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-300">
                      Handover Ready
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-1 leading-snug">
                    Dependable construction materials and responsible execution from foundation to key handover.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll To Explore Indicator */}
        <div className="mt-8 flex flex-col items-center justify-center text-neutral-600 select-none text-xs">
          <span className="tracking-widest uppercase text-[10px] font-bold text-neutral-700">Scroll to explore</span>
          <ChevronDown className="w-4 h-4 mt-1 animate-bounce text-neutral-700" />
        </div>
      </section>

      {/* =========================================================================
          2. OUR SERVICES (8 Dedicated Services with Real Photos)
         ========================================================================= */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight relative inline-block">
              Our Services
              <span className="block w-24 h-1 bg-amber-400 mx-auto mt-3 rounded-full" />
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-3 leading-relaxed">
              Comprehensive residential, commercial, renovation, and management solutions tailored to your vision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {civilServices.map((service) => (
              <div
                key={service.id}
                className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-neutral-950 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-black text-slate-950 tracking-tight leading-snug mb-2 group-hover:text-black transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="text-[11px] font-bold text-neutral-950 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WHY CHOOSE ELITE HOME?
         ========================================================================= */}
      <CivilInteractiveStrip />

      {/* =========================================================================
          4. PROJECT GALLERY SHOWCASE (Interactive Journal Carousel)
         ========================================================================= */}
      <section className="py-20 bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight relative inline-block">
            Project Gallery Showcase
            <span className="block w-20 h-1 bg-amber-400 mx-auto mt-3 rounded-full" />
          </h2>
          <p className="text-xs sm:text-base text-slate-600 mt-2 max-w-2xl mx-auto">
            Browse our completed residential, commercial, interior, and exterior construction work.
          </p>
        </div>

        <div className="w-full relative px-1 sm:px-4">
          <JournalSpreadCarousel
            spreads={CIVIL_JOURNAL_SPREADS}
            height="clamp(480px, 75vh, 680px)"
            autoPlay={4500}
          />
        </div>
      </section>

      {/* =========================================================================
          5. OUR CONSTRUCTION PROCESS (8 Steps)
         ========================================================================= */}
      <CivilLifecyclePipeline />

      {/* =========================================================================
          6. CUSTOMER REVIEWS & TESTIMONIALS
         ========================================================================= */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Customer Reviews
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl">
                Feedback from homeowners and commercial clients who trusted Elite Home with their construction projects.
              </p>
            </div>

            <a
              href={companyInfo.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all self-start sm:self-auto"
            >
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>View Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {companyInfo.testimonials.map((review) => (
              <div
                key={review.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    &ldquo;{review.feedback}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-950">{review.name}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-700" />
                      <span>{review.location} &bull; {review.projectType}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. QUOTATION ESTIMATOR SPOTLIGHT & CTA
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0d0d0d] via-[#141414] to-[#1c1c1c] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-neutral-800">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-2xl space-y-4 relative z-10 text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug">
                Get an Indicative Construction Cost Estimate &amp; Free Quotation
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Enter your plot area, building type, floors, and requirements to calculate an indicative estimate and request a tailored quotation from Elite Home.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Plot Area &amp; Floor Estimate
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Downloadable PDF Quotation
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Direct Site Inspection
                </span>
              </div>
            </div>

            <div className="relative z-10 shrink-0 w-full sm:w-auto">
              <Link
                href="/estimator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs sm:text-sm px-8 py-4 rounded-xl shadow-lg shadow-black/40 active:scale-95 transition-all"
              >
                <Calculator className="w-4 h-4" />
                <span>Get a Free Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
