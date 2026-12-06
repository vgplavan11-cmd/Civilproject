"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Calculator, Phone } from "lucide-react";
import { companyInfo } from "@/data/companyData";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Pricing", href: "/estimator" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileOpen(false);
  }

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto relative pointer-events-auto">
        <div
          className={`rounded-full px-3 sm:px-5 py-2 transition-all duration-300 border ${
            isScrolled
              ? "bg-white/95 backdrop-blur-md border-neutral-200 shadow-xl"
              : "bg-white/85 backdrop-blur-md border-white/80 shadow-md"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Left: Official Logo + Brand */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group shrink-0 pl-1"
              onClick={() => setIsMobileOpen(false)}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 relative bg-white rounded-full border border-neutral-200 p-1 shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                <Image
                  src="/images/elite-homes-logo.jpg"
                  alt="Elite Home Logo"
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                  priority
                />
              </div>

              <div className="flex flex-col">
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-neutral-950 leading-none">
                  ELITE HOME
                </span>
                <span className="hidden sm:inline-block text-[9px] font-display uppercase tracking-[0.2em] text-[#9e7339] font-bold mt-0.5">
                  Construction &bull; Interior
                </span>
              </div>
            </Link>

            {/* Center: Pill Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-neutral-100/90 border border-neutral-200/80 rounded-full p-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 xl:px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? "text-white bg-neutral-950 shadow-xs"
                        : "text-neutral-700 hover:text-neutral-950 hover:bg-white/80"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right: CTA Pill with Circular Arrow + Mobile Menu Toggle */}
            <div className="flex items-center gap-2">
              <Link
                href="/estimator"
                className="hidden lg:inline-flex items-center gap-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold pl-4 pr-1.5 py-1.5 rounded-full shadow-sm whitespace-nowrap shrink-0 transition-all active:scale-95"
              >
                <span>Get a Quotation</span>
                <span className="w-7 h-7 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors cursor-pointer"
                aria-label={isMobileOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              >
                {isMobileOpen ? (
                  <X className="w-5 h-5 text-neutral-900" />
                ) : (
                  <Menu className="w-5 h-5 text-neutral-900" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Card */}
        {isMobileOpen && (
          <div className="lg:hidden mt-2 bg-white/95 backdrop-blur-md rounded-3xl border border-neutral-200 shadow-2xl p-4 sm:p-5 flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                    isActive
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-700 hover:bg-neutral-100 hover:text-black"
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-500" />
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-neutral-100 space-y-2.5">
              <Link
                href="/estimator"
                onClick={() => setIsMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs py-3 px-4 rounded-full shadow-sm active:scale-95 transition-all"
              >
                <Calculator className="w-4 h-4" />
                <span>Get a Free Quotation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href={`tel:${companyInfo.contact.phone.replace(/[^0-9+]/g, "")}`}
                className="w-full flex items-center justify-center gap-2 bg-neutral-50 hover:bg-neutral-100 text-neutral-800 text-xs font-bold py-2.5 px-4 rounded-full border border-neutral-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-neutral-900" />
                <span>Call: {companyInfo.contact.phone}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
