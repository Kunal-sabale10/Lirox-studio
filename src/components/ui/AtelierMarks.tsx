import React from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  section,
  label,
  title,
  aside,
  meta,
  headingId,
  className,
}: {
  section: string;
  label: string;
  title: string;
  aside?: React.ReactNode;
  meta?: string;
  headingId?: string;
  className?: string;
}) {
  return (
    <div className={cn("border-b border-[#161614]/12 pb-8", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.02em]">
          <span className="text-[#9c4a2d]">§ {section}</span>
          <span aria-hidden="true" className="text-[#161614]/25">
            /
          </span>
          <span className="text-[#66645e]">{label}</span>
        </div>
        {meta && (
          <span className="font-mono text-[10.5px] text-[#66645e]">{meta}</span>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2
            id={headingId}
            className="max-w-[24ch] text-[clamp(1.7rem,2.6vw,2.35rem)] font-medium leading-[1.16] tracking-[-0.025em] text-[#161614]"
          >
            {title}
          </h2>
        </div>
        {aside && (
          <div className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[#4d4c47] lg:col-span-5 lg:justify-self-end">
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}

export function StatusTag({
  status,
  className,
}: {
  status: "Live" | "Prototype" | "Concept";
  className?: string;
}) {
  const tone =
    status === "Live"
      ? "bg-[#e5eee9] text-[#1f533c] border-[#1f533c]/20"
      : status === "Prototype"
        ? "bg-[#e8eef3] text-[#27445d] border-[#27445d]/20"
        : "bg-[#edeae3] text-[#4d4c47] border-[#161614]/15";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10.5px]",
        tone,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Live"
            ? "bg-[#1f533c]"
            : status === "Prototype"
              ? "bg-[#27445d]"
              : "bg-[#66645e]"
        )}
      />
      {status}
    </span>
  );
}
