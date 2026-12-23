import type { Metadata } from "next";
import RegrasClient from "./regras-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Regras da estadia | Serviços Ibiunature Aqua";
const description =
  "O que pode e o que não pode no Ibiunature Aqua: fumo, som, piscina, crianças, avarias e convivência — regras rápidas para a estadia.";
const canonical = `${SITE_URL}/servicos/regras`;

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

export default function RegrasPage() {
  return <RegrasClient />;
}
