import { z } from "zod";
import {
  ALL_ALLOWED_BUDGETS,
  SERVICE_OPTIONS,
  type LeadStatus,
} from "./site-config";

const allowedBudgetTuple = ALL_ALLOWED_BUDGETS as unknown as [
  string,
  ...string[],
];

export const LEAD_STATUS_VALUES: [LeadStatus, ...LeadStatus[]] = [
  "new",
  "reviewing",
  "proposal_sent",
  "in_progress",
  "won",
  "closed",
];

export const createLeadSchema = z.object({
  serviceType: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please select what you are looking to build." }),
  }),
  projectKind: z
    .enum(["new", "existing"])
    .optional()
    .default("new"),
  businessName: z
    .string()
    .trim()
    .min(2, "Enter your company or project name.")
    .max(120, "Name must be under 120 characters."),
  businessType: z
    .string()
    .trim()
    .max(100, "Industry must be under 100 characters.")
    .optional()
    .default(""),
  projectDetails: z
    .string()
    .trim()
    .min(15, "Please share a sentence or two (at least 15 characters) about the problem.")
    .max(2500, "Project details must be under 2,500 characters."),
  features: z.array(z.string().trim().max(90)).max(20).optional().default([]),
  timeline: z
    .enum(["urgent", "1_month", "2_3_months", "flexible"])
    .optional()
    .default("flexible"),
  budgetRange: z.enum(allowedBudgetTuple, {
    errorMap: () => ({ message: "Please select a budget range." }),
  }),
  contactName: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address (for example you@company.com).")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a phone or WhatsApp number with country code.")
    .max(24, "Phone number is too long.")
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 8 && digits.length <= 15;
      },
      { message: "Phone number must contain 8 to 15 digits." }
    ),
  preferredChannel: z
    .enum(["whatsapp", "call", "email"])
    .optional()
    .default("email"),
  source: z.string().trim().max(80).optional().default("website"),
  honeypot: z.string().max(200).optional().default(""),
  formStartedAt: z.number().int().positive().optional(),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;

export const trackLeadSchema = z.object({
  referenceId: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^LT-\d{4}-[A-Z0-9]{4,8}$/, "Enter a valid reference ID (for example LT-2026-4821A)."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter the email address used when submitting."),
});

export const adminUpdateLeadSchema = z.object({
  status: z.enum(LEAD_STATUS_VALUES).optional(),
  publicNote: z.string().trim().max(600).optional(),
  internalNote: z.string().trim().max(2000).optional(),
});

export function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = new Uint8Array(5);
  crypto.getRandomValues(bytes);
  let code = "";
  for (let i = 0; i < bytes.length; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `LT-${year}-${code}`;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function neutralizeCsvCell(value: string): string {
  const str = String(value ?? "").replace(/\r?\n/g, " ");
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
