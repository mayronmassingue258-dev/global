import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { alternates } from "@/i18n/paths";
import { getLocale, getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getT(), getLocale()]);
  return { title: t.legal.termsTitle, description: t.legal.termsIntro, alternates: alternates("/terms", locale) };
}

export default function Page() {
  return <LegalPage kind="terms" />;
}
