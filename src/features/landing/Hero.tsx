import Image from "next/image";
import Link from "@/i18n/Link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LanguageSwitcher } from "@/i18n/LanguageSwitcher";
import { localizePath } from "@/i18n/paths";
import { getLocale, getT } from "@/i18n/server";
import { getCurrentUser } from "@/lib/api/serverAuth";
import styles from "./Hero.module.css";

export async function Hero() {
  const [t, user, locale] = await Promise.all([getT(), getCurrentUser(), getLocale()]);
  const en = locale === "en";
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><Logo /></Link>
        <nav className={styles.nav} aria-label={t.nav.main}>
          <Link href="/scholarships">{t.nav.explore}</Link>
          <a href="#como-funciona">{t.nav.howItWorks}</a>
        </nav>
        <span className={styles.lang}><LanguageSwitcher tone="dark" /></span>
        {user ? (
          <ButtonLink href="/dashboard" variant="inverse" size="sm">{t.nav.goToDashboard}</ButtonLink>
        ) : (
          <>
            <Link href="/login" className={styles.signIn}>{t.nav.signIn}</Link>
            <ButtonLink href="/register" variant="inverse" size="sm">{t.nav.getStarted}</ButtonLink>
          </>
        )}
      </header>

      <div className={styles.body}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>{t.landing.title}</h1>
          <p className={styles.tagline}>{t.landing.tagline}</p>
          <form action={localizePath("/scholarships", locale)} method="get" role="search" className={styles.search}>
            <label htmlFor="hero-q" className="visually-hidden">{t.landing.searchLabel}</label>
            <input id="hero-q" name="q" type="search" placeholder={en ? "Country, field or university" : "País, área ou universidade"} />
            <button type="submit" className={styles.submit}>{t.landing.searchSubmit}</button>
          </form>
          <ul className={styles.facts}>
            {t.landing.facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        </div>

        {/* Ilustração: uma rota de exemplo. O globo é uma imagem leve; a rota é um único caminho SVG. */}
        <div className={styles.world} aria-hidden="true">
          <Image src="/images/globe.webp" alt="" fill priority sizes="(min-width: 960px) 620px, 100vw" />
          <svg viewBox="0 0 1200 1200">
            <path className={styles.route} pathLength={1} d="M743.6 940.2L743.8 935.6L744.1 930.9L744.2 926L744.4 920.9L744.4 915.6L744.5 910.2L744.4 904.5L744.3 898.7L744.2 892.8L744 886.6L743.8 880.3L743.5 873.8L743.1 867.1L742.7 860.2L742.2 853.2L741.7 846L741.1 838.6L740.4 831.1L739.7 823.4L738.9 815.5L738 807.5L737.1 799.3L736.1 791L735 782.5L733.9 773.9L732.7 765.1L731.5 756.2L730.2 747.2L728.8 738.1L727.4 728.9L725.9 719.6L724.3 710.1L722.7 700.6L721 691L719.3 681.3L717.5 671.5L715.7 661.7L713.8 651.8L711.8 641.9L709.8 631.9L707.7 621.9L705.6 611.9L703.5 601.9L701.3 591.8L699 581.8L696.7 571.7L694.4 561.7L692 551.7L689.6 541.7L687.2 531.8L684.7 521.9L682.2 512.1L679.7 502.3L677.1 492.6L674.5 483L671.9 473.5L669.3 464.1L666.6 454.7L664 445.5L661.3 436.4L658.6 427.4L655.9 418.5L653.2 409.8L650.5 401.2L647.8 392.7L645.1 384.4L642.4 376.2L639.7 368.2L637 360.3L634.3 352.7L631.6 345.1L628.9 337.8L626.3 330.6L623.6 323.6L621 316.8L618.4 310.1L615.8 303.7L613.3 297.4L610.7 291.3L608.2 285.4L605.7 279.7L603.2 274.1L600.8 268.7L598.4 263.6L596 258.6L593.6 253.7L591.3 249.1L589 244.6L586.8 240.4L584.5 236.2" />
            <circle cx="743.6" cy="940.2" r="14" fill="#fff" />
            <circle className={styles.pin} cx="584.5" cy="236.2" r="20" />
          </svg>
          <span className={styles.tag} style={{ left: "51.7%", top: "19.7%" }}>{en ? "Germany" : "Alemanha"}</span>
          <span className={styles.tag} style={{ left: "65.0%", top: "78.4%" }}>Maputo</span>
        </div>
      </div>
    </section>
  );
}
