"use client";

import { localizePath } from "@/i18n/paths";
import { useLocale } from "@/i18n/I18nProvider";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "@/i18n/Link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { PasswordField, TextField } from "@/components/ui/Field";
import { Notice } from "@/components/feedback/States";
import { useT } from "@/i18n/I18nProvider";
import { useHydrated } from "@/lib/hooks/useHydrated";
import { ApiError } from "@/lib/api/client";
import type { AuthService } from "@/lib/api/auth";
import { safeNextPath } from "@/lib/auth/routes";
import { authService } from "@/lib/services";
import { validateAuth, type AuthErrors, type AuthField, type AuthMode } from "@/lib/validation/auth";
import styles from "./AuthForm.module.css";

export type { AuthMode };

const ORDER: AuthField[] = ["name", "email", "password"];

/**
 * Login, cadastro e "esqueci a senha", ligados ao backend (sessão por cookie HttpOnly).
 * Depois de entrar, volta para a página que pediu login (?next=), só se for um caminho interno.
 */
export function AuthForm({ mode, service = authService }: { mode: AuthMode; service?: AuthService }) {
  const t = useT();
  const hydrated = useHydrated();
  const router = useRouter();
  const locale = useLocale();
  const params = useSearchParams();
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const messageFor = (field: AuthField): string | undefined => {
    const code = errors[field];
    if (!code) return undefined;
    if (field === "name") return t.auth.errors.nameRequired;
    if (field === "email") return code === "taken" ? t.auth.emailTaken : code === "invalid" ? t.auth.errors.emailInvalid : t.auth.errors.emailRequired;
    return code === "too_short" ? t.auth.errors.passwordShort : t.auth.errors.passwordRequired;
  };

  const focusField = (field: AuthField) =>
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus());

  /**
   * Campos NÃO controlados: o navegador guarda o que é digitado. Com campos controlados, o que a pessoa digitava
   * antes de o JavaScript carregar (rede lenta, servidor acordando) era apagado quando o React assumia a página.
   * Os valores são lidos do formulário na hora de enviar.
   */
  const read = (): Record<AuthField, string> => {
    const get = (field: AuthField) => (formRef.current?.elements.namedItem(field) as HTMLInputElement | null)?.value ?? "";
    return { name: get("name"), email: get("email"), password: get("password") };
  };

  const bind = (field: AuthField) => ({
    name: field,
    error: messageFor(field),
    onChange: () => {
      if (errors[field]) setErrors(({ [field]: _removed, ...rest }) => rest);
      setFormError("");
    }
  });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = read();
    const next = validateAuth(mode, values);
    setErrors(next);
    setFormError("");
    setMessage("");
    const first = ORDER.find((f) => next[f]);
    if (first) {
      focusField(first);
      return;
    }

    setBusy(true);
    try {
      if (mode === "forgot") {
        await service.forgotPassword(values.email.trim());
        setMessage(t.auth.forgotSent);
        setBusy(false);
        return;
      }
      if (mode === "register") await service.register({ name: values.name.trim(), email: values.email.trim(), password: values.password });
      else await service.login(values.email.trim(), values.password);
      router.replace(safeNextPath(localizePath(safeNextPath(params?.get("next")), locale)));
      router.refresh();
    } catch (error) {
      setBusy(false);
      if (error instanceof ApiError && error.code === "email_taken") {
        setErrors({ email: "taken" });
        focusField("email");
      } else if (error instanceof ApiError && error.code === "invalid_credentials") {
        setFormError(t.auth.invalidCredentials);
        const passwordInput = formRef.current?.elements.namedItem("password") as HTMLInputElement | null;
        if (passwordInput) passwordInput.value = "";
        focusField("password");
      } else if (error instanceof ApiError && error.code === "account_locked") {
        setFormError(t.auth.locked);
      } else if (error instanceof ApiError && error.status === 429) {
        setFormError(t.auth.tooMany);
      } else {
        setFormError(t.auth.failed);
      }
    }
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={formRef} className={styles.form} onSubmit={submit} noValidate method="post">
      {mode === "register" && <TextField label={t.auth.name} autoComplete="name" required {...bind("name")} />}
      <TextField label={t.auth.email} type="email" autoComplete="email" required {...bind("email")} />
      {mode !== "forgot" && (
        <PasswordField
          label={t.auth.password}
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          helper={mode === "register" ? t.auth.passwordHelper : undefined}
          required
          {...bind("password")}
        />
      )}
      {hasErrors && <Notice role="alert">{t.auth.fixErrors}</Notice>}
      {formError && <Notice role="alert">{formError}</Notice>}
      {mode === "register" && (
        <p className="t-meta">
          {t.legal.consentBefore}<Link href="/terms">{t.legal.footerTerms}</Link>{t.legal.consentMiddle}<Link href="/privacy">{t.legal.privacyTitle}</Link>.
        </p>
      )}
      <Button type="submit" loading={busy} disabled={!hydrated}>{t.auth.submit[mode]}</Button>
      {message && <Notice role="status">{message}</Notice>}
      <div className={styles.links}>
        {mode === "login" && <><Link href="/forgot-password">{t.auth.forgotLink}</Link><Link href="/register">{t.auth.toRegister}</Link></>}
        {mode === "register" && <Link href="/login">{t.auth.toLogin}</Link>}
        {mode === "forgot" && <Link href="/login">{t.auth.backToLogin}</Link>}
      </div>
    </form>
  );
}
