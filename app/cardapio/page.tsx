import { redirect } from "next/navigation";

/** Mantém QR Codes antigos funcionando */
export default function CardapioRedirectPage() {
  redirect("/barpiscina");
}
