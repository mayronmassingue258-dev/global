import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t.legal.termsTitle, description: t.legal.termsIntro, alternates: { canonical: "/terms" } };
}

export default function Page() {
  return <LegalPage kind="terms" />;
}
