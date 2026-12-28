import { MaritimeHeader } from "@/components/maritime-site-chrome";

export default function JobsPage() {
  return (
    <div className="maritime-page jobs-page">
      <MaritimeHeader activePage="jobs" />
      <main className="jobs-main">
        <section className="jobs-hero">
          <h1>
            <strong>SEAFARER EMPLOYMENT STATUS</strong> PORTAL
          </h1>
          <form className="jobs-search" action="/verify">
            <input
              type="search"
              name="number"
              placeholder="Search by certificate number ..."
              aria-label="Search by certificate number"
              required
            />
            <button type="submit" aria-label="Search certificate">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
            </button>
          </form>
        </section>

        <section className="jobs-info maritime-info">
          <h2>GMA ONLINE JOBS</h2>
          <div className="jobs-rule" />
          <p className="jobs-intro">
            Know the latest job openings first.
            <br />
            The best place to start your job search.
          </p>
          <div className="jobs-features maritime-features">
            <article className="maritime-feature">
              <span className="maritime-feature-icon jobs-feature-icon" aria-hidden="true">♧</span>
              <div>
                <h3>SEARCH</h3>
                <p>
                  Please input your valid certificate number in the search box above
                  in order for you to fill the survey form.
                </p>
              </div>
            </article>
            <article className="maritime-feature">
              <span className="maritime-feature-icon jobs-feature-icon" aria-hidden="true">ϟ</span>
              <div>
                <h3>SMS/EMAIL</h3>
                <p>
                  You will receive an SMS or email notification once a current job
                  in your professional field is available.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
      <footer className="jobs-footer maritime-footer">
        <span>© 2026 GMA-JOB SEEKER</span>
        <span>A service of <strong>Ghana Maritime Authority</strong></span>
      </footer>
    </div>
  );
}
