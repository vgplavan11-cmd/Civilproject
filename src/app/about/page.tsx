"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  HardHat,
  Target,
  Eye,
  ShieldCheck,
  Calendar,
  MessageSquare,
  Package,
} from "lucide-react";

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<"vision" | "mission">("vision");

  const coreValues = [
    {
      num: "01",
      title: "Quality Workmanship",
      tag: "Execution",
      desc: "Consistent quality across structural framing, masonry, electrical, plumbing, and architectural finishing.",
      icon: ShieldCheck,
    },
    {
      num: "02",
      title: "Proper Planning",
      tag: "Scheduling",
      desc: "Clear project timelines, layout planning, and coordinated site supervision from start to handover.",
      icon: Calendar,
    },
    {
      num: "03",
      title: "Transparent Communication",
      tag: "Trust",
      desc: "Honest quotations, clear stage-wise updates, and open communication at every step.",
      icon: MessageSquare,
    },
    {
      num: "04",
      title: "Reliable Materials",
      tag: "Materials",
      desc: "Careful material management ensuring dependable building materials suited to your requirements and budget.",
      icon: Package,
    },
  ];

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      {/* =========================================================================
          1. PAGE HERO (Full-Bleed Background Image matching Home Page)
         ========================================================================= */}
      <section className="relative w-full min-h-[100svh] border-b border-neutral-200 flex flex-col justify-center overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/portfolio/office-reception.jpg"
            alt="Elite Home Architectural Studio & Interiors"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/25 pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: About Elite Home */}
            <div className="lg:col-span-6 space-y-6">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.06] drop-shadow-sm">
                About <br />
                <span className="font-editorial italic font-semibold text-amber-400">
                  Elite Home.
                </span>
              </h1>

              <p className="text-xs sm:text-sm text-neutral-100 leading-relaxed font-normal max-w-lg drop-shadow-xs">
                A construction business dedicated to reliable services, quality workmanship, and lasting relationships built on trust and transparency.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full shadow-lg transition-all active:scale-95"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-neutral-950 text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full border border-white/80 shadow-xs backdrop-blur-md transition-all active:scale-95"
                >
                  <span>Contact Us</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-white/20">
                <div className="p-2.5 sm:p-3 bg-white/90 backdrop-blur-md rounded-xl border border-white/80 shadow-sm">
                  <span className="text-xs sm:text-sm font-black text-slate-950 block">Quality</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600">Workmanship</span>
                </div>
                <div className="p-2.5 sm:p-3 bg-white/90 backdrop-blur-md rounded-xl border border-white/80 shadow-sm">
                  <span className="text-xs sm:text-sm font-black text-slate-950 block">Transparent</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600">Pricing</span>
                </div>
                <div className="p-2.5 sm:p-3 bg-white/90 backdrop-blur-md rounded-xl border border-white/80 shadow-sm">
                  <span className="text-xs sm:text-sm font-black text-slate-950 block">Customer</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600">Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Right Column: Asymmetric Photographic Mosaic */}
            <div className="lg:col-span-6 relative pb-6 lg:pb-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-72 sm:h-80 md:h-96 rounded-2xl overflow-hidden border border-slate-200 shadow-xl group">
                  <Image
                    src="/images/portfolio/duplex-staircase.jpg"
                    alt="Elite Home Residential Duplex Interior"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[11px] font-mono font-bold text-white uppercase tracking-wider bg-black/60 px-2 py-0.5 rounded backdrop-blur-xs">
                    Residential Work
                  </span>
                </div>

                <div className="space-y-4 flex flex-col justify-between">
                  <div className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-md group">
                    <Image
                      src="/images/portfolio/ms-hall-plaque.jpg"
                      alt="Elite Home Commercial Hall Construction"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono font-bold text-white uppercase bg-black/60 px-2 py-0.5 rounded">
                      M S Hall Project
                    </span>
                  </div>

                  <div className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-md group">
                    <Image
                      src="/images/portfolio/courtyard-foyer.jpg"
                      alt="Elite Home Courtyard & Teak Finish"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono font-bold text-white uppercase bg-black/60 px-2 py-0.5 rounded">
                      Courtyard &amp; Teak
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Brand Badge */}
              <div className="absolute -bottom-5 right-2 sm:right-6 max-w-[calc(100%-1rem)] bg-neutral-950 text-white p-3 sm:p-3.5 rounded-2xl border border-neutral-800 shadow-2xl flex items-center gap-3 z-20 anim-float-card-1">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-black shrink-0">
                  <HardHat className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-white">Elite Home</div>
                  <p className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-tight">
                    Building Spaces, Elevating Lives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. VISION & MISSION WARM SKIN-TONE GLASS WORKSPACE
         ========================================================================= */}
      <section className="py-20 bg-[#f5efe6] text-neutral-950 border-b border-[#e5dacb] relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#e6d5be]/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-white/70 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-display uppercase tracking-[0.22em] text-[#9e7339] font-bold block mb-2">
              Our Purpose
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight">
              Vision &amp; <span className="font-editorial italic font-semibold text-[#9e7339]">Mission</span>
            </h2>
          </div>

          {/* Tab Controls */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/70 backdrop-blur-md border border-[#dfd1be] rounded-full p-1.5 flex items-center gap-1 shadow-xs">
              <button
                onClick={() => setActiveTab("vision")}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "vision"
                    ? "bg-[#9e7339] text-white shadow-sm"
                    : "text-neutral-700 hover:text-neutral-950"
                }`}
              >
                Our Vision
              </button>
              <button
                onClick={() => setActiveTab("mission")}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "mission"
                    ? "bg-[#9e7339] text-white shadow-sm"
                    : "text-neutral-700 hover:text-neutral-950"
                }`}
              >
                Our Mission
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Vision Pane */}
            <div
              className={`p-8 rounded-3xl backdrop-blur-md border transition-all duration-500 relative overflow-hidden flex flex-col justify-between ${
                activeTab === "vision"
                  ? "bg-white/85 border-[#c7a982] shadow-xl scale-[1.02]"
                  : "bg-white/55 border-[#e2d6c5] hover:bg-white/75 hover:border-[#cdb596]"
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#9e7339] text-white flex items-center justify-center mb-5 shadow-md">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#9e7339] block mb-2">
                  Our Vision
                </span>
                <h3 className="text-2xl font-black text-neutral-950 tracking-tight mb-4">
                  Trusted Construction Excellence
                </h3>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                  To become a trusted construction company known for quality, reliability and customer satisfaction.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#ebe0d1] flex items-center gap-2 text-xs text-neutral-600 font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#9e7339]" />
                <span>Quality &bull; Reliability &bull; Satisfaction</span>
              </div>
            </div>

            {/* Mission Pane */}
            <div
              className={`p-8 rounded-3xl backdrop-blur-md border transition-all duration-500 relative overflow-hidden flex flex-col justify-between ${
                activeTab === "mission"
                  ? "bg-white/85 border-[#c7a982] shadow-xl scale-[1.02]"
                  : "bg-white/55 border-[#e2d6c5] hover:bg-white/75 hover:border-[#cdb596]"
              }`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#ede3d4] text-[#855e2b] border border-[#dfd1be] flex items-center justify-center mb-5 shadow-sm">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#9e7339] block mb-2">
                  Our Mission
                </span>
                <h3 className="text-2xl font-black text-neutral-950 tracking-tight mb-4">
                  Dependable Construction Solutions
                </h3>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                  To deliver dependable construction solutions through proper planning, quality materials, responsible execution and customer-focused service.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#ebe0d1] flex items-center gap-2 text-xs text-neutral-600 font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#9e7339]" />
                <span>Proper Planning &amp; Responsible Execution</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CORE VALUES
         ========================================================================= */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 block mb-2">
              Our Commitment
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 tracking-tight">
              Built on <span className="font-editorial italic font-semibold text-[#9e7339]">Trust</span> &amp; Transparency
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              Understanding each customer&apos;s requirements, budget, and expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.num}
                  className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-neutral-950 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-neutral-950 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200">
                        {val.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-950 mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                      {val.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Value {val.num}</span>
                    <span className="text-neutral-950 font-bold group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CTA BANNER
         ========================================================================= */}
      <section className="py-16 bg-white border-b border-slate-200 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
            Start Your Construction Journey With Elite Home
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Schedule a consultation or request a free quotation tailored to your plot and requirements.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/estimator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold px-6 py-3 rounded-xl shadow-md"
            >
              <span>Get a Free Quotation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold px-6 py-3 rounded-xl"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
