import { randomUUID } from "node:crypto";
import { ensureCheckinSchema, query } from "@/lib/db";
import type { CheckoutDetail, CheckoutListItem } from "@/lib/checkin-types";
import type { CheckinEmailResults } from "@/lib/mailgun";

export type { CheckoutDetail, CheckoutListItem };

type CheckoutRow = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  submitted_at: string | Date;
  submitted_at_local: string;
  tudo_bem: boolean | number;
  teve_problema: boolean | number;
  photo_count: number | string;
  email_contratos_to: string | null;
  email_contratos_status: string | null;
  email_hospede_status: string | null;
  email_error: string | null;
  problema_detalhe?: string | null;
  sugestoes?: string | null;
  signature_data_url?: string;
};

function toIso(value: string | Date) {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function mapListItem(row: CheckoutRow): CheckoutListItem {
  return {
    id: row.id,
    nome: row.nome,
    email: row.email,
    telefone: row.telefone,
    submittedAt: toIso(row.submitted_at),
    submittedAtLocal: row.submitted_at_local,
    tudoBem: Boolean(Number(row.tudo_bem)),
    teveProblema: Boolean(Number(row.teve_problema)),
    photoCount: Number(row.photo_count) || 0,
    emailContratosTo: row.email_contratos_to,
    emailContratosStatus: row.email_contratos_status,
    emailHospedeStatus: row.email_hospede_status,
    emailError: row.email_error,
  };
}

export async function saveCheckout(input: {
  nome: string;
  email: string;
  telefone: string;
  tudoBem: boolean;
  teveProblema: boolean;
  problemaDetalhe: string;
  sugestoes: string;
  submittedAtIso: string;
  submittedAtLocal: string;
  signatureDataUrl: string;
  photoDataUrls: string[];
}): Promise<string> {
  await ensureCheckinSchema();
  const id = randomUUID();

  await query(
    `INSERT INTO checkouts (
      id, nome, email, telefone, tudo_bem, teve_problema, problema_detalhe, sugestoes,
      submitted_at, submitted_at_local, signature_data_url
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [
      id,
      input.nome,
      input.email,
      input.telefone,
      input.tudoBem,
      input.teveProblema,
      input.problemaDetalhe || null,
      input.sugestoes || null,
      input.submittedAtIso,
      input.submittedAtLocal,
      input.signatureDataUrl,
    ]
  );

  for (let i = 0; i < input.photoDataUrls.length; i++) {
    await query(
      `INSERT INTO checkout_photos (id, checkout_id, sort_order, data_url)
       VALUES ($1,$2,$3,$4)`,
      [randomUUID(), id, i + 1, input.photoDataUrls[i]]
    );
  }

  return id;
}

export async function updateCheckoutEmailStatus(
  id: string,
  results: CheckinEmailResults
): Promise<void> {
  await ensureCheckinSchema();
  const errors = [results.contratos.error, results.hospede.error].filter(Boolean).join(" | ");
  await query(
    `UPDATE checkouts SET
      email_contratos_to = $2,
      email_contratos_status = $3,
      email_contratos_id = $4,
      email_hospede_status = $5,
      email_hospede_id = $6,
      email_error = $7
     WHERE id = $1`,
    [
      id,
      results.contratos.to,
      results.contratos.ok ? "accepted" : "failed",
      results.contratos.id || null,
      results.hospede.ok ? "accepted" : "failed",
      results.hospede.id || null,
      errors || null,
    ]
  );
}

export async function listCheckouts(): Promise<CheckoutListItem[]> {
  await ensureCheckinSchema();
  const rows = await query<CheckoutRow>(
    `SELECT
        c.id, c.nome, c.email, c.telefone, c.submitted_at, c.submitted_at_local,
        c.tudo_bem, c.teve_problema,
        c.email_contratos_to, c.email_contratos_status, c.email_hospede_status, c.email_error,
        (SELECT COUNT(*) FROM checkout_photos p WHERE p.checkout_id = c.id) AS photo_count
     FROM checkouts c
     ORDER BY c.submitted_at DESC`
  );
  return rows.map(mapListItem);
}

export async function getCheckout(id: string): Promise<CheckoutDetail | null> {
  await ensureCheckinSchema();
  const rows = await query<CheckoutRow>(
    `SELECT
        c.id, c.nome, c.email, c.telefone, c.submitted_at, c.submitted_at_local,
        c.tudo_bem, c.teve_problema, c.problema_detalhe, c.sugestoes, c.signature_data_url,
        c.email_contratos_to, c.email_contratos_status, c.email_hospede_status, c.email_error,
        (SELECT COUNT(*) FROM checkout_photos p WHERE p.checkout_id = c.id) AS photo_count
     FROM checkouts c
     WHERE c.id = $1`,
    [id]
  );
  const row = rows[0];
  if (!row?.signature_data_url) return null;

  const photos = await query<{ data_url: string }>(
    `SELECT data_url FROM checkout_photos WHERE checkout_id = $1 ORDER BY sort_order ASC`,
    [id]
  );

  return {
    ...mapListItem(row),
    problemaDetalhe: row.problema_detalhe || "",
    sugestoes: row.sugestoes || "",
    signatureDataUrl: row.signature_data_url,
    photos: photos.map((p) => p.data_url),
  };
}
