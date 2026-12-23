import type { Metadata } from "next";
import CheckoutClient from "./checkout-client";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Check-out digital | Ibiunature Aqua";
const description =
  "Faça o check-out no Ibiunature Aqua: informe seus dados e conte como foi a estadia.";
const canonical = `${SITE_URL}/checkout`;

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

export default function CheckoutPage() {
  return <CheckoutClient />;
}
