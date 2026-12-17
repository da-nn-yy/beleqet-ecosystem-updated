"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { Alert, PasswordField, SubmitButton } from "@/components/ui/form";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setError("This reset link is invalid or incomplete.");
      return;
    }
    if (password.length < 8) {
      setError("Use at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("The two passwords don’t match.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });
      if (response.ok) {
        setSuccess(true);
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.message || "The reset link is invalid or expired.");
      }
    } catch {
      setError("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <AuthShell title="Password updated" subtitle="You can now sign in with your new password.">
        <div className="flex flex-col items-center gap-5 text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-primary">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <Link
            href="/login"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-bold text-white transition hover:bg-brandGreen"
          >
            Sign in
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Choose a new password"
      subtitle="Use at least eight characters, and don’t reuse a password from another site."
    >
      <form onSubmit={submit} className="space-y-5" noValidate>
        {error && <Alert tone="error">{error}</Alert>}
        <PasswordField
          label="New password"
          icon={Lock}
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
          showStrength
        />
        <PasswordField
          label="Confirm new password"
          icon={Lock}
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          placeholder="Type it again"
        />
        <SubmitButton loading={loading} loadingText="Updating…">
          Update password
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
