"use client";

import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  Layers,
  Compass,
  HardHat,
  Hammer,
  Zap,
  Droplets,
  ChevronDown,
} from "lucide-react";
import StackingCards, { StackingCardItem } from "@/components/ui/stacking-cards";
import { cn } from "@/lib/utils";

interface CivilPhase {
  phase: string;
  title: string;
  desc: string;
  specs: string[];
  image: string;
  badge: string;
  accentBg: string;
  borderAccent: string;
  icon: React.ElementType;
}

const CIVIL_PHASES: CivilPhase[] = [
  {
    phase: "Stage 01",
    title: "Foundation & Structural Work",
    desc: "Site marking, excavation, footing preparation, plinth beam, and structural base execution.",
    specs: [
      "Proper site layout & measurement marking",
      "Reliable cement, steel & aggregate selection",
      "Supervised foundation & plinth casting",
      "Anti-termite & moisture protection",
    ],
    image: "/images/portfolio/hall-exterior.jpg",
    badge: "Foundation",
    accentBg: "bg-[#0d0d0d]",
    borderAccent: "border-neutral-800",
    icon: Compass,
  },
  {
    phase: "Stage 02",
    title: "Column, Beam & Roofing",
    desc: "Column framing, lintel beams, shuttering checks, and concrete roof slab construction.",
    specs: [
      "Proper reinforcement & formwork alignment",
      "Supervised concrete mixing & pouring",
      "Thorough curing schedule for strength",
      "Clean structural column & beam framing",
    ],
    image: "/images/portfolio/elevation-3d.jpg",
    badge: "Structure",
    accentBg: "bg-[#141414]",
    borderAccent: "border-neutral-800",
    icon: HardHat,
  },
  {
    phase: "Stage 03",
    title: "Brickwork & Plastering",
    desc: "Exterior and partition brickwork followed by smooth interior and exterior wall plastering.",
    specs: [
      "Aligned masonry walls with proper mortar",
      "Dedicated window & door frame openings",
      "Smooth double-coat exterior plastering",
      "Even interior wall finish ready for putty",
    ],
    image: "/images/portfolio/duplex-staircase.jpg",
    badge: "Masonry",
    accentBg: "bg-[#0d0d0d]",
    borderAccent: "border-neutral-800",
    icon: Hammer,
  },
  {
    phase: "Stage 04",
    title: "Flooring & Interior Woodwork",
    desc: "Tile and stone flooring, skirting, modular kitchens, teak doors, and custom woodwork.",
    specs: [
      "Level-checked vitrified & marble flooring",
      "Custom modular kitchen & wardrobe work",
      "Teakwood entrance & room door joinery",
      "Clean staircase & balcony railing finishes",
    ],
    image: "/images/portfolio/kitchen-modular.jpg",
    badge: "Interiors",
    accentBg: "bg-[#141414]",
    borderAccent: "border-neutral-800",
    icon: Layers,
  },
  {
    phase: "Stage 05",
    title: "Electrical & Plumbing Work",
    desc: "Concealed electrical conduits, switchboards, lighting layouts, and modern plumbing fixtures.",
    specs: [
      "Safe concealed wiring & distribution boards",
      "Concealed water supply & drainage lines",
      "Pressure & leak checks before tiling",
      "Modern sanitaryware & lighting installation",
    ],
    image: "/images/portfolio/bath-slate.jpg",
    badge: "MEP Work",
    accentBg: "bg-[#0d0d0d]",
    borderAccent: "border-neutral-800",
    icon: Zap,
  },
  {
    phase: "Stage 06",
    title: "Painting, Inspection & Handover",
    desc: "Interior and exterior painting, final quality inspection across every room, and key handover.",
    specs: [
      "Wall putty, primer & smooth paint coats",
      "Weather-resistant exterior elevation finish",
      "Room-by-room final inspection checklist",
      "Smooth project handover to the homeowner",
    ],
    image: "/images/portfolio/courtyard-foyer.jpg",
    badge: "Handover",
    accentBg: "bg-[#141414]",
    borderAccent: "border-neutral-800",
    icon: Droplets,
  },
];

export default function CivilInvestmentStackingCards() {
  return (
    <div className="w-full">
      <div className="relative">
        <StackingCards
          totalCards={CIVIL_PHASES.length}
          scaleMultiplier={0.025}
          className="relative"
        >
          <div className="sticky top-16 z-30 pb-6 text-center pointer-events-none select-none">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-sm text-xs font-bold text-slate-700 mb-1">
              <span>Scroll down to view construction stages</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce text-neutral-950" />
            </div>
          </div>

          {CIVIL_PHASES.map((phaseItem, index) => {
            const IconComponent = phaseItem.icon;
            return (
              <StackingCardItem
                key={index}
                index={index}
                className="mb-[25vh] sm:mb-[32vh] last:mb-12"
                topPosition={`calc(clamp(76px, 9vh, 96px) + ${index * 10}px)`}
              >
                <div
                  className={cn(
                    phaseItem.accentBg,
                    phaseItem.borderAccent,
                    "w-full max-w-4xl mx-auto rounded-2xl sm:rounded-3xl border p-5 sm:p-7 md:p-9 shadow-2xl flex flex-col md:flex-row gap-5 sm:gap-6 md:gap-8 items-center text-white relative overflow-hidden"
                  )}
                >
                  <div className="absolute top-0 right-0 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

                  {/* Left Column */}
                  <div className="flex-1 space-y-3 sm:space-y-4 z-10 w-full">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
                      <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold tracking-wider uppercase text-amber-400 bg-neutral-800/80 border border-neutral-700 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full">
                        <IconComponent className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        {phaseItem.phase}
                      </span>
                      <span className="text-[10px] sm:text-xs font-medium text-slate-300 bg-neutral-900/90 px-2.5 py-0.5 rounded-md border border-neutral-700">
                        {phaseItem.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
                      {phaseItem.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
                      {phaseItem.desc}
                    </p>

                    <div className="pt-2 border-t border-slate-800/90 space-y-1.5 sm:space-y-2">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-200">
                        {phaseItem.specs.map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5 sm:gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="w-full md:w-80 lg:w-96 shrink-0 aspect-[16/9] sm:aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden relative border border-slate-700/80 shadow-lg z-10">
                    <Image
                      src={phaseItem.image}
                      alt={phaseItem.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex items-center justify-between text-[11px] sm:text-xs text-white font-medium bg-slate-950/70 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-slate-700/60">
                      <span className="truncate pr-2">{phaseItem.title}</span>
                      <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                    </div>
                  </div>
                </div>
              </StackingCardItem>
            );
          })}
        </StackingCards>
      </div>
    </div>
  );
}
