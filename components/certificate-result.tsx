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

  return (
    <>
      <Link href="/" className="back-link">← Back to verification</Link>
      <article className="certificate-result">
        <div className="result-banner">
          <div className={`status-mark ${status !== "verified" ? `status-${status}` : ""}`}>{status === "verified" ? "✓" : "!"}</div>
          <div>
            <p className="eyebrow">{status === "expired" ? "CERTIFICATE EXPIRED" : status === "pending" ? "CERTIFICATE NOT ACTIVE" : "OFFICIAL RECORD FOUND"}</p>
            <h1>{status === "expired" ? "This certificate has expired." : status === "pending" ? "This certificate is not yet active." : "This certificate is authentic."}</h1>
          </div>
          <span className={`status-pill ${status !== "verified" ? `pill-${status}` : ""}`}>{statusLabel}</span>
        </div>
        <div className="record-body">
          {certificate.photo_path && (
            <div className="recipient-photo-wrap">
              {/* Uploaded images are limited to verified raster formats and random filenames. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="recipient-photo" src={certificate.photo_path} alt={`Certificate recipient: ${certificate.recipient_name}`} />
            </div>
          )}
          <div className="record-title">
            <p className="eyebrow">CERTIFICATE HOLDER</p>
            <h2>{certificate.recipient_name}</h2>
            <p>{certificate.program_name}</p>
          </div>
          <dl className="record-grid">
            <div><dt>CERTIFICATE NUMBER</dt><dd>{certificate.certificate_number}</dd></div>
            <div><dt>ISSUED BY</dt><dd>{certificate.issuer_name}</dd></div>
            <div><dt>ISSUE DATE</dt><dd>{formatDate(certificate.issued_on)}</dd></div>
            <div><dt>EXPIRY DATE</dt><dd>{formatDate(certificate.expires_on)}</dd></div>
          </dl>
          {certificate.details && <div className="record-details"><h3>Additional details</h3><p>{certificate.details}</p></div>}
        </div>
        <div className="record-foot"><span>Matched against the official certificate registry.</span><span>RECORD {certificate.id.slice(0, 8).toUpperCase()}</span></div>
      </article>
    </>
  );
}
