"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { normalizeEmail } from "@/lib/customer-auth";
import { sendInviteEmail } from "@/lib/customer-email";

async function requireSession() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

const inviteSchema = z.object({
  name: z.string().trim().min(2, "Nhập họ tên").max(120),
  email: z.string().trim().email("Email không hợp lệ").max(200),
  company: z.string().trim().max(200).optional(),
  phone: z.string().trim().max(30).optional(),
});

export type InviteState = { status: "idle" | "success" | "error"; message?: string };

/** Creates a customer account; optionally emails the invitation right away. */
export async function inviteCustomer(_prev: InviteState, formData: FormData): Promise<InviteState> {
  await requireSession();
  const parsed = inviteSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    phone: formData.get("phone") || undefined,
  });
  if (!parsed.success) {
    return { status: "error", message: Object.values(parsed.error.flatten().fieldErrors).flat()[0] };
  }
  const email = normalizeEmail(parsed.data.email);
  if (await prisma.customer.findUnique({ where: { email }, select: { id: true } })) {
    return { status: "error", message: `${email} đã có tài khoản.` };
  }
  const sendNow = formData.get("send") === "on";
  const customer = await prisma.customer.create({
    data: {
      email,
      name: parsed.data.name,
      company: parsed.data.company || null,
      phone: parsed.data.phone || null,
      invitedAt: sendNow ? new Date() : null,
    },
  });
  let message = `Đã tạo tài khoản cho ${customer.name}.`;
  if (sendNow) {
    const sent = await sendInviteEmail(customer.email, customer.name);
    message += sent ? " Đã gửi email mời." : " Gửi email mời thất bại — bấm “Gửi lại lời mời” để thử lại.";
    if (!sent) await prisma.customer.update({ where: { id: customer.id }, data: { invitedAt: null } });
  }
  revalidatePath("/admin/khach-hang");
  return { status: "success", message };
}

export async function resendInvite(formData: FormData) {
  await requireSession();
  const customer = await prisma.customer.findUnique({ where: { id: String(formData.get("id")) } });
  if (!customer) return;
  if (await sendInviteEmail(customer.email, customer.name)) {
    await prisma.customer.update({ where: { id: customer.id }, data: { invitedAt: new Date() } });
  }
  revalidatePath("/admin/khach-hang");
  revalidatePath(`/admin/khach-hang/${customer.id}`);
}

export async function setCustomerStatus(formData: FormData) {
  await requireSession();
  const id = String(formData.get("id"));
  const status = formData.get("status") === "disabled" ? "disabled" : "active";
  await prisma.customer.update({ where: { id }, data: { status } });
  revalidatePath("/admin/khach-hang");
  revalidatePath(`/admin/khach-hang/${id}`);
}

const updateSchema = inviteSchema.omit({ email: true });

export async function updateCustomer(formData: FormData) {
  await requireSession();
  const id = String(formData.get("id"));
  const parsed = updateSchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company") || undefined,
    phone: formData.get("phone") || undefined,
  });
  if (!parsed.success) return;
  await prisma.customer.update({
    where: { id },
    data: { name: parsed.data.name, company: parsed.data.company || null, phone: parsed.data.phone || null },
  });
  revalidatePath(`/admin/khach-hang/${id}`);
  revalidatePath("/admin/khach-hang");
}
