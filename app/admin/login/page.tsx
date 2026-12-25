import { redirect } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { isAdminSessionValid } from "@/lib/auth";

export const metadata = { title: "Admin sign in | Verity Registry" };

export default async function AdminLoginPage() {
  if (await isAdminSessionValid()) redirect("/admin");

  return (
    <section className="login-shell">
      <Link className="back-link" href="/">← Public verification</Link>
      <div className="login-card">
        <div className="admin-icon">V</div>
        <p className="eyebrow">RESTRICTED ACCESS</p>
        <h1>Administrator sign in</h1>
        <p className="login-copy">Sign in to manage your organization&apos;s certificate registry.</p>
        <LoginForm />
      </div>
    </section>
  );
}
