import { NextRequest, NextResponse } from "next/server";
import { createLead } from "@/lib/leads-store";
import { sendLeadNotifications } from "@/lib/notifications";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { createLeadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`lead-submit:${ip}`, 8, 10 * 60 * 1000);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Too many inquiries submitted recently. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = createLeadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Please check the form fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot triggered — silently pretend success to avoid signaling bots
  if (data.honeypot && data.honeypot.length > 0) {
    return NextResponse.json(
      {
        referenceId: "LT-0000-BLOCKED",
        status: "new",
        storage: "filtered",
        emailSent: false,
      },
      { status: 201 }
    );
  }

  // Timing guard: reject automated instant submissions (<1.5s from mount)
  if (
    typeof data.formStartedAt === "number" &&
    Date.now() - data.formStartedAt < 1500
  ) {
    return NextResponse.json(
      { error: "Submission was too fast. Please review and try again." },
      { status: 400 }
    );
  }

  try {
    const { lead, storage } = await createLead(data);
    const notification = await sendLeadNotifications(lead);

    return NextResponse.json(
      {
        referenceId: lead.referenceId,
        status: lead.status,
        serviceType: lead.serviceType,
        businessName: lead.businessName,
        budgetRange: lead.budgetRange,
        createdAt: lead.createdAt,
        storage,
        emailSent: notification.sent,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error";
    if (message.includes("SUPABASE_UNCONFIGURED")) {
      return NextResponse.json(
        {
          error:
            "Lead database is not yet configured. Please contact us directly via WhatsApp or email while setup completes.",
        },
        { status: 503 }
      );
    }
    console.error("[leads:POST]", message);
    return NextResponse.json(
      {
        error:
          "We could not save your inquiry right now. Please retry or reach out on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
