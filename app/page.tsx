"use client";

export default function HomePage() {
  return (
    <div className="maritime-page">
      <header className="maritime-header">
        <a className="maritime-brand" href="/" aria-label="Ghana Maritime Authority verification">
          <svg className="maritime-brand-mark" viewBox="0 0 82 58" role="img" aria-label="GMA">
            <circle cx="41" cy="29" r="24" fill="#fff" stroke="#1f3a6e" strokeWidth="3" />
            <path d="M20 35c8 0 10-12 21-12 10 0 13 12 22 12" fill="none" stroke="#1f3a6e" strokeWidth="3" />
            <path d="M25 42c7-3 10 3 16 0 7-3 10 3 16 0" fill="none" stroke="#d8a33d" strokeWidth="2" />
            <text x="41" y="31" textAnchor="middle" fill="#1f3a6e" fontSize="12" fontWeight="800">GMA</text>
          </svg>
        </a>
        <nav className="maritime-nav" aria-label="Primary navigation">
          <a className="active" href="/">VERIFICATION</a>
          <a href="/admin/login">JOBS</a>
        </nav>
      </header>

      <section className="maritime-hero">
        <h1>SEAFARER CERTIFICATE VERIFICATION</h1>
        <p>
          In Accordance with The Provision Of The International Convention On Standard Of Training, Certification And Watchkeeping for Seafarers (STCW), 1978 as amended
        </p>
        <form className="maritime-search" action="/verify">
          <input
            id="certificate-number"
            name="number"
            type="text"
            placeholder="Search by ..."
            aria-label="Search value"
            required
          />
          <select name="type" aria-label="Search type" defaultValue="Book Number">
            <option>Book Number</option>
            <option>Certificate Number</option>
          </select>
          <button type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>
        </form>
        <div className="maritime-feedback">
          💬 Have complaints or feedback? Let us know through our{" "}
          <a href="#">feedback form</a>.
        </div>
      </section>

      <section className="maritime-info">
        <h2>SEAFARERS ON THE GHANA REGISTER</h2>
        <p className="maritime-lead">
          Seafarers, manning agencies, shipping companies and foreign administrations
          are encouraged to use this online verification system.
        </p>
        <div className="maritime-features">
          <article className="maritime-feature">
            <div className="maritime-feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18h6" />
                <path d="M10 21h4" />
                <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
              </svg>
            </div>
            <div>
              <h3>Search for Seafarer</h3>
              <p>
                Search for a seafarer by entering a certificate number. The system
                will verify whether the code matches a valid candidate.
              </p>
            </div>
          </article>
          <article className="maritime-feature">
            <div className="maritime-feature-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
              </svg>
            </div>
            <div>
              <h3>SMS / Email</h3>
              <p>
                You will receive a notification once a job in your professional field is available.
              </p>
            </div>
          </article>
        </div>
      </section>

      <footer className="maritime-footer">
        <div>&copy; 2026 GMA-VERIFY.</div>
        <div className="maritime-service">A service of <strong>Ghana Maritime Authority</strong></div>
      </footer>
      <button
        className="maritime-scroll-top"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 15 12 9 18 15" />
        </svg>
      </button>
    </div>
  );
}
