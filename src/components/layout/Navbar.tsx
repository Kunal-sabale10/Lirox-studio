"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/site-config";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#services", hash: "#services", label: "Services" },
  { href: "/#work", hash: "#work", label: "Work" },
  { href: "/#crm-demo", hash: "#crm-demo", label: "CRM demo" },
  { href: "/#process", hash: "#process", label: "Process" },
  { href: "/#stack", hash: "#stack", label: "Stack" },
  { href: "/#about", hash: "#about", label: "About" },
  { href: "/track", hash: "", label: "Track" },
] as const;

export function Navbar() {
  const { currency, setCurrency } = useCurrency();
  const { scrollTo } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleHashLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    if (!hash) {
      setMenuOpen(false);
      return;
    }
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      setMenuOpen(false);
      scrollTo(hash, -64);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[60] h-[64px] w-full border-b border-[#161614]/12 bg-[#f7f5f0]/95 backdrop-blur-sm">
      <div className="wrap flex h-full items-center justify-between gap-4">
        <div className="flex items-center gap-7 lg:gap-9">
          <Link
            href="/"
            aria-label={`${STUDIO_CONFIG.name} — Home`}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <span className="flex flex-col leading-[0.94] text-[#161614]">
              <span className="text-[13px] font-medium tracking-[0.14em]">
                {STUDIO_CONFIG.brandLine1}
              </span>
              <span className="mt-[2px] font-mono text-[8px] font-normal tracking-[0.24em] text-[#66645e]">
                {STUDIO_CONFIG.brandLine2}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex lg:gap-6"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleHashLink(e, item.hash)}
                className="whitespace-nowrap text-[13.5px] text-[#4d4c47] transition-colors hover:text-[#161614]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div
            role="group"
            aria-label="Quotation currency"
            className="hidden items-center gap-1 font-mono text-[11px] sm:flex"
          >
            {(["INR", "USD"] as const).map((code, idx) => (
              <React.Fragment key={code}>
                <button
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  className={cn(
                    "whitespace-nowrap px-1 py-0.5 transition-colors",
                    currency === code
                      ? "font-medium text-[#161614] underline decoration-[#9c4a2d] underline-offset-4"
                      : "text-[#66645e] hover:text-[#161614]"
                  )}
                >
                  {code === "INR" ? "₹ INR" : "$ USD"}
                </button>
                {idx === 0 && (
                  <span aria-hidden="true" className="text-[#161614]/25">
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <Link
            href="/#inquire"
            onClick={(e) => handleHashLink(e, "#inquire")}
            className="hidden whitespace-nowrap rounded-[2px] bg-[#182d26] px-4 py-2 text-[13px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a] sm:inline-flex"
          >
            Start a project
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#161614]/16 text-[#161614] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 bottom-0 top-[64px] z-[70] flex flex-col justify-between overflow-y-auto border-t border-[#161614]/12 bg-[#f7f5f0] px-6 py-8 lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#161614]/10"
          >
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleHashLink(e, item.hash)}
                className="flex items-baseline justify-between py-4 text-[18px] font-normal text-[#161614]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10.5px] text-[#9c4a2d]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="space-y-5 pt-8">
            <div className="flex items-center justify-between border-t border-[#161614]/12 pt-5">
              <span className="font-mono text-[11px] text-[#66645e]">Currency</span>
              <div className="flex items-center gap-3 font-mono text-[12px]">
                {(["INR", "USD"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                    className={cn(
                      "px-2.5 py-1",
                      currency === code
                        ? "bg-[#182d26] text-[#f7f5f0]"
                        : "border border-[#161614]/20 text-[#4d4c47]"
                    )}
                  >
                    {code === "INR" ? "₹ INR" : "$ USD"}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/#inquire"
              onClick={(e) => handleHashLink(e, "#inquire")}
              className="flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#182d26] text-[14px] font-medium text-[#f7f5f0]"
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
