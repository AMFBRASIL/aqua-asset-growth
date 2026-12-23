import { NextResponse } from "next/server";
import {
  CHECKIN_CONTRACT_VERSION,
  formatContractHtml,
  formatContractPlainText,
} from "@/lib/checkin-contrato";
import { saveCheckin, updateCheckinEmailStatus } from "@/lib/checkin-store";
import { sendCheckinContractEmails } from "@/lib/mailgun";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PHOTOS = 5;
const MAX_COMPANIONS = 12;

function formatBrazilDateTime(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "full",
    timeStyle: "medium",
  }).format(d);
}

function parseCompanions(raw: unknown): string[] | null {
  if (raw == null) return [];
  if (!Array.isArray(raw)) return null;
  if (raw.length > MAX_COMPANIONS) return null;
  const names: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") return null;
    const nome = item.trim();
    if (!nome) continue;
    if (nome.length < 2 || nome.length > 120) return null;
    names.push(nome);
  }
  return names;
}

function parsePhotoList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((v): v is string => typeof v === "string" && v.startsWith("data:image/"))
    .slice(0, MAX_PHOTOS)
    .filter((v) => v.length >= 200 && v.length <= 1_200_000);
}

export async function POST(request: Request) {
  try {
    let json: Record<string, unknown>;
    try {
      json = (await request.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
    }

    const nome = typeof json.nome === "string" ? json.nome.trim() : "";
    const email = typeof json.email === "string" ? json.email.trim().toLowerCase() : "";
    const telefone = typeof json.telefone === "string" ? json.telefone.trim() : "";
    const aceite = json.aceite === true;
    const signatureDataUrl =
      typeof json.signatureDataUrl === "string" ? json.signatureDataUrl.trim() : "";
    const photoDataUrls = parsePhotoList(json.photoDataUrls);
    const companions = parseCompanions(json.acompanhantes);

    if (!nome || nome.length < 3 || nome.length > 120) {
      return NextResponse.json({ error: "Informe o nome completo." }, { status: 400 });
    }
    if (!email || email.length > 255 || !emailRegex.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }
    if (!telefone || telefone.length < 8 || telefone.length > 40) {
      return NextResponse.json({ error: "Telefone inválido." }, { status: 400 });
    }
    if (!companions) {
      return NextResponse.json(
        { error: "Informe o nome de cada acompanhante." },
        { status: 400 }
      );
    }
    if (!aceite) {
      return NextResponse.json({ error: "É necessário aceitar as cláusulas." }, { status: 400 });
    }
    if (!signatureDataUrl.startsWith("data:image/") || signatureDataUrl.length < 200) {
      return NextResponse.json({ error: "Assinatura inválida. Desenhe sua assinatura." }, { status: 400 });
    }
    if (signatureDataUrl.length > 900_000) {
      return NextResponse.json({ error: "Assinatura muito grande. Tente novamente." }, { status: 400 });
    }

    const now = new Date();
    const signedAtIso = now.toISOString();
    const signedAtLocal = formatBrazilDateTime(now);

    const textBody = formatContractPlainText({
      nome,
      email,
      telefone,
      signedAtIso,
      signedAtLocal,
      signatureDataUrl,
      acompanhantes: companions,
    });

    const htmlBody = formatContractHtml({
      nome,
      email,
      telefone,
      signedAtIso,
      signedAtLocal,
      signatureInlineCid: true,
      acompanhantes: companions,
    });

    const checkinId = await saveCheckin({
      nome,
      email,
      telefone,
      contractVersion: CHECKIN_CONTRACT_VERSION,
      signedAtIso,
      signedAtLocal,
      signatureDataUrl,
      photoDataUrls,
      companions,
    });

    let emailsSent = false;
    try {
      const emailResults = await sendCheckinContractEmails({
        nome,
        email,
        telefone,
        signedAtIso,
        signedAtLocal,
        textBody,
        htmlBody,
        signatureDataUrl,
        photoDataUrls,
      });
      await updateCheckinEmailStatus(checkinId, emailResults);
      emailsSent = emailResults.contratos.ok && emailResults.hospede.ok;
      if (!emailsSent) {
        console.error("[api/checkin] email", emailResults);
      }
    } catch (emailError) {
      console.error("[api/checkin] email", emailError);
      await updateCheckinEmailStatus(checkinId, {
        contratos: {
          to: process.env.CHECKIN_TO_EMAIL || "contratos@ibiunature.com.br",
          ok: false,
          error: emailError instanceof Error ? emailError.message : "Falha no envio",
        },
        hospede: {
          to: email,
          ok: false,
          error: emailError instanceof Error ? emailError.message : "Falha no envio",
        },
      }).catch((updateError) => {
        console.error("[api/checkin] email status", updateError);
      });
    }

    return NextResponse.json({
      ok: true,
      id: checkinId,
      signedAtLocal,
      signedAtIso,
      emailsSent,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erro ao processar check-in.";
    console.error("[api/checkin]", e);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
