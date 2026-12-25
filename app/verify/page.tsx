import Link from "next/link";
import { findCertificate } from "@/lib/db";
import { CertificateResult } from "@/components/certificate-result";
import { MaritimeFooter, MaritimeHeader } from "@/components/maritime-site-chrome";
import { ScrollToTop } from "@/components/scroll-to-top";

export const dynamic = "force-dynamic";

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ number?: string }> }) {
  const { number = "" } = await searchParams;
  const normalizedNumber = number.trim();
  const certificate = normalizedNumber ? await findCertificate(normalizedNumber) : null;

  return (
    <div className="maritime-page maritime-result-page">
      <MaritimeHeader />
      <main className="maritime-result-main">
        {!normalizedNumber ? (
          <div className="empty-result">
            <div className="result-symbol">?</div>
            <p className="eyebrow">CERTIFICATE LOOKUP</p>
            <h1>Enter a certificate number</h1>
            <p>Use the lookup form to search the official registry.</p>
            <Link className="button-link" href="/">Return to lookup</Link>
          </div>
        ) : certificate ? (
          <CertificateResult certificate={certificate} searchedNumber={normalizedNumber} />
        ) : (
          <div className="empty-result">
            <div className="result-symbol result-symbol-error">×</div>
            <p className="eyebrow">NO MATCHING RECORD</p>
            <h1>We couldn&apos;t verify that number.</h1>
            <p>Check the number for typos or contact the issuing organization for help.</p>
            <div className="searched-number">{normalizedNumber}</div>
            <Link className="button-link" href="/">Try another number</Link>
          </div>
        )}
      </main>
      <MaritimeFooter />
      <ScrollToTop />
    </div>
  );
}
