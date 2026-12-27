import path from "node:path";

type QueryResult<T> = { rows: T[] };

type SqlClient = {
  query: <T>(text: string, params?: unknown[]) => Promise<QueryResult<T>>;
};

let clientPromise: Promise<SqlClient> | null = null;
let schemaReady: Promise<void> | null = null;
let usingMysql = false;

function mysqlConfig() {
  const host = process.env.MYSQL_HOST?.trim() || "";
  const user = process.env.MYSQL_USER?.trim() || "";
  const password = process.env.MYSQL_PASSWORD ?? "";
  const database = process.env.MYSQL_DATABASE?.trim() || "";
  const port = Number(process.env.MYSQL_PORT?.trim() || "3306") || 3306;
  if (!host || !user || !database) return null;
  return { host, user, password, database, port };
}

function databaseUrl() {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.POSTGRES_PRISMA_URL?.trim() ||
    ""
  );
}

function toMysqlQuery(text: string, params: unknown[]) {
  const ordered: unknown[] = [];
  const sql = text.replace(/\$(\d+)/g, (_, index) => {
    ordered.push(normalizeMysqlParam(params[Number(index) - 1]));
    return "?";
  });
  return { sql, params: ordered };
}

function normalizeMysqlParam(value: unknown) {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toISOString().slice(0, 19).replace("T", " ");
    }
  }
  if (typeof value === "boolean") return value ? 1 : 0;
  return value;
}

async function createMysqlClient(): Promise<SqlClient> {
  const config = mysqlConfig();
  if (!config) throw new Error("MySQL não configurado.");
  const mysql = await import("mysql2/promise");
  const pool = mysql.createPool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    waitForConnections: true,
    connectionLimit: 4,
    enableKeepAlive: true,
    charset: "utf8mb4",
  });
  usingMysql = true;
  return {
    async query<T>(text: string, params: unknown[] = []) {
      const converted = toMysqlQuery(text, params);
      const [rows] = await pool.query(converted.sql, converted.params);
      return { rows: (Array.isArray(rows) ? rows : []) as T[] };
    },
  };
}

async function createClient(): Promise<SqlClient> {
  if (mysqlConfig()) {
    return createMysqlClient();
  }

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
    throw new Error("MySQL não configurado. Defina MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD e MYSQL_DATABASE.");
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

const POSTGRES_SCHEMA_SQL = `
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

CREATE TABLE IF NOT EXISTS checkouts (
  id uuid PRIMARY KEY,
  nome text NOT NULL,
  email text NOT NULL,
  telefone text NOT NULL,
  tudo_bem boolean NOT NULL,
  teve_problema boolean NOT NULL,
  problema_detalhe text,
  sugestoes text,
  submitted_at timestamptz NOT NULL,
  submitted_at_local text NOT NULL,
  signature_data_url text NOT NULL,
  email_contratos_to text,
  email_contratos_status text,
  email_contratos_id text,
  email_hospede_status text,
  email_hospede_id text,
  email_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS checkout_photos (
  id uuid PRIMARY KEY,
  checkout_id uuid NOT NULL REFERENCES checkouts(id) ON DELETE CASCADE,
  sort_order integer NOT NULL,
  data_url text NOT NULL
);

CREATE INDEX IF NOT EXISTS checkins_signed_at_idx ON checkins (signed_at DESC);
CREATE INDEX IF NOT EXISTS checkin_photos_checkin_id_idx ON checkin_photos (checkin_id, sort_order);
CREATE INDEX IF NOT EXISTS checkin_companions_checkin_id_idx ON checkin_companions (checkin_id, sort_order);
CREATE INDEX IF NOT EXISTS checkouts_submitted_at_idx ON checkouts (submitted_at DESC);
CREATE INDEX IF NOT EXISTS checkout_photos_checkout_id_idx ON checkout_photos (checkout_id, sort_order);
`;

const MYSQL_SCHEMA_SQL = [
  `CREATE TABLE IF NOT EXISTS checkins (
    id char(36) PRIMARY KEY,
    nome varchar(120) NOT NULL,
    email varchar(255) NOT NULL,
    telefone varchar(40) NOT NULL,
    aceite tinyint(1) NOT NULL DEFAULT 1,
    contract_version varchar(20) NOT NULL,
    signed_at datetime NOT NULL,
    signed_at_local varchar(120) NOT NULL,
    signature_data_url longtext NOT NULL,
    email_contratos_to varchar(255) NULL,
    email_contratos_status varchar(40) NULL,
    email_contratos_id varchar(120) NULL,
    email_contato_to varchar(255) NULL,
    email_contato_status varchar(40) NULL,
    email_contato_id varchar(120) NULL,
    email_hospede_status varchar(40) NULL,
    email_hospede_id varchar(120) NULL,
    email_error text NULL,
    created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS checkin_photos (
    id char(36) PRIMARY KEY,
    checkin_id char(36) NOT NULL,
    sort_order int NOT NULL,
    data_url longtext NOT NULL,
    CONSTRAINT checkin_photos_checkin_fk FOREIGN KEY (checkin_id) REFERENCES checkins(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS checkin_companions (
    id char(36) PRIMARY KEY,
    checkin_id char(36) NOT NULL,
    sort_order int NOT NULL,
    nome varchar(120) NOT NULL,
    CONSTRAINT checkin_companions_checkin_fk FOREIGN KEY (checkin_id) REFERENCES checkins(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS checkouts (
    id char(36) PRIMARY KEY,
    nome varchar(120) NOT NULL,
    email varchar(255) NOT NULL,
    telefone varchar(40) NOT NULL,
    tudo_bem tinyint(1) NOT NULL,
    teve_problema tinyint(1) NOT NULL,
    problema_detalhe text NULL,
    sugestoes text NULL,
    submitted_at datetime NOT NULL,
    submitted_at_local varchar(120) NOT NULL,
    signature_data_url longtext NOT NULL,
    email_contratos_to varchar(255) NULL,
    email_contratos_status varchar(40) NULL,
    email_contratos_id varchar(120) NULL,
    email_hospede_status varchar(40) NULL,
    email_hospede_id varchar(120) NULL,
    email_error text NULL,
    created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  `CREATE TABLE IF NOT EXISTS checkout_photos (
    id char(36) PRIMARY KEY,
    checkout_id char(36) NOT NULL,
    sort_order int NOT NULL,
    data_url longtext NOT NULL,
    CONSTRAINT checkout_photos_checkout_fk FOREIGN KEY (checkout_id) REFERENCES checkouts(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
];

async function ensureMysqlIndexes() {
  const indexes = [
    ["checkins", "checkins_signed_at_idx", "signed_at"],
    ["checkin_photos", "checkin_photos_checkin_id_idx", "checkin_id, sort_order"],
    ["checkin_companions", "checkin_companions_checkin_id_idx", "checkin_id, sort_order"],
    ["checkouts", "checkouts_submitted_at_idx", "submitted_at"],
    ["checkout_photos", "checkout_photos_checkout_id_idx", "checkout_id, sort_order"],
  ] as const;

  for (const [table, indexName, columns] of indexes) {
    const rows = await query<{ cnt: number }>(
      `SELECT COUNT(*) AS cnt
         FROM information_schema.statistics
        WHERE table_schema = DATABASE()
          AND table_name = $1
          AND index_name = $2`,
      [table, indexName]
    );
    if (!Number(rows[0]?.cnt)) {
      await query(`CREATE INDEX ${indexName} ON ${table} (${columns})`);
    }
  }
}

export async function ensureCheckinSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await getDb();
      if (usingMysql) {
        for (const statement of MYSQL_SCHEMA_SQL) {
          await query(statement);
        }
        await ensureMysqlIndexes();
        return;
      }

      const statements = POSTGRES_SCHEMA_SQL.split(";")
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
