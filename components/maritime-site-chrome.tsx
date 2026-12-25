import Link from "next/link";

export function MaritimeHeader() {
  return (
    <header className="maritime-header">
      <Link className="maritime-brand" href="/" aria-label="Ghana Maritime Authority verification">
        <svg className="maritime-brand-mark" viewBox="0 0 82 58" role="img" aria-label="GMA">
          <circle cx="41" cy="29" r="24" fill="#fff" stroke="#1f3a6e" strokeWidth="3" />
          <path d="M20 35c8 0 10-12 21-12 10 0 13 12 22 12" fill="none" stroke="#1f3a6e" strokeWidth="3" />
          <path d="M25 42c7-3 10 3 16 0 7-3 10 3 16 0" fill="none" stroke="#d8a33d" strokeWidth="2" />
          <text x="41" y="31" textAnchor="middle" fill="#1f3a6e" fontSize="12" fontWeight="800">GMA</text>
        </svg>
      </Link>
      <nav className="maritime-nav" aria-label="Primary navigation">
        <Link className="active" href="/">VERIFICATION</Link>
        <Link href="/admin/login">JOBS</Link>
      </nav>
    </header>
  );
}

export function MaritimeFooter() {
  return (
    <footer className="maritime-footer">
      <div>&copy; 2026 GMA-VERIFY.</div>
      <div className="maritime-service">A service of <strong>Ghana Maritime Authority</strong></div>
    </footer>
  );
}
