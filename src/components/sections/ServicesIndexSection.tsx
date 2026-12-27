"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICE_INDEX, type ServiceIndexItem, type ServiceOption } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";
import { cn } from "@/lib/utils";

function WebsitesPreview() {
  return (
    <div className="flex h-full flex-col justify-between bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#161614]/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#66645e]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#182d26]" />
          <span>example-company.com</span>
        </div>
        <span className="font-mono text-[10px] text-[#66645e]">Desktop & mobile</span>
      </div>

      <div className="my-5 grid gap-5 sm:grid-cols-12">
        <div className="border border-[#161614]/10 bg-[#f7f5f0] p-4 sm:col-span-8">
          <div className="flex items-center justify-between text-[10px] text-[#66645e]">
            <span className="font-medium text-[#161614]">Studio Mark</span>
            <span>Practice · Work · Contact</span>
          </div>
          <div className="mt-6 space-y-2.5">
            <p className="font-serif text-[18px] leading-[1.2] text-[#161614]">
              Clear pages designed around what buyers actually ask.
            </p>
            <p className="text-[11.5px] leading-relaxed text-[#4d4c47]">
              Plain copy, fast phone layouts, and direct enquiry forms with zero pop-up clutter.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-block bg-[#182d26] px-3 py-1.5 text-[10px] font-medium text-[#f7f5f0]">
                Request quote
              </span>
              <span className="text-[10px] text-[#4d4c47] underline underline-offset-2">
                See process
              </span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#161614]/10 pt-3">
            <div className="h-9 bg-[#e5e2da]" />
            <div className="h-9 bg-[#dad6cd]" />
            <div className="h-9 bg-[#e5e2da]" />
          </div>
        </div>

        <div className="flex flex-col justify-between border border-[#161614]/12 bg-[#f7f5f0] p-3 sm:col-span-4">
          <div className="flex justify-center">
            <div className="h-1 w-8 bg-[#161614]/16" />
          </div>
          <div className="my-3 space-y-2">
            <div className="h-2.5 w-4/5 bg-[#161614]/80" />
            <div className="h-2 w-full bg-[#161614]/15" />
            <div className="h-2 w-2/3 bg-[#161614]/15" />
            <div className="mt-3 h-12 bg-[#e1ded6]" />
          </div>
          <div className="bg-[#182d26] py-1.5 text-center text-[9.5px] font-medium text-[#f7f5f0]">
            WhatsApp / Form
          </div>
        </div>
      </div>

      <p className="border-t border-[#161614]/10 pt-3 font-mono text-[10.5px] text-[#66645e]">
        Illustrative preview — engineered responsive from 360px mobile to wide desktop.
      </p>
    </div>
  );
}

function CrmPreview() {
  const rows = [
    { item: "Website redesign brief", owner: "Follow-up Thu", stage: "Quoted", cls: "bg-[#e8eef3] text-[#27445d]" },
    { item: "Callback queue request", owner: "Call at 14:30", stage: "In review", cls: "bg-[#f4e9e4] text-[#8c4527]" },
    { item: "Operations admin portal", owner: "Scope approved", stage: "Won", cls: "bg-[#e5eee9] text-[#1f533c]" },
    { item: "Booking form enquiry", owner: "Awaiting reply", stage: "New", cls: "bg-[#edeae3] text-[#4d4c47]" },
  ];

  return (
    <div className="flex h-full flex-col justify-between bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#161614]/10 pb-3">
        <span className="font-mono text-[10.5px] text-[#161614]">Sales & callback queue</span>
        <span className="font-mono text-[10px] text-[#66645e]">Sample data</span>
      </div>

      <div className="my-5 overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-[#161614]/12 font-mono text-[10px] text-[#66645e]">
              <th className="pb-2 font-normal">Enquiry</th>
              <th className="pb-2 font-normal">Next step</th>
              <th className="pb-2 text-right font-normal">Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#161614]/8">
            {rows.map((r) => (
              <tr key={r.item}>
                <td className="py-3 font-medium text-[#161614]">{r.item}</td>
                <td className="py-3 text-[#4d4c47]">{r.owner}</td>
                <td className="py-3 text-right">
                  <span className={cn("inline-block px-2 py-0.5 font-mono text-[10px]", r.cls)}>
                    {r.stage}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="border-t border-[#161614]/10 pt-3 font-mono text-[10.5px] text-[#66645e]">
        Stored in PostgreSQL with team roles, activity logs, notes, and CSV exports.
      </p>
    </div>
  );
}

function AutomationPreview() {
  const nodes = [
    { step: "01", title: "Web form or order received", detail: "Validated server-side and rate-limited" },
    { step: "02", title: "Record written to database", detail: "Reference ID and audit event created" },
    { step: "03", title: "Team notification dispatched", detail: "Email or webhook alert with direct link" },
    { step: "04", title: "Self-serve status page updated", detail: "Clients check progress via reference ID" },
  ];

  return (
    <div className="flex h-full flex-col justify-between bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#161614]/10 pb-3">
        <span className="font-mono text-[10.5px] text-[#161614]">Automated workflow</span>
        <span className="font-mono text-[10px] text-[#66645e]">Live in this site</span>
      </div>

      <ol className="my-5 divide-y divide-[#161614]/10">
        {nodes.map((node, i) => (
          <li key={node.step} className="flex items-start gap-4 py-3.5">
            <span className="mt-0.5 font-mono text-[10.5px] text-[#9c4a2d]">
              {node.step}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-[#161614]">{node.title}</p>
              <p className="text-[12px] text-[#66645e]">{node.detail}</p>
            </div>
            {i < nodes.length - 1 && (
              <span aria-hidden="true" className="font-mono text-[11px] text-[#161614]/25">
                ↓
              </span>
            )}
          </li>
        ))}
      </ol>

      <p className="border-t border-[#161614]/10 pt-3 font-mono text-[10.5px] text-[#66645e]">
        This exact pipeline powers the enquiry brief and /track route on this site.
      </p>
    </div>
  );
}

export function ServicesIndexSection({
  onSelectService,
}: {
  onSelectService: (service: ServiceOption) => void;
}) {
  const [activeId, setActiveId] = useState<ServiceIndexItem["id"]>("websites");
  const active = SERVICE_INDEX.find((s) => s.id === activeId) || SERVICE_INDEX[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#161614]/12 bg-[#f7f5f0] py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="01"
          label="Capabilities"
          meta="7 direct project pathways"
          headingId="services-heading"
          title="Three disciplines, clear pathways to start."
          aside="Inspect an index entry to view what the software looks like in practice, then jump straight into a brief pre-filled for that scope."
        />

        <div className="grid gap-10 pt-2 lg:grid-cols-12 lg:gap-12">
          {/* Typographic service index */}
          <div
            role="tablist"
            aria-label="Service disciplines"
            className="divide-y divide-[#161614]/12 border-b border-[#161614]/12 lg:col-span-6 lg:border-b-0"
          >
            {SERVICE_INDEX.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "py-8 transition-opacity",
                    isSelected ? "opacity-100" : "opacity-85 hover:opacity-100"
                  )}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`service-panel-${item.id}`}
                    id={`service-tab-${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    onMouseEnter={() => setActiveId(item.id)}
                    className="group flex w-full items-baseline justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-[11px] tabular-nums",
                          isSelected ? "text-[#9c4a2d]" : "text-[#66645e]"
                        )}
                      >
                        {item.index}
                      </span>
                      <div>
                        <span className="block font-mono text-[10px] text-[#66645e]">
                          {item.discipline}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-[clamp(1.25rem,1.8vw,1.55rem)] tracking-[-0.02em] transition-colors",
                            isSelected
                              ? "font-medium text-[#161614]"
                              : "font-normal text-[#4d4c47] group-hover:text-[#161614]"
                          )}
                        >
                          {item.title}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 font-mono text-[10.5px] transition-opacity",
                        isSelected ? "text-[#182d26] opacity-100" : "opacity-0"
                      )}
                    >
                      Open →
                    </span>
                  </button>

                  <p className="mt-3.5 pl-8 text-[14px] leading-[1.62] text-[#4d4c47]">
                    {item.shortDesc}
                  </p>

                  {/* Direct pathway buttons straight into pre-filled inquiry wizard */}
                  <div className="mt-5 flex flex-wrap gap-2 pl-8">
                    {item.pathways.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => onSelectService(p.service)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] border border-[#161614]/18 bg-white px-3 text-[12.5px] text-[#161614] transition-colors hover:border-[#182d26] hover:bg-[#182d26] hover:text-[#f7f5f0]"
                      >
                        {p.label}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right sticky product preview plate */}
          <div className="lg:col-span-6 lg:pt-8">
            <div
              id={`service-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${active.id}`}
              className="atelier-grid-frame sticky top-[88px] border border-[#161614]/14 bg-[#edeae3] p-3 sm:p-4"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  {active.id === "websites" && <WebsitesPreview />}
                  {active.id === "crm" && <CrmPreview />}
                  {active.id === "applications" && <AutomationPreview />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
