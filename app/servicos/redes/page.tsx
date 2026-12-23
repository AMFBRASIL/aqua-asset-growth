import type { Metadata } from "next";
import RedesClient from "./redes-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Redes sociais | Serviços Ibiunature Aqua";
const description =
  "Siga o Ibiunature Aqua no Instagram e no Facebook @ibiunatureoficial (Recanto Hoteis).";
const canonical = `${SITE_URL}/servicos/redes`;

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

export default function RedesPage() {
  return <RedesClient />;
}
