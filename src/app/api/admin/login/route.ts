import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  createAdminSessionCookie,
  getClientIp,
  isValidAdminSession,
  verifyAdminPasscode,
} from "@/lib/security";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const configured = Boolean(process.env.ADMIN_ACCESS_TOKEN?.trim());
  return NextResponse.json({
    authenticated: isValidAdminSession(token),
    configured,
  });
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: { passcode?: string };
  try {
    body = (await request.json()) as { passcode?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const passcode = String(body.passcode || "").trim();
  const check = verifyAdminPasscode(passcode);

  if (!check.configured) {
    return NextResponse.json(
      {
        error:
          "ADMIN_ACCESS_TOKEN is not set in environment variables. Configure it in .env.local to unlock the founder console.",
      },
      { status: 503 }
    );
  }

  if (!check.valid) {
    return NextResponse.json({ error: "Invalid access token." }, { status: 401 });
  }

  const sessionToken = createAdminSessionCookie();
  if (!sessionToken) {
    return NextResponse.json(
      { error: "Unable to create session." },
      { status: 500 }
    );
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ADMIN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
