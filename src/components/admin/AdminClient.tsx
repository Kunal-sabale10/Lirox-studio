"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Download,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Save,
  Search,
} from "lucide-react";
import { LEAD_STATUS_META, type LeadStatus } from "@/lib/site-config";
import { cn, formatDateTime, formatRelativeDate } from "@/lib/utils";
import type { LeadRecord } from "@/lib/leads-store";

const STATUS_FILTERS: Array<LeadStatus | "all"> = [
  "all",
  "new",
  "reviewing",
  "proposal_sent",
  "in_progress",
  "won",
  "closed",
];

export function AdminClient() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [storage, setStorage] = useState("supabase");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<LeadStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<LeadStatus>("new");
  const [draftPub, setDraftPub] = useState("");
  const [draftInt, setDraftInt] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as {
        leads?: LeadRecord[];
        storage?: string;
      };
      const items = data.leads || [];
      setLeads(items);
      if (data.storage) setStorage(data.storage);
      if (items.length > 0 && !selectedId) {
        setSelectedId(items[0].id);
        setDraftStatus(items[0].status);
        setDraftPub(items[0].publicNote);
        setDraftInt(items[0].internalNote);
      }
    } finally {
      setLoading(false);
    }
  }, [selectedId]);

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("/api/admin/login");
        const d = (await r.json()) as {
          authenticated: boolean;
          configured: boolean;
        };
        setAuthenticated(d.authenticated);
        setConfigured(d.configured);
        if (d.authenticated) await load();
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [load]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const d = (await r.json()) as { error?: string };
      if (!r.ok) {
        setAuthError(d.error || "Invalid token.");
        return;
      }
      setAuthenticated(true);
      setPasscode("");
      await load();
    } finally {
      setLoggingIn(false);
    }
  };

  const filtered = leads.filter((l) => {
    if (filter !== "all" && l.status !== filter) return false;
    const q = search.toLowerCase();
    return (
      !q ||
      l.referenceId.toLowerCase().includes(q) ||
      l.businessName.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q)
    );
  });
  const selected = leads.find((l) => l.id === selectedId) || null;

  if (checkingAuth) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f7f5f0]">
        <Loader2 className="h-5 w-5 animate-spin text-[#182d26]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-[440px] px-5 py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4d4c47] hover:text-[#161614]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back home
        </Link>
        <form
          onSubmit={login}
          className="atelier-grid-frame mt-6 border border-[#161614]/14 bg-white p-8"
        >
          <Lock className="h-4 w-4 text-[#182d26]" />
          <h1 className="mt-4 text-[22px] font-medium tracking-[-0.015em] text-[#161614]">
            Admin console
          </h1>
          {!configured && (
            <div className="mt-3 border border-[#9c4a2d]/35 bg-[#f4e9e4] p-3 text-[12px] text-[#7a291a]">
              Set <code>ADMIN_ACCESS_TOKEN</code> in <code>.env.local</code>.
            </div>
          )}
          <label
            htmlFor="adm-tok"
            className="mb-1.5 mt-5 block font-mono text-[10.5px] text-[#4d4c47]"
          >
            Access token
          </label>
          <input
            id="adm-tok"
            type="password"
            required
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="ed-field"
          />
          {authError && (
            <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-[#9c4a2d]">
              <AlertCircle className="h-3.5 w-3.5" /> {authError}
            </p>
          )}
          <button
            type="submit"
            disabled={loggingIn}
            className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-[2px] bg-[#182d26] text-[13.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
          >
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="wrap py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#161614]/12 pb-6">
        <div>
          <p className="font-mono text-[10.5px] text-[#66645e]">
            {storage === "supabase" ? "Supabase live" : "Local dev preview"}
          </p>
          <h1 className="mt-1 text-[28px] font-medium tracking-[-0.02em] text-[#161614]">
            Enquiries
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={load}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#161614]/18 bg-white px-3.5 text-[12.5px] text-[#161614]"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            Refresh
          </button>
          <a
            href="/api/admin/leads?format=csv"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#161614]/18 bg-white px-3.5 text-[12.5px] text-[#161614]"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </a>
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/admin/login", { method: "DELETE" });
              setAuthenticated(false);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#161614]/18 bg-white px-3.5 text-[12.5px] text-[#4d4c47]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={cn(
                "shrink-0 rounded-[2px] border px-3 py-1.5 font-mono text-[10.5px]",
                filter === s
                  ? "border-[#182d26] bg-[#182d26] text-[#f7f5f0]"
                  : "border-[#161614]/14 bg-white text-[#4d4c47]"
              )}
            >
              {s === "all" ? `All (${leads.length})` : LEAD_STATUS_META[s].shortLabel}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#66645e]" />
          <label htmlFor="adm-q" className="sr-only">
            Search enquiries
          </label>
          <input
            id="adm-q"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, name, or email..."
            className="ed-field min-h-[38px] pl-9 text-[13px]"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="divide-y divide-[#161614]/10 border border-[#161614]/14 bg-white lg:col-span-5">
          {filtered.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setSelectedId(l.id);
                setDraftStatus(l.status);
                setDraftPub(l.publicNote);
                setDraftInt(l.internalNote);
                setMsg(null);
              }}
              className={cn(
                "w-full p-4 text-left transition-colors",
                selectedId === l.id ? "bg-[#edeae3]" : "hover:bg-[#f7f5f0]"
              )}
            >
              <div className="flex justify-between font-mono text-[10.5px]">
                <span className="text-[#182d26]">{l.referenceId}</span>
                <span className="text-[#4d4c47]">
                  {LEAD_STATUS_META[l.status].shortLabel}
                </span>
              </div>
              <p className="mt-1 text-[14px] font-medium text-[#161614]">
                {l.businessName}
              </p>
              <p className="text-[12px] text-[#66645e]">
                {l.serviceType} · {formatRelativeDate(l.createdAt)}
              </p>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="p-8 text-center text-[13.5px] text-[#66645e]">
              No enquiries found.
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {selected ? (
            <div className="atelier-grid-frame border border-[#161614]/14 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#161614]/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] text-[#182d26]">
                    {selected.referenceId} · {formatDateTime(selected.createdAt)}
                  </p>
                  <h2 className="mt-1 text-[21px] font-medium text-[#161614]">
                    {selected.businessName}
                  </h2>
                  <p className="text-[13.5px] text-[#4d4c47]">
                    {selected.contactName} · {selected.budgetRange}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/${selected.phone.replace(/[^\d]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-[#161614]/18 px-3 text-[12px] text-[#161614]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#182d26]" /> WhatsApp
                  </a>
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-[#161614]/18 px-3 text-[12px] text-[#161614]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#182d26]" /> Email
                  </a>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-line border-l-2 border-[#182d26] bg-[#f7f5f0] p-4 text-[13.5px] leading-relaxed text-[#161614]">
                {selected.projectDetails}
              </p>
              <div className="mt-5 space-y-3">
                <select
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as LeadStatus)}
                  className="ed-field"
                  aria-label="Lead status"
                >
                  {(Object.keys(LEAD_STATUS_META) as LeadStatus[]).map((k) => (
                    <option key={k} value={k}>
                      {LEAD_STATUS_META[k].label}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  value={draftPub}
                  onChange={(e) => setDraftPub(e.target.value)}
                  className="ed-field min-h-[76px]"
                  placeholder="Client update note (shown on /track)"
                  aria-label="Public note"
                />
                <textarea
                  rows={2}
                  value={draftInt}
                  onChange={(e) => setDraftInt(e.target.value)}
                  className="ed-field min-h-[70px]"
                  placeholder="Private internal note"
                  aria-label="Internal note"
                />
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={async () => {
                      setSaving(true);
                      const r = await fetch(`/api/admin/leads/${selected.id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          status: draftStatus,
                          publicNote: draftPub,
                          internalNote: draftInt,
                        }),
                      });
                      const d = (await r.json()) as { lead?: LeadRecord };
                      if (r.ok && d.lead) {
                        setLeads((prev) =>
                          prev.map((x) => (x.id === d.lead!.id ? d.lead! : x))
                        );
                        setMsg("Saved.");
                      }
                      setSaving(false);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] bg-[#182d26] px-4 text-[12.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
                  >
                    <Save className="h-3.5 w-3.5" /> Save update
                  </button>
                  {msg && (
                    <span className="font-mono text-[11px] text-[#1f533c]">
                      {msg}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-[#161614]/14 bg-white p-12 text-center text-[13.5px] text-[#66645e]">
              Select an enquiry to manage.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
