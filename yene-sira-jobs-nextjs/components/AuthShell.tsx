import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BellRing,

  Send,
  ShieldCheck,
} from "lucide-react";
import { isSvg, siteImages } from "@/lib/images";

const highlights = [
  { icon: ShieldCheck, text: "Every employer and listing is verified" },
  { icon: BellRing, text: "Real-time alerts for roles that fit you" },
  { icon: Send, text: "Instant notifications on Telegram" },
];

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  /** Optional line under the card, e.g. "Don't have an account? …" */
  footer?: React.ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-72px)] bg-sand lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden lg:block">
        <Image
          src={siteImages.authSide.src}
          alt={siteImages.authSide.alt}
          fill
          priority
          sizes="50vw"
          unoptimized={isSvg(siteImages.authSide.src)}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/85 to-primary" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[60px] border-lime/10" />

        <div className="relative z-10 flex h-full flex-col justify-center gap-12 p-12 text-white xl:p-16">
          <div className="max-w-md">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-lime">
              Ethiopia’s career marketplace
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,3.4vw,3.4rem)] font-black leading-[.95] tracking-[-.05em]">
              Find work that
              <br />
              moves you forward.
            </h2>
            <ul className="mt-8 space-y-3.5">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-white/85">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lime">
                    <Icon className="h-4 w-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <ol className="grid max-w-md grid-cols-3 gap-3">
            {["Create your profile", "Get matched alerts", "Apply in one click"].map((step, i) => (
              <li
                key={step}
                className="rounded-[18px] border border-white/10 bg-white/[.06] p-4 backdrop-blur-sm"
              >
                <span className="text-xs font-black text-lime">0{i + 1}</span>
                <p className="mt-2 text-xs font-semibold leading-5 text-white/85">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </aside>

      {/* Form panel */}
      <section className="flex flex-col px-5 py-10 sm:px-10">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[440px] animate-fade-up">
            <div className="card p-7 shadow-[0_24px_60px_rgba(4,22,3,.08)] sm:p-9">
              <h1 className="text-[1.75rem] font-black leading-tight tracking-[-.03em] text-primary">
                {title}
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted">{subtitle}</p>
              <div className="mt-7">{children}</div>
            </div>
            {footer && <div className="mt-6 text-center text-sm text-muted">{footer}</div>}
          </div>
        </div>

        <p className="text-center text-xs text-muted/80">
          © {new Date().getFullYear()} Yene Sira ·{" "}
          <Link href="/contact" className="font-semibold hover:text-primary">
            Need help? Contact support
          </Link>
        </p>
      </section>
    </div>
  );
}
