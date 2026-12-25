CREATE TABLE IF NOT EXISTS certificates (
  id text PRIMARY KEY,
  certificate_number text NOT NULL UNIQUE,
  recipient_name text NOT NULL,
  program_name text NOT NULL,
  issuer_name text NOT NULL,
  issued_on date NOT NULL,
  expires_on date,
  photo_path text,
  details text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS certificates_created_at_idx
  ON certificates (created_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS certificates_number_ci_idx
  ON certificates (lower(certificate_number));
