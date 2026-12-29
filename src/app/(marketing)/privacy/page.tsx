import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { alternates } from "@/i18n/paths";
import { getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = locale === "en" ? "Privacy policy" : "Política de privacidade";
  return { title, alternates: alternates("/privacy", locale) };
}

export default function PrivacyPage() {
  return <LegalPage page="privacy" />;
}
