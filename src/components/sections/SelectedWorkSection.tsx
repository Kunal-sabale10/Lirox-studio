"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Monitor, Send, Smartphone } from "lucide-react";
import { WORK_PROJECTS } from "@/lib/site-config";
import { SectionHeader, StatusTag } from "@/components/ui/AtelierMarks";
import { cn } from "@/lib/utils";

function AnaghPreviewPlate() {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="atelier-grid-frame border border-[#161614]/14 bg-[#edeae3] p-3 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] text-[#4d4c47]">
          anagh-consultancy.concept / layout preview
        </span>
        <div
          role="group"
          aria-label="Anagh viewport preview"
          className="inline-flex border border-[#161614]/15 bg-white p-0.5 font-mono text-[10px]"
        >
          <button
            type="button"
            aria-pressed={view === "desktop"}
            onClick={() => setView("desktop")}
            className={cn(
              "inline-flex items-center gap-1 px-2 py-1 transition-colors",
              view === "desktop"
                ? "bg-[#182d26] text-[#f7f5f0]"
                : "text-[#4d4c47] hover:text-[#161614]"
            )}
          >
            <Monitor className="h-3 w-3" /> Desktop
          </button>
          <button
            type="button"
            aria-pressed={view === "mobile"}
            onClick={() => setView("mobile")}
            className={cn(
              "inline-flex items-center gap-1 px-2 py-1 transition-colors",
              view === "mobile"
                ? "bg-[#182d26] text-[#f7f5f0]"
                : "text-[#4d4c47] hover:text-[#161614]"
            )}
          >
            <Smartphone className="h-3 w-3" /> Mobile
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto border border-[#161614]/12 bg-white transition-all duration-200",
          view === "mobile" ? "max-w-[300px] p-5" : "w-full p-6 sm:p-8"
        )}
      >
        <div className="flex items-center justify-between border-b border-[#161614]/10 pb-3 text-[11px]">
          <span className="font-medium text-[#161614]">Anagh Consultancy</span>
          <span className="font-mono text-[10px] text-[#66645e]">
            {view === "mobile" ? "Menu" : "Practice · Method · Contact"}
          </span>
        </div>
        <div
          className={cn(
            "mt-7 grid gap-6",
            view === "desktop" ? "sm:grid-cols-12" : "grid-cols-1"
          )}
        >
          <div className={view === "desktop" ? "sm:col-span-7" : ""}>
            <p className="font-mono text-[10px] text-[#9c4a2d]">
              Independent advisory
            </p>
            <p className="mt-2 font-serif text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.2] text-[#161614]">
              Clarity before commitment in business advisory.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-[#4d4c47]">
              Plain engagement outlines, calm typography, and a direct booking
              route instead of crowded dropdown menus.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 bg-[#182d26] px-3 py-1.5 text-[11px] font-medium text-[#f7f5f0]">
              Schedule a call →
            </div>
          </div>
          <div
            className={cn(
              "border-t border-[#161614]/10 pt-4 text-[12px]",
              view === "desktop" && "sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"
            )}
          >
            <p className="font-mono text-[10px] text-[#66645e]">Practice index</p>
            <ul className="mt-2.5 divide-y divide-[#161614]/8 text-[#161614]">
              <li className="py-2">01 · Strategy reviews</li>
              <li className="py-2">02 · Compliance setup</li>
              <li className="py-2">03 · Financial planning</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function GenChatInlinePreview() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "user",
      text: "Draft a short reply explaining how a CRM build usually starts.",
    },
    {
      role: "assistant",
      text: "Sample reply: We start with a 20-minute note review, map your lead stages and call notes, then share a fixed scope and quote before coding.",
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev.slice(-2),
      { role: "user", text: trimmed },
      {
        role: "assistant",
        text: "Local prototype reply — no live model API is connected here. In production, this streams real server responses.",
      },
    ]);
    setInput("");
  };

  return (
    <div className="atelier-grid-frame flex h-full flex-col justify-between border border-[#161614]/14 bg-white">
      <div className="flex items-center justify-between border-b border-[#161614]/10 bg-[#f7f5f0] px-4 py-2.5">
        <span className="font-mono text-[10.5px] text-[#161614]">genchat / thread</span>
        <span className="font-mono text-[10px] text-[#66645e]">Local mock replies</span>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        {messages.map((m, idx) => (
          <div
            key={`${m.role}-${idx}`}
            className={cn(
              "max-w-[90%] px-3.5 py-2.5 text-[12.5px] leading-relaxed",
              m.role === "user"
                ? "ml-auto bg-[#182d26] text-[#f7f5f0]"
                : "border border-[#161614]/10 bg-[#f7f5f0] text-[#161614]"
            )}
          >
            {m.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSend}
        className="flex items-center gap-2 border-t border-[#161614]/10 bg-[#f7f5f0] p-2.5"
      >
        <label htmlFor="genchat-inline-input" className="sr-only">
          Type a test message in GenChat
        </label>
        <input
          id="genchat-inline-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message to test the composer..."
          className="min-h-[38px] flex-1 border border-[#161614]/16 bg-white px-3 text-[12.5px] text-[#161614] placeholder:text-[#7f7c75] focus:border-[#182d26] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#182d26] px-3.5 text-[12px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
        >
          Send
          <Send className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}

function StudentOsPreview() {
  const [tasks, setTasks] = useState([
    { id: "t1", course: "CS 302", label: "Review database indexing lab notes", due: "Today", done: false },
    { id: "t2", course: "MGT 210", label: "Submit case memo draft (PDF)", due: "Thu", done: true },
    { id: "t3", course: "CS 314", label: "Outline API contract for group app", due: "Mon", done: false },
  ]);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div className="border border-[#161614]/14 bg-white">
      <div className="flex items-center justify-between border-b border-[#161614]/10 bg-[#f7f5f0] px-4 py-2.5">
        <span className="font-mono text-[10.5px] text-[#161614]">student-os / week-07</span>
        <span className="font-mono text-[10px] text-[#66645e]">Sample semester data</span>
      </div>
      <div className="grid divide-y divide-[#161614]/10 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
        <div className="p-4 sm:col-span-5">
          <p className="font-mono text-[10px] text-[#9c4a2d]">Schedule</p>
          <ul className="mt-3 space-y-2 text-[12px]">
            <li className="flex justify-between gap-2">
              <span className="text-[#161614]">09:30 · Systems Lab</span>
              <span className="font-mono text-[10px] text-[#66645e]">Room B2</span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="text-[#161614]">11:15 · Data Modeling</span>
              <span className="font-mono text-[10px] text-[#66645e]">Hall 4</span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="text-[#161614]">14:00 · Focus Block</span>
              <span className="font-mono text-[10px] text-[#1f533c]">Library</span>
            </li>
          </ul>
        </div>
        <div className="p-4 sm:col-span-7">
          <p className="font-mono text-[10px] text-[#66645e]">Deadlines (click to check off)</p>
          <ul className="mt-2.5 divide-y divide-[#161614]/8">
            {tasks.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  aria-pressed={t.done}
                  onClick={() => toggle(t.id)}
                  className="flex w-full items-center justify-between gap-3 py-2 text-left text-[12.5px]"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-4 w-4 shrink-0 items-center justify-center border",
                        t.done
                          ? "border-[#182d26] bg-[#182d26] text-[#f7f5f0]"
                          : "border-[#161614]/25 bg-white"
                      )}
                    >
                      {t.done && <Check className="h-2.5 w-2.5" />}
                    </span>
                    <span className={cn(t.done && "text-[#66645e] line-through")}>
                      <span className="mr-1.5 font-mono text-[10px] text-[#9c4a2d]">
                        {t.course}
                      </span>
                      {t.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-[#66645e]">
                    {t.due}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const [pipeline, anagh, crmDesk, genchat, studentOs] = WORK_PROJECTS;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0] py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="02"
          label="Selected work"
          meta="Exhibition № 01 — 05"
          headingId="work-heading"
          title="Five projects, each presented by what it actually is."
          aside="Every entry states whether it is live code running in this repository, an interactive prototype, or a structural concept — zero invented clients or metrics."
        />

        {/* № 01 — Panoramic full-width visual (Live in this site) */}
        <article className="border-b border-[#161614]/12 py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="atelier-grid-frame grid border border-[#161614]/14 bg-[#edeae3] sm:grid-cols-12 lg:col-span-7">
              {/* Admin console enquiries view */}
              <div className="flex flex-col justify-between bg-[#182d26] p-5 text-[#f7f5f0] sm:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-[#f7f5f0]/15 pb-2.5">
                    <span className="font-mono text-[10px] text-[#d8e0dd]">
                      /admin · desk
                    </span>
                    <span className="font-mono text-[9.5px] text-[#a7b7b1]">
                      Protected
                    </span>
                  </div>
                  <ul className="mt-3.5 divide-y divide-[#f7f5f0]/10 text-[11px]">
                    <li className="py-2">
                      <span className="font-mono text-[9.5px] text-[#d9c1b5]">
                        LT-2026-4821A
                      </span>
                      <p className="mt-0.5 text-[#f7f5f0]">Website redesign</p>
                    </li>
                    <li className="py-2">
                      <span className="font-mono text-[9.5px] text-[#d9c1b5]">
                        LT-2026-3914B
                      </span>
                      <p className="mt-0.5 text-[#cfd8d4]">Lead CRM & desk</p>
                    </li>
                    <li className="py-2">
                      <span className="font-mono text-[9.5px] text-[#d9c1b5]">
                        LT-2026-2108C
                      </span>
                      <p className="mt-0.5 text-[#cfd8d4]">Booking portal</p>
                    </li>
                  </ul>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f7f5f0]/15 pt-2.5 font-mono text-[9.5px] text-[#a7b7b1]">
                  <span>Sample IDs</span>
                  <span>CSV export</span>
                </div>
              </div>
              <div className="flex flex-col justify-between bg-white p-5 sm:col-span-7 sm:p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[#161614]/10 pb-2.5">
                    <span className="font-mono text-[10.5px] text-[#4d4c47]">
                      /track · status portal
                    </span>
                    <span className="font-mono text-[10px] text-[#1f533c]">
                      Live route
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[11px] text-[#182d26]">
                    LT-2026-4821A
                  </p>
                  <p className="mt-1 text-[16px] font-medium text-[#161614]">
                    Client enquiry status lookup
                  </p>
                  <div className="mt-4 grid grid-cols-5 gap-1.5">
                    {["New", "Review", "Quote", "Build", "Done"].map((label, i) => (
                      <div key={label} className="space-y-1">
                        <div
                          className={cn(
                            "h-[2px]",
                            i <= 2 ? "bg-[#182d26]" : "bg-[#161614]/14"
                          )}
                        />
                        <span className="block font-mono text-[9.5px] text-[#66645e]">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-5 border-t border-[#161614]/10 pt-3 text-[12px] text-[#4d4c47]">
                  PostgreSQL RLS schema, Zod validation, honeypot/timing guards, and protected admin console.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] text-[#9c4a2d]">
                  № {pipeline.index}
                </span>
                <StatusTag status={pipeline.status} />
                <span className="font-mono text-[10.5px] text-[#66645e]">
                  {pipeline.category}
                </span>
              </div>
              <h3 className="mt-4 text-[clamp(1.35rem,2vw,1.8rem)] font-medium tracking-[-0.02em] text-[#161614]">
                {pipeline.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#4d4c47]">
                {pipeline.summary}
              </p>
              <ul className="mt-4 space-y-1.5 text-[13px] text-[#4d4c47]">
                {pipeline.functionality.slice(0, 3).map((fn) => (
                  <li key={fn} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#9c4a2d]">—</span>
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px]">
                <Link
                  href={`/work/${pipeline.slug}`}
                  className="text-rule-link inline-flex items-center gap-1 font-medium text-[#161614]"
                >
                  Read dossier
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/track" className="text-rule-link text-[#182d26]">
                  Inspect /track →
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* № 02 — Asymmetrical split layout with Desktop/Mobile viewport toggle */}
        <article className="border-b border-[#161614]/12 py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:order-1 lg:col-span-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] text-[#9c4a2d]">
                  № {anagh.index}
                </span>
                <StatusTag status={anagh.status} />
              </div>
              <h3 className="mt-4 text-[clamp(1.35rem,2vw,1.7rem)] font-medium tracking-[-0.02em] text-[#161614]">
                {anagh.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#4d4c47]">
                {anagh.summary}
              </p>
              <p className="mt-4 font-mono text-[10.5px] text-[#66645e]">
                {anagh.stack.join(" · ")}
              </p>
              <Link
                href={`/work/${anagh.slug}`}
                className="text-rule-link mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#161614]"
              >
                Read dossier
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:order-2 lg:col-span-8">
              <AnaghPreviewPlate />
            </div>
          </div>
        </article>

        {/* № 03 — Detailed dark-forest-framed software presentation */}
        <article className="border-b border-[#161614]/12 py-12 lg:py-16">
          <div className="grid gap-8 bg-[#182d26] p-6 text-[#f7f5f0] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] text-[#d9c1b5]">
                  № {crmDesk.index}
                </span>
                <span className="border border-[#f7f5f0]/25 px-2 py-0.5 font-mono text-[10.5px] text-[#f7f5f0]">
                  {crmDesk.status}
                </span>
              </div>
              <h3 className="mt-4 text-[clamp(1.35rem,2vw,1.75rem)] font-medium tracking-[-0.02em] text-[#f7f5f0]">
                {crmDesk.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#cfd8d4]">
                {crmDesk.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-[13.5px]">
                <a
                  href="#crm-demo"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] bg-[#f7f5f0] px-4 font-medium text-[#161614] hover:bg-[#e5eee9]"
                >
                  Open live workbench
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href={`/work/${crmDesk.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1 text-[#d8e0dd] underline decoration-[#f7f5f0]/30 underline-offset-4 hover:text-white"
                >
                  Read dossier
                </Link>
              </div>
            </div>

            <div className="border border-[#f7f5f0]/15 bg-[#f7f5f0] p-4 text-[#161614] sm:p-5 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#161614]/10 pb-2.5">
                <span className="font-mono text-[10.5px] text-[#161614]">
                  call-desk / overview
                </span>
                <span className="font-mono text-[10px] text-[#66645e]">
                  Sample queue
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2.5 font-mono text-[10.5px]">
                <div className="border border-[#161614]/10 bg-white p-3">
                  <span className="text-[#66645e]">Open</span>
                  <p className="mt-1 text-[18px] font-medium text-[#161614]">03</p>
                </div>
                <div className="border border-[#161614]/10 bg-white p-3">
                  <span className="text-[#66645e]">Callbacks</span>
                  <p className="mt-1 text-[18px] font-medium text-[#9c4a2d]">02</p>
                </div>
                <div className="border border-[#161614]/10 bg-white p-3">
                  <span className="text-[#66645e]">Closed</span>
                  <p className="mt-1 text-[18px] font-medium text-[#1f533c]">01</p>
                </div>
              </div>
              <div className="mt-3 divide-y divide-[#161614]/8 border border-[#161614]/10 bg-white px-3 text-[12px]">
                <div className="flex items-center justify-between py-2.5">
                  <span>Callback · Freight enquiry desk</span>
                  <span className="font-mono text-[10px] text-[#8c4527]">10:30</span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span>Follow-up · Dental booking site</span>
                  <span className="font-mono text-[10px] text-[#27445d]">16:00</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* № 04 — Interactive GenChat product preview */}
        <article className="border-b border-[#161614]/12 py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] text-[#9c4a2d]">
                  № {genchat.index}
                </span>
                <StatusTag status={genchat.status} />
              </div>
              <h3 className="mt-4 text-[clamp(1.35rem,2vw,1.7rem)] font-medium tracking-[-0.02em] text-[#161614]">
                {genchat.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#4d4c47]">
                {genchat.summary} Send a short message right in the preview to
                try the composer layout.
              </p>
              <Link
                href={`/work/${genchat.slug}`}
                className="text-rule-link mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#161614]"
              >
                Read dossier
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <GenChatInlinePreview />
            </div>
          </div>
        </article>

        {/* № 05 — Student OS interactive academic planner */}
        <article className="border-b border-[#161614]/12 py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:order-1 lg:col-span-7">
              <StudentOsPreview />
            </div>
            <div className="lg:order-2 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] text-[#9c4a2d]">
                  № {studentOs.index}
                </span>
                <StatusTag status={studentOs.status} />
              </div>
              <h3 className="mt-4 text-[clamp(1.35rem,2vw,1.7rem)] font-medium tracking-[-0.02em] text-[#161614]">
                {studentOs.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#4d4c47]">
                {studentOs.summary}
              </p>
              <Link
                href={`/work/${studentOs.slug}`}
                className="text-rule-link mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[#161614]"
              >
                Read dossier
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </article>

        {/* Compact curated project index ledger */}
        <div className="pt-12">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <p className="font-mono text-[11px] text-[#66645e]">
              Complete project index (01–05)
            </p>
            <p className="font-mono text-[10.5px] text-[#66645e]">
              Status reflects actual build maturity
            </p>
          </div>
          <div className="overflow-x-auto border-t border-[#161614]/15">
            <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#161614]/12 font-mono text-[10.5px] text-[#66645e]">
                  <th className="py-3 pr-4 font-normal">№</th>
                  <th className="py-3 pr-4 font-normal">Project</th>
                  <th className="py-3 pr-4 font-normal">Discipline</th>
                  <th className="py-3 pr-4 font-normal">Status</th>
                  <th className="py-3 text-right font-normal">Dossier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#161614]/10">
                {WORK_PROJECTS.map((p) => (
                  <tr key={p.slug} className="hover:bg-[#edeae3]/50">
                    <td className="py-3.5 pr-4 font-mono text-[11px] text-[#9c4a2d]">
                      {p.index}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-[#161614]">
                      {p.title}
                    </td>
                    <td className="py-3.5 pr-4 text-[#4d4c47]">{p.category}</td>
                    <td className="py-3.5 pr-4">
                      <StatusTag status={p.status} />
                    </td>
                    <td className="py-3.5 text-right">
                      <Link
                        href={`/work/${p.slug}`}
                        className="text-rule-link font-mono text-[11px] text-[#182d26]"
                      >
                        Open →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
