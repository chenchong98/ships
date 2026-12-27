import Link from "next/link";
import Image from "next/image";

export function MaritimeHeader() {
  return (
    <header className="maritime-header">
      <Link className="maritime-brand" href="/" aria-label="Ghana Maritime Authority verification">
        <Image
          className="maritime-brand-mark"
          src="/gma-logo.png"
          alt="Ghana Maritime Authority"
          width={200}
          height={140}
        />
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
