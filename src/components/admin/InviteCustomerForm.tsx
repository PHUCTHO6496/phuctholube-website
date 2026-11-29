"use client";

import { useActionState } from "react";
import { inviteCustomer, type InviteState } from "@/lib/actions/admin-customers";

const field =
  "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none";

export function InviteCustomerForm() {
  const [state, action, pending] = useActionState(inviteCustomer, { status: "idle" } as InviteState);
  return (
    <form action={action} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Họ tên *</label>
        <input name="name" required className={field} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Email *</label>
        <input name="email" type="email" required className={field} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Công ty</label>
        <input name="company" className={field} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Điện thoại</label>
        <input name="phone" type="tel" className={field} />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-4">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" name="send" defaultChecked /> Gửi email mời ngay
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-blue-900 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
        >
          {pending ? "Đang tạo…" : "Tạo tài khoản"}
        </button>
        {state.message && (
          <p className={state.status === "error" ? "text-sm text-red-600" : "text-sm text-green-700"}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
