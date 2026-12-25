"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/app/actions";

const initialState: { error?: string } = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAdmin, initialState);

  return (
    <form className="admin-form login-form" action={action}>
      <label htmlFor="email">ADMIN EMAIL</label>
      <input id="email" name="email" type="email" autoComplete="username" required />
      <label htmlFor="password">PASSWORD</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required />
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="primary-button" disabled={pending}>{pending ? "Signing in..." : "Sign in"} <span>↗</span></button>
    </form>
  );
}
