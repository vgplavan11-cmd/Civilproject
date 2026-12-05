"use client";

import React from "react";
import { ShieldCheck, Calendar, MessageSquare, Package, Users, SearchCheck, HeartHandshake, ChevronRight } from "lucide-react";

interface StripItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CIVIL_STRIP_ITEMS: StripItem[] = [
  {
    id: "quality-focused",
    num: "01",
    tag: "Workmanship",
    title: "Quality-Focused Construction",
    desc: "Consistent workmanship and attention to structural and finishing quality at every stage.",
    icon: ShieldCheck,
  },
  {
    id: "proper-planning",
    num: "02",
    tag: "Scheduling",
    title: "Proper Project Planning",
    desc: "Structured scheduling, clear scope definition, and coordinated site execution.",
    icon: Calendar,
  },
  {
    id: "transparent-communication",
    num: "03",
    tag: "Clarity",
    title: "Transparent Communication",
    desc: "Honest pricing, clear quotations, and regular progress updates throughout the build.",
    icon: MessageSquare,
  },
  {
    id: "reliable-materials",
    num: "04",
    tag: "Materials",
    title: "Reliable Material Management",
    desc: "Sourcing dependable construction materials and maintaining proper site inventory.",
    icon: Package,
  },
  {
    id: "customer-focused",
    num: "05",
    tag: "Partnership",
    title: "Customer-Focused Approach",
    desc: "Tailoring every design and execution step around your requirements and budget.",
    icon: Users,
  },
  {
    id: "attention-to-details",
    num: "06",
    tag: "Precision",
    title: "Attention to Construction Details",
    desc: "Careful supervision across foundation, masonry, electrical, plumbing, and finishing.",
    icon: SearchCheck,
  },
  {
    id: "customer-satisfaction",
    num: "07",
    tag: "Commitment",
    title: "Commitment to Customer Satisfaction",
    desc: "Dedicated support from initial consultation through to final handover.",
    icon: HeartHandshake,
  },
];

export default function CivilInteractiveStrip() {
  return (
    <section className="py-20 bg-[#0d0d0d] text-white border-b border-neutral-800 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neutral-800/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neutral-900/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-amber-400 block mb-2">
            Our Standards
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-snug">
            Why Choose <span className="font-editorial italic font-semibold text-amber-400">Elite Home</span>?
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-3 leading-relaxed">
            Every project is guided by quality workmanship, proper planning, reliable materials, and a commitment to customer satisfaction.
          </p>
        </div>

        {/* Stable Grid — Rock-solid shape & smooth GPU hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {CIVIL_STRIP_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative rounded-2xl border border-neutral-800/90 bg-gradient-to-b from-[#181818] via-[#121212] to-[#0d0d0d] hover:border-amber-400/50 hover:from-[#202020] hover:via-[#151515] hover:to-[#0f0f0f] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-2 shadow-lg hover:shadow-2xl hover:shadow-black/90 select-none overflow-hidden"
              >
                {/* Top Subtle Gold/White Accent Line on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neutral-600 via-amber-400 to-neutral-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top Row: Number Tag & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-neutral-800/90 text-amber-300 border border-neutral-700/80 group-hover:border-amber-400/50 transition-colors">
                      {item.num} &bull; {item.tag}
                    </span>

                    <div className="w-9 h-9 rounded-xl bg-neutral-800/90 text-neutral-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-neutral-950 shadow-sm">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight group-hover:text-neutral-100 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-neutral-400 mt-3 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Footer */}
                <div className="mt-5 pt-3.5 border-t border-neutral-800/80 flex items-center justify-between text-[10px] text-neutral-500">
                  <span className="font-mono text-[10px] tracking-wide text-neutral-400">Elite Home Standard</span>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
