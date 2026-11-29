import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/db";

/**
 * Customer accounts for the members area. Separate from the admin login:
 * its own cookie, and tokens carry `aud: "customer"` with the customer id as
 * `sub` (no `email` claim), so neither kind of token passes the other check.
 */
const COOKIE = "pt_customer";
const AUDIENCE = "customer";
const SESSION_SECONDS = 60 * 60 * 24 * 30;

export const CODE_TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;
const RESEND_AFTER_SECONDS = 60;
const MAX_CODES_PER_HOUR = 5;

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(secret);
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function hashCode(customerId: string, code: string) {
  return crypto
    .createHmac("sha256", process.env.AUTH_SECRET ?? "")
    .update(`${customerId}:${code}`)
    .digest("hex");
}

export type SessionCustomer = {
  id: string;
  email: string;
  name: string;
  company: string | null;
  phone: string | null;
};

/** The signed-in customer, or null. Disabled accounts are treated as signed out. */
export async function getCustomer(): Promise<SessionCustomer | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { audience: AUDIENCE });
    if (typeof payload.sub !== "string") return null;
    const customer = await prisma.customer.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, name: true, company: true, phone: true, status: true },
    });
    if (!customer || customer.status !== "active") return null;
    return {
      id: customer.id,
      email: customer.email,
      name: customer.name,
      company: customer.company,
      phone: customer.phone,
    };
  } catch {
    return null;
  }
}

async function startSession(customerId: string) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(customerId)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(secretKey());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export type IssueResult =
  | { status: "issued"; code: string; customer: { id: string; email: string; name: string } }
  | { status: "unknown" }
  | { status: "throttled" };

/**
 * Creates a sign-in code for an active customer. Callers must not tell the
 * visitor whether the email exists ("unknown" and "issued" look the same to them).
 */
export async function issueLoginCode(rawEmail: string): Promise<IssueResult> {
  const customer = await prisma.customer.findUnique({
    where: { email: normalizeEmail(rawEmail) },
    select: { id: true, email: true, name: true, status: true },
  });
  if (!customer || customer.status !== "active") return { status: "unknown" };

  const recent = await prisma.customerLoginCode.findMany({
    where: { customerId: customer.id, createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  if (
    recent.length >= MAX_CODES_PER_HOUR ||
    (recent[0] && Date.now() - recent[0].createdAt.getTime() < RESEND_AFTER_SECONDS * 1000)
  ) {
    return { status: "throttled" };
  }

  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
  await prisma.customerLoginCode.create({
    data: {
      customerId: customer.id,
      codeHash: hashCode(customer.id, code),
      expiresAt: new Date(Date.now() + CODE_TTL_MINUTES * 60 * 1000),
    },
  });
  return { status: "issued", code, customer: { id: customer.id, email: customer.email, name: customer.name } };
}

/** Checks a code against the customer's latest unused one and signs them in. */
export async function verifyLoginCode(rawEmail: string, rawCode: string): Promise<boolean> {
  const code = rawCode.replace(/\D/g, "");
  if (code.length !== 6) return false;
  const customer = await prisma.customer.findUnique({
    where: { email: normalizeEmail(rawEmail) },
    select: { id: true, status: true },
  });
  if (!customer || customer.status !== "active") return false;

  const latest = await prisma.customerLoginCode.findFirst({
    where: { customerId: customer.id, usedAt: null },
    orderBy: { createdAt: "desc" },
  });
  if (!latest || latest.expiresAt < new Date() || latest.attempts >= MAX_ATTEMPTS) return false;

  const expected = Buffer.from(latest.codeHash, "hex");
  const given = Buffer.from(hashCode(customer.id, code), "hex");
  const ok = expected.length === given.length && crypto.timingSafeEqual(expected, given);
  if (!ok) {
    await prisma.customerLoginCode.update({ where: { id: latest.id }, data: { attempts: { increment: 1 } } });
    return false;
  }

  await prisma.$transaction([
    prisma.customerLoginCode.update({ where: { id: latest.id }, data: { usedAt: new Date() } }),
    prisma.customer.update({ where: { id: customer.id }, data: { lastLoginAt: new Date() } }),
  ]);
  await startSession(customer.id);
  return true;
}
