import { NextResponse } from "next/server";
import { formatCpf, isValidCpf, onlyDigits } from "@/lib/cpf";
import { sendWifiAuthEmail } from "@/lib/mailgun";
import { WIFI_NETWORK_NAME } from "@/lib/wifi";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatBrazilDateTime(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "full",
    timeStyle: "medium",
  }).format(d);
}

export async function POST(request: Request) {
  try {
    let json: Record<string, unknown>;
    try {
      json = (await request.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
    }

    const cpfRaw = typeof json.cpf === "string" ? json.cpf.trim() : "";
    const email = typeof json.email === "string" ? json.email.trim().toLowerCase() : "";
    const telefone = typeof json.telefone === "string" ? json.telefone.trim() : "";

    if (!isValidCpf(cpfRaw)) {
      return NextResponse.json({ error: "CPF inválido." }, { status: 400 });
    }
    if (!email || email.length > 255 || !emailRegex.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }
    if (!telefone || telefone.length < 8 || telefone.length > 40) {
      return NextResponse.json({ error: "Telefone inválido." }, { status: 400 });
    }

    const cpf = formatCpf(onlyDigits(cpfRaw));
    const connectedAtLocal = formatBrazilDateTime(new Date());

    await sendWifiAuthEmail({
      cpf,
      email,
      telefone,
      connectedAtLocal,
      network: WIFI_NETWORK_NAME,
    });

    return NextResponse.json({
      ok: true,
      network: WIFI_NETWORK_NAME,
      connectedAtLocal,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erro ao autenticar Wi-Fi.";
    console.error("[api/wifi]", e);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
