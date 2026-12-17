"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  Laptop,
  Lock,
  Mail,
  User,
  type LucideIcon,
} from "lucide-react";
import { z } from "zod";
import { registerUser, type RegisterInput } from "@/lib/auth";
import { useAuth } from "@/components/AuthProvider";
import { Alert, PasswordField, SubmitButton, TextField } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const roles: {
  value: RegisterInput["role"];
  label: string;
  hint: string;
  icon: LucideIcon;
}[] = [
  { value: "JOB_SEEKER", label: "Job seeker", hint: "Find a job", icon: Briefcase },
  { value: "EMPLOYER", label: "Employer", hint: "Hire talent", icon: Building2 },
  { value: "FREELANCER", label: "Freelancer", hint: "Win projects", icon: Laptop },
];

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["JOB_SEEKER", "EMPLOYER", "FREELANCER"]),
});

export default function RegisterForm() {
  const router = useRouter();
  const { user, ready, setUser } = useAuth();
  const [form, setForm] = useState<RegisterInput>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "JOB_SEEKER",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect already-authenticated users away from register
  useEffect(() => {
    if (ready && user) router.replace("/");
  }, [ready, user, router]);

  if (ready && user) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      const user = await registerUser(parsed.data);
      setUser(user);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {error && <Alert tone="error">{error}</Alert>}

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">I want to</legend>
        <div className="grid grid-cols-3 gap-2" role="radiogroup">
          {roles.map(({ value, label, hint, icon: Icon }) => {
            const active = form.role === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setForm({ ...form, role: value })}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-2xl border p-3 text-left transition",
                  active
                    ? "border-primary bg-primary text-white shadow-lg shadow-primary/15"
                    : "border-primary/10 bg-white text-ink hover:border-primary/30",
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-full",
                    active ? "bg-lime text-primary" : "bg-sand text-brandGreen",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold leading-tight">{label}</span>
                  <span className={cn("block text-[11px]", active ? "text-white/60" : "text-muted")}>
                    {hint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="First name"
          icon={User}
          autoComplete="given-name"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          placeholder="Henok"
        />
        <TextField
          label="Last name"
          autoComplete="family-name"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          placeholder="Mekonnen"
        />
      </div>

      <TextField
        label="Email"
        icon={Mail}
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="you@example.com"
      />

      <PasswordField
        label="Password"
        icon={Lock}
        autoComplete="new-password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        placeholder="At least 8 characters"
        showStrength
      />

      <SubmitButton loading={loading} loadingText="Creating account…">
        Create account
      </SubmitButton>

      <p className="text-center text-xs leading-5 text-muted">
        By creating an account you agree to use Yene Sira respectfully and to
        provide accurate information.
      </p>
    </form>
  );
}
