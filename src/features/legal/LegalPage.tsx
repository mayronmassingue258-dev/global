import type { LegalSection } from "@/i18n/dictionaries/pt.legal";
import Link from "@/i18n/Link";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { getT } from "@/i18n/server";
import { formatDate } from "@/lib/utils/date";
import styles from "./LegalPage.module.css";

/** Página de texto legal (privacidade ou termos), com o mesmo esqueleto nos dois idiomas. */
export async function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const t = await getT();
  const l = t.legal;
  const title = kind === "privacy" ? l.privacyTitle : l.termsTitle;
  const intro = kind === "privacy" ? l.privacyIntro : l.termsIntro;
  const sections: LegalSection[] = kind === "privacy" ? l.privacy : l.terms;
  const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const owner = process.env.NEXT_PUBLIC_LEGAL_ENTITY?.trim();
  return (
    <article className={`container ${styles.page}`}>
      <div className={styles.top}>
        <Link href="/" className={styles.brand}><Logo /></Link>
        <LanguageSwitcher />
      </div>
      <h1 className="t-title">{title}</h1>
      <p className="t-meta">{l.updatedLabel} {formatDate(l.updated, t.meta.dateLocale)}</p>
      <p className="t-secondary">{intro}</p>
      {owner && <p>{l.ownerLabel}: {owner}.</p>}
      {sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h2 className={styles.heading}>{section.heading}</h2>
          {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </section>
      ))}
      <section className={styles.section}>
        <h2 className={styles.heading}>{l.contactLabel}</h2>
        <p>{contact ? <a href={`mailto:${contact}`}>{contact}</a> : l.contactFallback}</p>
      </section>
    </article>
  );
}
