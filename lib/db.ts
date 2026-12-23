import path from "node:path";

type QueryResult<T> = { rows: T[] };

type SqlClient = {
  query: <T>(text: string, params?: unknown[]) => Promise<QueryResult<T>>;
};

let clientPromise: Promise<SqlClient> | null = null;
let schemaReady: Promise<void> | null = null;

function databaseUrl() {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.POSTGRES_PRISMA_URL?.trim() ||
    ""
  );
}

async function createClient(): Promise<SqlClient> {
  const url = databaseUrl();
  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(url);
    return {
      async query<T>(text: string, params: unknown[] = []) {
        const rows = (await sql.query(text, params)) as T[];
        return { rows };
      },
    };
  }

  if (process.env.VERCEL) {
    throw new Error("DATABASE_URL não configurada.");
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const dataDir = path.join(process.cwd(), ".data", "checkin-db");
  const db = new PGlite(dataDir);
  await db.waitReady;
  return {
    async query<T>(text: string, params: unknown[] = []) {
      const result = await db.query<T>(text, params);
      return { rows: result.rows };
    },
  };
}

export async function getDb(): Promise<SqlClient> {
  if (!clientPromise) clientPromise = createClient();
  return clientPromise;
}

export async function query<T>(text: string, params: unknown[] = []): Promise<T[]> {
  const db = await getDb();
  const result = await db.query<T>(text, params);
  return result.rows;
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS checkins (
  id uuid PRIMARY KEY,
  nome text NOT NULL,
  email text NOT NULL,
  telefone text NOT NULL,
  aceite boolean NOT NULL DEFAULT true,
  contract_version text NOT NULL,
  signed_at timestamptz NOT NULL,
  signed_at_local text NOT NULL,
  signature_data_url text NOT NULL,
  email_contratos_to text,
  email_contratos_status text,
  email_contratos_id text,
  email_contato_to text,
  email_contato_status text,
  email_contato_id text,
  email_hospede_status text,
  email_hospede_id text,
  email_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE checkins ADD COLUMN IF NOT EXISTS email_contato_to text;
ALTER TABLE checkins ADD COLUMN IF NOT EXISTS email_contato_status text;
ALTER TABLE checkins ADD COLUMN IF NOT EXISTS email_contato_id text;

CREATE TABLE IF NOT EXISTS checkin_photos (
  id uuid PRIMARY KEY,
  checkin_id uuid NOT NULL REFERENCES checkins(id) ON DELETE CASCADE,
  sort_order integer NOT NULL,
  data_url text NOT NULL
);

CREATE TABLE IF NOT EXISTS checkin_companions (
  id uuid PRIMARY KEY,
  checkin_id uuid NOT NULL REFERENCES checkins(id) ON DELETE CASCADE,
  sort_order integer NOT NULL,
  nome text NOT NULL
);

CREATE INDEX IF NOT EXISTS checkins_signed_at_idx ON checkins (signed_at DESC);
CREATE INDEX IF NOT EXISTS checkin_photos_checkin_id_idx ON checkin_photos (checkin_id, sort_order);
CREATE INDEX IF NOT EXISTS checkin_companions_checkin_id_idx ON checkin_companions (checkin_id, sort_order);
`;

export async function ensureCheckinSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const statements = SCHEMA_SQL.split(";")
        .map((s) => s.trim())
        .filter(Boolean);
      for (const statement of statements) {
        await query(statement);
      }
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  await schemaReady;
}
