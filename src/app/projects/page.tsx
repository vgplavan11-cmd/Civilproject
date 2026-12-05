"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  ArrowRight,
  Calculator,
  Filter,
  X,
  MapPin,
  Camera,
} from "lucide-react";
import { houseProjects, galleryPhotos } from "@/data/projectsData";

type ProjectFilter =
  | "all"
  | "completed"
  | "ongoing"
  | "residential"
  | "commercial"
  | "renovation"
  | "before-after";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [galleryCategory, setGalleryCategory] = useState<string>("All");

  const filterOptions: {
    id: ProjectFilter;
    label: string;
    count: number;
  }[] = useMemo(
    () => [
      { id: "all", label: "All Projects", count: houseProjects.length },
      {
        id: "completed",
        label: "Completed Projects",
        count: houseProjects.filter((p) => p.status === "Completed").length,
      },
      {
        id: "ongoing",
        label: "Ongoing Projects",
        count: houseProjects.filter((p) => p.status === "Ongoing").length,
      },
      {
        id: "residential",
        label: "Residential Buildings",
        count: houseProjects.filter((p) => p.buildingType === "Residential Building").length,
      },
      {
        id: "commercial",
        label: "Commercial Buildings",
        count: houseProjects.filter((p) => p.buildingType === "Commercial Building").length,
      },
      {
        id: "renovation",
        label: "House Renovations",
        count: houseProjects.filter((p) => p.buildingType === "House Renovation").length,
      },
      {
        id: "before-after",
        label: "Before and After Projects",
        count: houseProjects.filter(
          (p) => p.buildingType === "Before & After" || p.buildingType === "House Renovation"
        ).length,
      },
    ],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return houseProjects;
    if (activeFilter === "completed") return houseProjects.filter((p) => p.status === "Completed");
    if (activeFilter === "ongoing") return houseProjects.filter((p) => p.status === "Ongoing");
    if (activeFilter === "residential")
      return houseProjects.filter((p) => p.buildingType === "Residential Building");
    if (activeFilter === "commercial")
      return houseProjects.filter((p) => p.buildingType === "Commercial Building");
    if (activeFilter === "renovation")
      return houseProjects.filter((p) => p.buildingType === "House Renovation");
    if (activeFilter === "before-after")
      return houseProjects.filter(
        (p) => p.buildingType === "Before & After" || p.buildingType === "House Renovation"
      );
    return houseProjects;
  }, [activeFilter]);

  const activeLabel = useMemo(() => {
    return filterOptions.find((f) => f.id === activeFilter)?.label || "All Projects";
  }, [activeFilter, filterOptions]);

  const galleryCategories = useMemo(() => {
    const cats = Array.from(new Set(galleryPhotos.map((g) => g.category)));
    return ["All", ...cats];
  }, []);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === "All") return galleryPhotos;
    return galleryPhotos.filter((g) => g.category === galleryCategory);
  }, [galleryCategory]);

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      {/* =========================================================================
          1. UNIFIED VIEWPORT-FITTED HERO, FILTER & PROJECTS GRID
         ========================================================================= */}
      <section className="bg-[#f7f6f3] border-b border-neutral-200 pt-28 sm:pt-32 pb-14 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header & Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200/90">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-950 text-white text-[11px] font-semibold tracking-wide uppercase mb-3 shadow-xs">
                <Building2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Our Projects</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-light text-neutral-950 tracking-tight leading-[1.1]">
                Our Construction <span className="font-editorial italic font-semibold text-[#9e7339]">Projects</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-normal">
                Explore Elite Home&apos;s residential buildings, commercial buildings, house renovations, and ongoing construction work.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="space-y-2">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-neutral-950" />
                  Category:
                </span>
                {activeFilter !== "all" && (
                  <button
                    onClick={() => setActiveFilter("all")}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 bg-white border border-slate-300 hover:border-neutral-950 px-2.5 py-0.5 rounded-full transition-all cursor-pointer shadow-xs"
                  >
                    <span>
                      Reset: <strong>{activeLabel}</strong>
                    </span>
                    <X className="w-3.5 h-3.5 text-slate-500 hover:text-black" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {filterOptions.map((option) => {
                  const isActive = activeFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => setActiveFilter(option.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-neutral-950 text-white shadow-sm ring-1 ring-neutral-950 border-neutral-950"
                          : "bg-white text-slate-700 hover:text-neutral-950 hover:bg-slate-100 border border-slate-200"
                      }`}
                    >
                      <span>{option.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                          isActive
                            ? "bg-neutral-800 text-amber-400"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {option.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-slate-500 font-medium">
                Showing <span className="font-bold text-neutral-950">{filteredProjects.length}</span> of{" "}
                {houseProjects.length} projects
              </div>
            </div>
          </div>

          {/* Clean Project Boxes Grid */}
          <div className="mt-8">
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-neutral-900 transition-all duration-300 flex flex-col group"
                  >
                    {/* Project Photo */}
                    <div className="relative aspect-[16/10] bg-slate-100 border-b border-slate-100 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-neutral-950 text-white text-[10px] font-bold">
                        {project.buildingType}
                      </span>
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded bg-amber-400 text-neutral-950 text-[10px] font-bold">
                        {project.status}
                      </span>
                    </div>

                    {/* Project Info */}
                    <div className="p-4 flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="text-base font-black text-slate-950 tracking-tight group-hover:text-black">
                          {project.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 mt-1 font-medium flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-neutral-700 shrink-0" />
                          <span>
                            {project.location} &bull; {project.constructionArea}
                          </span>
                        </p>
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-700">
                          Status: {project.status}
                        </span>
                        <span className="inline-flex items-center gap-1.5 bg-neutral-950 text-white text-xs font-bold py-1.5 px-3 rounded-lg group-hover:bg-black transition-colors">
                          <span>View Project</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300 p-6">
                <Building2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-slate-900">No projects match the selected category</h3>
                <p className="text-xs text-slate-500 mt-1">Please reset the filter to view all projects.</p>
                <button
                  onClick={() => setActiveFilter("all")}
                  className="mt-3 px-3.5 py-1.5 rounded-lg bg-neutral-950 text-white text-xs font-bold hover:bg-black cursor-pointer"
                >
                  Reset to All Projects
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. PROJECT PHOTO GALLERY
         ========================================================================= */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                <Camera className="w-4 h-4 text-amber-500" />
                <span>Project Gallery</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-neutral-950 tracking-tight">
                Site &amp; Architectural <span className="font-editorial italic font-semibold text-[#9e7339]">Photo Gallery</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Browse real construction, interior, exterior, and finishing work by Elite Home.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    galleryCategory === cat
                      ? "bg-neutral-950 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredGallery.map((photo, idx) => (
              <div
                key={idx}
                className="group bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                    {photo.category}
                  </span>
                  <p className="text-xs font-bold text-slate-950 mt-0.5 truncate">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CTA BANNER
         ========================================================================= */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-xl sm:text-2xl font-black text-slate-950">
            Planning a Residential or Commercial Construction Project?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Use our Online Quotation &amp; Cost Calculator or contact Elite Home for a site visit and tailored quotation.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/estimator"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold px-5 py-2.5 rounded-lg shadow-sm"
            >
              <Calculator className="w-4 h-4" />
              <span>Get a Free Quotation</span>
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-lg"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
