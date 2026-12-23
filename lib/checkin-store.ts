import { randomUUID } from "node:crypto";
import { ensureCheckinSchema, query } from "@/lib/db";
import type { CheckinDetail, CheckinListItem } from "@/lib/checkin-types";
import type { CheckinEmailResults } from "@/lib/mailgun";

export type { CheckinDetail, CheckinListItem };

type CheckinRow = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  signed_at: string | Date;
  signed_at_local: string;
  photo_count: number | string;
  companion_names: string | null;
  email_contratos_to: string | null;
  email_contratos_status: string | null;
  email_hospede_status: string | null;
  email_error: string | null;
  contract_version?: string;
  signature_data_url?: string;
};

function toIso(value: string | Date) {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function mapListItem(row: CheckinRow): CheckinListItem {
  return {
    id: row.id,
    nome: row.nome,
    email: row.email,
    telefone: row.telefone,
    signedAt: toIso(row.signed_at),
    signedAtLocal: row.signed_at_local,
    photoCount: Number(row.photo_count) || 0,
    companions: (row.companion_names || "")
      .split("\n")
      .map((n) => n.trim())
      .filter(Boolean),
    emailContratosTo: row.email_contratos_to,
    emailContratosStatus: row.email_contratos_status,
    emailHospedeStatus: row.email_hospede_status,
    emailError: row.email_error,
  };
}

export async function saveCheckin(input: {
  nome: string;
  email: string;
  telefone: string;
  contractVersion: string;
  signedAtIso: string;
  signedAtLocal: string;
  signatureDataUrl: string;
  photoDataUrls: string[];
  companions: string[];
}): Promise<string> {
  await ensureCheckinSchema();
  const id = randomUUID();

  await query(
    `INSERT INTO checkins (
      id, nome, email, telefone, aceite, contract_version,
      signed_at, signed_at_local, signature_data_url
    ) VALUES ($1,$2,$3,$4,true,$5,$6,$7,$8)`,
    [
      id,
      input.nome,
      input.email,
      input.telefone,
      input.contractVersion,
      input.signedAtIso,
      input.signedAtLocal,
      input.signatureDataUrl,
    ]
  );

  for (let i = 0; i < input.photoDataUrls.length; i++) {
    await query(
      `INSERT INTO checkin_photos (id, checkin_id, sort_order, data_url)
       VALUES ($1,$2,$3,$4)`,
      [randomUUID(), id, i + 1, input.photoDataUrls[i]]
    );
  }

  for (let i = 0; i < input.companions.length; i++) {
    await query(
      `INSERT INTO checkin_companions (id, checkin_id, sort_order, nome)
       VALUES ($1,$2,$3,$4)`,
      [randomUUID(), id, i + 1, input.companions[i]]
    );
  }

  return id;
}

export async function updateCheckinEmailStatus(
  id: string,
  results: CheckinEmailResults
): Promise<void> {
  await ensureCheckinSchema();
  const errors = [results.contratos.error, results.hospede.error].filter(Boolean).join(" | ");
  await query(
    `UPDATE checkins SET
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

export async function listCheckins(): Promise<CheckinListItem[]> {
  await ensureCheckinSchema();
  const rows = await query<CheckinRow>(
    `SELECT
        c.id, c.nome, c.email, c.telefone, c.signed_at, c.signed_at_local,
        c.email_contratos_to, c.email_contratos_status, c.email_hospede_status, c.email_error,
        (SELECT COUNT(*) FROM checkin_photos p WHERE p.checkin_id = c.id) AS photo_count
     FROM checkins c
     ORDER BY c.signed_at DESC`
  );
  const companionRows = await query<{ checkin_id: string; nome: string }>(
    `SELECT checkin_id, nome FROM checkin_companions ORDER BY checkin_id ASC, sort_order ASC`
  );
  const companionsByCheckin = new Map<string, string[]>();
  for (const row of companionRows) {
    const list = companionsByCheckin.get(row.checkin_id) || [];
    list.push(row.nome);
    companionsByCheckin.set(row.checkin_id, list);
  }
  return rows.map((row) => ({
    ...mapListItem(row),
    companions: companionsByCheckin.get(row.id) || [],
  }));
}

export async function getCheckin(id: string): Promise<CheckinDetail | null> {
  await ensureCheckinSchema();
  const rows = await query<CheckinRow>(
    `SELECT
        c.id, c.nome, c.email, c.telefone, c.signed_at, c.signed_at_local,
        c.email_contratos_to, c.email_contratos_status, c.email_hospede_status, c.email_error,
        c.contract_version, c.signature_data_url,
        (SELECT COUNT(*) FROM checkin_photos p WHERE p.checkin_id = c.id) AS photo_count
     FROM checkins c
     WHERE c.id = $1`,
    [id]
  );
  const row = rows[0];
  if (!row?.signature_data_url || !row.contract_version) return null;

  const photos = await query<{ data_url: string }>(
    `SELECT data_url FROM checkin_photos WHERE checkin_id = $1 ORDER BY sort_order ASC`,
    [id]
  );
  const companions = await query<{ nome: string }>(
    `SELECT nome FROM checkin_companions WHERE checkin_id = $1 ORDER BY sort_order ASC`,
    [id]
  );

  return {
    ...mapListItem(row),
    companions: companions.map((c) => c.nome),
    contractVersion: row.contract_version,
    signatureDataUrl: row.signature_data_url,
    photos: photos.map((p) => p.data_url),
  };
}
