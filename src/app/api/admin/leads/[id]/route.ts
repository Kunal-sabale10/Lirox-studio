import { NextRequest, NextResponse } from "next/server";
import { updateLeadById } from "@/lib/leads-store";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "@/lib/security";
import { adminUpdateLeadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!isValidAdminSession(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id || id.length > 80) {
    return NextResponse.json({ error: "Invalid lead ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const parsed = adminUpdateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid update fields." },
      { status: 400 }
    );
  }

  try {
    const { lead } = await updateLeadById(id, parsed.data);
    if (!lead) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
    return NextResponse.json({ lead });
  } catch (err) {
    console.error("[admin/leads:PATCH]", err);
    return NextResponse.json(
      { error: "Unable to update lead." },
      { status: 500 }
    );
  }
}
