"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Loader2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  buildWhatsAppUrl,
  FEATURE_CATALOG,
  PRIMARY_SERVICE_OPTIONS,
  STUDIO_CONFIG,
  TIMELINE_OPTIONS,
  type ServiceOption,
} from "@/lib/site-config";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { cn } from "@/lib/utils";

const STEPS = ["Build", "Brief", "Features", "Budget", "Contact"] as const;

export interface WizardPreset {
  service?: ServiceOption;
  stamp: number;
}

interface FormState {
  serviceType: ServiceOption | "";
  projectKind: "new" | "existing";
  businessName: string;
  projectDetails: string;
  features: string[];
  timeline: "urgent" | "1_month" | "2_3_months" | "flexible";
  budgetRange: string;
  contactName: string;
  email: string;
  phone: string;
  preferredChannel: "whatsapp" | "call" | "email";
  honeypot: string;
}

interface SubmittedResult {
  referenceId: string;
  serviceType: string;
  businessName: string;
  budgetRange: string;
  storage: string;
}

export function LeadWizard({
  preset,
  source = "website",
}: {
  preset?: WizardPreset | null;
  source?: string;
}) {
  const baseId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formStartedAtRef = useRef<number>(Date.now());
  const stepEnteredAtRef = useRef<number>(Date.now());
  const { currency, setCurrency } = useCurrency();

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState<FormState>({
    serviceType: preset?.service || "",
    projectKind: "new",
    businessName: "",
    projectDetails: "",
    features: [],
    timeline: "1_month",
    budgetRange: "",
    contactName: "",
    email: "",
    phone: "",
    preferredChannel: currency === "INR" ? "whatsapp" : "email",
    honeypot: "",
  });

  useEffect(() => {
    if (!preset?.service) return;
    setSubmitted(null);
    setForm((p) => ({ ...p, serviceType: preset.service! }));
    setErrors({});
    setStep(0);
    stepEnteredAtRef.current = Date.now();
  }, [preset]);

  const budgetOptions = BUDGET_OPTIONS_BY_CURRENCY[currency];

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[k];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const toggleFeature = (feat: string) => {
    setForm((p) => ({
      ...p,
      features: p.features.includes(feat)
        ? p.features.filter((f) => f !== feat)
        : [...p.features, feat],
    }));
  };

  const validateStep = (s: number): Record<string, string> => {
    const out: Record<string, string> = {};
    if (s === 0 && !form.serviceType) {
      out.serviceType = "Select what you need to build.";
    }
    if (s === 1) {
      if (form.businessName.trim().length < 2)
        out.businessName = "Enter your company or project name.";
      if (form.projectDetails.trim().length < 15)
        out.projectDetails = "Share a short note (at least 15 characters).";
    }
    if (s === 3 && !form.budgetRange) {
      out.budgetRange = "Select a budget range or choose 'Not sure yet'.";
    }
    if (s === 4) {
      if (form.contactName.trim().length < 2) out.contactName = "Enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        out.email = "Enter a valid email address.";
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15)
        out.phone = "Enter a valid phone or WhatsApp number.";
    }
    return out;
  };

  const go = (next: number) => {
    stepEnteredAtRef.current = Date.now();
    setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const nextStep = () => {
    const errs = validateStep(step);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      document.getElementById(`${baseId}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setErrors({});
    go(Math.min(4, step + 1));
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      nextStep();
      return;
    }
    if (Date.now() - stepEnteredAtRef.current < 350) return;

    for (const s of [0, 1, 3, 4]) {
      const check = validateStep(s);
      if (Object.keys(check).length > 0) {
        setErrors(check);
        if (s !== step) go(s);
        return;
      }
    }

    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source,
          formStartedAt: formStartedAtRef.current,
        }),
      });
      const data = (await res.json()) as {
        referenceId?: string;
        serviceType?: string;
        businessName?: string;
        budgetRange?: string;
        storage?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };
      if (!res.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(
          data.error || "Unable to send your enquiry. Please try again."
        );
        return;
      }
      setSubmitted({
        referenceId: data.referenceId || "LT-RECEIVED",
        serviceType: data.serviceType || form.serviceType,
        businessName: data.businessName || form.businessName,
        budgetRange: data.budgetRange || form.budgetRange,
        storage: data.storage || "supabase",
      });
    } catch {
      setServerError(
        "Network error while sending. Please retry or message directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="atelier-grid-frame border border-[#161614]/15 bg-white p-7 sm:p-10"
      >
        <p className="font-mono text-[11px] text-[#1f533c]">Enquiry logged</p>
        <h3 className="mt-2.5 text-[clamp(1.45rem,2vw,1.85rem)] font-medium tracking-[-0.02em] text-[#161614]">
          Got it. You&apos;ll hear back within one working day.
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4d4c47]">
          Your brief for{" "}
          <strong className="font-medium text-[#161614]">
            {submitted.businessName}
          </strong>{" "}
          is logged with {STUDIO_CONFIG.name}. Keep the reference ID below to
          check status anytime on /track.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#161614]/12 bg-[#f7f5f0] p-5">
          <div>
            <p className="font-mono text-[10.5px] text-[#66645e]">Reference ID</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#182d26]">
              {submitted.referenceId}
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(submitted.referenceId);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              } catch {
                // ignore
              }
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#161614]/20 bg-white px-3.5 font-mono text-[11px] text-[#161614] hover:border-[#182d26]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#1f533c]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy ID"}
          </button>
        </div>

        <p className="mt-4 font-mono text-[11px] text-[#66645e]">
          {submitted.serviceType} · {submitted.budgetRange} ·{" "}
          {submitted.storage === "supabase" ? "Stored in Supabase" : "Local dev preview"}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/track?ref=${encodeURIComponent(submitted.referenceId)}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[13.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
          >
            Track status
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={buildWhatsAppUrl(
              `Hello ${STUDIO_CONFIG.name}, I sent enquiry ${submitted.referenceId} for ${submitted.businessName}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#161614]/20 bg-white px-5 text-[13.5px] text-[#161614] hover:border-[#182d26]"
          >
            <MessageCircle className="h-4 w-4 text-[#182d26]" />
            WhatsApp
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="atelier-grid-frame border border-[#161614]/15 bg-white p-6 sm:p-9">
      <nav aria-label="Enquiry steps" className="mb-8">
        <ol className="grid grid-cols-5 gap-2">
          {STEPS.map((label, i) => (
            <li
              key={label}
              aria-current={i === step ? "step" : undefined}
              className="space-y-2"
            >
              <div className="h-[2px] w-full bg-[#161614]/10">
                <div
                  className={cn(
                    "h-full transition-all duration-300",
                    i < step ? "w-full bg-[#9c4a2d]" : i === step ? "w-full bg-[#182d26]" : "w-0"
                  )}
                />
              </div>
              <span
                className={cn(
                  "block font-mono text-[10.5px]",
                  i === step
                    ? "font-medium text-[#161614]"
                    : i < step
                      ? "text-[#4d4c47]"
                      : "text-[#7f7c75]"
                )}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      <form onSubmit={submitForm} noValidate aria-labelledby={`${baseId}-h`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="min-h-[320px]"
          >
            {step === 0 && (
              <fieldset className="border-0 p-0">
                <legend className="sr-only">Project type selection</legend>
                <h3
                  id={`${baseId}-h`}
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-[21px] font-medium tracking-[-0.015em] text-[#161614] outline-none"
                >
                  What are you looking to build?
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PRIMARY_SERVICE_OPTIONS.map((opt) => {
                    const checked = form.serviceType === opt;
                    const id = `${baseId}-s-${opt.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
                    return (
                      <label
                        key={opt}
                        htmlFor={id}
                        className={cn(
                          "flex min-h-[50px] cursor-pointer items-center justify-between rounded-[2px] border px-4 py-2.5 text-left text-[13.5px] transition-colors duration-75 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-[#182d26] has-[input:focus-visible]:outline-offset-2",
                          checked
                            ? "border-[#182d26] bg-[#182d26] font-medium text-[#f7f5f0]"
                            : "border-[#161614]/16 bg-[#f7f5f0] text-[#161614] hover:border-[#182d26]/50"
                        )}
                      >
                        <input
                          id={id}
                          type="radio"
                          name="serviceType"
                          value={opt}
                          checked={checked}
                          onChange={() => update("serviceType", opt)}
                          className="sr-only"
                        />
                        <span>{opt}</span>
                        {checked && <Check className="h-4 w-4 shrink-0" />}
                      </label>
                    );
                  })}
                </div>
                {errors.serviceType && (
                  <p className="mt-3 text-[12.5px] text-[#9c4a2d]">
                    {errors.serviceType}
                  </p>
                )}
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <h3
                  id={`${baseId}-h`}
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-[21px] font-medium tracking-[-0.015em] text-[#161614] outline-none"
                >
                  A short overview of your business and brief
                </h3>
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { id: "new", label: "New project" },
                        { id: "existing", label: "Improving an existing setup" },
                      ] as const
                    ).map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        aria-pressed={form.projectKind === k.id}
                        onClick={() => update("projectKind", k.id)}
                        className={cn(
                          "min-h-[42px] rounded-[2px] border px-3 text-[12.5px] transition-colors",
                          form.projectKind === k.id
                            ? "border-[#182d26] bg-[#182d26] font-medium text-[#f7f5f0]"
                            : "border-[#161614]/16 bg-[#f7f5f0] text-[#4d4c47] hover:text-[#161614]"
                        )}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${baseId}-businessName`}
                        className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
                      >
                        Company or project name *
                      </label>
                      <input
                        id={`${baseId}-businessName`}
                        value={form.businessName}
                        onChange={(e) => update("businessName", e.target.value)}
                        className={cn(
                          "ed-field",
                          errors.businessName && "field-invalid"
                        )}
                        placeholder="Your business name"
                      />
                      {errors.businessName && (
                        <p className="mt-1 text-[12px] text-[#9c4a2d]">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor={`${baseId}-timeline`}
                        className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
                      >
                        Ideal timeline
                      </label>
                      <select
                        id={`${baseId}-timeline`}
                        value={form.timeline}
                        onChange={(e) =>
                          update("timeline", e.target.value as FormState["timeline"])
                        }
                        className="ed-field"
                      >
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor={`${baseId}-projectDetails`}
                      className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
                    >
                      What problem should this solve? *
                    </label>
                    <textarea
                      id={`${baseId}-projectDetails`}
                      rows={4}
                      value={form.projectDetails}
                      onChange={(e) => update("projectDetails", e.target.value)}
                      className={cn(
                        "ed-field min-h-[110px] resize-y",
                        errors.projectDetails && "field-invalid"
                      )}
                      placeholder="Describe what isn't working today or what you want to launch..."
                    />
                    {errors.projectDetails && (
                      <p className="mt-1 text-[12px] text-[#9c4a2d]">
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <fieldset className="border-0 p-0">
                <legend className="sr-only">Expected functionality</legend>
                <h3
                  id={`${baseId}-h`}
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-[21px] font-medium tracking-[-0.015em] text-[#161614] outline-none"
                >
                  Expected functionality (optional)
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {FEATURE_CATALOG.map((feat) => {
                    const on = form.features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleFeature(feat)}
                        className={cn(
                          "flex min-h-[44px] items-center justify-between rounded-[2px] border px-3.5 text-left text-[13px] transition-colors",
                          on
                            ? "border-[#182d26] bg-[#e5ece9] font-medium text-[#182d26]"
                            : "border-[#161614]/15 bg-[#f7f5f0] text-[#4d4c47] hover:border-[#161614]/35 hover:text-[#161614]"
                        )}
                      >
                        <span>{feat}</span>
                        {on && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset className="border-0 p-0">
                <legend className="sr-only">Budget range</legend>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3
                    id={`${baseId}-h`}
                    ref={headingRef}
                    tabIndex={-1}
                    className="text-[21px] font-medium tracking-[-0.015em] text-[#161614] outline-none"
                  >
                    Approximate budget
                  </h3>
                  <div className="inline-flex rounded-[2px] border border-[#161614]/18 bg-[#f7f5f0] p-0.5 font-mono text-[11px]">
                    {(["INR", "USD"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setCurrency(code);
                          update("budgetRange", "");
                        }}
                        className={cn(
                          "rounded-[1px] px-2.5 py-1 transition-colors",
                          currency === code
                            ? "bg-[#182d26] text-[#f7f5f0]"
                            : "text-[#4d4c47] hover:text-[#161614]"
                        )}
                      >
                        {code === "INR" ? "₹ INR" : "$ USD"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {budgetOptions.map((b) => {
                    const checked = form.budgetRange === b.value;
                    const id = `${baseId}-b-${b.value.replace(/[^a-z0-9]/gi, "")}`;
                    return (
                      <label
                        key={b.value}
                        htmlFor={id}
                        className={cn(
                          "flex min-h-[54px] cursor-pointer items-center justify-between gap-4 rounded-[2px] border px-4 py-2.5 text-left transition-colors duration-75 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-[#182d26] has-[input:focus-visible]:outline-offset-2",
                          checked
                            ? "border-[#182d26] bg-[#182d26] text-[#f7f5f0]"
                            : "border-[#161614]/15 bg-[#f7f5f0] text-[#161614] hover:border-[#182d26]/50"
                        )}
                      >
                        <input
                          id={id}
                          type="radio"
                          name="budgetRange"
                          value={b.value}
                          checked={checked}
                          onChange={() => update("budgetRange", b.value)}
                          className="sr-only"
                        />
                        <div>
                          <p className="text-[13.5px] font-medium">{b.label}</p>
                          <p
                            className={cn(
                              "text-[12px]",
                              checked ? "text-[#f7f5f0]/80" : "text-[#66645e]"
                            )}
                          >
                            {b.hint}
                          </p>
                        </div>
                        {checked && <Check className="h-4 w-4 shrink-0" />}
                      </label>
                    );
                  })}
                </div>
                {errors.budgetRange && (
                  <p className="mt-3 text-[12.5px] text-[#9c4a2d]">
                    {errors.budgetRange}
                  </p>
                )}
              </fieldset>
            )}

            {step === 4 && (
              <div>
                <h3
                  id={`${baseId}-h`}
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-[21px] font-medium tracking-[-0.015em] text-[#161614] outline-none"
                >
                  Where should I reply?
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${baseId}-contactName`}
                      className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
                    >
                      Your name *
                    </label>
                    <input
                      id={`${baseId}-contactName`}
                      value={form.contactName}
                      onChange={(e) => update("contactName", e.target.value)}
                      className={cn(
                        "ed-field",
                        errors.contactName && "field-invalid"
                      )}
                      placeholder="Full name"
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-[12px] text-[#9c4a2d]">
                        {errors.contactName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor={`${baseId}-email`}
                      className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
                    >
                      Email address *
                    </label>
                    <input
                      id={`${baseId}-email`}
                      type="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={cn("ed-field", errors.email && "field-invalid")}
                      placeholder="you@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#9c4a2d]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${baseId}-phone`}
                      className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id={`${baseId}-phone`}
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={cn("ed-field", errors.phone && "field-invalid")}
                      placeholder="+91 ... or +1 / +44 ..."
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-[#9c4a2d]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <span className="mb-1.5 block font-mono text-[10.5px] text-[#4d4c47]">
                      Preferred reply
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["whatsapp", "email", "call"] as const).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => update("preferredChannel", ch)}
                          className={cn(
                            "min-h-[46px] rounded-[2px] border font-mono text-[10.5px] capitalize transition-colors",
                            form.preferredChannel === ch
                              ? "border-[#182d26] bg-[#182d26] font-medium text-[#f7f5f0]"
                              : "border-[#161614]/16 bg-[#f7f5f0] text-[#4d4c47]"
                          )}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-5 flex items-center gap-2 text-[12px] text-[#66645e]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#182d26]" />
                  <span>
                    <span className="text-[#161614]">{form.serviceType || "—"}</span>{" "}
                    · {form.budgetRange || "—"} · Details go only to{" "}
                    {STUDIO_CONFIG.name} and are used only to reply.
                  </span>
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {serverError && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 border border-[#9c4a2d]/40 bg-[#f4e9e4] px-4 py-3 text-[13px] text-[#7a291a]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-[#161614]/12 pt-5">
          <button
            type="button"
            disabled={step === 0 || submitting}
            onClick={() => go(Math.max(0, step - 1))}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[2px] border border-[#161614]/18 bg-white px-4 text-[13px] text-[#161614] transition-colors hover:border-[#161614]/40 disabled:opacity-35"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          {step < 4 ? (
            <button
              key="at-next"
              type="button"
              onClick={nextStep}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[13.5px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a]"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              key="at-submit"
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-6 text-[13.5px] font-medium text-[#f7f5f0] transition-colors hover:bg-[#0f1f1a] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send project brief"
              )}
            </button>
          )}
        </div>

        <div aria-hidden="true" hidden style={{ display: "none" }}>
          <label htmlFor={`${baseId}-hp-trap`}>Fax</label>
          <input
            id={`${baseId}-hp-trap`}
            name="studio_hp_fax"
            type="url"
            tabIndex={-1}
            autoComplete="new-password"
            data-1p-ignore="true"
            data-lpignore="true"
            data-form-type="other"
            value={form.honeypot}
            onChange={(e) => update("honeypot", e.target.value)}
          />
        </div>
      </form>
    </div>
  );
}
