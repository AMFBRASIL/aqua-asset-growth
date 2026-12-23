import type { Metadata } from "next";
import BarPiscinaClient from "./bar-piscina-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Bar da piscina | Ibiunature Aqua";
const description =
  "Acesse o cardápio digital da churrasqueira da piscina do Ibiunature Aqua Resort e faça seu pedido.";
const canonical = `${SITE_URL}/barpiscina`;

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
    images: [{ url: absoluteUrl("/assets/churrasqueira-bar.jpg"), width: 1200, height: 630 }],
  },
  robots: { index: false, follow: false },
};

export default function BarPiscinaPage() {
  return <BarPiscinaClient />;
}
