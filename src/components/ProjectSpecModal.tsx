"use client";

import React from "react";
import Link from "next/link";
import { X, ArrowRight, CheckCircle2, Hammer } from "lucide-react";
import { HouseModel } from "@/data/projectsData";

interface ProjectSpecModalProps {
  model: HouseModel | null;
  onClose: () => void;
}

export default function ProjectSpecModal({ model, onClose }: ProjectSpecModalProps) {
  if (!model) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-950 bg-amber-400 px-2.5 py-0.5 rounded-full">
              {model.buildingType}
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 mt-1">{model.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Location</p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">{model.location}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Scope</p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">{model.constructionArea}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Status</p>
              <p className="text-sm font-extrabold text-neutral-950 mt-0.5">{model.status}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
              <Hammer className="w-4 h-4 text-neutral-950" />
              Project Scope Details
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3 bg-white">
                <span className="font-bold text-slate-900">Structure</span>
                <span className="sm:col-span-2 text-slate-600">{model.scopeDetails.structure}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3 bg-white">
                <span className="font-bold text-slate-900">Masonry &amp; Walls</span>
                <span className="sm:col-span-2 text-slate-600">{model.scopeDetails.masonry}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3 bg-white">
                <span className="font-bold text-slate-900">Flooring</span>
                <span className="sm:col-span-2 text-slate-600">{model.scopeDetails.flooring}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3 bg-white">
                <span className="font-bold text-slate-900">Electrical &amp; Plumbing</span>
                <span className="sm:col-span-2 text-slate-600">{model.scopeDetails.electricalPlumbing}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3 bg-white">
                <span className="font-bold text-slate-900">Finishing</span>
                <span className="sm:col-span-2 text-slate-600">{model.scopeDetails.finishing}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-amber-500" />
            <span>Elite Home &bull; Building Spaces, Elevating Lives.</span>
          </div>
          <Link
            href={`/contact?project=${encodeURIComponent(model.title)}`}
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-neutral-950 hover:bg-black rounded-lg text-xs font-bold text-white transition-colors shadow-sm"
          >
            <span>Request Quotation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
