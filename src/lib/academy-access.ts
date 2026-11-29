import "server-only";
import { getSession } from "@/lib/auth";
import { getCustomer, type SessionCustomer } from "@/lib/customer-auth";

export type AcademyViewer = { customer: SessionCustomer | null; isAdmin: boolean };

/**
 * Who is looking at the members area: a signed-in customer, and/or an admin
 * (admins may open courses still waiting for review, and use the calculator).
 */
export async function getAcademyViewer(): Promise<AcademyViewer> {
  const [customer, admin] = await Promise.all([getCustomer(), getSession()]);
  return { customer, isAdmin: !!admin };
}

export function hasMemberAccess(viewer: AcademyViewer) {
  return !!viewer.customer || viewer.isAdmin;
}
