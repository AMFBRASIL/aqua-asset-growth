import type { Metadata } from "next";
import WifiClient from "./wifi-client";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Wi-Fi | Ibiunature Aqua";
const description =
  "Autenticação Wi-Fi Ibiunature Aqua — informe CPF, e-mail e telefone para liberar o acesso à rede ibiunature-visitantes.";
const canonical = `${SITE_URL}/wifi`;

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
  robots: { index: false, follow: false },
};

export default function WifiPage() {
  return <WifiClient />;
}
