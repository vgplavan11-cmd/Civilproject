"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { companyInfo } from "@/data/companyData";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Elite Home, I would like to enquire about a construction project."
  );

  return (
    <a
      href={`https://wa.me/${companyInfo.contact.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Elite Home on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-neutral-950 hover:bg-black text-white px-4 py-3 rounded-full shadow-2xl border border-amber-400/60 transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-5 h-5 text-amber-400 shrink-0" />
      <span className="text-xs font-bold hidden sm:inline">WhatsApp</span>
    </a>
  );
}
