"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Calculator,
  Phone,
  Star,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { civilServices } from "@/data/servicesData";
import { companyInfo } from "@/data/companyData";
import { houseProjects } from "@/data/projectsData";
import { CIVIL_JOURNAL_SPREADS } from "@/data/journalData";

const JournalSpreadCarousel = dynamic(
  () => import("@/components/ui/journal-spread-carousel"),
  { ssr: true }
);
const CivilInteractiveStrip = dynamic(
  () => import("@/components/ui/CivilInteractiveStrip"),
  { ssr: true }
);
const CivilLifecyclePipeline = dynamic(
  () => import("@/components/ui/CivilLifecyclePipeline"),
  { ssr: true }
);

export default function HomePage() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const featuredProject = houseProjects[featuredIdx];

  const handlePrevFeatured = () => {
    setFeaturedIdx((prev) => (prev === 0 ? houseProjects.length - 1 : prev - 1));
  };

  const handleNextFeatured = () => {
    setFeaturedIdx((prev) => (prev === houseProjects.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#f7f6f3] min-h-screen text-neutral-950">
      {/* =========================================================================
          1. FULL-BLEED ARCHITECTURAL HERO SECTION
         ========================================================================= */}
      <section className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-6 sm:pb-8">
        {/* Full-Bleed Architectural Background Photo covering 100% of the section */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/portfolio/courtyard-foyer.jpg"
            alt="Elite Home Courtyard & Teakwood Architecture"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/15 pointer-events-none" />
        </div>

        {/* Main Hero Content Area */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-6 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
              {/* Spaced Architectural Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-neutral-200 drop-shadow-xs">
                  ELITE HOME &bull; CONSTRUCTION &amp; INTERIOR
                </span>
                <span className="hidden sm:inline-block w-12 h-px bg-white/60" />
              </div>

              {/* Editorial Display Headline */}
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.04] text-white drop-shadow-sm">
                Building Spaces, <br />
                <span className="font-editorial italic font-semibold text-amber-400">
                  Elevating Lives.
                </span>
              </h1>

              {/* Concise Description */}
              <p className="text-xs sm:text-sm text-neutral-100 leading-relaxed max-w-lg font-normal drop-shadow-xs">
                Construction solutions focused on quality workmanship, proper planning, reliable materials, and customer satisfaction—from initial planning to final handover.
              </p>

              {/* Pill CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 bg-neutral-950 hover:bg-black text-white font-bold text-xs sm:text-sm pl-5 pr-2 py-2 rounded-full shadow-lg transition-all active:scale-95"
                >
                  <span>Explore Our Projects</span>
                  <span className="w-7 h-7 rounded-full bg-white text-neutral-950 flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                <Link
                  href="/estimator"
                  className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs sm:text-sm px-5 py-3 rounded-full shadow-md transition-all active:scale-95"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Get a Free Quotation</span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-neutral-950 font-bold text-xs sm:text-sm px-5 py-3 rounded-full border border-neutral-300 shadow-sm backdrop-blur-md transition-all active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>

        {/* Bottom Floating Bento Dock */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
              {/* 1. Featured Project Switcher Card (Bottom-Left) */}
              <div className="lg:col-span-5 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl flex items-center gap-3 sm:gap-4 min-w-0 anim-float-subtle-1">
                <Link
                  href={`/projects/${featuredProject.id}`}
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border border-neutral-200 group"
                >
                  <Image
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    fill
                    sizes="96px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                      <span>Featured Project</span>
                      <span>
                        0{featuredIdx + 1} / 0{houseProjects.length}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-black text-neutral-950 truncate mt-1">
                      {featuredProject.title}
                    </h2>
                    <p className="text-[11px] text-neutral-600 line-clamp-2 mt-0.5 leading-snug">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 mt-1">
                    <Link
                      href={`/projects/${featuredProject.id}`}
                      className="text-[11px] font-bold text-neutral-950 hover:text-[#9e7339] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevFeatured}
                        aria-label="Previous featured project"
                        className="w-7 h-7 rounded-full border border-neutral-300 bg-white hover:bg-neutral-100 flex items-center justify-center text-neutral-800 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFeatured}
                        aria-label="Next featured project"
                        className="w-7 h-7 rounded-full bg-neutral-950 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Key Highlights Bento Pill (Bottom-Center) */}
              <div className="lg:col-span-4 bg-white/85 backdrop-blur-md border border-white/80 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col justify-center anim-float-subtle-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2.5 block">
                  Core Commitments
                </span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {companyInfo.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-950/5 border border-neutral-300/70 text-[11px] font-bold text-neutral-900"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#9e7339] shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* 3. Dark Mars Black Vision CTA Card (Bottom-Right) */}
              <Link
                href="/contact"
                className="lg:col-span-3 bg-[#121212] hover:bg-black text-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl border border-neutral-800 flex flex-col justify-between group transition-all anim-float-subtle-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-neutral-700 shrink-0">
                    <Image
                      src="/images/portfolio/duplex-staircase.jpg"
                      alt="Elite Home"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white text-neutral-950 flex items-center justify-center group-hover:bg-amber-400 transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="mt-3">
                  <h3 className="text-sm sm:text-base font-black text-white leading-snug">
                    Bring Your Vision To Life
                  </h3>
                  <p className="text-[11px] text-neutral-400 mt-1 leading-snug">
                    Schedule a consultation &amp; free quotation with Elite Home.
                  </p>
                </div>
              </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. EDITORIAL ABOUT & 3-PHOTO ARCHITECTURAL SHOWCASE (Reference Image 1)
         ========================================================================= */}
      <section className="py-14 sm:py-20 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Asymmetric Editorial Top Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-3">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                About Elite Home
              </span>
            </div>

            <div className="lg:col-span-9 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 tracking-tight leading-[1.14]">
                Crafted for{" "}
                <span className="font-editorial italic font-semibold text-[#9e7339]">
                  quality workmanship
                </span>
                , proper planning, and trust.
              </h2>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-neutral-500 max-w-md leading-relaxed">
                  Focused on your requirements, budget, and lasting satisfaction.
                </p>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white text-xs font-bold transition-all self-start sm:self-auto shrink-0"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Column Rounded Architectural Photo Trio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                <Image
                  src="/images/portfolio/kitchen-modular.jpg"
                  alt="Modular Kitchen & Interior Work"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight">Modular Kitchen &amp; Interiors</h3>
                <p className="text-[11px] text-neutral-500 mt-1">
                  Clean finishing and custom cabinetry.
                </p>
              </div>
            </div>

            <div className="group space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                <Image
                  src="/images/portfolio/duplex-staircase.jpg"
                  alt="Duplex Residence & Staircase"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight">Residential Duplex Living</h3>
                <p className="text-[11px] text-neutral-500 mt-1">
                  Double-height spaces and glass railings.
                </p>
              </div>
            </div>

            <div className="group space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                <Image
                  src="/images/portfolio/courtyard-foyer.jpg"
                  alt="Courtyard & Teakwood Doors"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight">Courtyard &amp; Teak Joinery</h3>
                <p className="text-[11px] text-neutral-500 mt-1">
                  Seamless indoor-outdoor courtyard transitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. OUR SERVICES (8 Dedicated Services)
         ========================================================================= */}
      <section className="py-20 bg-[#f7f6f3] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[10px] font-display font-semibold uppercase tracking-[0.22em] text-[#9e7339] block mb-1">
                What We Deliver
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight leading-none">
                Our <span className="font-editorial italic font-semibold">Services</span>
              </h2>
            </div>
            <p className="text-xs text-neutral-500 max-w-sm">
              Residential, commercial, renovation, and management solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {civilServices.map((service) => (
              <div
                key={service.id}
                className="group bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:border-neutral-950 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] bg-neutral-100 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight leading-snug mb-1.5">
                      {service.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed font-normal">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="text-[11px] font-bold text-neutral-950 group-hover:text-[#9e7339] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WHY CHOOSE ELITE HOME? (Mars Black & Gold Strip)
         ========================================================================= */}
      <CivilInteractiveStrip />

      {/* =========================================================================
          5. PROJECT GALLERY SHOWCASE (Interactive Journal Carousel)
         ========================================================================= */}
      <section className="py-20 bg-white border-b border-neutral-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <span className="text-[10px] font-display font-semibold uppercase tracking-[0.22em] text-[#9e7339] block mb-1">
            Portfolio Spread
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight leading-none">
            Project <span className="font-editorial italic font-semibold">Gallery</span>
          </h2>
          <p className="text-xs text-neutral-500 mt-2 max-w-md mx-auto">
            Completed residential, commercial, interior, and exterior work.
          </p>
        </div>

        <div className="w-full relative px-1 sm:px-4">
          <JournalSpreadCarousel
            spreads={CIVIL_JOURNAL_SPREADS}
            height="clamp(440px, 68svh, 640px)"
            autoPlay={4500}
          />
        </div>
      </section>

      {/* =========================================================================
          6. OUR CONSTRUCTION PROCESS (8 Steps)
         ========================================================================= */}
      <CivilLifecyclePipeline />

      {/* =========================================================================
          7. CUSTOMER REVIEWS
         ========================================================================= */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[10px] font-display font-semibold uppercase tracking-[0.22em] text-[#9e7339] block mb-1">
                Testimonials
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight leading-none">
                Customer <span className="font-editorial italic font-semibold">Reviews</span>
              </h2>
              <p className="text-xs text-neutral-500 mt-2 max-w-md">
                Client feedback from residential and commercial projects.
              </p>
            </div>

            <a
              href={companyInfo.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xs transition-all self-start sm:self-auto"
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
                className="bg-[#f7f6f3] border border-neutral-200 rounded-3xl p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                    &ldquo;{review.feedback}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-200/80 flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border border-neutral-200 shrink-0">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-black text-neutral-950">{review.name}</p>
                    <p className="text-[11px] text-neutral-500 flex items-center gap-1">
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
          8. FREE QUOTATION CTA BANNER
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#f7f6f3] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0d0d0d] text-white rounded-[32px] p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-neutral-800">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-2xl space-y-3 relative z-10 text-center lg:text-left">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.12]">
                Get a{" "}
                <span className="font-editorial italic font-semibold text-amber-400">
                  Free Quotation
                </span>
              </h2>
              <p className="text-xs text-neutral-400 leading-relaxed font-normal max-w-lg">
                Calculate an indicative construction estimate based on your plot area, building type, and floors.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2 text-xs font-semibold text-neutral-300">
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Plot Area &amp; Floor Estimate
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Downloadable PDF Quotation
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  Direct Site Inspection
                </span>
              </div>
            </div>

            <div className="relative z-10 shrink-0 w-full sm:w-auto">
              <Link
                href="/estimator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs sm:text-sm pl-6 pr-3 py-3 rounded-full shadow-lg transition-all active:scale-95"
              >
                <span>Get a Free Quotation</span>
                <span className="w-7 h-7 rounded-full bg-neutral-950 text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
