import { alternates } from "@/i18n/paths";
import { getLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { Closing } from "@/features/landing/Closing";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternates("/", await getLocale()) };
}

export default function LandingPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Closing />
    </>
  );
}
