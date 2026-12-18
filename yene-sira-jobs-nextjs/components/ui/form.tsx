"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  icon?: LucideIcon;
  hint?: string;
  /** Extra element shown at the right of the label row, e.g. a link. */
  labelAction?: ReactNode;
  /** Extra element shown inside the input, on the right. */
  trailing?: ReactNode;
};

/** Labelled text input with an optional leading icon and a soft focus ring. */
export function TextField({
  label,
  icon: Icon,
  hint,
  labelAction,
  trailing,
  className,
  ...props
}: InputProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        {labelAction}
      </div>
      <div className="flex items-center gap-2.5 rounded-xl border border-primary/10 bg-sand/60 px-3.5 transition hover:border-primary/20 focus-within:border-brandGreen focus-within:bg-white focus-within:ring-4 focus-within:ring-brandGreen/10">
        {Icon && <Icon className="h-4 w-4 shrink-0 text-muted" aria-hidden />}
        <input
          id={id}
          aria-describedby={hintId}
          className="h-12 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70 focus-visible:ring-0 focus-visible:ring-offset-0"
          {...props}
        />
        {trailing}
      </div>
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Password input with a show/hide toggle and an optional strength meter. */
export function PasswordField({
  showStrength = false,
  value,
  ...props
}: Omit<InputProps, "type" | "trailing"> & { showStrength?: boolean }) {
  const [visible, setVisible] = useState(false);
  const strength = passwordStrength(String(value ?? ""));
  return (
    <div>
      <TextField
        {...props}
        value={value}
        type={visible ? "text" : "password"}
        trailing={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="rounded-md p-1 text-muted transition-colors hover:text-ink"
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
      />
      {showStrength && String(value ?? "").length > 0 && (
        <div className="mt-2" aria-live="polite">
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-1 flex-1 rounded-full bg-primary/10 transition-colors",
                  i < strength.score && strength.bar,
                )}
              />
            ))}
          </div>
          <p className="mt-1 text-xs text-muted">
            Password strength: <span className="font-semibold text-ink">{strength.label}</span>
          </p>
        </div>
      )}
    </div>
  );
}

function passwordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length < 8) score = Math.min(score, 1);
  const levels = [
    { label: "Too short", bar: "bg-redAccent" },
    { label: "Weak", bar: "bg-redAccent" },
    { label: "Fair", bar: "bg-orangeAccent" },
    { label: "Good", bar: "bg-brandGreen" },
    { label: "Strong", bar: "bg-brandGreen" },
  ];
  return { score: Math.max(score, 1), ...levels[score] };
}

/** Full-width primary submit button with a loading spinner. */
export function SubmitButton({
  loading,
  loadingText,
  children,
  className,
}: {
  loading?: boolean;
  loadingText?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white transition hover:bg-brandGreen disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {loading && loadingText ? loadingText : children}
    </button>
  );
}

const alertStyles = {
  error: { box: "border-redAccent/20 bg-redAccent/5 text-redAccent", icon: AlertCircle },
  success: { box: "border-brandGreen/20 bg-brandGreen/5 text-brandGreen", icon: CheckCircle2 },
  info: { box: "border-primary/10 bg-white text-ink", icon: Info },
};

/** Inline message box for form errors and confirmations. */
export function Alert({
  tone = "info",
  children,
}: {
  tone?: keyof typeof alertStyles;
  children: ReactNode;
}) {
  const { box, icon: Icon } = alertStyles[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium animate-fade-up", box)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
