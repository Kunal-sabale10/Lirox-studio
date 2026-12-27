import React from "react";
import Link from "next/link";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <CurrencyProvider>
      <Navbar />
      <main
        id="main-content"
        className="wrap flex min-h-[65vh] flex-col items-start justify-center py-20"
      >
        <p className="font-mono text-[11px] text-[#9c4a2d]">404</p>
        <h1 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-medium tracking-[-0.02em] text-[#161614]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-3 max-w-[42ch] text-[14.5px] text-[#4d4c47]">
          The link may have moved or been mistyped. Return to the main index or
          check an enquiry reference.
        </p>
        <div className="mt-7 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center rounded-[2px] bg-[#182d26] px-5 text-[13.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
          >
            Back home
          </Link>
          <Link
            href="/track"
            className="text-rule-link inline-flex min-h-[42px] items-center text-[13.5px] text-[#161614]"
          >
            Track an enquiry
          </Link>
        </div>
      </main>
      <Footer />
    </CurrencyProvider>
  );
}
