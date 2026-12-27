# Verity Certificate Registry

A certificate verification app with a public lookup page, QR-linked certificate records, and an administrator panel. The app uses Next.js, PostgreSQL, and a single environment-configured admin account.

## Run locally

Requirements: Node.js 20.9 or newer and Docker (or a PostgreSQL 13+ server).

1. Copy `.env.example` to `.env`. Set a private `ADMIN_EMAIL`, a strong `ADMIN_PASSWORD`, a random `SESSION_SECRET` of at least 32 characters, and the public origin in `APP_URL`.
2. Start the local database with Docker Compose (`docker compose up -d db`) or run PostgreSQL directly:

   ```sh
   docker run --name verity-postgres \
     -e POSTGRES_DB=certificates \
     -e POSTGRES_USER=postgres \
     -e POSTGRES_PASSWORD=postgres \
     -p 5432:5432 \
     -v verity_postgres_data:/var/lib/postgresql/data \
     -d postgres:17-alpine
   ```
3. Install dependencies and initialize the schema:

   ```sh
   npm install
   npm run db:init
   ```

4. Start the app with `npm run dev`, then visit `http://localhost:3000`.
5. Sign in at `/admin/login` with the configured email and password. Add certificate details and a recipient photo; the record page provides a QR image to download.

For a production build, run `npm run build` and `npm start`. Set the same environment variables in the hosting environment, use a managed PostgreSQL database, and set `APP_URL` to the public HTTPS origin so generated QR codes point to the deployed app.

## How verification works

The home page accepts a certificate number. A matching record shows the recipient, certificate type (Licence, GMDSS, or Ship Security Officer), issuing organization, rank, limitation, nationality, issue/expiry dates, photo, and any additional details. Expired records are marked as expired. When an administrator adds a certificate, its QR code is generated on the confirmation page and opens that public verification record directly.

## Deployment notes

- Admin access is configured with `ADMIN_EMAIL` and `ADMIN_PASSWORD`; there is no public registration or password reset flow. Keep these secrets private and rotate them if exposed.
- Admin session cookies are HTTP-only, same-site, and secure in production. `SESSION_SECRET` must be a high-entropy secret of at least 32 characters.
- Uploaded photos are stored in Vercel Blob and served publicly as part of the certificate record. Vercel deployments use managed OIDC credentials when a Blob store is connected. Local development requires `BLOB_READ_WRITE_TOKEN`.
- To connect Blob, open the Vercel project’s **Storage** tab, create a **Blob** store, and connect it to this project and the Production environment. Ensure System Environment Variables are enabled and redeploy after connecting the store. The app uses `BLOB_STORE_ID` with Vercel's managed OIDC token; no manually created `BLOB_READ_WRITE_TOKEN` is needed in Vercel.
- The Vercel Blob SDK requires Node.js 22 or newer; set the Vercel project Node.js version to 22.x or newer.
- The database schema is in `db/schema.sql`. `npm run db:init` applies it idempotently; database records and Blob objects must be backed up separately.
