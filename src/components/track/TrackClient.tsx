"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Clock,
  Loader2,
  MessageCircle,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  LEAD_STATUS_META,
  STUDIO_CONFIG,
  type LeadStatus,
} from "@/lib/site-config";
import { cn, formatDateTime } from "@/lib/utils";

interface TrackedLead {
  id: string;
  referenceId: string;
  serviceType: string;
  businessName: string;
  budgetRange: string;
  status: LeadStatus;
  publicNote: string;
  updatedAt: string;
  events?: Array<{
    id: string;
    status: LeadStatus;
    note: string;
    createdAt: string;
  }>;
}

const STAGES: Array<{ key: LeadStatus; label: string }> = [
  { key: "new", label: "Received" },
  { key: "reviewing", label: "In review" },
  { key: "proposal_sent", label: "Quoted" },
  { key: "in_progress", label: "Building" },
  { key: "won", label: "Delivered" },
];

export function TrackClient({ initialRef = "" }: { initialRef?: string }) {
  const [referenceId, setReferenceId] = useState(initialRef.toUpperCase());
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lead, setLead] = useState<TrackedLead | null>(null);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLead(null);
    setLoading(true);
    try {
      const res = await fetch("/api/leads/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: referenceId.trim().toUpperCase(),
          email: email.trim().toLowerCase(),
        }),
      });
      const payload = (await res.json()) as {
        lead?: TrackedLead;
        error?: string;
      };
      if (!res.ok || !payload.lead) {
        setError(payload.error || "No enquiry matched those details.");
        return;
      }
      setLead(payload.lead);
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const activeMeta = lead ? LEAD_STATUS_META[lead.status] : null;

  return (
    <div className="mx-auto max-w-[760px] px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4d4c47] hover:text-[#161614]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back home
      </Link>

      <div className="mt-6">
        <p className="font-mono text-[11px] text-[#9c4a2d]">Status portal</p>
        <h1 className="mt-2 text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.024em] text-[#161614]">
          Track your enquiry.
        </h1>
        <p className="mt-2.5 max-w-[48ch] text-[14.5px] leading-relaxed text-[#4d4c47]">
          Enter the reference ID shown after submitting your project brief and
          the email address you used.
        </p>
      </div>

      <form
        onSubmit={lookup}
        className="atelier-grid-frame mt-8 border border-[#161614]/14 bg-white p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="track-ref"
              className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
            >
              Reference ID
            </label>
            <input
              id="track-ref"
              type="text"
              required
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={referenceId}
              onChange={(e) => setReferenceId(e.target.value.toUpperCase())}
              placeholder="LT-2026-XXXXX"
              className="ed-field font-mono uppercase"
            />
          </div>
          <div>
            <label
              htmlFor="track-email"
              className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
            >
              Email address
            </label>
            <input
              id="track-email"
              type="email"
              required
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="ed-field"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 border border-[#9c4a2d]/40 bg-[#f4e9e4] px-4 py-3 text-[13px] text-[#7a291a]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[13.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Check status"
          )}
        </button>
      </form>

      {lead && activeMeta && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="atelier-grid-frame mt-7 border border-[#161614]/14 bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#161614]/10 pb-5">
            <div>
              <p className="font-mono text-[11px] text-[#182d26]">
                {lead.referenceId}
              </p>
              <h2 className="mt-1 text-[21px] font-medium text-[#161614]">
                {lead.businessName}
              </h2>
              <p className="mt-1 text-[13.5px] text-[#4d4c47]">
                {lead.serviceType} · {lead.budgetRange}
              </p>
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10.5px]",
                activeMeta.badgeClass
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", activeMeta.dotClass)} />
              {activeMeta.label}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {STAGES.map((st, idx) => (
              <div key={st.key} className="space-y-1.5">
                <div
                  className={cn(
                    "h-[2px]",
                    idx <= activeMeta.stepIndex ? "bg-[#182d26]" : "bg-[#161614]/12"
                  )}
                />
                <p
                  className={cn(
                    "font-mono text-[10px]",
                    idx <= activeMeta.stepIndex ? "text-[#161614]" : "text-[#7f7c75]"
                  )}
                >
                  {st.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-l-2 border-[#182d26] bg-[#f7f5f0] p-4">
            <p className="font-mono text-[10.5px] text-[#66645e]">Latest update</p>
            <p className="mt-1 text-[14px] text-[#161614]">{lead.publicNote}</p>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-[10.5px] text-[#66645e]">
              <Clock className="h-3 w-3" /> {formatDateTime(lead.updatedAt)}
            </p>
          </div>

          {lead.events && lead.events.length > 0 && (
            <ul className="mt-5 space-y-2">
              {lead.events.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-start gap-2 text-[12.5px] text-[#4d4c47]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1f533c]" />
                  <span>
                    <strong className="font-medium text-[#161614]">
                      {LEAD_STATUS_META[ev.status]?.label || ev.status}
                    </strong>{" "}
                    — {ev.note}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 border-t border-[#161614]/10 pt-4">
            <a
              href={buildWhatsAppUrl(
                `Hello ${STUDIO_CONFIG.name}, following up on enquiry ${lead.referenceId}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-[#161614]/20 px-4 text-[12.5px] text-[#161614] hover:border-[#182d26]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#182d26]" />
              Message on WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
