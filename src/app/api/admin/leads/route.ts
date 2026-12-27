import { NextRequest, NextResponse } from "next/server";
import { listAllLeads } from "@/lib/leads-store";
import { ADMIN_COOKIE_NAME, isValidAdminSession } from "@/lib/security";
import { neutralizeCsvCell } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const session = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!isValidAdminSession(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { leads, storage } = await listAllLeads();
    const format = request.nextUrl.searchParams.get("format");

    if (format === "csv") {
      const headers = [
        "Reference ID",
        "Status",
        "Service",
        "Business",
        "Industry",
        "Contact Name",
        "Email",
        "Phone",
        "Budget",
        "Timeline",
        "Preferred Channel",
        "Project Details",
        "Created At",
      ];
      const rows = leads.map((l) =>
        [
          l.referenceId,
          l.status,
          l.serviceType,
          l.businessName,
          l.businessType,
          l.contactName,
          l.email,
          l.phone,
          l.budgetRange,
          l.timeline,
          l.preferredChannel,
          l.projectDetails,
          l.createdAt,
        ]
          .map(neutralizeCsvCell)
          .join(",")
      );
      const csv = [headers.map(neutralizeCsvCell).join(","), ...rows].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="lirox-studio-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json({ leads, storage });
  } catch (err) {
    console.error("[admin/leads:GET]", err);
    return NextResponse.json(
      { error: "Unable to load inquiries." },
      { status: 500 }
    );
  }
}
