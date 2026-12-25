import Link from "next/link";
import type { Certificate } from "@/lib/db";

function formatDate(value: string | null) {
  if (!value) return "No expiry";
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export function CertificateResult({ certificate }: { certificate: Certificate; searchedNumber: string }) {
  const today = new Date().toISOString().slice(0, 10);
  const expired = certificate.expires_on !== null && certificate.expires_on < today;
  const notYetActive = certificate.issued_on > today;
  const status = expired ? "expired" : notYetActive ? "pending" : "verified";
  const statusLabel = status === "expired" ? "EXPIRED" : status === "pending" ? "NOT YET VALID" : "VERIFIED";
  const certificateType = certificate.certificate_type || certificate.program_name;

  return (
    <div className="maritime-result-content">
      <Link href="/" className="back-link">← Back to verification</Link>
      <header className="maritime-record-heading">
        <p>GHANA MARITIME AUTHORITY <span>/</span> CERTIFICATE VERIFICATION</p>
        <h1>{certificateType}</h1>
        <span className={`maritime-status maritime-status-${status}`}>
          <span aria-hidden="true">{status === "verified" ? "✓" : "!"}</span>
          {statusLabel}
        </span>
      </header>
      <article className="maritime-record-card">
        <div className="maritime-person">
          {certificate.photo_path && (
            <div className="maritime-person-photo">
              {/* Uploaded images are limited to verified raster formats and random filenames. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={certificate.photo_path} alt={`Certificate holder: ${certificate.recipient_name}`} />
            </div>
          )}
          <div className="maritime-person-info">
            <p className="maritime-kicker">CERTIFICATE HOLDER</p>
            <h2>{certificate.recipient_name}</h2>
            <p className="maritime-person-rank">{certificate.rank || "Rank not provided"}</p>
            <span className="maritime-type-tag">{certificateType}</span>
          </div>
        </div>

        <div className="maritime-record-section">
          <h2>Certificate details</h2>
          <dl className="maritime-record-grid">
            <div><dt>CERTIFICATE NUMBER</dt><dd>{certificate.certificate_number}</dd></div>
            <div><dt>NATIONALITY</dt><dd>{certificate.nationality || "—"}</dd></div>
            <div><dt>RANK</dt><dd>{certificate.rank || "—"}</dd></div>
            <div><dt>LIMITATION</dt><dd>{certificate.limitation || "—"}</dd></div>
            <div><dt>ISSUE DATE</dt><dd>{formatDate(certificate.issued_on)}</dd></div>
            <div><dt>EXPIRY DATE</dt><dd>{formatDate(certificate.expires_on)}</dd></div>
            <div className="maritime-record-full"><dt>ISSUING ORGANIZATION</dt><dd>{certificate.issuer_name}</dd></div>
          </dl>
          {certificate.details && <div className="maritime-additional"><h3>Additional information</h3><p>{certificate.details}</p></div>}
        </div>
        <footer className="maritime-record-foot">
          <span>Matched against the official certificate registry.</span>
          <span>RECORD {certificate.id.slice(0, 8).toUpperCase()}</span>
        </footer>
      </article>
    </div>
  );
}
