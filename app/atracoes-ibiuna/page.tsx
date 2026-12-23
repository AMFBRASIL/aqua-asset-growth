import type { Metadata } from "next";
import AtracoesIbiunaClient from "./atracoes-ibiuna-client";
import { ATRACOES_SITE_INTRO } from "@/lib/atracoes-site";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Atrações perto de Ibiúna | Ibiunature Aqua Clube";
const description = ATRACOES_SITE_INTRO;
const canonical = `${SITE_URL}/atracoes-ibiuna`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: SITE_NAME,
    locale: "pt_BR",
    type: "website",
    images: [{ url: absoluteUrl("/assets/atracoes/hero.jpg"), width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function AtracoesIbiunaPage() {
  return <AtracoesIbiunaClient />;
}
