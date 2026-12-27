import React from "react";
import { TECHNOLOGY_GROUPS } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";

export function TechnologyIndexSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0] py-20 lg:py-24"
    >
      <div className="wrap">
        <SectionHeader
          section="04"
          label="How it is built"
          meta="Practical, maintainable tools"
          headingId="stack-heading"
          title="Reliable engineering without unnecessary complexity."
          aside="Every project uses proven technologies so your website or software stays fast, secure, and straightforward to maintain."
        />

        <div className="mt-4 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {TECHNOLOGY_GROUPS.map((group) => (
            <div key={group.index} className="pt-6">
              <div className="flex items-baseline justify-between border-b border-[#161614]/18 pb-2.5">
                <h3 className="text-[15.5px] font-semibold text-[#161614]">
                  {group.area}
                </h3>
                <span className="type-label text-[#9c4a2d]">
                  {group.index}
                </span>
              </div>
              <dl className="divide-y divide-[#161614]/8">
                {group.entries.map((entry) => (
                  <div key={entry.name} className="py-3.5">
                    <dt className="text-[15px] font-semibold text-[#161614]">
                      {entry.name}
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.55] text-[#484742]">
                      {entry.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
