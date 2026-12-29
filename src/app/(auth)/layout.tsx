import Image from "next/image";
import Link from "@/i18n/Link";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { getT } from "@/i18n/server";
import styles from "./auth.module.css";

/** Entrar, criar conta e recuperar senha: formulário num cartão; no computador, o globo do ZarpaScholar ao lado. */
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = await getT();
  return (
    <main id="main" className={styles.shell}>
      <div className={styles.side} aria-hidden="true">
        <div className={styles.globe}>
          <Image src="/images/globe.webp" alt="" fill sizes="(min-width: 960px) 44vw, 1px" />
        </div>
        <p className={styles.sideTitle}>{t.landing.title}</p>
        <p className={styles.sideText}>{t.landing.tagline}</p>
      </div>
      <div className={styles.wrap}>
        <div className={styles.top}>
          <Link href="/" className={styles.brand}><Logo /></Link>
          <LanguageSwitcher />
        </div>
        <div className={styles.card}>{children}</div>
      </div>
    </main>
  );
}
