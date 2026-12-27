import React from "react";
import { Github } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";

const AFTER_CONTACT_STEPS = [
  {
    num: "01",
    title: "Share your project",
    detail:
      "Tell us what you want to build and what problem you need solved.",
  },
  {
    num: "02",
    title: "Get a clear scope",
    detail:
      "We discuss requirements, important features, timelines, and project costs.",
  },
  {
    num: "03",
    title: "Development begins",
    detail:
      "The solution is designed, developed, and reviewed.",
  },
  {
    num: "04",
    title: "Delivery and handover",
    detail:
      "The finished work is tested and delivered with the agreed handover information.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#161614]/12 bg-[#edeae3]/65 py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="05"
          label="Studio & founder"
          meta={STUDIO_CONFIG.location}
          headingId="about-heading"
          title="Work directly with the founder building your product."
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Client-facing reassurance panel replacing internal architecture / schema block */}
          <div className="border-l-2 border-[#182d26] bg-white p-6 sm:p-8 lg:col-span-6">
            <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#161614]">
              What happens after you contact us?
            </h3>
            <p className="mt-2 text-[15px] text-[#615f59]">
              A straightforward process with clear expectations before any work
              begins.
            </p>

            <ol className="mt-7 divide-y divide-[#161614]/10">
              {AFTER_CONTACT_STEPS.map((step) => (
                <li key={step.num} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="type-label mt-1 shrink-0 text-[#9c4a2d]">
                    {step.num}
                  </span>
                  <div>
                    <p className="text-[16px] font-semibold text-[#161614]">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.58] text-[#484742]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Founder introduction */}
          <div className="lg:col-span-6 lg:pt-2">
            <p className="max-w-[58ch] text-[19px] font-normal leading-[1.55] text-[#161614]">
              {STUDIO_CONFIG.name} is a founder-led independent software
              development studio run by {STUDIO_CONFIG.founderName}.
            </p>
            <p className="type-body mt-4 max-w-[60ch]">
              You communicate directly with the person planning, designing, and
              building your website, CRM system, or custom web application. We
              focus on business clarity, practical functionality, and clean
              handover rather than bloated retainers or layers of account
              management.
            </p>

            <div className="mt-6">
              <a
                href={STUDIO_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rule-link inline-flex items-center gap-2 text-[14.5px] font-medium text-[#182d26]"
              >
                <Github className="h-4 w-4" />
                View GitHub ({STUDIO_CONFIG.githubUsername})
              </a>
            </div>

            <div className="mt-9 grid gap-6 border-t border-[#161614]/14 pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-[14px] font-semibold text-[#161614]">
                  For Indian businesses
                </h4>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#484742]">
                  Convenient WhatsApp conversations, INR quotations, and clear
                  planning for service websites, ordering flows, and custom CRMs.
                </p>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-[#161614]">
                  For international teams
                </h4>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#484742]">
                  Email communication, preview links during development, USD
                  quotations, and scheduled overlap calls across time zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
