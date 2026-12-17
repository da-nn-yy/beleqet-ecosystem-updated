import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import RegisterForm from "@/components/RegisterForm";
import { registerPageMetadata } from "@/lib/seo/generate-metadata";

export const metadata = registerPageMetadata();

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Yene Sira in less than a minute. It’s free."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-primary hover:text-brandGreen">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
