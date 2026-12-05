import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  PhoneCall,
  MapPin,
} from "lucide-react";
import { houseProjects } from "@/data/projectsData";
import { companyInfo } from "@/data/companyData";
import PrintButton from "@/components/PrintButton";

export function generateStaticParams() {
  return houseProjects.map((project) => ({
    id: project.id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = houseProjects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const relatedProjects = houseProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Top Breadcrumb & Actions Bar */}
      <div className="bg-slate-50 border-b border-slate-200 pt-28 sm:pt-32 pb-3.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link href="/" className="hover:text-black transition-colors">Home</Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-black transition-colors">Our Projects</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">{project.title}</span>
          </div>

          <div className="flex items-center gap-3">
            <PrintButton />
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-black font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Project Hero Section */}
      <section className="py-8 sm:py-10 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Meta */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider bg-neutral-950 text-white px-3 py-1 rounded">
                  {project.buildingType}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider bg-amber-400 text-neutral-950 px-3 py-1 rounded">
                  Status: {project.status}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
                {project.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {project.description}
              </p>

              {/* Core Project Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Project Location</p>
                  <p className="text-sm font-black text-neutral-950 mt-0.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{project.location}</span>
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Building Type</p>
                  <p className="text-sm font-black text-slate-900 mt-0.5">{project.buildingType}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Construction Scope</p>
                  <p className="text-sm font-black text-slate-900 mt-0.5">{project.constructionArea}</p>
                </div>
              </div>
            </div>

            {/* Right Quick Inquiry CTA Box */}
            <div className="lg:col-span-4 bg-[#0d0d0d] text-white rounded-2xl p-6 sm:p-7 border border-neutral-800 space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                  Interested in Similar Work?
                </span>
                <p className="text-xl font-black text-white mt-1">Get a Free Quotation</p>
                <p className="text-xs text-slate-400 mt-1">
                  Discuss your plot location, building type, and construction requirements with Elite Home.
                </p>
              </div>

              <div className="pt-2 space-y-2.5">
                <Link
                  href={`/contact?project=${encodeURIComponent(project.title)}`}
                  className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs py-3 rounded-lg transition-all shadow-sm"
                >
                  <span>Request Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`tel:${companyInfo.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs py-2.5 rounded-lg border border-neutral-700 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call: {companyInfo.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Project Photo Gallery & Key Highlights */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Photos */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {project.galleryImages.length > 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {project.galleryImages.slice(1).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white"
                    >
                      <Image
                        src={img}
                        alt={`${project.title} photo ${idx + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scope & Highlights */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h2 className="text-lg font-black text-slate-950 mb-4">Project Highlights</h2>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h2 className="text-lg font-black text-slate-950 mb-4">Work Scope Details</h2>
                <div className="divide-y divide-slate-100 text-xs">
                  <div className="py-2.5">
                    <span className="font-bold text-slate-900 block">Structure</span>
                    <span className="text-slate-600">{project.scopeDetails.structure}</span>
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-slate-900 block">Masonry &amp; Walls</span>
                    <span className="text-slate-600">{project.scopeDetails.masonry}</span>
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-slate-900 block">Flooring</span>
                    <span className="text-slate-600">{project.scopeDetails.flooring}</span>
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-slate-900 block">Electrical &amp; Plumbing</span>
                    <span className="text-slate-600">{project.scopeDetails.electricalPlumbing}</span>
                  </div>
                  <div className="py-2.5">
                    <span className="font-bold text-slate-900 block">Finishing</span>
                    <span className="text-slate-600">{project.scopeDetails.finishing}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Related Projects */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-slate-950">More Projects by Elite Home</h3>
            <Link
              href="/projects"
              className="text-xs font-bold text-neutral-950 hover:text-black flex items-center gap-1"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                href={`/projects/${rel.id}`}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:border-neutral-950 hover:bg-white transition-all group flex flex-col sm:flex-row items-center gap-5"
              >
                <div className="relative w-full sm:w-44 aspect-[4/3] bg-white rounded-xl border border-slate-200 shrink-0 overflow-hidden">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase bg-neutral-900 text-white px-2 py-0.5 rounded">
                    {rel.buildingType}
                  </span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-black transition-colors">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2">{rel.description}</p>
                  <p className="text-xs font-bold text-neutral-950 pt-1">{rel.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
