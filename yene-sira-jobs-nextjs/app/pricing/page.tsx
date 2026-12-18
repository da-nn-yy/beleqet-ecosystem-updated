import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { pricingPageMetadata } from "@/lib/seo/generate-metadata";
import { cn } from "@/lib/utils";

export const metadata = pricingPageMetadata();

const plans = [
  {
    name: "Basic",
    priceLabel: "Free",
    period: "forever",
    desc: "For small businesses posting their first job.",
    features: [
      "1 active job listing",
      "30 days visibility",
      "Standard search placement",
      "Applicant management dashboard",
      "Email notifications",
    ],
    href: "/post-job",
    action: "Post a free job",
    highlight: false,
  },
  {
    name: "Featured",
    priceLabel: "ETB 1,500",
    period: "per month",
    desc: "More reach and more applicants for growing teams.",
    features: [
      "Up to 5 active listings",
      "60 days visibility per listing",
      "Featured badge on all jobs",
      "Priority search placement",
      "Telegram channel boost",
      "Applicant CSV export",
    ],
    href: "/contact",
    action: "Get Featured",
    highlight: true,
  },
  {
    name: "Enterprise",
    priceLabel: "Custom",
    period: "tailored to you",
    desc: "High-volume hiring with a dedicated partner.",
    features: [
      "Unlimited job listings",
      "Dedicated account manager",
      "Custom employer branding page",
      "Priority candidate screening",
      "API access & integrations",
      "SLA-backed support",
    ],
    href: "/contact",
    action: "Contact sales",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Yes. You can upgrade any time and the difference is prorated. Downgrades take effect at the end of the billing period.",
  },
  {
    q: "How do I pay?",
    a: "We accept Telebirr, CBE Birr and bank transfers. Contact our team after choosing a plan.",
  },
  {
    q: "Is the free plan really free?",
    a: "Yes. No card needed. You can keep one active job listing at no cost for as long as you need.",
  },
  {
    q: "What happens when my listing expires?",
    a: "The job is hidden from job seekers. You can renew it, or upgrade to a paid plan for longer visibility.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Intro */}
      <section className="container-page pb-14 pt-16 text-center lg:pt-24">
        <p className="eyebrow">Pricing</p>
        <h1 className="display-xl mx-auto mt-5 max-w-3xl text-[clamp(2.7rem,6vw,5rem)] text-primary">
          Simple pricing for every team.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted">
          Start free, and pay only when you want more reach. No contracts.
        </p>
      </section>

      {/* Plans */}
      <section className="container-page pb-24 lg:pb-32">
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border p-7",
                plan.highlight
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-primary",
              )}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">{plan.name}</h2>
                {plan.highlight && (
                  <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
                    Most popular
                  </span>
                )}
              </div>
              <p className={cn("mt-2 min-h-[2.5rem] text-sm", plan.highlight ? "text-white/60" : "text-muted")}>
                {plan.desc}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="display-xl text-[2.8rem]">{plan.priceLabel}</span>
                <span className={cn("text-sm", plan.highlight ? "text-white/55" : "text-muted")}>
                  {plan.period}
                </span>
              </div>

              <Link
                href={plan.href}
                className={cn(
                  "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
                  plan.highlight
                    ? "bg-lime text-primary hover:bg-white"
                    : "bg-primary text-white hover:bg-brandGreen",
                )}
              >
                {plan.action} <ArrowRight className="h-4 w-4" />
              </Link>

              <ul
                className={cn(
                  "mt-8 space-y-3.5 border-t pt-7 text-[15px]",
                  plan.highlight ? "border-white/10" : "border-border",
                )}
              >
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        plan.highlight ? "text-lime" : "text-brandGreen",
                      )}
                    />
                    <span className={plan.highlight ? "text-white/85" : "text-ink/85"}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)] text-primary">
              Questions, answered.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-muted">
              Something else on your mind?{" "}
              <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
                Get in touch
              </Link>
              .
            </p>
          </div>
          <div className="border-t border-border">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-border py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-primary [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-24 text-white lg:py-28">
        <div className="container-page grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-lime">Ready to hire?</p>
            <h2 className="display-xl mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4rem)]">
              Post your first job free.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">
              See the applications come in before you decide on a paid plan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/post-job"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-white"
            >
              Post a free job <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
