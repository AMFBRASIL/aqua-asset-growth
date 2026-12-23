import type { Metadata } from "next";
import SelfmartProdutosClient from "./selfmart-produtos-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Mini Mercado Selfmart Aqua | Serviços Ibiunature Aqua";
const description =
  "Produtos do Mini Mercado Selfmart Aqua — compre aqui mesmo, ao lado do Salão de Jogos.";
const canonical = `${SITE_URL}/servicos/produtos/selfmart`;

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
    images: [{ url: absoluteUrl("/assets/selfmart.jpg"), width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function SelfmartProdutosPage() {
  return <SelfmartProdutosClient />;
}
