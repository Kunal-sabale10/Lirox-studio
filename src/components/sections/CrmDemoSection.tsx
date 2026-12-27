"use client";

import React, { useEffect, useState } from "react";
import { Phone, PhoneOff, Save } from "lucide-react";
import { SectionHeader } from "@/components/ui/AtelierMarks";
import { cn } from "@/lib/utils";

type DemoStage = "New" | "In review" | "Quoted" | "Scheduled" | "Won";
type DemoTab = "leads" | "followups" | "calls" | "summary";

interface DemoRecord {
  id: string;
  company: string;
  project: string;
  channel: string;
  due: string;
  stage: DemoStage;
  note: string;
}

const INITIAL_RECORDS: DemoRecord[] = [
  {
    id: "EX-101",
    company: "Example: Dental practice",
    project: "Booking website & enquiry form",
    channel: "Website form",
    due: "Today, 16:00",
    stage: "Quoted",
    note: "Waiting for feedback on page list and appointment form slots.",
  },
  {
    id: "EX-102",
    company: "Example: Freight broker",
    project: "Lead pipeline & callback queue",
    channel: "WhatsApp",
    due: "Tomorrow, 10:30",
    stage: "In review",
    note: "Needs call notes linked to customer records and CSV export.",
  },
  {
    id: "EX-103",
    company: "Example: Architecture office",
    project: "Editorial website redesign",
    channel: "Email",
    due: "Friday",
    stage: "New",
    note: "Asked for faster mobile pages and simpler project archive editing.",
  },
  {
    id: "EX-104",
    company: "Example: Bakery & cafe",
    project: "Online ordering & pickup slots",
    channel: "Phone",
    due: "Completed",
    stage: "Won",
    note: "Scoped menu categories, WhatsApp confirmation, and opening hours.",
  },
];

const STAGE_STYLE: Record<DemoStage, string> = {
  New: "bg-[#edeae3] text-[#4d4c47]",
  "In review": "bg-[#f4e9e4] text-[#8c4527]",
  Quoted: "bg-[#e8eef3] text-[#27445d]",
  Scheduled: "bg-[#182d26] text-[#f7f5f0]",
  Won: "bg-[#e5eee9] text-[#1f533c]",
};

export function CrmDemoSection() {
  const [tab, setTab] = useState<DemoTab>("leads");
  const [records, setRecords] = useState<DemoRecord[]>(INITIAL_RECORDS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_RECORDS[0].id);
  const [noteDraft, setNoteDraft] = useState<string>(INITIAL_RECORDS[0].note);
  const [noteSaved, setNoteSaved] = useState(false);

  const [callingId, setCallingId] = useState<string | null>(null);
  const [callSeconds, setCallSeconds] = useState(0);

  useEffect(() => {
    if (!callingId) return;
    const t = window.setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [callingId]);

  const selected = records.find((r) => r.id === selectedId) || records[0];

  const selectRow = (r: DemoRecord) => {
    setSelectedId(r.id);
    setNoteDraft(r.note);
    setNoteSaved(false);
  };

  const updateStage = (id: string, stage: DemoStage) => {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, stage } : r)));
  };

  const saveNote = () => {
    setRecords((prev) =>
      prev.map((r) => (r.id === selected.id ? { ...r, note: noteDraft } : r))
    );
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 1800);
  };

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const activeCounts = records.reduce(
    (acc, r) => {
      acc[r.stage] = (acc[r.stage] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const openFollowUps = records.filter((r) => r.stage !== "Won").length;

  return (
    <section
      id="crm-demo"
      aria-labelledby="crm-demo-heading"
      className="border-b border-[#161614]/12 bg-[#edeae3] py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="03"
          label="Software workbench"
          meta="Illustrative sample records — local only"
          headingId="crm-demo-heading"
          title="Inside a working CRM and call queue."
          aside="Click any record, update its stage, edit a follow-up note, or test the callback timer. Nothing submitted in this demo leaves your browser."
        />

        {/* Compact live overview strip */}
        <div className="mt-8 grid grid-cols-2 gap-px border border-[#161614]/14 bg-[#161614]/14 sm:grid-cols-4">
          {[
            { label: "Total sample records", val: String(records.length).padStart(2, "0") },
            { label: "Open follow-ups", val: String(openFollowUps).padStart(2, "0") },
            { label: "Quoted or scheduled", val: String((activeCounts.Quoted || 0) + (activeCounts.Scheduled || 0)).padStart(2, "0") },
            { label: "Completed (Won)", val: String(activeCounts.Won || 0).padStart(2, "0") },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#f7f5f0] px-4 py-3.5">
              <p className="font-mono text-[10px] text-[#66645e]">{stat.label}</p>
              <p className="mt-1 font-mono text-[20px] font-medium tabular-nums text-[#161614]">
                {stat.val}
              </p>
            </div>
          ))}
        </div>

        {/* CRM application shell */}
        <div className="atelier-grid-frame mt-4 grid border border-[#161614]/16 bg-white md:grid-cols-12">
          {/* Sidebar */}
          <aside className="flex flex-row gap-1 overflow-x-auto border-b border-[#161614]/10 bg-[#f7f5f0] p-3 md:col-span-12 lg:col-span-2 lg:flex-col lg:border-b-0 lg:border-r lg:p-4">
            {(
              [
                { id: "leads", label: "Leads" },
                { id: "followups", label: "Follow-ups" },
                { id: "calls", label: "Call queue" },
                { id: "summary", label: "Summary" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={tab === item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  "shrink-0 rounded-[2px] px-3 py-2 text-left text-[13px] transition-colors",
                  tab === item.id
                    ? "bg-[#182d26] font-medium text-[#f7f5f0]"
                    : "text-[#4d4c47] hover:bg-[#161614]/5 hover:text-[#161614]"
                )}
              >
                {item.label}
              </button>
            ))}
          </aside>

          {/* Main pane */}
          <div className="p-4 sm:p-6 md:col-span-7 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#161614]/10 pb-3">
              <span className="font-mono text-[11px] text-[#161614]">
                {tab === "leads"
                  ? "All leads (4 sample rows)"
                  : tab === "followups"
                    ? "Pending follow-ups"
                    : tab === "calls"
                      ? "Callback desk"
                      : "Stage summary"}
              </span>
              <span className="bg-[#edeae3] px-2 py-0.5 font-mono text-[10px] text-[#4d4c47]">
                Sample data
              </span>
            </div>

            {tab === "summary" ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(["New", "In review", "Quoted", "Scheduled", "Won"] as DemoStage[]).map(
                  (st) => (
                    <div key={st} className="border border-[#161614]/10 bg-[#f7f5f0] p-4">
                      <p className="font-mono text-[10.5px] text-[#66645e]">{st}</p>
                      <p className="mt-2 font-mono text-2xl font-medium tabular-nums text-[#161614]">
                        {activeCounts[st] || 0}
                      </p>
                    </div>
                  )
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[400px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[#161614]/12 font-mono text-[10.5px] text-[#66645e]">
                      <th className="pb-2.5 pr-3 font-normal">Record</th>
                      <th className="pb-2.5 pr-3 font-normal">
                        {tab === "calls" ? "Channel" : "Due"}
                      </th>
                      <th className="pb-2.5 text-right font-normal">Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#161614]/8">
                    {records
                      .filter((r) =>
                        tab === "followups" ? r.stage !== "Won" : true
                      )
                      .map((r) => (
                        <tr
                          key={r.id}
                          onClick={() => selectRow(r)}
                          className={cn(
                            "cursor-pointer transition-colors",
                            selected.id === r.id
                              ? "bg-[#edeae3]/85"
                              : "hover:bg-[#f7f5f0]"
                          )}
                        >
                          <td className="py-3 pr-3">
                            <p className="font-medium text-[#161614]">{r.company}</p>
                            <p className="text-[12px] text-[#66645e]">{r.project}</p>
                          </td>
                          <td className="py-3 pr-3 font-mono text-[11px] text-[#4d4c47]">
                            {tab === "calls" ? r.channel : r.due}
                          </td>
                          <td className="py-3 text-right">
                            <span
                              className={cn(
                                "inline-block px-2 py-0.5 font-mono text-[10.5px]",
                                STAGE_STYLE[r.stage]
                              )}
                            >
                              {r.stage}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Inspector panel */}
          <div className="border-t border-[#161614]/10 bg-[#f7f5f0] p-5 md:col-span-5 md:border-l md:border-t-0 lg:col-span-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[10.5px] text-[#66645e]">
                  <span className="text-[#9c4a2d]">{selected.id}</span> ·{" "}
                  {selected.channel}
                </p>
                <h3 className="mt-1 text-[16px] font-medium text-[#161614]">
                  {selected.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (callingId === selected.id) {
                    setCallingId(null);
                    setCallSeconds(0);
                  } else {
                    setCallingId(selected.id);
                    setCallSeconds(0);
                  }
                }}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-[2px] px-3 py-1.5 font-mono text-[10.5px] transition-colors",
                  callingId === selected.id
                    ? "bg-[#9c4a2d] text-[#f7f5f0]"
                    : "border border-[#161614]/20 bg-white text-[#161614] hover:border-[#182d26]"
                )}
              >
                {callingId === selected.id ? (
                  <>
                    <PhoneOff className="h-3 w-3" />
                    End {formatTimer(callSeconds)}
                  </>
                ) : (
                  <>
                    <Phone className="h-3 w-3" />
                    Simulate call
                  </>
                )}
              </button>
            </div>

            <div className="mt-5">
              <label
                htmlFor="crm-demo-stage"
                className="block font-mono text-[10.5px] text-[#66645e]"
              >
                Stage
              </label>
              <select
                id="crm-demo-stage"
                value={selected.stage}
                onChange={(e) => updateStage(selected.id, e.target.value as DemoStage)}
                className="ed-field mt-1.5 min-h-[40px] py-1.5 text-[13px]"
              >
                {(["New", "In review", "Quoted", "Scheduled", "Won"] as DemoStage[]).map(
                  (st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="crm-demo-note"
                className="block font-mono text-[10.5px] text-[#66645e]"
              >
                Follow-up note
              </label>
              <textarea
                id="crm-demo-note"
                rows={4}
                value={noteDraft}
                onChange={(e) => {
                  setNoteDraft(e.target.value);
                  setNoteSaved(false);
                }}
                className="ed-field mt-1.5 min-h-[96px] resize-y text-[13px]"
              />
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={saveNote}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] bg-[#182d26] px-3.5 text-[12.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save note
                </button>
                {noteSaved && (
                  <span role="status" className="font-mono text-[11px] text-[#1f533c]">
                    Saved locally
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
