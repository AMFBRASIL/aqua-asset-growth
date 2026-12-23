import type { Metadata } from "next";
import EntradaSaidaClient from "./entrada-saida-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Entrada ou Saída | Serviços Ibiunature Aqua";
const description =
  "Escolha se está fazendo check-in (entrada) ou check-out (saída) no Ibiunature Aqua.";
const canonical = `${SITE_URL}/servicos/entrada-saida`;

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

export default function EntradaSaidaPage() {
  return <EntradaSaidaClient />;
}
