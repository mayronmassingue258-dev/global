"use client";

import { Logo } from "@/components/brand/Logo";
import { leaveTo } from "@/lib/navigation";
import { localizePath } from "@/i18n/paths";
import { useLocale } from "@/i18n/I18nProvider";
import Link from "@/i18n/Link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { stripLocale } from "@/i18n/paths";
import { useT } from "@/i18n/I18nProvider";
import { useSessionUser } from "@/features/auth/SessionProvider";
import { authService } from "@/lib/services";
import styles from "./AppHeader.module.css";

/** Navegação da área do estudante. Em telas pequenas vira uma faixa rolável, sempre visível. */
export function AppHeader() {
  const pathname = stripLocale(usePathname() ?? "");
  const t = useT();
  const user = useSessionUser();
  const locale = useLocale();
  const [leaving, setLeaving] = useState(false);

  const signOut = async () => {
    setLeaving(true);
    try {
      await authService.logout();
    } finally {
      // Navegação completa: evita a corrida com a área privada e limpa os dados em cache no navegador.
      leaveTo(localizePath("/", locale));
    }
  };

  const links = [
    { href: "/dashboard", label: t.nav.dashboard, match: ["/dashboard"] },
    { href: "/recommendations", label: t.nav.recommendations, match: ["/recommendations"] },
    { href: "/scholarships", label: t.nav.scholarships, match: ["/scholarships", "/eligibility"] },
    { href: "/applications", label: t.nav.applications, match: ["/applications"] },
    { href: "/profile", label: t.nav.profile, match: ["/profile"] },
    { href: "/assistant", label: t.nav.assistant, match: ["/assistant"] },
    ...(user?.role === "admin" ? [{ href: "/admin", label: t.nav.admin, match: ["/admin"] }] : [])
  ];
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/dashboard" className={styles.brand}><Logo /></Link>
        <div className={styles.tools}>
          <LanguageSwitcher />
          {user ? (
            <div className={styles.account}>
              <Link href="/account" className={styles.userName} title={user.email} aria-current={pathname === "/account" ? "page" : undefined}>
                <span className="visually-hidden">{t.nav.signedInAs(user.name)} · {t.nav.account}</span>
                <span aria-hidden="true">{user.name}</span>
              </Link>
              <button type="button" className={styles.signOut} onClick={() => void signOut()} disabled={leaving}>{t.nav.signOut}</button>
            </div>
          ) : (
            <Link href={`/login?next=${encodeURIComponent(pathname)}`} className={styles.home}>{t.nav.signIn}</Link>
          )}
        </div>
      </div>
      <nav className={`container ${styles.nav}`} aria-label={t.nav.student}>
        {links.map((link) => {
          const active = link.match.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
          return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} data-secondary={["/recommendations", "/assistant"].includes(link.href) || undefined}>{link.label}</Link>;
        })}
      </nav>
    </header>
  );
}
