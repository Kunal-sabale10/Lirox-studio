"use client";

import React from "react";
import Link from "next/link";
import { Github, Mail, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, STUDIO_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";
import { LeadWizard, type WizardPreset } from "@/components/lead/LeadWizard";

export function InquirySection({
  preset,
}: {
  preset?: WizardPreset | null;
}) {
  return (
    <section
      id="inquire"
      aria-labelledby="inquire-heading"
      className="bg-[#f7f5f0] py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="07"
          label="Start a project"
          meta="Replies within one working day"
          headingId="inquire-heading"
          title="Send a brief and get a written scope."
          aside="Select the type of project, share a few lines on what isn't working today, and receive a plain response with realistic dates and pricing in INR or USD."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-4">
            <div className="space-y-3 text-[14px]">
              <p className="font-mono text-[10.5px] text-[#66645e]">Direct contact</p>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="flex items-center gap-2.5 text-[#161614] hover:text-[#182d26]"
              >
                <Mail className="h-4 w-4 text-[#9c4a2d]" />
                <span className="text-rule-link">{STUDIO_CONFIG.email}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#161614] hover:text-[#182d26]"
              >
                <MessageCircle className="h-4 w-4 text-[#9c4a2d]" />
                <span className="text-rule-link">
                  WhatsApp · {STUDIO_CONFIG.whatsappDisplay}
                </span>
              </a>
              <a
                href={STUDIO_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#161614] hover:text-[#182d26]"
              >
                <Github className="h-4 w-4 text-[#9c4a2d]" />
                <span className="text-rule-link">
                  GitHub · {STUDIO_CONFIG.githubUsername}
                </span>
              </a>
            </div>

            <div className="border-t border-[#161614]/12 pt-6 text-[13.5px] leading-relaxed text-[#4d4c47]">
              <p className="font-mono text-[10.5px] text-[#66645e]">
                What happens after sending
              </p>
              <ol className="mt-3 space-y-2">
                <li>
                  <span className="mr-2 font-mono text-[10.5px] text-[#9c4a2d]">01</span>
                  You get a reference ID immediately.
                </li>
                <li>
                  <span className="mr-2 font-mono text-[10.5px] text-[#9c4a2d]">02</span>
                  I review your brief and reply {STUDIO_CONFIG.responseTime}.
                </li>
                <li>
                  <span className="mr-2 font-mono text-[10.5px] text-[#9c4a2d]">03</span>
                  We agree on scope and a fixed quote before starting.
                </li>
              </ol>
            </div>

            <div className="border-t border-[#161614]/12 pt-5 text-[12.5px] text-[#66645e]">
              <p>Already submitted a brief?</p>
              <Link href="/track" className="text-rule-link mt-1 inline-block text-[#182d26]">
                Check status on /track →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <LeadWizard preset={preset} source="homepage" />
          </div>
        </div>
      </div>
    </section>
  );
}
