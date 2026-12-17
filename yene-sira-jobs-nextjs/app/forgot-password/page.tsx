"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MailCheck } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { Alert, SubmitButton, TextField } from "@/components/ui/form";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setSent(true);
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.message || "The request could not be completed.");
      }
    } catch {
      setError("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  const backLink = (
    <Link
      href="/login"
      className="inline-flex items-center gap-1.5 font-bold text-primary hover:text-brandGreen"
    >
      <ArrowLeft className="h-4 w-4" /> Back to sign in
    </Link>
  );

  if (sent) {
    return (
      <AuthShell
        title="Check your inbox"
        subtitle="If an account exists for that email, a reset link is on its way."
        footer={backLink}
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-lime text-primary">
            <MailCheck className="h-7 w-7" />
          </span>
          <p className="text-sm leading-6 text-muted">
            We sent instructions to <span className="font-semibold text-ink">{email}</span>.
            The link expires soon, so use it shortly. Don’t see it? Check your spam folder.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="text-sm font-semibold text-brandGreen hover:underline"
          >
            Use a different email
          </button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your account email and we’ll send you a secure reset link."
      footer={backLink}
    >
      <form onSubmit={submit} className="space-y-5">
        {error && <Alert tone="error">{error}</Alert>}
        <TextField
          label="Email address"
          icon={Mail}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
        <SubmitButton loading={loading} loadingText="Sending…">
          Send reset link
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
