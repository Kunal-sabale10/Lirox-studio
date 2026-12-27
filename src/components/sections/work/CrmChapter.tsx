"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  PhoneCall,
  Users,
} from "lucide-react";
import type { ServiceOption, WorkProject } from "@/lib/site-config";
import { StatusTag } from "@/components/ui/AtelierMarks";
import {
  CrmDemoDialog,
  INITIAL_CRM_ACTIVITY,
  INITIAL_CRM_DEMO_RECORDS,
  STAGE_BADGE,
  type CrmActivityEntry,
  type CrmRecord,
  type CrmStage,
} from "@/components/sections/work/CrmDemoDialog";
import { cn } from "@/lib/utils";

type DeskView = "leads" | "queue" | "activity";

export function CrmChapter({
  project,
  onSelectService,
}: {
  project: WorkProject;
  onSelectService: (service: ServiceOption) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [records, setRecords] = useState<CrmRecord[]>(INITIAL_CRM_DEMO_RECORDS);
  const [activity, setActivity] = useState<CrmActivityEntry[]>(INITIAL_CRM_ACTIVITY);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_CRM_DEMO_RECORDS[0].id);
  const [view, setView] = useState<DeskView>("leads");

  const selected = useMemo(
    () => records.find((r) => r.id === selectedId) || records[0],
    [records, selectedId]
  );

  const counts = useMemo(() => {
    const open = records.filter((r) => r.stage !== "Completed").length;
    const dueCalls = records.filter(
      (r) => r.callWindow && !r.callbackDone
    ).length;
    const quoted = records.filter((r) => r.stage === "Quoted").length;
    const completed = records.filter((r) => r.stage === "Completed").length;
    return { open, dueCalls, quoted, completed };
  }, [records]);

  const callQueue = useMemo(
    () => records.filter((r) => Boolean(r.callWindow)),
    [records]
  );

  const logEvent = (actor: string, text: string) => {
    setActivity((prev) => [
      { id: `ev-${Date.now()}`, actor, text, time: "Just now" },
      ...prev.slice(0, 7),
    ]);
  };

  const handleUpdateStage = (id: string, nextStage: CrmStage) => {
    const target = records.find((r) => r.id === id);
    if (!target || target.stage === nextStage) return;
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, stage: nextStage } : r))
    );
    logEvent(target.owner, `Updated ${target.lead} status to ${nextStage}.`);
  };

  const handleSaveNote = (id: string, note: string) => {
    const target = records.find((r) => r.id === id);
    if (!target) return;
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, note } : r))
    );
    logEvent(target.owner, `Saved follow-up note for ${target.lead}.`);
  };

  const handleToggleCallback = (id: string) => {
    const target = records.find((r) => r.id === id);
    if (!target) return;
    const nextDone = !target.callbackDone;
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, callbackDone: nextDone } : r))
    );
    logEvent(
      target.owner,
      nextDone
        ? `Marked callback done for ${target.lead}.`
        : `Reopened callback for ${target.lead}.`
    );
  };

  const openDemo = () => {
    dialogRef.current?.showModal();
  };

  return (
    <article
      id="chapter-02"
      aria-labelledby="chapter-02-title"
      className="border-b border-[#161614]/12 py-14 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Large balanced CRM product interface (left 8 columns) */}
        <div
          data-work-visual
          className="min-w-0 overflow-hidden border border-[#161614]/15 bg-white lg:col-span-8"
        >
          <div className="grid md:grid-cols-[152px_minmax(0,1fr)]">
            {/* Slim dark-forest app rail inside the CRM surface only */}
            <div className="flex flex-row items-center justify-between gap-2 bg-[#182d26] px-3.5 py-2.5 text-[#f7f5f0] md:flex-col md:items-stretch md:justify-between md:px-3 md:py-4">
              <div>
                <p className="hidden px-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b4c4be] md:block">
                  CRM Desk
                </p>
                <div
                  role="tablist"
                  aria-label="CRM interface views"
                  className="flex flex-row gap-1 md:flex-col"
                >
                  {(
                    [
                      { id: "leads", label: "Leads", icon: Users },
                      { id: "queue", label: "Call queue", icon: PhoneCall },
                      { id: "activity", label: "Activity", icon: Activity },
                    ] as const
                  ).map((tabItem) => {
                    const Icon = tabItem.icon;
                    const active = view === tabItem.id;
                    return (
                      <button
                        key={tabItem.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setView(tabItem.id)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-[2px] px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors",
                          active
                            ? "bg-[#f7f5f0] text-[#161614]"
                            : "text-[#cfd8d4] hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{tabItem.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="hidden border-t border-[#f7f5f0]/14 px-2 pt-3 text-[11px] text-[#a7b7b1] md:block">
                Sample data
              </div>
            </div>

            {/* Main CRM content area */}
            <div className="min-w-0">
              {/* Compact dashboard KPI bar */}
              <div className="grid grid-cols-2 gap-px border-b border-[#161614]/12 bg-[#161614]/10 sm:grid-cols-4">
                {[
                  { label: "Open leads", value: counts.open },
                  { label: "Callbacks due", value: counts.dueCalls },
                  { label: "Quoted", value: counts.quoted },
                  { label: "Completed", value: counts.completed },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-[#f7f5f0] px-3.5 py-2.5">
                    <p className="text-[11px] text-[#615f59]">{kpi.label}</p>
                    <p className="text-[20px] font-semibold leading-tight tabular-nums text-[#161614]">
                      {String(kpi.value).padStart(2, "0")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Active CRM view */}
              {view === "leads" && (
                <div className="grid divide-y divide-[#161614]/10 xl:grid-cols-12 xl:divide-x xl:divide-y-0">
                  {/* Lead queue table */}
                  <div
                    tabIndex={0}
                    role="region"
                    aria-label="Sample CRM lead queue"
                    className="min-w-0 overflow-x-auto xl:col-span-7"
                  >
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-[#161614]/12 bg-white text-[11.5px] text-[#615f59]">
                          <th className="px-3.5 py-2.5 font-medium">Lead</th>
                          <th className="hidden px-3 py-2.5 font-medium sm:table-cell">
                            Need
                          </th>
                          <th className="px-3.5 py-2.5 text-right font-medium">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#161614]/8">
                        {records.slice(0, 5).map((r) => {
                          const isSel = r.id === selected.id;
                          return (
                            <tr
                              key={r.id}
                              onClick={() => setSelectedId(r.id)}
                              className={cn(
                                "cursor-pointer transition-colors",
                                isSel
                                  ? "bg-[#e5ece9]/60"
                                  : "hover:bg-[#f7f5f0]/80"
                              )}
                            >
                              <td className="px-3.5 py-3">
                                <span className="block font-semibold text-[#161614]">
                                  {r.lead}
                                </span>
                                <span className="text-[11.5px] text-[#615f59]">
                                  {r.owner} · {r.followUp}
                                </span>
                                <span className="mt-0.5 block text-[12px] text-[#484742] sm:hidden">
                                  {r.need}
                                </span>
                              </td>
                              <td className="hidden px-3 py-3 text-[#484742] sm:table-cell">
                                {r.need}
                              </td>
                              <td className="px-3.5 py-3 text-right">
                                <span
                                  className={cn(
                                    "inline-block whitespace-nowrap border px-2 py-0.5 text-[11px] font-medium",
                                    STAGE_BADGE[r.stage]
                                  )}
                                >
                                  {r.stage}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Customer details & follow-up pane */}
                  <div className="flex min-w-0 flex-col justify-between bg-[#faf9f6] p-4 xl:col-span-5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="type-label text-[#9c4a2d]">
                            {selected.id} · {selected.owner}
                          </p>
                          <p className="mt-0.5 text-[16px] font-semibold text-[#161614]">
                            {selected.lead}
                          </p>
                          <p className="text-[12px] text-[#615f59]">
                            {selected.contact}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 border px-2 py-0.5 text-[11px] font-medium",
                            STAGE_BADGE[selected.stage]
                          )}
                        >
                          {selected.stage}
                        </span>
                      </div>

                      <p className="mt-3 text-[13px] leading-[1.55] text-[#484742]">
                        {selected.note}
                      </p>

                      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-[#182d26]">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#9c4a2d]" />
                        <span>Follow-up: {selected.followUp}</span>
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#161614]/10 pt-3">
                      <button
                        type="button"
                        onClick={openDemo}
                        className="text-rule-link inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#182d26]"
                      >
                        Edit notes, status & call timer →
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {view === "queue" && (
                <div className="divide-y divide-[#161614]/10">
                  <div className="flex items-center justify-between bg-[#faf9f6] px-4 py-2.5 text-[12px] text-[#615f59]">
                    <span className="font-medium text-[#161614]">
                      Upcoming callbacks
                    </span>
                    <span>{counts.dueCalls} pending</span>
                  </div>
                  {callQueue.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[13px]"
                    >
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "font-semibold",
                            item.callbackDone
                              ? "text-[#615f59] line-through"
                              : "text-[#161614]"
                          )}
                        >
                          {item.lead} · {item.need}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[#615f59]">
                          <Clock className="h-3 w-3" />
                          <span>
                            {item.followUp} · {item.owner}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleCallback(item.id)}
                        className={cn(
                          "inline-flex min-h-[32px] items-center gap-1 rounded-[2px] border px-2.5 text-[12px] font-medium transition-colors",
                          item.callbackDone
                            ? "border-[#1f533c]/30 bg-[#e5eee9] text-[#1f533c]"
                            : "border-[#161614]/18 bg-white text-[#161614] hover:border-[#182d26]"
                        )}
                      >
                        <Check className="h-3 w-3" />
                        {item.callbackDone ? "Done" : "Mark called"}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {view === "activity" && (
                <div className="divide-y divide-[#161614]/10">
                  <div className="flex items-center justify-between bg-[#faf9f6] px-4 py-2.5 text-[12px] text-[#615f59]">
                    <span className="font-medium text-[#161614]">
                      Agent activity log
                    </span>
                    <span>Sample desk entries</span>
                  </div>
                  {activity.slice(0, 5).map((ev) => (
                    <div
                      key={ev.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-[13px]"
                    >
                      <p className="text-[#161614]">
                        <span className="mr-2 rounded-[2px] bg-[#edeae3] px-1.5 py-0.5 text-[11px] font-medium text-[#484742]">
                          {ev.actor}
                        </span>
                        {ev.text}
                      </p>
                      <span className="text-[11.5px] text-[#615f59]">
                        {ev.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Subtle sample notice */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#161614]/10 bg-[#faf9f6] px-4 py-2 text-[11.5px] text-[#615f59]">
                <span>Select any row or switch tabs to inspect sample workflow data.</span>
                <span>Prototype · Fictional records</span>
              </div>
            </div>
          </div>
        </div>

        {/* Adjacent project explanation (right 4 columns) */}
        <div data-work-reveal className="min-w-0 lg:col-span-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="type-label text-[#9c4a2d]">№ {project.index}</span>
            <StatusTag status={project.status} />
            <span className="text-[13px] text-[#615f59]">{project.category}</span>
          </div>

          <h3
            id="chapter-02-title"
            className="mt-3.5 text-[clamp(1.6rem,2.3vw,2.1rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#161614]"
          >
            Sales, leads and follow-ups in one place.
          </h3>

          <p className="mt-3 text-[15.5px] leading-[1.6] text-[#484742]">
            {project.summary}
          </p>

          <ul className="mt-5 space-y-2 border-t border-[#161614]/12 pt-5 text-[14.5px] text-[#484742]">
            {project.functionality.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#9c4a2d]">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[12.5px] text-[#615f59]">
            {project.stack.join(" · ")}
          </p>

          <div className="mt-6 flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={openDemo}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[14px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
            >
              Explore CRM Demonstration
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
              <button
                type="button"
                onClick={() => onSelectService("CRM development")}
                className="text-rule-link inline-flex items-center gap-1 font-medium text-[#182d26]"
              >
                Discuss a CRM Project
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <Link
                href={`/work/${project.slug}`}
                className="text-rule-link font-medium text-[#161614]"
              >
                View case study
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Native accessible interactive CRM demonstration dialog */}
      <CrmDemoDialog
        dialogRef={dialogRef}
        records={records}
        activity={activity}
        selectedId={selectedId}
        onSelectId={setSelectedId}
        onUpdateStage={handleUpdateStage}
        onSaveNote={handleSaveNote}
        onToggleCallback={handleToggleCallback}
        onDiscussCrm={() => onSelectService("CRM development")}
      />
    </article>
  );
}
