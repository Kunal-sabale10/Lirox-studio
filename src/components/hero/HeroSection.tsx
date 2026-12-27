"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/site-config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

type CoverMode = "crm" | "website" | "workflow";

const COVER_TABS: Array<{ id: CoverMode; label: string; meta: string }> = [
  { id: "crm", label: "CRM desk", meta: "Sample queue" },
  { id: "website", label: "Business site", meta: "Page rhythm" },
  { id: "workflow", label: "Enquiry flow", meta: "Live in this site" },
];

function HeroProductComposition() {
  return (
    <div
      className="relative flex w-full flex-col gap-3 bg-[#ebe7df] p-4 sm:aspect-[16/9] sm:justify-between sm:gap-0 sm:overflow-hidden sm:p-6"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(22,22,20,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,22,20,0.035) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      {/* Back browser frame: real editorial website layout */}
      <div className="relative w-full border border-[#161614]/15 bg-white shadow-[0_14px_34px_-22px_rgba(22,22,20,0.28)] sm:w-[76%]">
        <div className="flex items-center justify-between border-b border-[#161614]/10 bg-[#f7f5f0] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#161614]/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#161614]/20" />
            <span className="ml-1.5 font-mono text-[9px] text-[#66645e]">
              anagh-consultancy.concept
            </span>
          </div>
          <span className="hidden font-mono text-[9px] text-[#66645e] sm:inline">
            Website layout
          </span>
        </div>

        <div className="grid gap-3 p-3.5 sm:grid-cols-12 sm:p-4">
          <div className="sm:col-span-7">
            <p className="font-mono text-[8.5px] text-[#9c4a2d]">
              Independent advisory
            </p>
            <p className="mt-1 font-serif text-[14px] leading-[1.2] text-[#161614] sm:text-[17px]">
              Clarity before commitment in business advisory.
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="bg-[#182d26] px-2 py-1 text-[8.5px] font-medium text-[#f7f5f0]">
                Book a call
              </span>
              <span className="text-[8.5px] text-[#4d4c47] underline underline-offset-2">
                Practice areas
              </span>
            </div>
          </div>

          <div className="hidden border-l border-[#161614]/10 pl-3 text-[9.5px] text-[#4d4c47] sm:col-span-5 sm:block">
            <p className="font-mono text-[8.5px] text-[#66645e]">Index</p>
            <ul className="mt-1.5 divide-y divide-[#161614]/8">
              <li className="py-1">01 · Strategy</li>
              <li className="py-1">02 · Compliance</li>
              <li className="py-1">03 · Planning</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Foreground overlapping window: real CRM & enquiry desk */}
      <div className="relative w-full border border-[#161614]/18 bg-white shadow-[0_22px_48px_-24px_rgba(22,22,20,0.42)] sm:-mt-16 sm:ml-auto sm:w-[70%]">
        <div className="flex items-center justify-between bg-[#182d26] px-3 py-1.5 text-[#f7f5f0]">
          <span className="font-mono text-[9.5px]">crm-desk / pipeline</span>
          <span className="font-mono text-[8.5px] text-[#cfd8d4]">
            Sample records
          </span>
        </div>

        <div className="divide-y divide-[#161614]/8 px-3 py-1 text-[10.5px] sm:text-[11px]">
          <div className="flex items-center justify-between gap-2 py-2">
            <div className="min-w-0 truncate">
              <span className="font-mono text-[9px] text-[#9c4a2d]">EX-101</span>{" "}
              <span className="font-medium text-[#161614]">
                Dental booking website
              </span>
            </div>
            <span className="shrink-0 bg-[#e8eef3] px-1.5 py-0.5 font-mono text-[9px] text-[#27445d]">
              Quoted
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <div className="min-w-0 truncate">
              <span className="font-mono text-[9px] text-[#9c4a2d]">EX-102</span>{" "}
              <span className="font-medium text-[#161614]">
                Freight CRM & call queue
              </span>
            </div>
            <span className="shrink-0 bg-[#f4e9e4] px-1.5 py-0.5 font-mono text-[9px] text-[#8c4527]">
              In review
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <div className="min-w-0 truncate">
              <span className="font-mono text-[9px] text-[#9c4a2d]">EX-104</span>{" "}
              <span className="font-medium text-[#161614]">
                Cafe online ordering flow
              </span>
            </div>
            <span className="shrink-0 bg-[#e5eee9] px-1.5 py-0.5 font-mono text-[9px] text-[#1f533c]">
              Won
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const [coverMode, setCoverMode] = useState<CoverMode>("crm");

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0]"
    >
      {/* Editorial colophon line */}
      <div className="border-b border-[#161614]/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2.5 font-mono text-[10.5px] text-[#66645e]">
          <div className="flex items-center gap-3">
            <span className="text-[#9c4a2d]">{STUDIO_CONFIG.name}</span>
            <span aria-hidden="true" className="text-[#161614]/20">
              /
            </span>
            <span>{STUDIO_CONFIG.atelierTag}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">
              Websites · CRM · Custom Software
            </span>
            <span className="text-[#161614]">{STUDIO_CONFIG.location}</span>
          </div>
        </div>
      </div>

      {/* Main cover composition */}
      <div className="wrap py-10 md:py-14 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
            <div>
              <p className="font-mono text-[11px] text-[#66645e]">
                <span className="text-[#9c4a2d]">§ 00</span>{" "}
                <span className="mx-1.5 text-[#161614]/25">/</span>{" "}
                {STUDIO_CONFIG.label}
              </p>

              <h1
                id="hero-heading"
                className="mt-6 max-w-[15ch] text-[clamp(2.2rem,3.4vw,3.15rem)] font-medium leading-[1.09] tracking-[-0.025em] text-[#161614]"
              >
                Digital products, built around real work.
              </h1>

              <p className="mt-5 max-w-[42ch] text-[15.5px] leading-[1.6] text-[#4d4c47]">
                {STUDIO_CONFIG.positioning} Websites, CRM systems, custom
                software, web applications, business automation, and SaaS.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#inquire"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#inquire", -64);
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[14px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
                >
                  Start a project
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#work", -64);
                  }}
                  className="text-rule-link inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#161614]"
                >
                  Explore selected work
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#9c4a2d]" />
                </a>
              </div>
            </div>

            {/* Cover index directory */}
            <div className="mt-12 border-t border-[#161614]/12 pt-5 lg:mt-16">
              <p className="font-mono text-[10px] text-[#66645e]">
                Inside this edition
              </p>
              <dl className="mt-3 grid grid-cols-3 gap-4 border-b border-[#161614]/10 pb-4 text-[13px]">
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#services", -64);
                  }}
                  className="group"
                >
                  <dt className="font-mono text-[10px] text-[#9c4a2d]">§ 01</dt>
                  <dd className="mt-0.5 text-[#161614] group-hover:underline">
                    Services
                  </dd>
                </a>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#work", -64);
                  }}
                  className="group"
                >
                  <dt className="font-mono text-[10px] text-[#9c4a2d]">§ 02</dt>
                  <dd className="mt-0.5 text-[#161614] group-hover:underline">
                    5 Projects
                  </dd>
                </a>
                <a
                  href="#crm-demo"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#crm-demo", -64);
                  }}
                  className="group"
                >
                  <dt className="font-mono text-[10px] text-[#9c4a2d]">§ 03</dt>
                  <dd className="mt-0.5 text-[#161614] group-hover:underline">
                    CRM demo
                  </dd>
                </a>
              </dl>
              <p className="mt-3 font-mono text-[10.5px] text-[#66645e]">
                {STUDIO_CONFIG.name} · Founded by {STUDIO_CONFIG.founderName} ·
                INR or USD · Replies {STUDIO_CONFIG.responseTime}
              </p>
            </div>
          </div>

          {/* Right Cover Plate — authentic layered product UI + docked interactive preview strip */}
          <figure className="atelier-grid-frame border border-[#161614]/14 bg-white lg:col-span-7">
            <HeroProductComposition />

            {/* Docked interactive software preview bar */}
            <div className="border-t border-[#161614]/12 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161614]/10 bg-[#f7f5f0] px-4 py-2">
                <div
                  role="tablist"
                  aria-label="Cover software preview"
                  className="flex items-center gap-1"
                >
                  {COVER_TABS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={coverMode === t.id}
                      onClick={() => setCoverMode(t.id)}
                      className={cn(
                        "rounded-[2px] px-2.5 py-1 font-mono text-[10.5px] transition-colors",
                        coverMode === t.id
                          ? "bg-[#182d26] text-[#f7f5f0]"
                          : "text-[#4d4c47] hover:bg-[#161614]/6 hover:text-[#161614]"
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[#66645e]">
                  Cover Plate 00 ·{" "}
                  {COVER_TABS.find((t) => t.id === coverMode)?.meta}
                </span>
              </div>

              <div className="min-h-[124px] p-4 sm:p-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={coverMode}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -2 }}
                    transition={{ duration: 0.14 }}
                  >
                    {coverMode === "crm" && (
                      <div className="divide-y divide-[#161614]/8 text-[13px]">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
                          <div>
                            <p className="font-medium text-[#161614]">
                              Example: Consultancy redesign brief
                            </p>
                            <p className="text-[12px] text-[#66645e]">
                              Next step: Scope review · INR quote prepared
                            </p>
                          </div>
                          <span className="border border-[#27445d]/20 bg-[#e8eef3] px-2 py-0.5 font-mono text-[10px] text-[#27445d]">
                            Quoted
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5">
                          <div>
                            <p className="font-medium text-[#161614]">
                              Example: Sales & callback desk
                            </p>
                            <p className="text-[12px] text-[#66645e]">
                              Next step: Discovery call · Sample queue ready
                            </p>
                          </div>
                          <span className="border border-[#8c4527]/20 bg-[#f4e9e4] px-2 py-0.5 font-mono text-[10px] text-[#8c4527]">
                            In review
                          </span>
                        </div>
                      </div>
                    )}

                    {coverMode === "website" && (
                      <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
                        <div className="sm:col-span-8">
                          <p className="font-mono text-[10px] text-[#66645e]">
                            example-business.com · desktop & mobile
                          </p>
                          <p className="mt-1 font-serif text-[19px] leading-[1.25] text-[#161614]">
                            Clear navigation, readable pages, and direct enquiry
                            forms tuned for real customer questions.
                          </p>
                        </div>
                        <div className="flex flex-col gap-1.5 text-[11px] sm:col-span-4">
                          <span className="bg-[#182d26] px-3 py-1.5 text-center font-medium text-[#f7f5f0]">
                            Book consultation
                          </span>
                          <span className="border border-[#161614]/15 bg-[#f7f5f0] px-3 py-1 text-center text-[#4d4c47]">
                            View services
                          </span>
                        </div>
                      </div>
                    )}

                    {coverMode === "workflow" && (
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <ol className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10.5px] text-[#161614]">
                          <li className="border border-[#161614]/15 bg-[#f7f5f0] px-2.5 py-1">
                            01 Form
                          </li>
                          <li aria-hidden="true" className="text-[#9c4a2d]">
                            →
                          </li>
                          <li className="border border-[#161614]/15 bg-[#f7f5f0] px-2.5 py-1">
                            02 Supabase
                          </li>
                          <li aria-hidden="true" className="text-[#9c4a2d]">
                            →
                          </li>
                          <li className="border border-[#161614]/15 bg-[#f7f5f0] px-2.5 py-1">
                            03 Alert
                          </li>
                          <li aria-hidden="true" className="text-[#9c4a2d]">
                            →
                          </li>
                          <li className="border border-[#1f533c]/25 bg-[#e5eee9] px-2.5 py-1 text-[#1f533c]">
                            04 /track
                          </li>
                        </ol>
                        <Link
                          href="/track"
                          className="text-rule-link shrink-0 font-mono text-[11px] text-[#182d26]"
                        >
                          Open /track →
                        </Link>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <figcaption className="sr-only">
              Composite product interface preview showing an editorial business website alongside a CRM lead pipeline built in this repository.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
