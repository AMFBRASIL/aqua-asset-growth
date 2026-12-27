import type { Metadata } from "next";
import CheckinRelatorioClient from "./checkin-relatorio-client";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Relatório de check-in e check-out | Ibiunature Aqua";
const description = "Lista interna dos check-ins e check-outs digitais realizados no Ibiunature Aqua.";
const canonical = `${SITE_URL}/checkin-relatorio`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: SITE_NAME,
  },
};

export default function CheckinRelatorioPage() {
  return <CheckinRelatorioClient />;
}
