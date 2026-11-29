"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { requestAccess, type AccessRequestState } from "@/lib/actions/academy";

const initialState: AccessRequestState = { status: "idle" };
const field =
  "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none";

export function AccessRequestForm() {
  const t = useTranslations("academy.request");
  const [state, action, pending] = useActionState(requestAccess, initialState);

  if (state.status === "success") {
    return (
      <p className="flex items-start gap-2 rounded-lg bg-green-50 p-4 text-sm text-green-800">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
        {t("success")}
      </p>
    );
  }

  const errors = state.errors ?? {};
  return (
    <form action={action} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {(
        [
          ["name", "text", "errorName"],
          ["company", "text", "errorCompany"],
          ["phone", "tel", "errorPhone"],
          ["email", "email", "errorEmail"],
        ] as const
      ).map(([name, type, error]) => (
        <div key={name}>
          <label htmlFor={`ar-${name}`} className="block text-sm font-medium text-slate-700">{t(name)}</label>
          <input id={`ar-${name}`} name={name} type={type} required className={field} />
          {errors[name] && <p className="mt-1 text-xs text-red-600">{t(error)}</p>}
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor="ar-note" className="block text-sm font-medium text-slate-700">{t("note")}</label>
        <textarea id="ar-note" name="note" rows={2} className={field} />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600 disabled:opacity-60"
        >
          {pending ? t("sending") : t("submit")}
        </button>
      </div>
    </form>
  );
}
