import type { Metadata } from "next";
import CheckinClient from "./checkin-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Check-in digital | Ibiunature Aqua Clube";
const description =
  "Check-in digital no IBIUNATURE AQUA: dados do hóspede, regras principais (som, piscina, crianças, avarias) e assinatura sem papel. Cópia por e-mail para você e para contratos.";
const canonical = `${SITE_URL}/checkin`;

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

export default function CheckinPage() {
  return <CheckinClient />;
}
