"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  ChevronDown,
  MessageCircle,
  ExternalLink,
  User,
} from "lucide-react";
import { companyInfo } from "@/data/companyData";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const projectParam = searchParams.get("project");

  const [formData, setFormData] = useState(() => ({
    name: "",
    phone: "",
    email: "",
    service: serviceParam || "Residential Building Construction",
    plotLocation: "",
    notes: projectParam
      ? `Enquiry regarding project: ${projectParam}. Please share quotation details.`
      : "",
  }));

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [refId, setRefId] = useState("EH-492100");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry. Please try again.");
      }

      setRefId(data.refId || `EH-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to send your enquiry. Please check your internet connection or call us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: "What types of construction projects does Elite Home handle?",
      a: "We handle residential building construction, commercial building construction, house renovations, interior and exterior work, painting and finishing, electrical and plumbing work, and end-to-end project and material management.",
    },
    {
      q: "How do I get a quotation for my construction project?",
      a: "You can submit your details using our Online Quotation & Cost Calculator or fill out the enquiry form on this page. After reviewing your requirements and conducting a site visit, we provide a clear, transparent quotation.",
    },
    {
      q: "Can my home plan be customized to my plot size and budget?",
      a: "Yes. We focus on understanding each customer's requirements, budget, and expectations before planning and execution.",
    },
    {
      q: "How do you manage materials and site quality?",
      a: "We follow proper project planning, reliable material management, and consistent site supervision across every construction stage from foundation to final handover.",
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      {/* 1. Viewport-Fitted Contact & Enquiry Hero */}
      <section className="bg-[#f7f6f3] border-b border-neutral-200 pt-28 sm:pt-32 pb-14 sm:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-950 text-white text-[11px] font-semibold tracking-wide uppercase mb-3 shadow-xs">
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Contact Elite Home</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-neutral-950 tracking-tight leading-[1.06]">
              Get in Touch With <span className="font-editorial italic font-semibold text-[#9e7339]">Elite Home</span>
            </h1>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-normal max-w-lg">
              Share your location and requirements to arrange a consultation and quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                    Customer Enquiry Form
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter your name, phone number, project location, and requirements.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 bg-neutral-100 border border-neutral-300 rounded-xl text-center space-y-4">
                    <div className="w-14 h-14 bg-neutral-950 text-amber-400 rounded-full flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-950">
                      Enquiry Received Successfully!
                    </h3>
                    <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. Your reference ID is{" "}
                      <span className="font-mono font-bold text-neutral-950">{refId}</span>. Our team will reach out shortly.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: "",
                            phone: "",
                            email: "",
                            service: "Residential Building Construction",
                            plotLocation: "",
                            notes: "",
                          });
                        }}
                        className="text-xs font-bold text-neutral-950 hover:text-black underline underline-offset-4 cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    {errorMessage && (
                      <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-start gap-2.5">
                        <span className="font-bold shrink-0">Error:</span>
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Full Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 bg-white text-slate-900 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98421 55678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 bg-white text-slate-900 font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                          Location *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Project Location"
                          value={formData.plotLocation}
                          onChange={(e) => setFormData({ ...formData, plotLocation: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 bg-white text-slate-900 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="your-email@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 bg-white text-slate-900 font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 bg-white text-slate-900 font-semibold"
                      >
                        <option value="Residential Building Construction">Residential Building Construction</option>
                        <option value="Commercial Building Construction">Commercial Building Construction</option>
                        <option value="House Renovation">House Renovation</option>
                        <option value="Interior and Exterior Work">Interior and Exterior Work</option>
                        <option value="Painting and Finishing">Painting and Finishing</option>
                        <option value="Electrical and Plumbing Work">Electrical and Plumbing Work</option>
                        <option value="Construction Project Management">Construction Project Management</option>
                        <option value="Construction Material Management">Construction Material Management</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
                        Construction Requirements *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Describe your plot size, building type, number of floors, or renovation requirements..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-neutral-950 bg-white text-slate-900 font-medium"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full flex items-center justify-center gap-2 bg-neutral-950 hover:bg-black disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all text-sm cursor-pointer"
                      >
                        {submitting ? (
                          <span>Sending Enquiry...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-amber-400" />
                            <span>Send Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Company Contact Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#0d0d0d] text-white rounded-2xl p-7 border border-neutral-800">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-amber-400 text-neutral-950 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{companyInfo.name}</h3>
                    <p className="text-xs text-neutral-400">{companyInfo.tagline}</p>
                  </div>
                </div>

                <div className="space-y-4 text-xs text-slate-300">
                  <div className="flex items-start gap-3">
                    <User className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold">Contact Person</p>
                      <p className="font-bold text-white">{companyInfo.contact.ownerName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold">Location</p>
                      <p className="font-bold text-white">{companyInfo.contact.address}</p>
                      <a
                        href={companyInfo.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:underline mt-0.5"
                      >
                        <span>View on Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold">Phone</p>
                      <a
                        href={`tel:${companyInfo.contact.phone.replace(/[^0-9+]/g, "")}`}
                        className="font-bold text-white hover:text-amber-300"
                      >
                        {companyInfo.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold">WhatsApp</p>
                      <a
                        href={`https://wa.me/${companyInfo.contact.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-white hover:text-amber-300"
                      >
                        {companyInfo.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase font-bold">Email</p>
                      <a
                        href={`mailto:${companyInfo.contact.email}`}
                        className="font-bold text-white hover:text-amber-300"
                      >
                        {companyInfo.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-neutral-800">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">Consultation Hours</p>
                      <p className="text-slate-400">{companyInfo.contact.hours}</p>
                      <p className="text-neutral-300 font-semibold">{companyInfo.contact.siteVisits}</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center gap-3">
                  <a
                    href={companyInfo.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-white transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={companyInfo.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-white transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAQ Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight">
              Frequently Asked <span className="font-editorial italic font-semibold text-[#9e7339]">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-xs sm:text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      openFaq === idx ? "rotate-180 text-neutral-950" : ""
                    }`}
                  />
                </button>

                {openFaq === idx && (
                  <div className="px-6 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ContactFormContent />
    </Suspense>
  );
}
