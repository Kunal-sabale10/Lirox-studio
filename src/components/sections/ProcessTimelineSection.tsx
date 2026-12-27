"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";

export function ProcessTimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0] py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="04"
          label="Process"
          meta="5 milestones with written deliverables"
          headingId="process-heading"
          title="A clear path from first message to source handover."
          aside="Every milestone ends with something tangible you can inspect on your own phone or laptop before the next step begins."
        />

        {/* Desktop horizontal blueprint rail + Mobile vertical rail */}
        <div ref={sectionRef} className="relative mt-12">
          {/* Desktop horizontal line */}
          <div
            aria-hidden="true"
            className="hidden h-[1px] w-full bg-[#161614]/14 lg:block"
          >
            <motion.div
              style={{ scaleX, transformOrigin: "left" }}
              className="h-full bg-[#182d26]"
            />
          </div>

          {/* Mobile vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-[1px] bg-[#161614]/14 lg:hidden"
          >
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="h-full bg-[#182d26]"
            />
          </div>

          <ol className="grid gap-8 pl-7 lg:grid-cols-5 lg:gap-6 lg:pl-0">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.num}
                className="relative flex flex-col justify-between pt-0 lg:pt-8"
              >
                {/* Registration node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-1.5 h-[9px] w-[9px] rounded-full border border-[#182d26] bg-[#f7f5f0] lg:-top-[5px] lg:left-0"
                />

                <div>
                  <span className="font-mono text-[11px] tabular-nums text-[#9c4a2d]">
                    {step.num}
                  </span>
                  <h3 className="mt-2.5 text-[16.5px] font-medium tracking-[-0.015em] text-[#161614]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4d4c47]">
                    {step.detail}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#161614]/10 pt-3 font-mono text-[10.5px] text-[#182d26]">
                  → {step.output}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
