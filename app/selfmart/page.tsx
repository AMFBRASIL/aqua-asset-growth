import type { Metadata } from "next";
import SelfmartClient from "./selfmart-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Selfmart | Mini mercado Ibiunature Aqua";
const description =
  "Bem-vindo ao Selfmart da Ibiunature Aqua. Compre pelo app: primeiro acesso, já sou cliente ou suporte.";
const canonical = `${SITE_URL}/selfmart`;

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
  robots: { index: false, follow: false },
};

export default function SelfmartPage() {
  return <SelfmartClient />;
}
