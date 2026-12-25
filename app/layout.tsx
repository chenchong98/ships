import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Verify | Certificate Registry",
  description: "Verify the authenticity and status of a certificate.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            <span className="brand-mark">V</span>
            <span>VERITY<span className="brand-light"> / REGISTRY</span></span>
          </Link>
          <Link className="admin-link" href="/admin/login">Administrator</Link>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <span>Certificate verification registry</span>
          <span>Trusted records. Clear answers.</span>
        </footer>
      </body>
    </html>
  );
}
