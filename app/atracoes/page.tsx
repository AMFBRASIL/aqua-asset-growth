import type { Metadata } from "next";
import AtracoesClient from "./atracoes-client";
import { ATRACOES_INTRO } from "@/lib/atracoes";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Atrações perto de Ibiúna | Ibiunature Aqua";
const description = ATRACOES_INTRO;
const canonical = `${SITE_URL}/atracoes`;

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
    images: [{ url: absoluteUrl("/assets/localizacao-piscina.png"), width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function AtracoesPage() {
  return <AtracoesClient />;
}
