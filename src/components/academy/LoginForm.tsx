"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { loginAction, type LoginState } from "@/lib/actions/academy";

const field =
  "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none";
const button =
  "inline-flex w-full items-center justify-center rounded-md bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60";

const initialState: LoginState = { step: "email" };

export function LoginForm({ initialEmail, next }: { initialEmail?: string; next: string }) {
  const t = useTranslations("academy.login");
  const [state, action, pending] = useActionState(loginAction, initialState);

  if (state.step === "code") {
    return (
      <form action={action} className="space-y-4">
        <input type="hidden" name="email" value={state.email} />
        <input type="hidden" name="next" value={next} />
        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">{t("codeSent", { email: state.email })}</p>
        <div>
          <label htmlFor="login-code" className="block text-sm font-medium text-slate-700">{t("code")}</label>
          <input
            id="login-code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={7}
            autoFocus
            className={`${field} text-center text-2xl tracking-[0.5em]`}
          />
          {state.error === "code" && <p className="mt-1 text-xs text-red-600">{t("wrongCode")}</p>}
        </div>
        <button type="submit" name="intent" value="verify" disabled={pending} className={button}>
          {pending ? t("verifying") : t("verify")}
        </button>
        <button
          type="submit"
          name="intent"
          value="change-email"
          className="w-full text-center text-sm font-semibold text-blue-900 hover:text-amber-600"
        >
          {t("changeEmail")}
        </button>
      </form>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="intent" value="send" />
      <div>
        <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">{t("email")}</label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={initialEmail}
          className={field}
        />
        {state.error === "email" && <p className="mt-1 text-xs text-red-600">{t("emailError")}</p>}
      </div>
      <button type="submit" disabled={pending} className={button}>
        {pending ? t("sending") : t("sendCode")}
      </button>
    </form>
  );
}
