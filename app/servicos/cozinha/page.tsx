import type { Metadata } from "next";
import CozinhaClient from "./cozinha-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Cozinha e lavar louça | Serviços Ibiunature Aqua";
const description =
  "Serviços no apartamento: café da manhã R$ 150, cozinhar almoço R$ 150 e recolher lixo + lavar louça R$ 100.";
const canonical = `${SITE_URL}/servicos/cozinha`;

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
    images: [{ url: absoluteUrl("/assets/servico-padaria.jpg"), width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function CozinhaPage() {
  return <CozinhaClient />;
}
