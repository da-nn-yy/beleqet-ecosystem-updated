import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BellRing,
  BriefcaseBusiness,
  Send,
  ShieldCheck,
} from "lucide-react";
import { isSvg, siteImages } from "@/lib/images";

const highlights = [
  { icon: ShieldCheck, text: "Every employer and listing is verified" },
  { icon: BellRing, text: "Real-time alerts for roles that fit you" },
  { icon: Send, text: "Instant notifications on Telegram" },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Yene Sira home">
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-[14px] ${
          light ? "bg-lime text-primary" : "bg-primary text-lime"
        }`}
      >
        <BriefcaseBusiness className="h-5 w-5" />
      </span>
      <span
        className={`text-[19px] font-extrabold tracking-[-0.04em] ${light ? "text-white" : "text-primary"}`}
      >
        Yene Sira<span className={light ? "text-lime" : "text-brandGreen"}>.</span>
      </span>
    </Link>
  );
}

/**
 * Full-screen layout for login, register and password pages. The site
 * header, footer and chat are hidden on these routes (see SiteChrome).
 */
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  /** Optional line under the form, e.g. "Don't have an account? …" */
  footer?: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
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
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/90 to-primary" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[60px] border-lime/10" />

        <div className="relative z-10 flex h-full flex-col justify-between gap-12 p-12 text-white xl:p-16">
          <Logo light />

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
      <section className="flex flex-col px-6 py-8 sm:px-12 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center py-12">
          <div className="w-full max-w-[420px] animate-fade-up">
            <h1 className="text-[clamp(2rem,3vw,2.6rem)] font-black leading-[1.05] tracking-[-.04em] text-primary">
              {title}
            </h1>
            <p className="mt-3 text-[15px] leading-6 text-muted">{subtitle}</p>
            <div className="mt-9">{children}</div>
            {footer && <div className="mt-8 text-sm text-muted">{footer}</div>}
          </div>
        </div>
      </section>
    </div>
  );
}
