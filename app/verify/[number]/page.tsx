import { notFound } from "next/navigation";
import { CertificateResult } from "@/components/certificate-result";
import { findCertificate } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function CertificatePage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const certificate = await findCertificate(decodeURIComponent(number));
  if (!certificate) notFound();

  return (
    <section className="verify-shell">
      <CertificateResult certificate={certificate} searchedNumber={number} />
    </section>
  );
}
