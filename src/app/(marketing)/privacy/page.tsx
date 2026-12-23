import type { Metadata } from "next";
import { LegalPage } from "@/features/legal/LegalPage";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t.legal.privacyTitle, description: t.legal.privacyIntro, alternates: { canonical: "/privacy" } };
}

export default function Page() {
  return <LegalPage kind="privacy" />;
}
