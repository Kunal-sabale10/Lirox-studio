"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServiceOption, WorkProject } from "@/lib/site-config";
import { StatusTag } from "@/components/ui/AtelierMarks";

export function AnaghChapter({
  project,
  onSelectService,
}: {
  project: WorkProject;
  onSelectService: (service: ServiceOption) => void;
}) {
  return (
    <article
      id="chapter-01"
      aria-labelledby="chapter-01-title"
      className="border-b border-[#161614]/12 py-14 lg:py-20"
    >
      {/* Compact project metadata row */}
      <div
        data-work-reveal
        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-6"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="type-label text-[#9c4a2d]">№ {project.index}</span>
          <h3
            id="chapter-01-title"
            className="text-[clamp(1.55rem,2.2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161614]"
          >
            {project.title}
          </h3>
          <StatusTag status={project.status} />
        </div>
        <p className="text-[13.5px] text-[#615f59]">
          {project.category} · {project.year}
        </p>
      </div>

      {/* Direct full-width screenshot — no browser frame, no outer white box */}
      <div
        data-work-visual
        className="overflow-hidden border border-[#161614]/14 bg-[#faf8f4]"
      >
        <div
          data-work-scale
          className="relative aspect-[16/10] w-full overflow-hidden"
        >
          <Image
            src="/images/work/anagh-consultancy.png"
            alt="Anagh Consultancy business advisory website concept showing navigation, editorial hero statement, and structured practice index"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1320px) 92vw, 1232px"
            className="object-cover object-top"
            priority={false}
          />
        </div>
      </div>

      {/* Case study details underneath */}
      <div
        data-work-reveal
        className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
      >
        <div className="lg:col-span-5">
          <p className="text-[12.5px] font-semibold text-[#615f59]">
            What was developed
          </p>
          <p className="mt-2 max-w-[46ch] text-[16.5px] leading-[1.6] text-[#161614]">
            {project.summary}
          </p>
          <p className="mt-3 text-[13px] text-[#615f59]">
            Concept layout — not a delivered client website.
          </p>
        </div>

        <div className="lg:col-span-4">
          <p className="text-[12.5px] font-semibold text-[#615f59]">
            Design focus
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-[14.5px] text-[#484742] sm:grid-cols-2 lg:grid-cols-1">
            {project.functionality.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#9c4a2d]">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12.5px] text-[#615f59]">
            {project.stack.join(" · ")}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
          <button
            type="button"
            onClick={() => onSelectService("Website development")}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[14px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
          >
            Discuss a Business Website
            <ArrowRight className="h-4 w-4" />
          </button>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] lg:justify-end">
            <Link
              href="/work-preview/anagh-consultancy"
              className="text-rule-link inline-flex items-center gap-1 font-medium text-[#182d26]"
            >
              Open concept
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/work/${project.slug}`}
              className="text-rule-link inline-flex items-center gap-1 font-medium text-[#161614]"
            >
              View case study
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
