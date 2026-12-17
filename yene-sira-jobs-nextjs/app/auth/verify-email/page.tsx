"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { cn } from "@/lib/utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

const states = {
  loading: { icon: Loader2, ring: "bg-sand text-brandGreen", title: "Verifying your email…" },
  success: { icon: CheckCircle2, ring: "bg-lime text-primary", title: "Email verified" },
  error: { icon: XCircle, ring: "bg-redAccent/10 text-redAccent", title: "Verification failed" },
};

export default function VerifyEmailPage() {
  const [state, setState] = useState<keyof typeof states>("loading");
  const [message, setMessage] = useState("This only takes a moment.");

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setState("error");
      setMessage("This verification link is invalid or incomplete.");
      return;
    }
    fetch(`${API_URL}/auth/verify-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        setState(response.ok ? "success" : "error");
        setMessage(
          data.message ||
            (response.ok
              ? "Your account is active. You can start applying for jobs."
              : "This verification link is invalid or expired."),
        );
      })
      .catch(() => {
        setState("error");
        setMessage("The verification service could not be reached. Please try again.");
      });
  }, []);

  const { icon: Icon, ring, title } = states[state];

  return (
    <AuthShell title="Email verification" subtitle="Secure your Yene Sira account.">
      <div className="flex flex-col items-center gap-4 text-center" role="status" aria-live="polite">
        <span className={cn("inline-flex h-16 w-16 items-center justify-center rounded-full", ring)}>
          <Icon className={cn("h-7 w-7", state === "loading" && "animate-spin")} />
        </span>
        <div>
          <p className="text-lg font-black text-primary">{title}</p>
          <p className="mt-1 text-sm leading-6 text-muted">{message}</p>
        </div>
        {state !== "loading" && (
          <Link
            href="/login"
            className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-bold text-white transition hover:bg-brandGreen"
          >
            Continue to sign in
          </Link>
        )}
      </div>
    </AuthShell>
  );
}
