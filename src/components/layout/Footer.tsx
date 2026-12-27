import React from "react";
import Link from "next/link";
import { ArrowRight, Github, Mail, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, STUDIO_CONFIG } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#182d26] text-[#f7f5f0]">
      <div className="wrap py-16 md:py-20 lg:py-24">
        <div className="grid gap-10 border-b border-[#f7f5f0]/15 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#d9c1b5]">
              {STUDIO_CONFIG.name} · {STUDIO_CONFIG.atelierTag}
            </p>
            <h2 className="mt-3 max-w-[20ch] font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#f7f5f0]">
              Good software begins with a clear conversation.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <Link
              href="/#inquire"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#f7f5f0] px-6 text-[14.5px] font-medium text-[#161614] transition-colors hover:bg-[#e5eee9]"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-[#f7f5f0]/30 px-5 text-[14.5px] text-[#f7f5f0] transition-colors hover:border-[#f7f5f0]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-10 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-col leading-[0.94] text-[#f7f5f0]">
              <span className="text-[15px] font-semibold tracking-[0.14em]">
                {STUDIO_CONFIG.brandLine1}
              </span>
              <span className="mt-[3px] font-mono text-[9px] tracking-[0.24em] text-[#a7b7b1]">
                {STUDIO_CONFIG.brandLine2}
              </span>
            </div>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-[#d5deda]">
              {STUDIO_CONFIG.positioning} Founded by {STUDIO_CONFIG.founderName}.
            </p>
            <p className="mt-3 text-[13.5px] text-[#b4c4be]">
              {STUDIO_CONFIG.atelierTag} · INR & USD quotations
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[13px] font-semibold text-[#b4c4be]">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#dce3e0]">
                <li>
                  <Link href="/#services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#work" className="hover:text-white">
                    Selected work
                  </Link>
                </li>
                <li>
                  <Link href="/#process" className="hover:text-white">
                    Process
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-white">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[#b4c4be]">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#dce3e0]">
                <li>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 break-all hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#b4c4be]" />
                    {STUDIO_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#b4c4be]" />
                    {STUDIO_CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <Link href="/#inquire" className="hover:text-white">
                    Tell Us What You Need
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[#b4c4be]">Links</h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#dce3e0]">
                <li>
                  <a
                    href={STUDIO_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5 shrink-0 text-[#b4c4be]" />
                    GitHub ({STUDIO_CONFIG.githubUsername})
                  </a>
                </li>
                {STUDIO_CONFIG.linkedinUrl && (
                  <li>
                    <a
                      href={STUDIO_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      LinkedIn
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/track" className="hover:text-white">
                    Track an enquiry
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-[#f7f5f0]/14 pt-6 text-[13px] text-[#b4c4be] sm:flex-row">
          <p>
            © {year} {STUDIO_CONFIG.name} · Founded by {STUDIO_CONFIG.founderName}
          </p>
          <p>{STUDIO_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
}
