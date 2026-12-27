import { NextResponse } from "next/server";
import { saveCheckout, updateCheckoutEmailStatus } from "@/lib/checkout-store";
import { sendCheckoutEmails } from "@/lib/mailgun";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PHOTOS = 5;

function formatBrazilDateTime(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "full",
    timeStyle: "medium",
  }).format(d);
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
    const tudoBem = json.tudoBem === true;
    const teveProblema = json.teveProblema === true;
    const problemaDetalhe =
      typeof json.problemaDetalhe === "string" ? json.problemaDetalhe.trim() : "";
    const sugestoes = typeof json.sugestoes === "string" ? json.sugestoes.trim() : "";
    const signatureDataUrl =
      typeof json.signatureDataUrl === "string" ? json.signatureDataUrl.trim() : "";
    const photoDataUrls = parsePhotoList(json.photoDataUrls);

    if (!nome || nome.length < 3 || nome.length > 120) {
      return NextResponse.json({ error: "Informe o nome completo." }, { status: 400 });
    }
    if (!email || email.length > 255 || !emailRegex.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }
    if (!telefone || telefone.length < 8 || telefone.length > 40) {
      return NextResponse.json({ error: "Telefone inválido." }, { status: 400 });
    }
    if (json.tudoBem !== true && json.tudoBem !== false) {
      return NextResponse.json({ error: "Informe se tudo correu bem na estadia." }, { status: 400 });
    }
    if (json.teveProblema !== true && json.teveProblema !== false) {
      return NextResponse.json({ error: "Informe se houve algum problema." }, { status: 400 });
    }
    if (teveProblema && (!problemaDetalhe || problemaDetalhe.length < 3)) {
      return NextResponse.json(
        { error: "Descreva brevemente o problema ocorrido." },
        { status: 400 }
      );
    }
    if (sugestoes.length > 2000) {
      return NextResponse.json({ error: "Sugestões muito longas." }, { status: 400 });
    }
    if (problemaDetalhe.length > 2000) {
      return NextResponse.json({ error: "Descrição do problema muito longa." }, { status: 400 });
    }
    if (!signatureDataUrl.startsWith("data:image/") || signatureDataUrl.length < 200) {
      return NextResponse.json({ error: "Assinatura inválida. Desenhe sua assinatura." }, { status: 400 });
    }
    if (signatureDataUrl.length > 900_000) {
      return NextResponse.json({ error: "Assinatura muito grande. Tente novamente." }, { status: 400 });
    }

    const now = new Date();
    const submittedAtIso = now.toISOString();
    const submittedAtLocal = formatBrazilDateTime(now);

    const checkoutId = await saveCheckout({
      nome,
      email,
      telefone,
      tudoBem,
      teveProblema,
      problemaDetalhe: teveProblema ? problemaDetalhe : "",
      sugestoes,
      submittedAtIso,
      submittedAtLocal,
      signatureDataUrl,
      photoDataUrls,
    });

    let emailsSent = false;
    try {
      const emailResults = await sendCheckoutEmails({
        nome,
        email,
        telefone,
        tudoBem,
        teveProblema,
        problemaDetalhe,
        sugestoes,
        submittedAtLocal,
        submittedAtIso,
        signatureDataUrl,
        photoDataUrls,
      });
      await updateCheckoutEmailStatus(checkoutId, emailResults);
      emailsSent = emailResults.contratos.ok && emailResults.hospede.ok;
      if (!emailsSent) {
        console.error("[api/checkout] email", emailResults);
      }
    } catch (emailError) {
      console.error("[api/checkout] email", emailError);
      const message = emailError instanceof Error ? emailError.message : "Falha no envio";
      await updateCheckoutEmailStatus(checkoutId, {
        contratos: {
          to: process.env.CHECKIN_TO_EMAIL || "contratos@ibiunature.com.br",
          ok: false,
          error: message,
        },
        hospede: { to: email, ok: false, error: message },
      }).catch((updateError) => {
        console.error("[api/checkout] email status", updateError);
      });
    }

    return NextResponse.json({
      ok: true,
      id: checkoutId,
      submittedAtLocal,
      submittedAtIso,
      emailsSent,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erro ao processar check-out.";
    console.error("[api/checkout]", e);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
