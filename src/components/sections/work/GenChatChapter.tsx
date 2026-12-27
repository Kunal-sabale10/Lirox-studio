"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MessageSquare,
  Plus,
  Send,
  Trash2,
} from "lucide-react";
import type { ServiceOption, WorkProject } from "@/lib/site-config";
import { StatusTag } from "@/components/ui/AtelierMarks";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  heading?: string;
  text: string;
  bullets?: string[];
}

interface ChatThread {
  id: string;
  title: string;
  group: "Today" | "Earlier";
  messages: ChatMessage[];
}

const INITIAL_THREADS: ChatThread[] = [
  {
    id: "crm-scope",
    title: "CRM scope checklist",
    group: "Today",
    messages: [
      {
        id: "m1",
        role: "user",
        text: "Outline the main decisions to agree on before building a sales CRM for a small team.",
      },
      {
        id: "m2",
        role: "assistant",
        heading: "Recommended pre-build checklist",
        text: "Before writing database tables or screens, settle four practical items:",
        bullets: [
          "Lead sources — list every place enquiries arrive (website form, WhatsApp, phone calls).",
          "Pipeline stages — keep statuses short enough that agents update them daily.",
          "Follow-up rules — define who owns the next callback and when reminders appear.",
          "Handover reports — pick the exact weekly summary the owner actually reads.",
        ],
      },
    ],
  },
  {
    id: "site-copy",
    title: "Website copy review",
    group: "Today",
    messages: [
      {
        id: "m3",
        role: "user",
        text: "How should an advisory homepage explain its services clearly?",
      },
      {
        id: "m4",
        role: "assistant",
        heading: "Structure that avoids clutter",
        text: "Replace vague slogans with concise sections a buyer can scan in under a minute:",
        bullets: [
          "One clear opening sentence naming who you help and the work you do.",
          "A numbered list of practice areas with plain scope descriptions.",
          "A single direct enquiry button rather than multiple competing pop-ups.",
        ],
      },
    ],
  },
  {
    id: "support-reply",
    title: "Support reply draft",
    group: "Earlier",
    messages: [
      {
        id: "m5",
        role: "user",
        text: "Draft a calm acknowledgement for a new project brief.",
      },
      {
        id: "m6",
        role: "assistant",
        heading: "Draft acknowledgement",
        text: "Thanks for sharing the project overview. I will review your requirements, note any clarifying questions, and reply with next steps once I have read through the brief.",
      },
    ],
  },
  {
    id: "onboarding",
    title: "Onboarding notes",
    group: "Earlier",
    messages: [
      {
        id: "m7",
        role: "user",
        text: "What belongs in a clean project handover packet?",
      },
      {
        id: "m8",
        role: "assistant",
        text: "Include repository access, deployment environment notes, form notification setup steps, and a short walkthrough of how to edit key content safely.",
      },
    ],
  },
];

const QUICK_PROMPTS = [
  "List CRM fields we should track",
  "Draft a concise homepage summary",
];

export function GenChatChapter({
  project,
  onSelectService,
}: {
  project: WorkProject;
  onSelectService: (service: ServiceOption) => void;
}) {
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = useState<string>(INITIAL_THREADS[0].id);
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeThread = threads.find((t) => t.id === activeId) || threads[0];

  const handleNewThread = () => {
    const id = `thread-${Date.now()}`;
    const newThread: ChatThread = {
      id,
      title: "New conversation",
      group: "Today",
      messages: [],
    };
    setThreads((prev) => [newThread, ...prev]);
    setActiveId(id);
    setInput("");
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      heading: "Local prototype reply",
      text: "This demonstration runs locally without an external model API. In a delivered application, messages stream directly from your chosen server endpoint with saved conversation history.",
    };
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== activeThread.id) return t;
        const nextTitle =
          t.messages.length === 0
            ? trimmed.slice(0, 26) + (trimmed.length > 26 ? "…" : "")
            : t.title;
        return {
          ...t,
          title: nextTitle,
          messages: [...t.messages, userMsg, replyMsg],
        };
      })
    );
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClearThread = () => {
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, messages: [] } : t))
    );
  };

  const handleCopyLast = async () => {
    const lastAssistant = [...activeThread.messages]
      .reverse()
      .find((m) => m.role === "assistant");
    if (!lastAssistant) return;
    const content = [
      lastAssistant.heading,
      lastAssistant.text,
      ...(lastAssistant.bullets ? lastAssistant.bullets.map((b) => `- ${b}`) : []),
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(lastAssistant.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked in some restricted contexts; ignore silently
    }
  };

  const todayThreads = threads.filter((t) => t.group === "Today");
  const earlierThreads = threads.filter((t) => t.group === "Earlier");

  return (
    <article
      id="chapter-03"
      aria-labelledby="chapter-03-title"
      className="py-14 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left editorial project description */}
        <div data-work-reveal className="min-w-0 lg:col-span-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="type-label text-[#9c4a2d]">№ {project.index}</span>
            <StatusTag status={project.status} />
            <span className="text-[13px] text-[#615f59]">{project.category}</span>
          </div>

          <h3
            id="chapter-03-title"
            className="mt-3.5 text-[clamp(1.6rem,2.3vw,2.1rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#161614]"
          >
            {project.title}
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
          <p className="mt-1 text-[12.5px] font-medium text-[#615f59]">
            Prototype · Runs local sample replies only.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => onSelectService("Custom applications")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[14px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
            >
              Discuss a Custom Application
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href={`/work/${project.slug}`}
              className="text-rule-link inline-flex items-center gap-1 text-[14px] font-medium text-[#161614]"
            >
              View case study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right full messaging product UI — direct hairline edge, zero browser frame */}
        <div
          data-work-visual
          className="min-w-0 overflow-hidden border border-[#161614]/15 bg-white lg:col-span-8"
        >
          <div className="grid min-h-[440px] md:grid-cols-[204px_minmax(0,1fr)]">
            {/* Conversation history sidebar (desktop/tablet) */}
            <aside
              aria-label="Conversation history"
              className="hidden flex-col border-r border-[#161614]/12 bg-[#f3f0e9] md:flex"
            >
              <div className="flex items-center justify-between border-b border-[#161614]/12 px-3.5 py-3">
                <span className="text-[13.5px] font-semibold text-[#161614]">
                  GenChat
                </span>
                <button
                  type="button"
                  onClick={handleNewThread}
                  className="inline-flex h-7 items-center gap-1 rounded-[2px] border border-[#161614]/16 bg-white px-2 text-[11.5px] font-medium text-[#161614] hover:border-[#182d26]"
                >
                  <Plus className="h-3 w-3" />
                  New
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-2.5">
                {[
                  { label: "Today", list: todayThreads },
                  { label: "Earlier", list: earlierThreads },
                ].map(
                  (grp) =>
                    grp.list.length > 0 && (
                      <div key={grp.label}>
                        <p className="px-2 pb-1.5 text-[11px] font-medium text-[#615f59]">
                          {grp.label}
                        </p>
                        <ul className="space-y-0.5">
                          {grp.list.map((t) => {
                            const active = t.id === activeThread.id;
                            return (
                              <li key={t.id}>
                                <button
                                  type="button"
                                  onClick={() => setActiveId(t.id)}
                                  className={cn(
                                    "flex w-full items-center gap-2 rounded-[2px] px-2 py-2 text-left text-[12.5px] transition-colors",
                                    active
                                      ? "bg-[#182d26] font-medium text-[#f7f5f0]"
                                      : "text-[#484742] hover:bg-[#e7e3da] hover:text-[#161614]"
                                  )}
                                >
                                  <MessageSquare className="h-3.5 w-3.5 shrink-0 opacity-75" />
                                  <span className="truncate">{t.title}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )
                )}
              </div>

              <div className="border-t border-[#161614]/10 px-3.5 py-2.5 text-[11px] text-[#615f59]">
                {threads.length} sample threads
              </div>
            </aside>

            {/* Active thread column */}
            <div className="flex min-w-0 flex-col bg-white">
              {/* Mobile thread switcher strip */}
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-[#161614]/12 bg-[#f3f0e9] px-3 py-2 md:hidden">
                <button
                  type="button"
                  onClick={handleNewThread}
                  className="inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-[#161614]/20 bg-white px-2.5 py-1 text-[12px] font-medium text-[#161614]"
                >
                  <Plus className="h-3 w-3" />
                  New
                </button>
                {threads.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveId(t.id)}
                    className={cn(
                      "shrink-0 rounded-[2px] px-2.5 py-1 text-[12px] transition-colors",
                      t.id === activeThread.id
                        ? "bg-[#182d26] font-medium text-[#f7f5f0]"
                        : "text-[#484742]"
                    )}
                  >
                    {t.title}
                  </button>
                ))}
              </div>

              {/* Workspace header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161614]/12 px-4 py-2.5 sm:px-5">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-[#161614]">
                    {activeThread.title}
                  </p>
                  <p className="text-[11.5px] text-[#615f59]">
                    {activeThread.messages.length} messages · Local sample replies
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyLast}
                    disabled={
                      !activeThread.messages.some((m) => m.role === "assistant")
                    }
                    className="inline-flex h-8 items-center gap-1 rounded-[2px] border border-[#161614]/15 px-2.5 text-[12px] text-[#484742] hover:border-[#182d26] hover:text-[#161614] disabled:opacity-40"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1f533c]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleClearThread}
                    disabled={activeThread.messages.length === 0}
                    aria-label="Clear conversation messages"
                    className="inline-flex h-8 items-center gap-1 rounded-[2px] border border-[#161614]/15 px-2.5 text-[12px] text-[#484742] hover:border-[#9c4a2d] hover:text-[#9c4a2d] disabled:opacity-40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                </div>
              </div>

              {/* Conversation messages */}
              <div
                aria-live="polite"
                className="flex-1 space-y-4 overflow-y-auto overscroll-y-contain px-4 py-5 sm:px-5"
                style={{ maxHeight: "440px" }}
              >
                {activeThread.messages.length === 0 ? (
                  <div className="flex h-full min-h-[170px] flex-col items-start justify-center gap-3">
                    <p className="text-[14px] font-medium text-[#161614]">
                      Start a sample thread
                    </p>
                    <p className="max-w-[42ch] text-[13px] text-[#615f59]">
                      Choose a prompt below or type your own message to test the
                      thread layout and composer.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendMessage(q)}
                          className="rounded-[2px] border border-[#161614]/16 bg-[#f7f5f0] px-3 py-1.5 text-[12.5px] text-[#161614] hover:border-[#182d26]"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  activeThread.messages.map((m) => (
                    <div
                      key={m.id}
                      className={cn(
                        "rounded-[2px] text-[13.5px] leading-[1.58]",
                        m.role === "user"
                          ? "ml-auto max-w-[85%] bg-[#182d26] px-4 py-3 text-[#f7f5f0]"
                          : "max-w-[92%] border border-[#161614]/10 bg-[#f7f5f0] px-4 py-3.5 text-[#161614]"
                      )}
                    >
                      <p
                        className={cn(
                          "mb-1 text-[11px] font-medium",
                          m.role === "user"
                            ? "text-[#c4d1cc]"
                            : "text-[#615f59]"
                        )}
                      >
                        {m.role === "user" ? "You" : "GenChat · Sample reply"}
                      </p>
                      {m.heading && (
                        <p className="mb-1 text-[13.5px] font-semibold text-[#161614]">
                          {m.heading}
                        </p>
                      )}
                      <p>{m.text}</p>
                      {m.bullets && (
                        <ul className="mt-2.5 space-y-1.5 border-t border-[#161614]/10 pt-2.5 text-[13px] text-[#484742]">
                          {m.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-[2px] text-[#9c4a2d]"
                              >
                                •
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#161614]/12 bg-[#f7f5f0] px-4 py-3 sm:px-5"
              >
                <div className="flex items-center gap-2">
                  <label htmlFor="genchat-composer" className="sr-only">
                    Type a message in GenChat
                  </label>
                  <input
                    id="genchat-composer"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a follow-up question..."
                    className="min-h-[42px] min-w-0 flex-1 rounded-[2px] border border-[#161614]/18 bg-white px-3 text-[13.5px] text-[#161614] placeholder:text-[#706d66] focus:border-[#182d26] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-[2px] bg-[#182d26] px-4 text-[13px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a] disabled:opacity-45"
                  >
                    Send
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] text-[#615f59]">
                  Prototype mode — sends local sample replies without calling an external model API.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
