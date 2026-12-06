"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Info,
  Download,
  CheckCircle2,
  Building2,
  Layers,
} from "lucide-react";

export default function CostEstimator() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [plotArea, setPlotArea] = useState<number>(1200);
  const [buildingType, setBuildingType] = useState<
    "Residential Building" | "Commercial Building" | "House Renovation" | "Duplex / Villa"
  >("Residential Building");
  const [floors, setFloors] = useState<"Ground Floor" | "G + 1" | "G + 2" | "G + 3">("G + 1");
  const [bedrooms, setBedrooms] = useState<"1 BHK" | "2 BHK" | "3 BHK" | "4+ BHK" | "Commercial / Hall">("2 BHK");
  const [budget, setBudget] = useState("");
  const [requirements, setRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const typeRates: Record<typeof buildingType, number> = {
    "Residential Building": 2000,
    "Commercial Building": 2200,
    "House Renovation": 1400,
    "Duplex / Villa": 2350,
  };

  const floorMultiplier: Record<typeof floors, number> = {
    "Ground Floor": 1,
    "G + 1": 1.8,
    "G + 2": 2.6,
    "G + 3": 3.4,
  };

  const indicativeBuiltUp = Math.round(plotArea * floorMultiplier[floors]);
  const indicativeEstimate = indicativeBuiltUp * typeRates[buildingType];

  const handleRequestQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const notesSummary = [
        `Building Type: ${buildingType}`,
        `Plot Area: ${plotArea} Sq. Ft.`,
        `Floors: ${floors}`,
        `Bedrooms: ${bedrooms}`,
        budget ? `Approx. Budget: ${budget}` : null,
        `Indicative Estimate: ₹${indicativeEstimate.toLocaleString("en-IN")}`,
        requirements ? `Requirements: ${requirements}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          service: buildingType,
          plotArea: `${plotArea} Sq. Ft. (${floors})`,
          plotLocation: location || "Not Specified",
          timeline: "Quotation Request",
          notes: notesSummary,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to submit quotation request.");
      }

      setSubmittedRef(data.refId || "EH-QUOTE");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Failed to submit quotation request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-3xl mb-8 relative z-10">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Online Quotation &amp; Cost Calculator
        </h3>
        <p className="text-sm text-slate-600 mt-2">
          Enter your project details to view an indicative construction estimate, download a PDF summary, or request a tailored quotation from Elite Home.
        </p>
      </div>

      <form onSubmit={handleRequestQuotation} className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* Left: Customer & Project Inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Customer Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Name *
              </label>
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-950"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-950"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Project Location *
              </label>
              <input
                type="text"
                required
                placeholder="City / Area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-950"
              />
            </div>
          </div>

          {/* Plot Area */}
          <div>
            <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-800">
                Plot Area (Sq. Ft.)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="400"
                  max="20000"
                  value={plotArea}
                  onChange={(e) => setPlotArea(Math.max(400, Number(e.target.value) || 400))}
                  className="w-28 px-3 py-1.5 text-xs font-bold text-slate-900 border border-slate-300 rounded-md text-right focus:outline-none focus:ring-2 focus:ring-neutral-950"
                />
                <span className="text-xs font-semibold text-slate-500">Sq. Ft.</span>
              </div>
            </div>
            <input
              type="range"
              min="400"
              max="6000"
              step="50"
              value={plotArea}
              onChange={(e) => setPlotArea(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-neutral-950"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>400 Sq.Ft</span>
              <span>2,000 Sq.Ft</span>
              <span>6,000+ Sq.Ft</span>
            </div>
          </div>

          {/* Building Type */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-2">
              Building Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  "Residential Building",
                  "Commercial Building",
                  "House Renovation",
                  "Duplex / Villa",
                ] as const
              ).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setBuildingType(type)}
                  className={`py-2 px-2.5 text-[11px] font-bold rounded-lg border transition-all text-center cursor-pointer ${
                    buildingType === type
                      ? "bg-neutral-950 text-white border-neutral-950 shadow-sm"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Floors & Bedrooms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Number of Floors
              </label>
              <select
                value={floors}
                onChange={(e) => setFloors(e.target.value as typeof floors)}
                className="w-full px-3 py-2 text-xs font-semibold text-slate-900 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950"
              >
                <option value="Ground Floor">Ground Floor</option>
                <option value="G + 1">G + 1 (2 Floors)</option>
                <option value="G + 2">G + 2 (3 Floors)</option>
                <option value="G + 3">G + 3 (4 Floors)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Number of Bedrooms
              </label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value as typeof bedrooms)}
                className="w-full px-3 py-2 text-xs font-semibold text-slate-900 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950"
              >
                <option value="1 BHK">1 Bedroom (1 BHK)</option>
                <option value="2 BHK">2 Bedrooms (2 BHK)</option>
                <option value="3 BHK">3 Bedrooms (3 BHK)</option>
                <option value="4+ BHK">4+ Bedrooms</option>
                <option value="Commercial / Hall">Commercial / Hall</option>
              </select>
            </div>
          </div>

          {/* Approximate Budget & Construction Requirements */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Approximate Budget
              </label>
              <input
                type="text"
                placeholder="e.g. ₹35 Lakhs"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-950"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1.5">
                Construction Requirements
              </label>
              <input
                type="text"
                placeholder="e.g. Modular kitchen, car parking, interior woodwork..."
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-950"
              />
            </div>
          </div>
        </div>

        {/* Right: Indicative Summary & Quotation Actions */}
        <div className="lg:col-span-5 bg-slate-50 rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
                Indicative Estimate
              </span>
              <span className="text-[10px] font-bold bg-amber-400 text-neutral-950 px-2 py-0.5 rounded">
                Subject to Site Visit
              </span>
            </div>

            <div className="my-4">
              <div className="text-3xl sm:text-4xl font-black text-slate-950">
                ₹{indicativeEstimate.toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Indicative price for ~{indicativeBuiltUp.toLocaleString("en-IN")} Sq. Ft. built-up area
              </p>
            </div>

            <div className="space-y-2.5 pt-2 pb-4 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-neutral-950" />
                  Building Type
                </span>
                <span className="font-bold text-slate-900">{buildingType}</span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-neutral-950" />
                  Floors &amp; Configuration
                </span>
                <span className="font-bold text-slate-900">{floors} &bull; {bedrooms}</span>
              </div>

              <div className="flex justify-between items-center py-1.5">
                <span className="text-slate-600">Plot Area</span>
                <span className="font-bold text-neutral-950">{plotArea.toLocaleString("en-IN")} Sq. Ft.</span>
              </div>
            </div>

            {errorMsg && (
              <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {submittedRef && (
              <div className="mb-3 p-3 rounded-lg bg-neutral-950 text-white text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Quotation request received! Ref: <strong>{submittedRef}</strong></span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-neutral-950 hover:bg-black disabled:opacity-60 text-white font-bold py-3 px-4 rounded-lg shadow-sm text-xs sm:text-sm transition-all cursor-pointer"
            >
              <span>{submitting ? "Sending Request..." : "REQUEST A QUOTATION"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-neutral-950 font-bold py-2.5 px-4 rounded-lg border border-slate-300 text-xs transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Quotation as PDF</span>
            </button>

            <p className="text-[10px] text-slate-500 text-center mt-2 flex items-center justify-center gap-1 leading-snug">
              <Info className="w-3 h-3 shrink-0" />
              <span>Estimates shown are indicative prices, subject to final site inspection and quotation.</span>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
