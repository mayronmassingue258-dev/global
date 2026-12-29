import { ImageResponse } from "next/og";
import { BrandCard, OG_SIZE } from "@/lib/brand/BrandCard";

export const alt = "ZarpaScholar — Plataforma global de bolsas";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<BrandCard title="De onde está até onde quer chegar." subtitle="Bolsas de estudo em todo o mundo" />, size);
}
