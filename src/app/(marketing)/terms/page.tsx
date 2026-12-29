import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { alternates } from "@/i18n/paths";
import { getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = locale === "en" ? "Terms of use" : "Termos de utilização";
  return { title, alternates: alternates("/terms", locale) };
}

export default function TermsPage() {
  return <LegalPage page="terms" />;
}
