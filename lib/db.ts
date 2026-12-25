import { Pool } from "pg";

const globalForPg = globalThis as typeof globalThis & { certificatePool?: Pool };

export const db =
  globalForPg.certificatePool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

if (process.env.NODE_ENV !== "production") globalForPg.certificatePool = db;

export type Certificate = {
  id: string;
  certificate_number: string;
  recipient_name: string;
  program_name: string;
  issuer_name: string;
  issued_on: string;
  expires_on: string | null;
  photo_path: string | null;
  details: string | null;
  certificate_type: string | null;
  rank: string | null;
  limitation: string | null;
  nationality: string | null;
  created_at: Date;
};

export async function findCertificate(number: string) {
  const result = await db.query<Certificate>(
    `SELECT id, certificate_number, recipient_name, program_name, issuer_name,
            to_char(issued_on, 'YYYY-MM-DD') AS issued_on,
            to_char(expires_on, 'YYYY-MM-DD') AS expires_on,
            photo_path, details, certificate_type, rank, limitation, nationality, created_at
       FROM certificates
      WHERE lower(certificate_number) = lower($1)
      LIMIT 1`,
    [number],
  );
  return result.rows[0] ?? null;
}

export async function listCertificates() {
  const result = await db.query<Certificate>(
    `SELECT id, certificate_number, recipient_name, program_name, issuer_name,
            to_char(issued_on, 'YYYY-MM-DD') AS issued_on,
            to_char(expires_on, 'YYYY-MM-DD') AS expires_on,
            photo_path, details, certificate_type, rank, limitation, nationality, created_at
       FROM certificates
      ORDER BY created_at DESC`,
  );
  return result.rows;
}

export async function getCertificate(id: string) {
  const result = await db.query<Certificate>(
    `SELECT id, certificate_number, recipient_name, program_name, issuer_name,
            to_char(issued_on, 'YYYY-MM-DD') AS issued_on,
            to_char(expires_on, 'YYYY-MM-DD') AS expires_on,
            photo_path, details, certificate_type, rank, limitation, nationality, created_at
       FROM certificates
      WHERE id = $1
      LIMIT 1`,
    [id],
  );
  return result.rows[0] ?? null;
}
