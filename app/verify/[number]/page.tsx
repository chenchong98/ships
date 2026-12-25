import { notFound } from "next/navigation";
import { CertificateResult } from "@/components/certificate-result";
import { MaritimeFooter, MaritimeHeader } from "@/components/maritime-site-chrome";
import { ScrollToTop } from "@/components/scroll-to-top";
import { findCertificate } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function CertificatePage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const certificate = await findCertificate(decodeURIComponent(number));
  if (!certificate) notFound();

  return (
    <div className="maritime-page maritime-result-page">
      <MaritimeHeader />
      <main className="maritime-result-main">
        <CertificateResult certificate={certificate} searchedNumber={number} />
      </main>
      <MaritimeFooter />
      <ScrollToTop />
    </div>
  );
}
