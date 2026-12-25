import { MaritimeFooter, MaritimeHeader } from "@/components/maritime-site-chrome";
import { ScrollToTop } from "@/components/scroll-to-top";

export default function HomePage() {
  return (
    <div className="maritime-page">
      <MaritimeHeader />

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

      <MaritimeFooter />
      <ScrollToTop />
    </div>
  );
}
