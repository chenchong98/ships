import Link from "next/link";
import QRCode from "qrcode";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getCertificate } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminCertificatePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const certificate = await getCertificate(id);
  if (!certificate) notFound();

  const baseUrl = process.env.APP_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl.replace(/\/$/, "")}/certificateverification/${encodeURIComponent(certificate.certificate_number)}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, { width: 280, margin: 2, color: { dark: "#173d35", light: "#ffffff" } });

  return (
    <div className="admin-shell">
      <Link className="back-link" href="/admin">← Back to records</Link>
      <section className="qr-card">
        <div className="qr-copy">
          <p className="eyebrow">QR CODE GENERATED</p>
          <h1>{certificate.recipient_name}</h1>
          <p className="qr-description">{certificate.certificate_type || certificate.program_name} · {certificate.certificate_number}</p>
          <p className="qr-description">Print this code on the certificate. Scanning it opens the official public verification record.</p>
          <div className="qr-meta"><span>CERTIFICATE NUMBER</span><strong>{certificate.certificate_number}</strong></div>
          <a className="primary-button qr-open-link" href={verifyUrl} target="_blank" rel="noreferrer">Open verification page <span>↗</span></a>
        </div>
        <div className="qr-image-wrap">
          {/* QR code is generated from the encoded verification URL. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrDataUrl} alt={`QR code for certificate ${certificate.certificate_number}`} width="280" height="280" />
          <a className="download-link" href={qrDataUrl} download={`certificate-${certificate.certificate_number}-qr.png`}>Download QR image ↓</a>
        </div>
      </section>
    </div>
  );
}
