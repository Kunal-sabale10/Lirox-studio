import { STUDIO_CONFIG } from "./site-config";
import { escapeHtml } from "./validation";
import type { LeadRecord } from "./leads-store";

export interface NotificationResult {
  sent: boolean;
  provider: "resend" | "none";
}

export async function sendLeadNotifications(
  lead: LeadRecord
): Promise<NotificationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.LEAD_NOTIFICATION_TO?.trim() || STUDIO_CONFIG.email;
  const fromEmail =
    process.env.LEAD_EMAIL_FROM?.trim() ||
    `${STUDIO_CONFIG.legalName} <onboarding@resend.dev>`;

  if (!apiKey) {
    return { sent: false, provider: "none" };
  }

  const safeName = escapeHtml(lead.contactName);
  const safeBusiness = escapeHtml(lead.businessName);
  const safeService = escapeHtml(lead.serviceType);
  const safeBudget = escapeHtml(lead.budgetRange);
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone);
  const safeDetails = escapeHtml(lead.projectDetails).replace(/\n/g, "<br/>");
  const safeRef = escapeHtml(lead.referenceId);

  const ownerHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#f7f5f0;color:#161614;padding:32px;border:1px solid #d9d5cc;">
      <p style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#9c4a2d;margin:0 0 8px;">${escapeHtml(STUDIO_CONFIG.name)} · New Enquiry · ${safeRef}</p>
      <h1 style="font-size:22px;margin:0 0 20px;font-weight:500;">${safeBusiness} — ${safeService}</h1>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;color:#66645e;">Contact</td><td style="padding:8px 0;">${safeName}</td></tr>
        <tr><td style="padding:8px 0;color:#66645e;">Email</td><td style="padding:8px 0;">${safeEmail}</td></tr>
        <tr><td style="padding:8px 0;color:#66645e;">Phone / WhatsApp</td><td style="padding:8px 0;">${safePhone}</td></tr>
        <tr><td style="padding:8px 0;color:#66645e;">Budget</td><td style="padding:8px 0;">${safeBudget}</td></tr>
        <tr><td style="padding:8px 0;color:#66645e;">Preferred Channel</td><td style="padding:8px 0;text-transform:capitalize;">${escapeHtml(lead.preferredChannel)}</td></tr>
      </table>
      <div style="margin-top:20px;padding:16px;background:#ffffff;border:1px solid #e2dfd7;">
        <p style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#66645e;margin:0 0 8px;">Project Details</p>
        <p style="margin:0;line-height:1.6;">${safeDetails}</p>
      </div>
    </div>
  `;

  const clientHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#f7f5f0;color:#161614;padding:32px;border:1px solid #d9d5cc;">
      <p style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#1f533c;margin:0 0 8px;">${escapeHtml(STUDIO_CONFIG.name)} · Enquiry Received</p>
      <h1 style="font-size:22px;margin:0 0 12px;font-weight:500;">Thanks, ${safeName}.</h1>
      <p style="color:#4d4c47;line-height:1.6;margin:0 0 20px;">
        ${escapeHtml(STUDIO_CONFIG.name)} has received your ${safeService} enquiry for ${safeBusiness}. Your reference ID is <strong>${safeRef}</strong>. Expect a direct reply ${escapeHtml(STUDIO_CONFIG.responseTime)}.
      </p>
      <a href="${escapeHtml(STUDIO_CONFIG.siteUrl)}/track?ref=${encodeURIComponent(lead.referenceId)}" style="display:inline-block;background:#182d26;color:#f7f5f0;padding:12px 20px;border-radius:2px;text-decoration:none;font-weight:500;font-size:14px;">
        Track enquiry status
      </a>
    </div>
  `;

  try {
    const ownerRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: lead.email,
        subject: `[${lead.referenceId}] New Lead: ${lead.serviceType} — ${lead.businessName}`,
        html: ownerHtml,
      }),
    });

    // Send confirmation email to the client (non-blocking failure if sandbox restricts recipient)
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [lead.email],
        subject: `We received your inquiry (${lead.referenceId}) — ${STUDIO_CONFIG.legalName}`,
        html: clientHtml,
      }),
    }).catch(() => undefined);

    return { sent: ownerRes.ok, provider: "resend" };
  } catch {
    return { sent: false, provider: "resend" };
  }
}
