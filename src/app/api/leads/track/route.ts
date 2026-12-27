import { NextRequest, NextResponse } from "next/server";
import { findLeadForTracking } from "@/lib/leads-store";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { trackLeadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`lead-track:${ip}`, 20, 10 * 60 * 1000);

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many tracking requests. Please wait a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = trackLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ||
          "Provide both your tracking ID and email address.",
      },
      { status: 400 }
    );
  }

  try {
    const { lead, storage } = await findLeadForTracking(
      parsed.data.referenceId,
      parsed.data.email
    );

    if (!lead) {
      return NextResponse.json(
        {
          error:
            "No inquiry matched that tracking ID and email combination. Please double-check both fields.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ lead, storage });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message.includes("SUPABASE_UNCONFIGURED")) {
      return NextResponse.json(
        { error: "Tracking database is not yet configured." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "Unable to look up status right now." },
      { status: 500 }
    );
  }
}
