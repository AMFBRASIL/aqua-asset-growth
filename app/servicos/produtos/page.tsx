import type { Metadata } from "next";
import ProdutosClient from "./produtos-client";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Alimentação da Região | Serviços Ibiunature Aqua";
const description =
  "Mini Mercado Selfmart Aqua no resort, além de hamburgueria, pizzarias, padaria, Empório Paruru e farmácia.";
const canonical = `${SITE_URL}/servicos/produtos`;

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
  },
};

export default function ProdutosPage() {
  return <ProdutosClient />;
}
