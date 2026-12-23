import type { Metadata } from "next";
import ManuaisClient from "./manuais-client";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Dúvidas de funcionamento | Serviços Ibiunature Aqua";
const description =
  "Manuais e dúvidas de funcionamento do apartamento e do clube Ibiunature Aqua — Wi-Fi, ar-condicionado, TV, áreas comuns e check-out.";
const canonical = `${SITE_URL}/servicos/manuais`;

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

export default function ManuaisPage() {
  return <ManuaisClient />;
}
