"use client";

import { FormEvent, useId, useState } from "react";
import { CheckCircle2, Mail, Send, User } from "lucide-react";
import { Alert, SubmitButton, TextField } from "@/components/ui/form";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

const details = [
  { label: "Email", value: "support@yenesira.com", href: "mailto:support@yenesira.com" },
  { label: "Telegram", value: "t.me/YeneSiraJobs", href: "https://t.me/g_dnl" },
  { label: "Based in", value: "Addis Ababa, Ethiopia" },
  { label: "Response time", value: "Within two business days" },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [reference, setReference] = useState("");
  const messageId = useId();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Keep a reference to the form: currentTarget is cleared after an await
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          subject: form.get("subject"),
          message: form.get("message"),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Message could not be sent.",
        );
      setReference(typeof data.reference === "string" ? data.reference : "");
      setSent(true);
      formEl.reset();
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "We couldn’t reach the server. Check your connection and try again."
          : err instanceof Error
            ? err.message
            : "Message could not be sent.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="container-page pb-14 pt-16 lg:pt-24">
        <p className="eyebrow">Contact</p>
        <h1 className="display-xl mt-5 max-w-3xl text-[clamp(2.7rem,6vw,5.2rem)] text-primary">
          Let’s solve it together.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
          Questions about an account, a listing, a hiring plan or a partnership?
          Send us the details and our team will get back to you.
        </p>
      </section>

      <section className="container-page grid gap-12 pb-24 lg:grid-cols-[.8fr_1.2fr] lg:pb-32">
        <div>
          <dl className="border-t border-border">
            {details.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 border-b border-border py-5">
                <dt className="eyebrow">{d.label}</dt>
                <dd className="text-right text-[15px] font-medium text-primary">
                  {d.href ? (
                    <a
                      href={d.href}
                      target={d.href.startsWith("http") ? "_blank" : undefined}
                      rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="underline-offset-4 hover:text-brandGreen hover:underline"
                    >
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 rounded-2xl bg-lime p-6 text-primary">
            <p className="font-display text-lg font-semibold">Include useful details</p>
            <p className="mt-2 text-[15px] leading-7 text-primary/70">
              For listing or account issues, add the email you use on Yene Sira
              and the job link if there is one. Never send your password.
            </p>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          {sent ? (
            <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-lime text-primary">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold text-primary">
                Message received
              </h2>
              <p className="mt-2 max-w-sm text-[15px] leading-7 text-muted">
                Thanks for writing. We’ll reply by email within two business days.
                {reference && " Keep this reference if you contact us again."}
              </p>
              {reference && (
                <code className="mt-5 rounded-lg bg-sand px-3 py-2 font-mono text-xs text-primary">
                  {reference}
                </code>
              )}
              <button
                onClick={() => {
                  setSent(false);
                  setReference("");
                }}
                className="mt-7 text-sm font-semibold text-primary underline underline-offset-4 hover:text-brandGreen"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-primary">Send a message</h2>
                <p className="mt-1 text-sm text-muted">All fields are required.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  name="name"
                  label="Full name"
                  icon={User}
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="e.g. Henok Mekonnen"
                />
                <TextField
                  name="email"
                  label="Email"
                  type="email"
                  icon={Mail}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <TextField
                name="subject"
                label="Subject"
                required
                minLength={3}
                placeholder="What do you need help with?"
              />
              <div>
                <label htmlFor={messageId} className="mb-1.5 block text-sm font-semibold text-ink">
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={7}
                  placeholder="Tell us how we can help…"
                  className="w-full rounded-xl border border-primary/10 bg-sand/60 px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 hover:border-primary/20 focus:border-brandGreen focus:bg-white focus:ring-4 focus:ring-brandGreen/10 focus-visible:ring-offset-0"
                />
              </div>
              {error && <Alert tone="error">{error}</Alert>}
              <SubmitButton loading={loading} loadingText="Sending…">
                Send message <Send className="h-4 w-4" />
              </SubmitButton>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
