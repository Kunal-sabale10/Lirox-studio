"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { type ServiceOption } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";
import { cn } from "@/lib/utils";

interface ServiceDetail {
  id: "websites" | "crm" | "applications";
  index: string;
  discipline: string;
  title: string;
  problem: string;
  expectation: string;
  service: ServiceOption;
  ctaLabel: string;
  secondary?: { label: string; service: ServiceOption };
  caption: string;
}

const SERVICES_CONTENT: ServiceDetail[] = [
  {
    id: "websites",
    index: "01",
    discipline: "Business websites",
    title: "Business websites and redesigns",
    problem:
      "Dated layouts, slow phone loading, and buried service details push potential customers away before they enquire.",
    expectation:
      "Clear service pages, mobile-first layouts, restaurant or company sites, and simple enquiry forms built to drive conversations.",
    service: "Website development",
    ctaLabel: "Get a Website Quote",
    secondary: { label: "Website Redesign", service: "Website redesign" },
    caption: "Illustrative desktop & mobile layout",
  },
  {
    id: "crm",
    index: "02",
    discipline: "CRM systems",
    title: "Custom CRM systems",
    problem:
      "Spreadsheets, sticky notes, and scattered chat threads make it easy to miss leads, history, and follow-up dates.",
    expectation:
      "One organized workspace for lead tracking, customer pipelines, follow-up reminders, activity history, and team dashboards.",
    service: "CRM development",
    ctaLabel: "Build a CRM",
    caption: "Illustrative sample pipeline data",
  },
  {
    id: "applications",
    index: "03",
    discipline: "Custom software",
    title: "Custom software and automation",
    problem:
      "Repetitive manual updates, disconnected forms, and rigid off-the-shelf tools slow small teams down as work grows.",
    expectation:
      "Web applications, internal tools, and connected workflows built directly around how your team handles daily operations.",
    service: "Custom applications",
    ctaLabel: "Discuss Your Project",
    secondary: { label: "Business Automation", service: "Business automation" },
    caption: "Illustrative connected workflow",
  },
];

function WebsitesPreview() {
  return (
    <div className="flex h-full min-h-[256px] flex-col justify-between gap-3 bg-[#f7f5f0] p-4 lg:min-h-[280px]">
      <div className="flex items-center justify-between border-b border-[#161614]/10 pb-2 text-[11px] text-[#615f59]">
        <span className="font-semibold text-[#161614]">Company Name</span>
        <span className="hidden sm:inline lg:hidden xl:inline">
          Services · Work · Contact
        </span>
        <span className="sm:hidden lg:inline xl:hidden">Menu</span>
      </div>

      <div className="my-auto grid grid-cols-[minmax(0,1fr)_72px] items-stretch gap-3 py-3">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="font-serif text-[17px] leading-[1.2] text-[#161614]">
            Clear pages built around customer questions.
          </p>
          <p className="mt-1.5 text-[12px] leading-[1.45] text-[#484742]">
            Fast phone layouts and direct enquiry routes.
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <span className="inline-block whitespace-nowrap bg-[#182d26] px-2.5 py-1 text-[10.5px] font-medium text-[#f7f5f0]">
              Request quote
            </span>
            <span className="whitespace-nowrap text-[10.5px] text-[#484742] underline underline-offset-2">
              Services
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="flex flex-col justify-between border border-[#161614]/14 bg-white p-2"
        >
          <div className="mx-auto h-[3px] w-7 bg-[#161614]/18" />
          <div className="space-y-1.5 py-2">
            <div className="h-1.5 w-4/5 bg-[#161614]/75" />
            <div className="h-1 w-full bg-[#161614]/16" />
            <div className="h-1 w-2/3 bg-[#161614]/16" />
            <div className="mt-1.5 h-8 bg-[#e7e4dc]" />
          </div>
          <div className="bg-[#182d26] py-1 text-center text-[9px] font-medium text-[#f7f5f0]">
            Enquire
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#615f59]">Responsive across desktop & mobile</p>
    </div>
  );
}

function CrmPreview() {
  const rows = [
    { item: "Website redesign", stage: "Quoted", cls: "bg-[#e8eef3] text-[#27445d]" },
    { item: "Lead qualification", stage: "In Review", cls: "bg-[#f4e9e4] text-[#8c4527]" },
    { item: "Client onboarding", stage: "Scheduled", cls: "bg-[#e5eee9] text-[#1f533c]" },
    { item: "Booking enquiry", stage: "New", cls: "bg-[#edeae3] text-[#484742]" },
  ];

  return (
    <div className="flex h-full min-h-[256px] flex-col justify-between gap-3 bg-[#f7f5f0] p-4 lg:min-h-[280px]">
      <div className="flex items-center justify-between border-b border-[#161614]/10 pb-2 text-[11px]">
        <span className="font-semibold text-[#161614]">CRM lead pipeline</span>
        <span className="text-[#615f59]">Sample</span>
      </div>

      <ul className="my-auto divide-y divide-[#161614]/8 py-1">
        {rows.map((r) => (
          <li
            key={r.item}
            className="flex min-w-0 items-center justify-between gap-2 py-1.5 text-[12px]"
          >
            <span className="truncate font-medium text-[#161614]">{r.item}</span>
            <span
              className={cn(
                "shrink-0 whitespace-nowrap px-2 py-0.5 text-[10.5px] font-medium",
                r.cls
              )}
            >
              {r.stage}
            </span>
          </li>
        ))}
      </ul>

      <p className="text-[11px] text-[#615f59]">Stages, notes & follow-up reminders</p>
    </div>
  );
}

function SoftwarePreview() {
  const steps = [
    { step: "01", title: "Request submitted", note: "Validated intake form" },
    { step: "02", title: "Record organized", note: "Status & reference ID" },
    { step: "03", title: "Team alerted", note: "Email & status tracking" },
  ];

  return (
    <div className="flex h-full min-h-[256px] flex-col justify-between gap-3 bg-[#f7f5f0] p-4 lg:min-h-[280px]">
      <div className="flex items-center justify-between border-b border-[#161614]/10 pb-2 text-[11px]">
        <span className="font-semibold text-[#161614]">Workflow overview</span>
        <span className="text-[#615f59]">Flow</span>
      </div>

      <ol className="my-auto space-y-2 py-1">
        {steps.map((s) => (
          <li
            key={s.step}
            className="flex min-w-0 items-center gap-3 border border-[#161614]/10 bg-white px-3 py-2"
          >
            <span className="type-label shrink-0 text-[#9c4a2d]">{s.step}</span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold leading-tight text-[#161614]">
                {s.title}
              </p>
              <p className="truncate text-[11px] text-[#615f59]">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="text-[11px] text-[#615f59]">Tailored to your daily operations</p>
    </div>
  );
}

export function ServicesIndexSection({
  onSelectService,
}: {
  onSelectService: (service: ServiceOption) => void;
}) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0] py-16 lg:py-24"
    >
      <div className="wrap">
        <SectionHeader
          section="01"
          label="Services"
          meta="Three focused areas"
          headingId="services-heading"
          title="What Lirox Studio builds for your business."
          aside="Every engagement starts with the workflow problem to solve — whether a faster website, an organized CRM, or custom internal software."
        />

        {/* Balanced grid: 1 col mobile, horizontal split md tablet, 3 equal-height cols lg+ desktop */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {SERVICES_CONTENT.map((item) => (
            <article
              key={item.id}
              aria-labelledby={`service-title-${item.id}`}
              className="flex min-w-0 flex-col border border-[#161614]/14 bg-white transition-colors hover:border-[#182d26]/35"
            >
              <div className="grid flex-1 gap-0 md:grid-cols-12 md:items-stretch lg:flex lg:flex-col">
                {/* Preview area: inline with its own card on every screen size */}
                <div className="min-w-0 border-b border-[#161614]/12 bg-[#f7f5f0] md:order-2 md:col-span-5 md:h-full md:border-b-0 md:border-l lg:order-1 lg:h-auto lg:min-h-[280px] lg:border-b lg:border-l-0">
                  {item.id === "websites" && <WebsitesPreview />}
                  {item.id === "crm" && <CrmPreview />}
                  {item.id === "applications" && <SoftwarePreview />}
                </div>

                {/* Copy & CTA area */}
                <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6 md:order-1 md:col-span-7 lg:order-2">
                  <div className="flex items-center gap-2.5">
                    <span className="type-label tabular-nums text-[#9c4a2d]">
                      {item.index}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#615f59]">
                      {item.discipline}
                    </span>
                  </div>

                  <h3
                    id={`service-title-${item.id}`}
                    className="mt-2.5 text-[clamp(1.25rem,1.45vw,1.45rem)] font-semibold leading-[1.2] tracking-[-0.018em] text-[#161614]"
                  >
                    {item.title}
                  </h3>

                  <div className="mt-4 space-y-2.5 text-[14.5px] leading-[1.58] text-[#484742]">
                    <p>
                      <strong className="font-semibold text-[#161614]">
                        Problem:{" "}
                      </strong>
                      {item.problem}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#161614]">
                        Delivered:{" "}
                      </strong>
                      {item.expectation}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-6">
                    <button
                      type="button"
                      onClick={() => onSelectService(item.service)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[2px] bg-[#182d26] px-4 text-[13.5px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
                    >
                      {item.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {item.secondary && (
                      <button
                        type="button"
                        onClick={() => onSelectService(item.secondary!.service)}
                        className="text-rule-link whitespace-nowrap text-[13.5px] font-medium text-[#161614]"
                      >
                        {item.secondary.label}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
