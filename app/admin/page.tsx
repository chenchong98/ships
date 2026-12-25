import Link from "next/link";
import { logoutAdmin } from "@/app/actions";
import { CreateCertificateForm } from "@/components/create-certificate-form";
import { requireAdmin } from "@/lib/auth";
import { listCertificates } from "@/lib/db";

export const dynamic = "force-dynamic";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export default async function AdminPage() {
  await requireAdmin();
  const certificates = await listCertificates();

  return (
    <div className="admin-shell">
      <div className="admin-topbar"><div><p className="eyebrow">REGISTRY MANAGEMENT</p><h1>Certificate records</h1></div><form action={logoutAdmin}><button className="text-button">Sign out ↗</button></form></div>
      <div className="admin-layout">
        <section className="admin-panel">
          <div className="panel-heading"><div><span className="panel-kicker">NEW RECORD</span><h2>Add a certificate</h2></div><span className="panel-count">01 / FORM</span></div>
          <CreateCertificateForm />
        </section>
        <section className="admin-panel records-panel">
          <div className="panel-heading"><div><span className="panel-kicker">REGISTRY</span><h2>Recent certificates</h2></div><span className="panel-count">{String(certificates.length).padStart(2, "0")} RECORDS</span></div>
          {certificates.length === 0 ? (
            <div className="no-records"><span>○</span><h3>No certificates yet</h3><p>Newly added records will appear here.</p></div>
          ) : (
            <div className="records-list">
              {certificates.map((certificate) => (
                <Link className="record-row" href={`/admin/certificates/${certificate.id}`} key={certificate.id}>
                  <span className="record-initial">{certificate.recipient_name.slice(0, 1).toUpperCase()}</span>
                  <span className="record-row-main"><strong>{certificate.recipient_name}</strong><small>{certificate.certificate_number} · {certificate.certificate_type || certificate.program_name}</small></span>
                  <span className="record-row-date">{formatDate(certificate.issued_on)}</span>
                  <span aria-hidden="true" className="row-arrow">↗</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
