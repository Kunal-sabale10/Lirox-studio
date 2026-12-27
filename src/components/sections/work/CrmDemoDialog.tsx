"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  LayoutDashboard,
  Phone,
  PhoneCall,
  PhoneOff,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type CrmStage = "New" | "In Review" | "Quoted" | "Scheduled" | "Completed";

export interface CrmRecord {
  id: string;
  lead: string;
  contact: string;
  need: string;
  owner: string;
  followUp: string;
  callWindow?: string;
  callbackDone?: boolean;
  stage: CrmStage;
  note: string;
}

export interface CrmActivityEntry {
  id: string;
  actor: string;
  text: string;
  time: string;
}

export const INITIAL_CRM_DEMO_RECORDS: CrmRecord[] = [
  {
    id: "EX-101",
    lead: "Sample Lead A",
    contact: "Operations Lead",
    need: "Website redesign",
    owner: "Desk A",
    followUp: "Today, 14:30",
    callWindow: "14:30",
    callbackDone: false,
    stage: "Quoted",
    note: "Reviewed page structure and mobile enquiry flow. Waiting on scope approval.",
  },
  {
    id: "EX-102",
    lead: "Sample Lead B",
    contact: "Sales Manager",
    need: "Custom CRM setup",
    owner: "Desk B",
    followUp: "Today, 16:00",
    callWindow: "16:00",
    callbackDone: false,
    stage: "In Review",
    note: "Replacing scattered call logs and spreadsheets with one shared follow-up desk.",
  },
  {
    id: "EX-103",
    lead: "Sample Lead C",
    contact: "Founder",
    need: "Internal workflow portal",
    owner: "Desk A",
    followUp: "Tomorrow, 10:00",
    callWindow: "10:00",
    callbackDone: false,
    stage: "Scheduled",
    note: "Moving recurring client status updates out of chat threads into one tracking view.",
  },
  {
    id: "EX-104",
    lead: "Sample Lead D",
    contact: "Business Owner",
    need: "Enquiry form & alerts",
    owner: "Desk B",
    followUp: "Tomorrow, 11:30",
    callWindow: "11:30",
    callbackDone: false,
    stage: "New",
    note: "Incoming enquiry logged from website form; ready for first discovery call.",
  },
  {
    id: "EX-105",
    lead: "Sample Lead E",
    contact: "Clinic Coordinator",
    need: "Appointment & lead desk",
    owner: "Desk A",
    followUp: "Friday, 15:00",
    stage: "Quoted",
    note: "Shared quote options for enquiry logging, callback reminders, and summary reports.",
  },
  {
    id: "EX-106",
    lead: "Sample Lead F",
    contact: "Director",
    need: "Reporting dashboard",
    owner: "Desk B",
    followUp: "Closed",
    stage: "Completed",
    note: "Completed handover walkthrough for sample stage reporting view.",
  },
];

export const INITIAL_CRM_ACTIVITY: CrmActivityEntry[] = [
  {
    id: "ev-1",
    actor: "Desk A",
    text: "Moved Sample Lead A to Quoted after scope review.",
    time: "Sample log",
  },
  {
    id: "ev-2",
    actor: "Desk B",
    text: "Scheduled callback for Sample Lead B at 16:00.",
    time: "Sample log",
  },
  {
    id: "ev-3",
    actor: "Desk A",
    text: "Logged discovery note on Sample Lead C.",
    time: "Sample log",
  },
];

export const STAGE_BADGE: Record<CrmStage, string> = {
  New: "bg-[#edeae3] text-[#484742] border-[#161614]/15",
  "In Review": "bg-[#f4e9e4] text-[#8c4527] border-[#8c4527]/20",
  Quoted: "bg-[#e8eef3] text-[#27445d] border-[#27445d]/20",
  Scheduled: "bg-[#e5eee9] text-[#1f533c] border-[#1f533c]/20",
  Completed: "bg-[#182d26] text-[#f7f5f0] border-[#182d26]",
};

type DemoTab = "leads" | "queue" | "activity";

export function CrmDemoDialog({
  dialogRef,
  records,
  activity,
  selectedId,
  onSelectId,
  onUpdateStage,
  onSaveNote,
  onToggleCallback,
  onDiscussCrm,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  records: CrmRecord[];
  activity: CrmActivityEntry[];
  selectedId: string;
  onSelectId: (id: string) => void;
  onUpdateStage: (id: string, stage: CrmStage) => void;
  onSaveNote: (id: string, note: string) => void;
  onToggleCallback: (id: string) => void;
  onDiscussCrm: () => void;
}) {
  const titleId = useId();
  const [tab, setTab] = useState<DemoTab>("leads");
  const [stageFilter, setStageFilter] = useState<CrmStage | "All">("All");
  const [noteDraft, setNoteDraft] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);
  const [callingId, setCallingId] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);

  const selected = useMemo(
    () => records.find((r) => r.id === selectedId) || records[0],
    [records, selectedId]
  );

  useEffect(() => {
    setNoteDraft(selected.note);
    setSavedNotice(false);
  }, [selected.id, selected.note]);

  useEffect(() => {
    if (!callingId) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [callingId]);

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = "";
      setCallingId(null);
      setSeconds(0);
    };
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
    }

    let pressedOutside = false;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [dialogRef]);

  const filtered = useMemo(
    () =>
      stageFilter === "All"
        ? records
        : records.filter((r) => r.stage === stageFilter),
    [records, stageFilter]
  );

  const callQueue = useMemo(
    () => records.filter((r) => Boolean(r.callWindow)),
    [records]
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

  const fmtTimer = (t: number) =>
    `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="m-auto max-h-[90vh] w-[min(1120px,calc(100vw-1.5rem))] overflow-hidden border border-[#161614]/20 bg-[#f7f5f0] p-0 text-[#161614] shadow-2xl backdrop:bg-[#161614]/55 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex max-h-[90vh] flex-col">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#161614]/12 bg-[#182d26] px-5 py-3.5 text-[#f7f5f0]">
          <div>
            <h1 id={titleId} className="text-[16px] font-semibold leading-tight">
              Interactive CRM Demonstration
            </h1>
            <p className="text-[12px] text-[#c7d3ce]">
              Prototype workspace · Fictional sample records only (resets on reload)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                onDiscussCrm();
              }}
              className="hidden min-h-[36px] items-center gap-1.5 rounded-[2px] bg-[#f7f5f0] px-3.5 text-[12.5px] font-medium text-[#161614] hover:bg-[#e5eee9] sm:inline-flex"
            >
              Discuss a CRM Project
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close CRM demonstration"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#f7f5f0]/25 text-[#f7f5f0] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Summary KPI strip */}
        <div className="grid grid-cols-2 gap-px border-b border-[#161614]/12 bg-[#161614]/12 sm:grid-cols-4">
          {[
            { label: "Open leads", value: counts.open },
            { label: "Callbacks pending", value: counts.dueCalls },
            { label: "Quoted", value: counts.quoted },
            { label: "Completed", value: counts.completed },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white px-4 py-3">
              <p className="text-[12px] text-[#615f59]">{kpi.label}</p>
              <p className="mt-0.5 text-[22px] font-semibold tabular-nums text-[#161614]">
                {String(kpi.value).padStart(2, "0")}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161614]/12 bg-[#f7f5f0] px-5 py-2.5">
          <div
            role="tablist"
            aria-label="CRM demo workspace views"
            className="flex flex-wrap gap-1.5"
          >
            {(
              [
                { id: "leads", label: "Leads & details", icon: Users },
                { id: "queue", label: "Call queue", icon: PhoneCall },
                { id: "activity", label: "Agent activity", icon: Activity },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-[13px] font-medium transition-colors",
                    active
                      ? "bg-[#182d26] text-[#f7f5f0]"
                      : "text-[#484742] hover:bg-[#edeae3] hover:text-[#161614]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
          {callingId && (
            <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#f4e9e4] px-2.5 py-1 text-[12px] font-medium text-[#8c4527]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9c4a2d]" />
              Sample call active · {fmtTimer(seconds)}
            </span>
          )}
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5">
          {tab === "leads" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-[#161614]">
                    Enquiry queue ({filtered.length})
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {(
                      ["All", "New", "In Review", "Quoted", "Scheduled", "Completed"] as const
                    ).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStageFilter(st)}
                        className={cn(
                          "rounded-[2px] border px-2 py-0.5 text-[11.5px] transition-colors",
                          stageFilter === st
                            ? "border-[#182d26] bg-[#182d26] text-[#f7f5f0]"
                            : "border-[#161614]/15 bg-white text-[#484742] hover:border-[#161614]/35"
                        )}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label="CRM leads table"
                  className="overflow-x-auto border border-[#161614]/12 bg-white"
                >
                  <table className="w-full min-w-[440px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-[#161614]/12 bg-[#f7f5f0] text-[12px] text-[#615f59]">
                        <th className="px-3.5 py-2.5 font-medium">Lead</th>
                        <th className="px-3 py-2.5 font-medium">Requirement</th>
                        <th className="px-3 py-2.5 font-medium">Owner</th>
                        <th className="px-3.5 py-2.5 text-right font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#161614]/10">
                      {filtered.map((r) => {
                        const isSel = r.id === selected.id;
                        return (
                          <tr
                            key={r.id}
                            onClick={() => onSelectId(r.id)}
                            className={cn(
                              "cursor-pointer transition-colors",
                              isSel ? "bg-[#e5ece9]/65" : "hover:bg-[#f7f5f0]/75"
                            )}
                          >
                            <td className="px-3.5 py-3">
                              <span className="block font-semibold text-[#161614]">
                                {r.lead}
                              </span>
                              <span className="text-[12px] text-[#615f59]">
                                {r.id} · {r.followUp}
                              </span>
                            </td>
                            <td className="px-3 py-3 text-[#484742]">{r.need}</td>
                            <td className="px-3 py-3 text-[12.5px] text-[#615f59]">
                              {r.owner}
                            </td>
                            <td className="px-3.5 py-3 text-right">
                              <span
                                className={cn(
                                  "inline-block whitespace-nowrap border px-2 py-0.5 text-[11.5px] font-medium",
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
              </div>

              {/* Details & note editor */}
              <div className="min-w-0 border border-[#161614]/12 bg-white p-5 lg:col-span-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#161614]/10 pb-4">
                  <div>
                    <p className="type-label text-[#9c4a2d]">
                      {selected.id} · {selected.owner}
                    </p>
                    <h2 className="mt-1 text-[19px] font-semibold text-[#161614]">
                      {selected.lead}
                    </h2>
                    <p className="text-[13px] text-[#615f59]">
                      {selected.contact} · {selected.need}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (callingId === selected.id) {
                        setCallingId(null);
                        setSeconds(0);
                      } else {
                        setCallingId(selected.id);
                        setSeconds(0);
                      }
                    }}
                    className={cn(
                      "inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] px-3 text-[12.5px] font-medium transition-colors",
                      callingId === selected.id
                        ? "bg-[#9c4a2d] text-[#f7f5f0]"
                        : "bg-[#182d26] text-[#f7f5f0] hover:bg-[#0f1f1a]"
                    )}
                  >
                    {callingId === selected.id ? (
                      <>
                        <PhoneOff className="h-3.5 w-3.5" />
                        End · {fmtTimer(seconds)}
                      </>
                    ) : (
                      <>
                        <Phone className="h-3.5 w-3.5" />
                        Start call timer
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3.5 flex items-center gap-1.5 text-[13px] text-[#484742]">
                  <Calendar className="h-3.5 w-3.5 text-[#9c4a2d]" />
                  Next follow-up: <strong className="font-medium text-[#161614]">{selected.followUp}</strong>
                </p>

                <div className="mt-4">
                  <label
                    htmlFor="modal-crm-stage"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#484742]"
                  >
                    Lead status
                  </label>
                  <select
                    id="modal-crm-stage"
                    value={selected.stage}
                    onChange={(e) =>
                      onUpdateStage(selected.id, e.target.value as CrmStage)
                    }
                    className="ed-field min-h-[42px] py-1.5 text-[14px]"
                  >
                    {(
                      ["New", "In Review", "Quoted", "Scheduled", "Completed"] as CrmStage[]
                    ).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="modal-crm-note"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#484742]"
                  >
                    Follow-up note
                  </label>
                  <textarea
                    id="modal-crm-note"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => {
                      setNoteDraft(e.target.value);
                      setSavedNotice(false);
                    }}
                    className="ed-field text-[14px]"
                  />
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSaveNote(selected.id, noteDraft);
                        setSavedNotice(true);
                        window.setTimeout(() => setSavedNotice(false), 1800);
                      }}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] bg-[#182d26] px-4 text-[13px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save note
                    </button>
                    {savedNotice && (
                      <span role="status" className="text-[12.5px] text-[#1f533c]">
                        Updated in demo
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "queue" && (
            <div className="border border-[#161614]/12 bg-white">
              <div className="flex items-center justify-between border-b border-[#161614]/12 bg-[#f7f5f0] px-4 py-3 text-[13px]">
                <span className="font-semibold text-[#161614]">
                  Scheduled callback queue
                </span>
                <span className="text-[#615f59]">
                  {counts.dueCalls} pending sample callbacks
                </span>
              </div>
              <ul className="divide-y divide-[#161614]/10">
                {callQueue.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-[14.5px] font-semibold",
                          item.callbackDone
                            ? "text-[#615f59] line-through"
                            : "text-[#161614]"
                        )}
                      >
                        {item.lead} · {item.need}
                      </p>
                      <p className="mt-0.5 flex items-center gap-2 text-[12.5px] text-[#615f59]">
                        <Clock className="h-3.5 w-3.5" />
                        <span>
                          {item.followUp} · Assigned: {item.owner}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectId(item.id);
                          setTab("leads");
                        }}
                        className="text-rule-link text-[13px] font-medium text-[#182d26]"
                      >
                        Open brief
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCallback(item.id)}
                        className={cn(
                          "inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] border px-3 text-[12.5px] font-medium transition-colors",
                          item.callbackDone
                            ? "border-[#1f533c]/30 bg-[#e5eee9] text-[#1f533c]"
                            : "border-[#161614]/20 bg-white text-[#161614] hover:border-[#182d26]"
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                        {item.callbackDone ? "Completed" : "Mark called"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "activity" && (
            <div className="border border-[#161614]/12 bg-white">
              <div className="flex items-center justify-between border-b border-[#161614]/12 bg-[#f7f5f0] px-4 py-3 text-[13px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#161614]">
                  <LayoutDashboard className="h-3.5 w-3.5 text-[#9c4a2d]" />
                  Recent desk activity
                </span>
                <span className="text-[#615f59]">Live preview updates</span>
              </div>
              <ul className="divide-y divide-[#161614]/10">
                {activity.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-[13.5px]"
                  >
                    <p className="text-[#161614]">
                      <span className="mr-2 rounded-[2px] bg-[#edeae3] px-1.5 py-0.5 text-[11.5px] font-medium text-[#484742]">
                        {ev.actor}
                      </span>
                      {ev.text}
                    </p>
                    <span className="text-[12px] text-[#615f59]">{ev.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
