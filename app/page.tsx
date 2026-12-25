import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-shell">
      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-line" /> CREDENTIAL AUTHENTICITY PORTAL</div>
        <h1>Proof that<br /><span>speaks for itself.</span></h1>
        <p className="hero-copy">
          Verify a certificate in seconds. Enter the unique certificate number or scan its QR code to view the official record.
        </p>
        <form className="lookup-form" action="/verify">
          <label htmlFor="certificate-number">CERTIFICATE NUMBER</label>
          <div className="lookup-row">
            <input id="certificate-number" name="number" placeholder="e.g. CERT-2025-001" required />
            <button type="submit">Verify record <span aria-hidden="true">↗</span></button>
          </div>
          <span className="form-hint"><span className="lock-icon" aria-hidden="true">◈</span> Official records are securely maintained by the issuing organization.</span>
        </form>
        <div className="hero-footnote"><span className="pulse-dot" /> LIVE CERTIFICATE REGISTRY</div>
      </section>
      <aside className="home-aside">
        <div className="document-card">
          <div className="doc-topline"><span>VERIFIED CREDENTIAL</span><span className="doc-seal">V</span></div>
          <div className="doc-emblem">✳</div>
          <div className="doc-label">CERTIFICATE OF ACHIEVEMENT</div>
          <div className="doc-rule" />
          <div className="doc-name">Jordan Taylor</div>
          <div className="doc-caption">has successfully completed</div>
          <div className="doc-program">Advanced Studies<br />in Applied Sciences</div>
          <div className="doc-bottom"><span>ISSUED 12 JUN 2025</span><span>NO. VT-2025-001</span></div>
        </div>
        <div className="aside-note"><span>01</span><p>A digital record you can trust, with every detail traceable to its source.</p></div>
        <div className="corner-stamp">AUTHENTIC<br />BY DESIGN</div>
      </aside>
      <section className="steps-section">
        <div className="section-heading"><span>THE PROCESS</span><span>01 — 03</span></div>
        <div className="steps">
          <article><span className="step-num">01</span><h2>Enter the number</h2><p>Find the unique ID printed on the certificate.</p></article>
          <article><span className="step-num">02</span><h2>Confirm the record</h2><p>We match it against the issuer&apos;s official registry.</p></article>
          <article><span className="step-num">03</span><h2>Trust the result</h2><p>Review issue dates, holder details, and current status.</p></article>
        </div>
      </section>
    </div>
  );
}
