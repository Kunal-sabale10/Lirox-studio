"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { WORK_PROJECTS, type ServiceOption } from "@/lib/site-config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { AnaghChapter } from "@/components/sections/work/AnaghChapter";
import { CrmChapter } from "@/components/sections/work/CrmChapter";
import { GenChatChapter } from "@/components/sections/work/GenChatChapter";

gsap.registerPlugin(ScrollTrigger);

export function SelectedWorkSection({
  onSelectService,
}: {
  onSelectService: (service: ServiceOption) => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [anagh, crmDesk, genchat] = WORK_PROJECTS;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Subtle clip-path entrance on each primary project visual
        gsap.utils
          .toArray<HTMLElement>("[data-work-visual]", root)
          .forEach((el) => {
            gsap.fromTo(
              el,
              { clipPath: "inset(3% 0% 0% 0%)", y: 14 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 0.65,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          });

        // Subtle vertical settle on metadata blocks
        gsap.utils
          .toArray<HTMLElement>("[data-work-reveal]", root)
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 12, opacity: 0.88 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          });

        // Gentle image scale settle on Anagh Consultancy screenshot
        gsap.utils
          .toArray<HTMLElement>("[data-work-scale]", root)
          .forEach((el) => {
            gsap.fromTo(
              el,
              { scale: 1.025 },
              {
                scale: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

        // Discreet hairline section progress indicator on large desktop edge
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleY: 0.08 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top 75%",
                end: "bottom 80%",
                scrub: 0.3,
              },
            }
          );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={rootRef}
      aria-labelledby="work-heading"
      className="relative border-b border-[#161614]/12 bg-[#f7f5f0] py-16 lg:py-24"
    >
      {/* Discreet vertical hairline progress indicator inside left margin of #work only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-4 top-20 hidden w-[2px] bg-[#161614]/8 min-[1440px]:block"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-top bg-[#182d26]/45"
          style={{ transform: "scaleY(0.08)" }}
        />
      </div>

      <div className="wrap">
        {/* Work section introduction — balanced editorial scale, no oversized display type */}
        <header className="border-b border-[#161614]/12 pb-8 lg:pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex items-center gap-2">
              <span className="type-label shrink-0 whitespace-nowrap text-[#9c4a2d]">
                § 02
              </span>
              <span aria-hidden="true" className="text-[#161614]/25">
                /
              </span>
              <span className="type-label text-[#615f59]">
                SELECTED WORK / 03 PROJECTS
              </span>
            </div>

            {/* Restrained numbered anchor links — compact, never sticky */}
            <nav
              aria-label="Jump to project"
              className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px]"
            >
              {WORK_PROJECTS.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => scrollTo(`#chapter-${p.index}`, -76)}
                  className="inline-flex items-center gap-1.5 text-[#484742] transition-colors hover:text-[#161614]"
                >
                  <span className="type-label text-[#9c4a2d]">{p.index}</span>
                  <span>
                    {p.slug === "anagh-consultancy"
                      ? "Anagh Consultancy"
                      : p.slug === "business-crm-call-desk"
                        ? "Sales CRM"
                        : "GenChat"}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="work-heading" className="type-section max-w-[24ch]">
                A selection of digital products and systems.
              </h2>
            </div>
            <p className="type-body max-w-[50ch] text-[16px] lg:col-span-5 lg:justify-self-end">
              From business websites to custom software, each project starts
              with understanding what needs to work better.
            </p>
          </div>
        </header>

        {/* Three cohesive case studies in natural vertical flow */}
        <AnaghChapter project={anagh} onSelectService={onSelectService} />
        <CrmChapter project={crmDesk} onSelectService={onSelectService} />
        <GenChatChapter project={genchat} onSelectService={onSelectService} />

        {/* Closing enquiry transition */}
        <div className="border-t border-[#161614]/12 pt-12 lg:pt-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h3 className="text-[clamp(1.5rem,2.1vw,1.95rem)] font-semibold leading-[1.2] tracking-[-0.018em] text-[#161614]">
                Have something similar in mind?
              </h3>
              <p className="type-body mt-2 max-w-[52ch]">
                Tell me what you want to build. We can discuss the requirements
                and the right approach.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <a
                href="#inquire"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#inquire", -64);
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] bg-[#182d26] px-6 text-[14.5px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
