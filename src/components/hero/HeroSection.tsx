"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/site-config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

type PreviewTab = "leads" | "pipeline" | "activity";
type LeadStage = "New" | "In Review" | "Quoted" | "Scheduled";

interface SampleLead {
  id: string;
  title: string;
  contact: string;
  need: string;
  followUp: string;
  stage: LeadStage;
  summary: string;
}

const INITIAL_SAMPLE_LEADS: SampleLead[] = [
  {
    id: "S-01",
    title: "Sample Lead A",
    contact: "Operations Lead · Retail",
    need: "Custom CRM & follow-up desk",
    followUp: "Next follow-up: Tomorrow, 11:00",
    stage: "Quoted",
    summary:
      "Needs one centralized place to record incoming enquiries, assign owners, and track scheduled callbacks.",
  },
  {
    id: "S-02",
    title: "Sample Lead B",
    contact: "Founder · Advisory Firm",
    need: "Business website redesign",
    followUp: "Next follow-up: Friday",
    stage: "In Review",
    summary:
      "Replacing an outdated site with clearer service pages, faster mobile loading, and a direct enquiry form.",
  },
  {
    id: "S-03",
    title: "Sample Lead C",
    contact: "Manager · Services Team",
    need: "Internal tracking portal",
    followUp: "Next follow-up: Scheduled",
    stage: "Scheduled",
    summary:
      "Looking to move recurring client updates and document handovers out of scattered email threads.",
  },
  {
    id: "S-04",
    title: "Sample Lead D",
    contact: "Owner · Local Business",
    need: "Enquiry & booking form",
    followUp: "Next follow-up: Awaiting review",
    stage: "New",
    summary:
      "Wants website visitors to submit structured requests instead of incomplete phone messages.",
  },
];

const STAGE_STYLES: Record<LeadStage, string> = {
  New: "bg-[#edeae3] text-[#484742] border-[#161614]/15",
  "In Review": "bg-[#f4e9e4] text-[#8c4527] border-[#8c4527]/20",
  Quoted: "bg-[#e8eef3] text-[#27445d] border-[#27445d]/20",
  Scheduled: "bg-[#e5eee9] text-[#1f533c] border-[#1f533c]/20",
};

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Understand the requirement",
    detail:
      "We discuss your business, identify the problem, and establish what needs to be built.",
  },
  {
    num: "02",
    title: "Design and development",
    detail:
      "We define the scope, develop the solution, and review the work along the way.",
  },
  {
    num: "03",
    title: "Launch and handover",
    detail:
      "We test the finished product, deliver the agreed work, and explain how to use and manage it.",
  },
] as const;

function HeroCrmShowcase() {
  const [tab, setTab] = useState<PreviewTab>("leads");
  const [leads, setLeads] = useState<SampleLead[]>(INITIAL_SAMPLE_LEADS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_SAMPLE_LEADS[0].id);
  const [activityLog, setActivityLog] = useState<
    Array<{ id: string; text: string; time: string }>
  >([
    { id: "a1", text: "Sample Lead A moved to Quoted with scope summary.", time: "Sample log" },
    { id: "a2", text: "Sample Lead B enquiry received via website form.", time: "Sample log" },
    { id: "a3", text: "Follow-up reminder set for Sample Lead C.", time: "Sample log" },
  ]);

  const selected = leads.find((l) => l.id === selectedId) || leads[0];

  const handleStageChange = (id: string, nextStage: LeadStage) => {
    const target = leads.find((l) => l.id === id);
    if (!target || target.stage === nextStage) return;
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, stage: nextStage } : l))
    );
    setActivityLog((prev) => [
      {
        id: `ev-${Date.now()}`,
        text: `${target.title} status updated from ${target.stage} to ${nextStage}.`,
        time: "Just now",
      },
      ...prev.slice(0, 4),
    ]);
  };

  const countsByStage = leads.reduce(
    (acc, l) => {
      acc[l.stage] = (acc[l.stage] || 0) + 1;
      return acc;
    },
    {} as Record<LeadStage, number>
  );

  return (
    <figure className="atelier-grid-frame flex flex-col border border-[#161614]/15 bg-white">
      {/* Clear sample banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#182d26] px-4 py-2.5 text-[#f7f5f0]">
        <span className="text-[12.5px] font-medium">
          Interactive CRM Preview — Sample Data
        </span>
        <div
          role="tablist"
          aria-label="CRM preview views"
          className="flex items-center gap-1"
        >
          {(
            [
              { id: "leads", label: "Leads" },
              { id: "pipeline", label: "Pipeline" },
              { id: "activity", label: "Activity" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "rounded-[2px] px-2.5 py-1 text-[12px] font-medium transition-colors",
                tab === item.id
                  ? "bg-[#f7f5f0] text-[#161614]"
                  : "text-[#cfd8d4] hover:bg-white/10 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main preview area */}
      <div className="flex-1 p-4 sm:p-5">
        {tab === "leads" && (
          <div className="grid gap-5 md:grid-cols-12">
            {/* Enquiry list */}
            <div className="md:col-span-6">
              <div className="mb-2.5 flex items-center justify-between border-b border-[#161614]/10 pb-2 text-[12px] text-[#615f59]">
                <span>Customer enquiries</span>
                <span>{leads.length} sample items</span>
              </div>
              <div className="divide-y divide-[#161614]/8">
                {leads.map((lead) => {
                  const isActive = lead.id === selected.id;
                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => setSelectedId(lead.id)}
                      className={cn(
                        "flex w-full items-start justify-between gap-3 px-2.5 py-3 text-left transition-colors",
                        isActive ? "bg-[#f7f5f0]" : "hover:bg-[#f7f5f0]/60"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#161614]">
                          {lead.title}
                        </p>
                        <p className="truncate text-[13px] text-[#615f59]">
                          {lead.need}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 border px-2 py-0.5 text-[11.5px] font-medium",
                          STAGE_STYLES[lead.stage]
                        )}
                      >
                        {lead.stage}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected customer details */}
            <div className="flex flex-col justify-between border border-[#161614]/10 bg-[#f7f5f0] p-4 md:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="type-label text-[#9c4a2d]">{selected.id}</p>
                    <h3 className="mt-0.5 text-[17px] font-semibold text-[#161614]">
                      {selected.title}
                    </h3>
                    <p className="text-[13px] text-[#615f59]">
                      {selected.contact}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-[13.5px] leading-[1.55] text-[#484742]">
                  {selected.summary}
                </p>

                <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-[#182d26]">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{selected.followUp}</span>
                </p>
              </div>

              <div className="mt-4 border-t border-[#161614]/10 pt-3">
                <label
                  htmlFor="hero-crm-status"
                  className="mb-1.5 block text-[12px] font-medium text-[#484742]"
                >
                  Update lead status
                </label>
                <select
                  id="hero-crm-status"
                  value={selected.stage}
                  onChange={(e) =>
                    handleStageChange(selected.id, e.target.value as LeadStage)
                  }
                  className="ed-field min-h-[40px] py-1.5 text-[14px]"
                >
                  {(["New", "In Review", "Quoted", "Scheduled"] as LeadStage[]).map(
                    (st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
          </div>
        )}

        {tab === "pipeline" && (
          <div>
            <p className="mb-4 text-[13.5px] text-[#615f59]">
              Enquiries organized by stage so follow-ups stay visible. Change any
              status inside the Leads tab to see counts update here.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(["New", "In Review", "Quoted", "Scheduled"] as LeadStage[]).map(
                (stage) => (
                  <div
                    key={stage}
                    className="border border-[#161614]/12 bg-[#f7f5f0] p-3.5"
                  >
                    <p className="text-[12.5px] font-medium text-[#484742]">
                      {stage}
                    </p>
                    <p className="mt-1 text-[26px] font-semibold tabular-nums text-[#161614]">
                      {countsByStage[stage] || 0}
                    </p>
                    <ul className="mt-3 space-y-1.5 border-t border-[#161614]/10 pt-2.5 text-[12px] text-[#484742]">
                      {leads
                        .filter((l) => l.stage === stage)
                        .map((l) => (
                          <li key={l.id} className="truncate font-medium text-[#161614]">
                            {l.title}
                          </li>
                        ))}
                    </ul>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {tab === "activity" && (
          <div>
            <p className="mb-3 text-[13.5px] text-[#615f59]">
              Recent updates across the sample records. Status changes made in
              this preview appear here immediately.
            </p>
            <ul className="divide-y divide-[#161614]/10">
              {activityLog.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-start justify-between gap-3 py-3 text-[13.5px]"
                >
                  <span className="flex items-start gap-2 text-[#161614]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#182d26]" />
                    <span>{ev.text}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-[12px] text-[#615f59]">
                    <Clock className="h-3 w-3" />
                    {ev.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#161614]/10 bg-[#f7f5f0] px-4 py-2.5 text-[12px] text-[#615f59]">
        <span>Demonstrates lead tracking, status updates, and follow-up visibility.</span>
        <span>Fictional sample data</span>
      </figcaption>
    </figure>
  );
}

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0]"
    >
      <div className="wrap py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[13px] font-medium text-[#615f59]">
              <span className="type-label shrink-0 whitespace-nowrap text-[#9c4a2d]">§ 00</span>
              <span aria-hidden="true" className="text-[#161614]/25">
                /
              </span>
              <span>{STUDIO_CONFIG.name} · {STUDIO_CONFIG.atelierTag}</span>
            </p>

            <h1 id="hero-heading" className="type-hero mt-5 max-w-[16ch]">
              Websites and CRM software built around real work.
            </h1>

            <p className="type-body mt-5 max-w-[46ch]">
              {STUDIO_CONFIG.positioning} Founded by{" "}
              {STUDIO_CONFIG.founderName}, working directly with Indian and
              international businesses on practical websites, custom CRMs, and
              web applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#inquire"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#inquire", -64);
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#182d26] px-6 text-[15px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work", -64);
                }}
                className="text-rule-link inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-[#161614]"
              >
                View Selected Work
                <ArrowDownRight className="h-4 w-4 text-[#9c4a2d]" />
              </a>
            </div>
          </div>

          {/* Right featured Interactive CRM Showcase */}
          <div className="lg:col-span-7">
            <HeroCrmShowcase />
          </div>
        </div>

        {/* Client-focused 3-step strip replacing "Inside this edition" */}
        <div className="mt-14 border-t border-[#161614]/14 pt-10 lg:mt-18">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[#161614] sm:text-[25px]">
              From the first conversation to a working product.
            </h2>
            <p className="text-[14px] text-[#615f59]">
              Direct founder-led delivery · INR & USD quotes
            </p>
          </div>

          <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
            {JOURNEY_STEPS.map((item) => (
              <li
                key={item.num}
                className="border-t border-[#161614]/18 pt-4"
              >
                <span className="type-label text-[#9c4a2d]">{item.num}</span>
                <h3 className="mt-2 text-[17px] font-semibold text-[#161614]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#484742]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
