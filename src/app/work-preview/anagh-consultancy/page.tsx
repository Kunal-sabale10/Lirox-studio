import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Anagh Consultancy — Website Concept Preview",
  description:
    "Editorial business advisory website concept developed by Lirox Studio.",
  robots: { index: false, follow: false },
};

const PRACTICE_AREAS = [
  {
    num: "01",
    title: "Strategy reviews",
    summary:
      "Structured business evaluations written in plain English before major hiring, pricing, or expansion decisions.",
    cadence: "Quarterly or project-based",
  },
  {
    num: "02",
    title: "Compliance & governance",
    summary:
      "Clear documentation calendars and internal review checklists so founders know what is due and who owns it.",
    cadence: "Ongoing advisory",
  },
  {
    num: "03",
    title: "Financial planning",
    summary:
      "Cash-flow visibility and monthly reporting packs replacing scattered spreadsheet summaries.",
    cadence: "Monthly cadence",
  },
  {
    num: "04",
    title: "Operational handovers",
    summary:
      "Practical standard operating outlines when businesses transition key accounts or leadership roles.",
    cadence: "Milestone engagement",
  },
] as const;

export default async function AnaghConceptPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ capture?: string }>;
}) {
  const params = await searchParams;
  const isCapture = params.capture === "1";

  return (
    <div className="min-h-screen bg-[#f5f2ec] text-[#17191a]">
      {!isCapture && (
        <div className="border-b border-[#17191a]/12 bg-[#17191a] px-5 py-2.5 text-[12.5px] text-[#edeae3]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3">
            <span>
              Website concept preview ·{" "}
              <strong className="font-medium text-white">
                Not a delivered client website
              </strong>
            </span>
            <Link
              href="/#chapter-01"
              className="inline-flex items-center gap-1.5 text-[#f5f2ec] underline decoration-[#f5f2ec]/40 underline-offset-4 hover:decoration-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Selected Work
            </Link>
          </div>
        </div>
      )}

      {/* Editorial navigation */}
      <header className="border-b border-[#17191a]/12 bg-[#faf8f4]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-6 py-4 sm:px-10">
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif text-[22px] font-medium tracking-[-0.02em] text-[#17191a]">
              Anagh
            </span>
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#7a6144]">
              Consultancy
            </span>
          </div>

          <nav
            aria-label="Anagh concept navigation"
            className="hidden items-center gap-8 text-[14px] text-[#4c4d4a] md:flex"
          >
            <a href="#practices" className="hover:text-[#17191a]">
              Practice areas
            </a>
            <a href="#approach" className="hover:text-[#17191a]">
              Advisory method
            </a>
            <a href="#briefings" className="hover:text-[#17191a]">
              Briefings
            </a>
            <a href="#contact" className="hover:text-[#17191a]">
              Enquiries
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#1a3029] px-4 text-[13.5px] font-medium text-[#f5f2ec] transition-colors hover:bg-[#10201b]"
          >
            Book a consultation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Main editorial hero composition */}
      <main>
        <section className="border-b border-[#17191a]/12 bg-[#faf8f4]">
          <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-12">
            {/* Left advisory statement */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7a6144]">
                Independent business advisory · Concept layout
              </p>

              <h1 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.35rem,4vw,3.55rem)] font-normal leading-[1.08] tracking-[-0.022em] text-[#17191a]">
                Clarity before commitment in every major decision.
              </h1>

              <p className="mt-5 max-w-[48ch] text-[16.5px] leading-[1.6] text-[#4c4d4a]">
                Anagh Consultancy supports founders and operating teams with
                structured reviews, calm financial reporting, and plain-English
                governance guidance — organized without unnecessary complexity.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#1a3029] px-6 text-[14.5px] font-medium text-[#f5f2ec] hover:bg-[#10201b]"
                >
                  Schedule an introductory call
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#practices"
                  className="text-[14.5px] font-medium text-[#17191a] underline decoration-[#17191a]/30 underline-offset-4 hover:decoration-[#1a3029]"
                >
                  Review practice areas
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#17191a]/12 pt-5 text-[13px]">
                <div>
                  <p className="font-serif text-[19px] text-[#17191a]">Plain scope</p>
                  <p className="mt-1 text-[#5f5d57]">
                    Written deliverables agreed upfront
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[19px] text-[#17191a]">Direct desk</p>
                  <p className="mt-1 text-[#5f5d57]">
                    Single advisor point of contact
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[19px] text-[#17191a]">Clear cadence</p>
                  <p className="mt-1 text-[#5f5d57]">
                    Monthly and quarterly review rhythms
                  </p>
                </div>
              </div>
            </div>

            {/* Right architectural practice ledger */}
            <aside
              id="practices"
              aria-label="Practice areas overview"
              className="border-t-2 border-[#1a3029] bg-[#f1ede5] px-6 py-5 sm:px-7 lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-[#17191a]/12 pb-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#1a3029]">
                  Practice Index
                </span>
                <span className="font-mono text-[11px] text-[#5f5d57]">
                  01 — 04
                </span>
              </div>

              <ol className="divide-y divide-[#17191a]/12">
                {PRACTICE_AREAS.map((area) => (
                  <li key={area.num} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-[#7a6144]">
                          {area.num}
                        </span>
                        <h2 className="font-serif text-[19px] font-normal text-[#17191a]">
                          {area.title}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-1.5 pl-7 text-[13.5px] leading-[1.52] text-[#4c4d4a]">
                      {area.summary}
                    </p>
                    <p className="mt-1.5 pl-7 text-[11.5px] font-medium text-[#7a6144]">
                      {area.cadence}
                    </p>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        {/* Bottom band visible in clean editorial scroll */}
        <section
          id="approach"
          className="border-b border-[#17191a]/12 bg-[#1a3029] text-[#f5f2ec]"
        >
          <div className="mx-auto grid max-w-[1240px] gap-8 px-6 py-10 sm:px-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#cbb89f]">
                Advisory Method
              </p>
              <p className="mt-2 font-serif text-[24px] leading-[1.2] text-white">
                Three calm steps from question to action plan.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3 md:col-span-8">
              <div>
                <p className="font-mono text-[11px] text-[#cbb89f]">01</p>
                <p className="mt-1 text-[14.5px] font-semibold text-white">
                  Diagnostic brief
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#cfd8d4]">
                  Map open decisions, reporting gaps, and key timelines.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#cbb89f]">02</p>
                <p className="mt-1 text-[14.5px] font-semibold text-white">
                  Structured memo
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#cfd8d4]">
                  Concise written recommendations with trade-offs laid out.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#cbb89f]">03</p>
                <p className="mt-1 text-[14.5px] font-semibold text-white">
                  Follow-through check
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#cfd8d4]">
                  Scheduled review calls so agreed plans stay on track.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet briefings & contact anchor for browsable concept */}
        <section id="briefings" className="mx-auto max-w-[1240px] px-6 py-14 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7a6144]">
                Direct Enquiry
              </p>
              <h2 className="mt-3 font-serif text-[30px] leading-[1.16] text-[#17191a]">
                Start with a concise summary of what needs attention.
              </h2>
              <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.6] text-[#4c4d4a]">
                This page is a concept demonstration built by Lirox Studio to
                show calm editorial information hierarchy for advisory firms.
              </p>
            </div>
            <div
              id="contact"
              className="border border-[#17191a]/12 bg-[#faf8f4] p-6 sm:p-8 lg:col-span-7"
            >
              <p className="text-[14px] font-semibold text-[#17191a]">
                Sample consultation inquiry layout
              </p>
              <p className="mt-1 text-[13.5px] text-[#5f5d57]">
                Static layout preview — to enquire about building a website like
                this, return to Lirox Studio.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-b border-[#17191a]/25 pb-2 text-[13.5px] text-[#5f5d57]">
                  Full name
                </div>
                <div className="border-b border-[#17191a]/25 pb-2 text-[13.5px] text-[#5f5d57]">
                  Company & role
                </div>
                <div className="border-b border-[#17191a]/25 pb-2 text-[13.5px] text-[#5f5d57] sm:col-span-2">
                  Primary topic (Strategy · Compliance · Reporting)
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/?service=Website%20development#inquire"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#1a3029] px-5 text-[14px] font-medium text-[#f5f2ec] hover:bg-[#10201b]"
                >
                  Discuss a website like this
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#chapter-01"
                  className="text-[14px] text-[#17191a] underline decoration-[#17191a]/30 underline-offset-4"
                >
                  Return to Selected Work
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
