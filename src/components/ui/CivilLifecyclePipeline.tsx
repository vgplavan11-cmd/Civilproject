"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  MapPin,
  PenTool,
  Calculator,
  Layers,
  Hammer,
  CheckCircle,
  Key,
  ShieldCheck,
} from "lucide-react";

interface ProcessStep {
  num: string;
  stageName: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CONSTRUCTION_PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    stageName: "STEP 01",
    title: "Customer Consultation",
    desc: "Understanding your vision, family or commercial needs, preferred design style, and budget.",
    icon: MessageSquare,
  },
  {
    num: "02",
    stageName: "STEP 02",
    title: "Site Visit and Requirements",
    desc: "Inspecting the plot location, site measurements, road access, and specific construction requirements.",
    icon: MapPin,
  },
  {
    num: "03",
    stageName: "STEP 03",
    title: "Planning and Design",
    desc: "Developing functional floor plans, structural layouts, and elevation concepts aligned with your goals.",
    icon: PenTool,
  },
  {
    num: "04",
    stageName: "STEP 04",
    title: "Cost Estimation and Quotation",
    desc: "Preparing a clear, transparent quotation detailing scope, materials, and stage-wise costs.",
    icon: Calculator,
  },
  {
    num: "05",
    stageName: "STEP 05",
    title: "Foundation and Structural Work",
    desc: "Excavation, footing, plinth beam, column, and slab construction with reliable materials.",
    icon: Layers,
  },
  {
    num: "06",
    stageName: "STEP 06",
    title: "Building Construction",
    desc: "Brickwork, plastering, roofing, electrical conduits, and plumbing installations with supervised workmanship.",
    icon: Hammer,
  },
  {
    num: "07",
    stageName: "STEP 07",
    title: "Finishing and Final Inspection",
    desc: "Flooring, woodwork, painting, fixtures, and thorough quality checks across every room.",
    icon: CheckCircle,
  },
  {
    num: "08",
    stageName: "STEP 08",
    title: "Project Handover",
    desc: "Final walkthrough and smooth key handover of your completed residential or commercial space.",
    icon: Key,
  },
];

export default function CivilLifecyclePipeline() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const rafRef = React.useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      const xRatio = (clientX - rect.left) / rect.width - 0.5;
      const yRatio = (clientY - rect.top) / rect.height - 0.5;
      const rotateY = xRatio * 12;
      const rotateX = yRatio * -12;
      target.style.transform = `perspective(900px) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) translateY(-6px)`;
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    e.currentTarget.style.transform = `perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)`;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white border-b border-slate-200 relative overflow-hidden">
      {/* Ambient floating dust particles */}
      <div className="absolute top-12 left-[8%] w-4 h-4 rounded-full bg-neutral-900/10 border border-neutral-900/20 anim-dust-1 pointer-events-none" />
      <div className="absolute top-1/3 right-[10%] w-3 h-3 rounded-full bg-neutral-900/15 border border-neutral-900/25 anim-dust-2 pointer-events-none" />
      <div className="absolute bottom-20 left-[15%] w-5 h-5 rounded-full bg-neutral-900/10 border border-neutral-900/20 anim-dust-3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#9e7339] block mb-2">
            Step-By-Step Execution
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-neutral-950 tracking-tight leading-tight">
            Our Construction <span className="font-editorial italic font-semibold text-[#9e7339]">Process</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3.5 leading-relaxed">
            From your initial consultation to final project handover, every step is planned and supervised for a smooth, dependable construction journey.
          </p>
        </div>

        {/* Laser Connection Rail */}
        <div className="relative w-full mb-10 hidden lg:block">
          <div className="w-full h-0.5 bg-neutral-200 relative overflow-hidden rounded-full">
            <div
              className="absolute top-0 h-full w-48 bg-gradient-to-r from-transparent via-neutral-950 to-transparent"
              style={{
                animation: "laserPulseMove 3.5s linear infinite",
              }}
            />
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 inset-x-0 flex justify-between px-16 pointer-events-none">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="relative flex items-center justify-center">
                <div
                  className="absolute w-7 h-7 rounded-full border border-neutral-400 pointer-events-none"
                  style={{ animation: "rotateRing1 6s linear infinite" }}
                />
                <div
                  className="absolute w-9 h-9 rounded-full border border-neutral-300 pointer-events-none"
                  style={{ animation: "rotateRing2 8s linear infinite" }}
                />
                <div className="w-3.5 h-3.5 rounded-full bg-neutral-950 border-2 border-white shadow-md" />
              </div>
            ))}
          </div>
        </div>

        {/* 8 Interactive 3D Perspective Tilt Capsules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CONSTRUCTION_PROCESS_STEPS.map((phase, idx) => {
            const Icon = phase.icon;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={phase.num}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseMove={handleMouseMove}
                onMouseLeave={(e) => {
                  setHoveredIdx(null);
                  handleMouseLeave(e);
                }}
                className={`group cursor-default bg-white/90 backdrop-blur-xl border rounded-3xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between shadow-lg ${
                  isHovered
                    ? "border-neutral-950 bg-white shadow-2xl"
                    : "border-slate-200/90 hover:border-slate-400"
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transition: "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s, border-color 0.3s",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-neutral-950 text-amber-400 flex items-center justify-center shadow-md group-hover:scale-105 group-hover:bg-black transition-all">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-800 bg-neutral-100 px-2.5 py-0.5 rounded border border-neutral-200">
                      {phase.stageName}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-tight mb-2.5">
                    {phase.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {phase.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span className="flex items-center gap-1.5 font-bold text-neutral-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-neutral-950" />
                    <span>Stage {phase.num}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
