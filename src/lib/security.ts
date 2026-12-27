import crypto from "crypto";
import { NextRequest } from "next/server";

// Simple sliding-window in-memory rate limiter.
// For multi-region serverless scale, pair with Upstash Redis or Supabase RPC limits.
const bucketStore = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;
  const timestamps = (bucketStore.get(key) || []).filter((t) => t > cutoff);

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    bucketStore.set(key, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  bucketStore.set(key, timestamps);

  // Prevent unbounded growth
  if (bucketStore.size > 5000) {
    for (const [k, list] of bucketStore) {
      const fresh = list.filter((t) => t > cutoff);
      if (fresh.length === 0) bucketStore.delete(k);
      else bucketStore.set(k, fresh);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export const ADMIN_COOKIE_NAME = "lattice_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSigningSecret(): string | null {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit && explicit.length >= 16) return explicit;
  const token = process.env.ADMIN_ACCESS_TOKEN?.trim();
  if (!token) return null;
  return crypto
    .createHash("sha256")
    .update(`lattice-session:${token}`)
    .digest("hex");
}

export function verifyAdminPasscode(candidate: string): {
  configured: boolean;
  valid: boolean;
} {
  const expected = process.env.ADMIN_ACCESS_TOKEN?.trim();
  if (!expected) {
    return { configured: false, valid: false };
  }
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    return { configured: true, valid: false };
  }
  return { configured: true, valid: crypto.timingSafeEqual(a, b) };
}

export function createAdminSessionCookie(): string | null {
  const secret = getSigningSecret();
  if (!secret) return null;
  const exp = String(Date.now() + SESSION_TTL_MS);
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function isValidAdminSession(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSigningSecret();
  if (!secret) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const payload = `${expStr}.${nonce}`;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
