import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import LoginForm from "@/components/LoginForm";
import { loginPageMetadata } from "@/lib/seo/generate-metadata";

export const metadata = loginPageMetadata();

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue to your Yene Sira account."
      footer={
        <>
          New to Yene Sira?{" "}
          <Link href="/register" className="font-bold text-primary hover:text-brandGreen">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
