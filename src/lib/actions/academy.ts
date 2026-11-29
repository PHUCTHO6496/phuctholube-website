"use server";

import { z } from "zod";
import { after } from "next/server";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { endSession, getCustomer, issueLoginCode, verifyLoginCode } from "@/lib/customer-auth";
import { sendLoginCodeEmail } from "@/lib/customer-email";
import { sendOwnerNotification, escapeHtml } from "@/lib/email";
import { SITE_URL } from "@/lib/constants";
import { findCourse } from "@/content/academy";
import { EQUIPMENT_KINDS } from "@/lib/cost-calculator";

/** Only same-site paths, so the login page can't be used to bounce visitors elsewhere. */
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/hoc-vien";
}

export type LoginState =
  | { step: "email"; error?: "email" }
  | { step: "code"; email: string; error?: "code" };

/**
 * Both steps of the sign-in form. intent "send": email → code is emailed;
 * "verify": code → signed in and redirected; "change-email": back to step 1.
 */
export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const intent = formData.get("intent");
  if (intent === "change-email") return { step: "email" };

  if (intent === "verify") {
    const email = String(formData.get("email") ?? "");
    const ok = await verifyLoginCode(email, String(formData.get("code") ?? ""));
    if (!ok) return { step: "code", email, error: "code" };
    redirect({ href: safeNext(formData.get("next")), locale: await getLocale() });
  }

  const email = z.string().trim().email().max(200).safeParse(formData.get("email"));
  if (!email.success) return { step: "email", error: "email" };
  const issued = await issueLoginCode(email.data);
  if (issued.status === "issued") {
    after(() => sendLoginCodeEmail(issued.customer.email, issued.customer.name, issued.code));
  }
  // Same answer whether or not the email has an account (and when throttled),
  // so the form can't be used to find out who Phúc Thọ's customers are.
  return { step: "code", email: email.data };
}

export async function logoutCustomer() {
  await endSession();
  redirect({ href: "/hoc-vien", locale: await getLocale() });
}

const accessSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(200),
  phone: z.string().trim().regex(/^[0-9+\s().-]{8,20}$/),
  email: z.string().trim().email().max(200),
  note: z.string().trim().max(1000).optional(),
});

export type AccessRequestState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<"name" | "company" | "phone" | "email", true>>;
};

/** Visitor asks for an academy account; Phúc Thọ invites them from the admin. */
export async function requestAccess(_prev: AccessRequestState, formData: FormData): Promise<AccessRequestState> {
  if (formData.get("website")) return { status: "success" };
  const parsed = accessSchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    note: formData.get("note") || undefined,
  });
  if (!parsed.success) {
    const f = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      errors: { name: !!f.name || undefined, company: !!f.company || undefined, phone: !!f.phone || undefined, email: !!f.email || undefined },
    };
  }
  const d = parsed.data;
  const message = [
    "[Yêu cầu tài khoản Học viện Bôi trơn]",
    `Công ty: ${d.company}`,
    d.note ? `Ghi chú: ${d.note}` : null,
    "Tạo tài khoản tại Admin → Khách hàng học viện.",
  ]
    .filter(Boolean)
    .join("\n");
  await prisma.contactMessage.create({ data: { name: d.name, phone: d.phone, email: d.email, message } });
  after(() =>
    sendOwnerNotification(
      `🎓 Yêu cầu tài khoản học viện: ${d.name} – ${d.company}`,
      `<h2>Yêu cầu tài khoản Học viện Bôi trơn</h2>
       <p><strong>Họ tên:</strong> ${escapeHtml(d.name)}<br><strong>Công ty:</strong> ${escapeHtml(d.company)}<br>
       <strong>Điện thoại:</strong> ${escapeHtml(d.phone)}<br><strong>Email:</strong> ${escapeHtml(d.email)}</p>
       ${d.note ? `<p><strong>Ghi chú:</strong> ${escapeHtml(d.note)}</p>` : ""}
       <p><a href="${SITE_URL}/admin/khach-hang">Tạo tài khoản trong trang quản trị</a></p>`
    )
  );
  return { status: "success" };
}

/** Records a finished lesson. Admins previewing a course have nothing to record. */
export async function completeLesson(courseSlug: string, lessonSlug: string, quizScore: number | null) {
  const customer = await getCustomer();
  if (!customer) return { saved: false };
  const course = findCourse(courseSlug);
  if (!course || course.status !== "published" || !course.lessons.some((l) => l.slug === lessonSlug)) {
    return { saved: false };
  }
  const score = quizScore === null ? null : Math.max(0, Math.min(100, Math.round(quizScore)));
  await prisma.lessonProgress.upsert({
    where: { customerId_courseSlug_lessonSlug: { customerId: customer.id, courseSlug, lessonSlug } },
    create: { customerId: customer.id, courseSlug, lessonSlug, quizScore: score },
    // Keep the best score if the customer retakes the quiz.
    update: score === null ? {} : { quizScore: score },
  });
  return { saved: true };
}

const num = z.coerce.number().finite().min(0).max(1e12);
const estimateSchema = z.object({
  id: z.string().max(40).optional(),
  title: z.string().trim().min(1).max(120),
  kind: z.enum(EQUIPMENT_KINDS),
  inputs: z.object({
    shared: z.record(z.string(), num),
    current: z.object({ product: z.string().max(200) }).catchall(z.union([num, z.string().max(200)])),
    proposed: z.object({ product: z.string().max(200) }).catchall(z.union([num, z.string().max(200)])),
  }),
});

export async function saveEstimate(raw: unknown): Promise<{ id: string } | { error: true }> {
  const customer = await getCustomer();
  const parsed = estimateSchema.safeParse(raw);
  if (!customer || !parsed.success) return { error: true };
  const { id, title, kind, inputs } = parsed.data;
  if (id) {
    const existing = await prisma.savedEstimate.findFirst({ where: { id, customerId: customer.id }, select: { id: true } });
    if (existing) {
      await prisma.savedEstimate.update({ where: { id }, data: { title, kind, inputs } });
      return { id };
    }
  }
  const created = await prisma.savedEstimate.create({
    data: { customerId: customer.id, title, kind, inputs },
    select: { id: true },
  });
  return { id: created.id };
}

export async function deleteEstimate(formData: FormData) {
  const customer = await getCustomer();
  const id = String(formData.get("id") ?? "");
  if (customer && id) await prisma.savedEstimate.deleteMany({ where: { id, customerId: customer.id } });
  redirect({ href: "/hoc-vien", locale: await getLocale() });
}
