import { SIGNATURE_CID } from "@/lib/checkin-contrato";

type SendContactEmailParams = {
  nome: string;
  email?: string;
  telefone: string;
  mensagem?: string;
};

function env(name: string): string | undefined {
  const v = process.env[name]?.trim();
  return v || undefined;
}

function getMailgunBaseUrl(): string {
  const raw = env("MAILGUN_API_BASE");
  if (raw) return raw.replace(/\/$/, "");
  return env("MAILGUN_REGION")?.toLowerCase() === "eu"
    ? "https://api.eu.mailgun.net"
    : "https://api.mailgun.net";
}

async function readMailgunError(res: Response): Promise<string> {
  const text = await res.text().catch(() => "");
  try {
    const j = JSON.parse(text) as { message?: string };
    if (typeof j.message === "string" && j.message.trim()) return j.message.trim();
  } catch {
    /* not JSON */
  }
  const snippet = text.replace(/\s+/g, " ").trim().slice(0, 280);
  return snippet || `HTTP ${res.status}`;
}

function parseDataUrl(dataUrl: string): { mime: string; buffer: Buffer } | null {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  try {
    return { mime: match[1], buffer: Buffer.from(match[2], "base64") };
  } catch {
    return null;
  }
}

export async function sendContactEmail(params: SendContactEmailParams): Promise<void> {
  const apiKey = env("MAILGUN_API_KEY");
  const domain = env("MAILGUN_DOMAIN");
  const from = env("MAILGUN_FROM");
  const to = env("CONTACT_TO_EMAIL");

  if (!apiKey || !domain || !from || !to) {
    throw new Error(
      "Configuração Mailgun incompleta. Preencha MAILGUN_API_KEY, MAILGUN_DOMAIN, MAILGUN_FROM e CONTACT_TO_EMAIL no .env"
    );
  }

  const base = getMailgunBaseUrl();
  const url = `${base}/v3/${domain}/messages`;
  const auth = Buffer.from(`api:${apiKey}`).toString("base64");

  const lines = [
    `Nome: ${params.nome}`,
    `Telefone: ${params.telefone}`,
    params.email ? `E-mail: ${params.email}` : null,
    "",
    params.mensagem?.trim() ? `Mensagem:\n${params.mensagem.trim()}` : "(sem mensagem)",
  ].filter(Boolean) as string[];

  const text = lines.join("\n");
  const subject = `[Site] Contato — ${params.nome}`;

  const body = new URLSearchParams();
  body.set("from", from);
  body.set("to", to);
  body.set("subject", subject);
  body.set("text", text);
  if (params.email?.trim()) {
    body.set("h:Reply-To", params.email.trim());
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!res.ok) {
    const detail = await readMailgunError(res);
    throw new Error(`Mailgun (${res.status}): ${detail}`);
  }
}

type SendCheckinEmailParams = {
  nome: string;
  email: string;
  telefone: string;
  signedAtIso: string;
  signedAtLocal: string;
  textBody: string;
  htmlBody: string;
  /** data URL PNG da assinatura — enviada como inline CID + anexo */
  signatureDataUrl?: string;
  /** Fotos / comprovantes (data URLs) */
  photoDataUrls?: string[];
};

function appendImageAttachments(
  form: FormData,
  photos: string[] | undefined,
  prefix: string
) {
  if (!photos?.length) return;
  photos.forEach((dataUrl, i) => {
    const parsed = parseDataUrl(dataUrl);
    if (!parsed) return;
    const ext = parsed.mime.includes("png") ? "png" : "jpg";
    const bytes = new Uint8Array(parsed.buffer);
    form.append(
      "attachment",
      new Blob([bytes], { type: parsed.mime }),
      `${prefix}-${i + 1}.${ext}`
    );
  });
}

export type MailgunSendResult = {
  to: string;
  ok: boolean;
  id?: string;
  error?: string;
};

export type CheckinEmailResults = {
  contratos: MailgunSendResult;
  hospede: MailgunSendResult;
};

/**
 * Envia cópia do termo para contratos@ibiunature.com.br e para o e-mail do hóspede.
 * Assinatura vai como imagem inline (cid:) via multipart — clientes bloqueiam data: URLs.
 */
export async function sendCheckinContractEmails(
  params: SendCheckinEmailParams
): Promise<CheckinEmailResults> {
  const apiKey = env("MAILGUN_API_KEY");
  const domain = env("MAILGUN_DOMAIN");
  const from = env("MAILGUN_FROM");
  const contractsTo = env("CHECKIN_TO_EMAIL") || "contratos@ibiunature.com.br";

  if (!apiKey || !domain || !from) {
    throw new Error(
      "Configuração Mailgun incompleta. Preencha MAILGUN_API_KEY, MAILGUN_DOMAIN e MAILGUN_FROM no .env"
    );
  }

  const base = getMailgunBaseUrl();
  const url = `${base}/v3/${domain}/messages`;
  const auth = Buffer.from(`api:${apiKey}`).toString("base64");
  const subject = `[Check-in] Termo assinado — ${params.nome} — ${params.signedAtLocal}`;

  const signature = params.signatureDataUrl ? parseDataUrl(params.signatureDataUrl) : null;

  async function sendTo(to: string, copyLabel: string): Promise<MailgunSendResult> {
    try {
      const form = new FormData();
      form.set("from", from!);
      form.set("to", to);
      form.set("subject", subject);
      form.set("text", `${params.textBody}\n\n— Cópia: ${copyLabel}`);
      form.set("html", params.htmlBody);
      form.set("h:Reply-To", params.email);

      if (signature) {
        const inlineBytes = new Uint8Array(signature.buffer);
        const inlineBlob = new Blob([inlineBytes], { type: signature.mime });
        form.append("inline", inlineBlob, SIGNATURE_CID);
        const attachBytes = new Uint8Array(signature.buffer);
        form.append("attachment", new Blob([attachBytes], { type: signature.mime }), SIGNATURE_CID);
      }

      appendImageAttachments(form, params.photoDataUrls, "checkin-foto");

      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
        },
        body: form,
      });

      if (!res.ok) {
        const detail = await readMailgunError(res);
        return { to, ok: false, error: `Mailgun (${res.status}) para ${to}: ${detail}` };
      }

      const payload = (await res.json().catch(() => ({}))) as { id?: string };
      return { to, ok: true, id: typeof payload.id === "string" ? payload.id : undefined };
    } catch (e) {
      return {
        to,
        ok: false,
        error: e instanceof Error ? e.message : `Falha ao enviar para ${to}`,
      };
    }
  }

  const [contratos, hospede] = await Promise.all([
    sendTo(contractsTo, "arquivos internos (contratos)"),
    sendTo(params.email, "hóspede"),
  ]);

  return { contratos, hospede };
}

type SendWifiAuthEmailParams = {
  cpf: string;
  email: string;
  telefone: string;
  connectedAtLocal: string;
  network: string;
};

/** Registro de autenticação Wi-Fi (portal /wifi) */
export async function sendWifiAuthEmail(params: SendWifiAuthEmailParams): Promise<void> {
  const apiKey = env("MAILGUN_API_KEY");
  const domain = env("MAILGUN_DOMAIN");
  const from = env("MAILGUN_FROM");
  const to =
    env("WIFI_TO_EMAIL") || env("CONTACT_TO_EMAIL") || "contato@ibiunature.com.br";

  if (!apiKey || !domain || !from) {
    throw new Error(
      "Configuração Mailgun incompleta. Preencha MAILGUN_API_KEY, MAILGUN_DOMAIN e MAILGUN_FROM no .env"
    );
  }

  const base = getMailgunBaseUrl();
  const url = `${base}/v3/${domain}/messages`;
  const auth = Buffer.from(`api:${apiKey}`).toString("base64");

  const text = [
    "Registro de autenticação Wi-Fi — Ibiunature Aqua",
    "",
    `Rede: ${params.network}`,
    `CPF: ${params.cpf}`,
    `E-mail: ${params.email}`,
    `Telefone: ${params.telefone}`,
    `Conectado em: ${params.connectedAtLocal}`,
  ].join("\n");

  const body = new URLSearchParams();
  body.set("from", from);
  body.set("to", to);
  body.set("subject", `[Wi-Fi] Autenticação — ${params.cpf} — ${params.connectedAtLocal}`);
  body.set("text", text);
  body.set("h:Reply-To", params.email);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!res.ok) {
    const detail = await readMailgunError(res);
    throw new Error(`Mailgun (${res.status}): ${detail}`);
  }
}

type SendCheckoutEmailParams = {
  nome: string;
  email: string;
  telefone: string;
  tudoBem: boolean;
  teveProblema: boolean;
  problemaDetalhe: string;
  sugestoes: string;
  submittedAtLocal: string;
  submittedAtIso: string;
  signatureDataUrl: string;
  photoDataUrls?: string[];
};

function escapeCheckoutHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br/>");
}

/** Check-out: cópia para contratos e para o hóspede (assinatura + fotos) */
export async function sendCheckoutEmails(
  params: SendCheckoutEmailParams
): Promise<CheckinEmailResults> {
  const apiKey = env("MAILGUN_API_KEY");
  const domain = env("MAILGUN_DOMAIN");
  const from = env("MAILGUN_FROM");
  const contractsTo =
    env("CHECKIN_TO_EMAIL") || env("CONTACT_TO_EMAIL") || "contratos@ibiunature.com.br";

  if (!apiKey || !domain || !from) {
    throw new Error(
      "Configuração Mailgun incompleta. Preencha MAILGUN_API_KEY, MAILGUN_DOMAIN e MAILGUN_FROM no .env"
    );
  }

  const base = getMailgunBaseUrl();
  const url = `${base}/v3/${domain}/messages`;
  const auth = Buffer.from(`api:${apiKey}`).toString("base64");
  const subject = `[Check-out] ${params.nome} — ${params.submittedAtLocal}`;
  const photoCount = params.photoDataUrls?.length ?? 0;

  const text = [
    "IBIUNATURE AQUA — CHECK-OUT DIGITAL",
    "",
    `Nome: ${params.nome}`,
    `E-mail: ${params.email}`,
    `Telefone: ${params.telefone}`,
    `Registrado em: ${params.submittedAtLocal}`,
    `Registro (ISO): ${params.submittedAtIso}`,
    "",
    `Tudo bem na estadia?: ${params.tudoBem ? "Sim" : "Não"}`,
    `Houve algum problema?: ${params.teveProblema ? "Sim" : "Não"}`,
    params.teveProblema
      ? `Detalhe do problema:\n${params.problemaDetalhe || "(não informado)"}`
      : null,
    "",
    params.sugestoes.trim()
      ? `Sugestões:\n${params.sugestoes.trim()}`
      : "Sugestões: (nenhuma)",
    "",
    "Assinatura manuscrita digital: anexada (imagem).",
    `Fotos/comprovantes anexados: ${photoCount}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="pt-BR"><body style="font-family:Arial,Helvetica,sans-serif;background:#F8FAF8;padding:24px;color:#263238;">
  <div style="max-width:640px;margin:0 auto;background:#fff;border-radius:16px;padding:28px;border:1px solid #e5ebe8;">
    <h1 style="color:#123D35;font-size:20px;margin:0 0 4px;">Check-out digital</h1>
    <p style="margin:0 0 18px;color:#18B8B0;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.04em;">Ibiunature Aqua</p>
    <ul style="padding-left:18px;margin:0 0 16px;font-size:14px;line-height:1.6;">
      <li><strong>Nome:</strong> ${escapeCheckoutHtml(params.nome)}</li>
      <li><strong>E-mail:</strong> ${escapeCheckoutHtml(params.email)}</li>
      <li><strong>Telefone:</strong> ${escapeCheckoutHtml(params.telefone)}</li>
      <li><strong>Data/hora:</strong> ${escapeCheckoutHtml(params.submittedAtLocal)}</li>
      <li><strong>Registro (ISO):</strong> ${escapeCheckoutHtml(params.submittedAtIso)}</li>
      <li><strong>Tudo bem na estadia?</strong> ${params.tudoBem ? "Sim" : "Não"}</li>
      <li><strong>Houve problema?</strong> ${params.teveProblema ? "Sim" : "Não"}</li>
      <li><strong>Fotos/comprovantes:</strong> ${photoCount}</li>
    </ul>
    ${
      params.teveProblema
        ? `<p style="margin:0 0 12px;font-size:14px;"><strong>Detalhe do problema:</strong><br/>${escapeCheckoutHtml(params.problemaDetalhe || "(não informado)")}</p>`
        : ""
    }
    <p style="margin:0 0 16px;font-size:14px;"><strong>Sugestões:</strong><br/>${escapeCheckoutHtml(params.sugestoes.trim() || "(nenhuma)")}</p>
    <p style="margin:0 0 8px;font-size:14px;color:#123D35;"><strong>Assinatura:</strong></p>
    <img src="cid:${SIGNATURE_CID}" alt="Assinatura digital" width="320" style="display:block;max-width:320px;width:100%;height:auto;border:1px solid #ddd;border-radius:8px;background:#fff;" />
    <p style="margin:22px 0 0;font-size:11px;color:#888;">Check-out digital Ibiunature Aqua — cópia ao hóspede e a contratos@ibiunature.com.br.</p>
  </div>
</body></html>`;

  const signature = parseDataUrl(params.signatureDataUrl);

  async function sendTo(to: string): Promise<MailgunSendResult> {
    try {
      const form = new FormData();
      form.set("from", from!);
      form.set("to", to);
      form.set("subject", subject);
      form.set("text", text);
      form.set("html", html);
      form.set("h:Reply-To", params.email);

      if (signature) {
        const inlineBytes = new Uint8Array(signature.buffer);
        form.append("inline", new Blob([inlineBytes], { type: signature.mime }), SIGNATURE_CID);
        const attachBytes = new Uint8Array(signature.buffer);
        form.append("attachment", new Blob([attachBytes], { type: signature.mime }), SIGNATURE_CID);
      }

      appendImageAttachments(form, params.photoDataUrls, "checkout-foto");

      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
        },
        body: form,
      });

      if (!res.ok) {
        const detail = await readMailgunError(res);
        return { to, ok: false, error: `Mailgun (${res.status}) para ${to}: ${detail}` };
      }

      const payload = (await res.json().catch(() => ({}))) as { id?: string };
      return { to, ok: true, id: typeof payload.id === "string" ? payload.id : undefined };
    } catch (e) {
      return {
        to,
        ok: false,
        error: e instanceof Error ? e.message : `Falha ao enviar para ${to}`,
      };
    }
  }

  const [contratos, hospede] = await Promise.all([sendTo(contractsTo), sendTo(params.email)]);
  return { contratos, hospede };
}

