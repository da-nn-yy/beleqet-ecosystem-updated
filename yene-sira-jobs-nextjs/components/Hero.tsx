import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Job } from "@/lib/api";
import CompanyLogo from "@/components/CompanyLogo";

const sampleSaved = [
  { title: "Senior Product Designer", company: "Kifiya", meta: "Addis Ababa · Hybrid" },
  { title: "Frontend Engineer", company: "Gebeya", meta: "Remote" },
  { title: "Marketing Lead", company: "Chapa", meta: "Addis Ababa" },
];

export default function Hero({
  jobs,
  categoryCount,
}: {
  jobs: Job[];
  categoryCount: number;
}) {
  const companies = new Set(jobs.map((j) => j.company)).size;
  const stats = [
    { value: jobs.length, label: "open roles" },
    { value: companies, label: companies === 1 ? "company hiring" : "companies hiring" },
    { value: categoryCount, label: "categories" },
  ].filter((s) => s.value > 0);

  // The decorative "saved jobs" card shows real jobs when there are some
  const saved =
    jobs.length >= 3
      ? jobs.slice(0, 3).map((j) => ({
          title: j.title,
          company: j.company,
          meta: [j.company, j.location].filter(Boolean).join(" · "),
        }))
      : sampleSaved.map((s) => ({ ...s, meta: `${s.company} · ${s.meta}` }));

  return (
    <section className="container-page grid items-center gap-14 pb-16 pt-16 lg:grid-cols-[1.35fr_1fr] lg:pb-24 lg:pt-24">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-sm text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-brandGreen" /> Ethiopia’s career marketplace
        </span>
        <h1 className="display-xl mt-7 text-[clamp(2.7rem,5.6vw,4.9rem)] text-primary">
          Good work starts
          <br />
          right here.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
          Verified roles from Ethiopian companies, startups and NGOs. Build your
          profile once, get alerts on Telegram and apply in a few clicks.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#jobs" className="btn-dark">
            Browse jobs <ArrowRight className="h-4 w-4" />
          </a>
          <Link href="/post-job" className="btn-outline">
            Post a job <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {stats.length > 0 && (
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-primary">{s.value}</dd>
                <span className="text-sm text-muted">{s.label}</span>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* Decorative preview of the saved-jobs feature */}
      <div aria-hidden className="relative mx-auto hidden w-full max-w-[380px] lg:block">
        <div className="rotate-[3deg] rounded-3xl border border-border bg-white p-5 shadow-[0_30px_80px_rgba(20,20,15,.10)]">
          <div className="flex items-baseline justify-between px-1">
            <p className="font-display text-xl font-semibold text-primary">Your saved jobs</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">3 saved</p>
          </div>
          <ul className="mt-4 space-y-2.5">
            {saved.map((s, i) => (
              <li key={s.title} className="flex items-center gap-3 rounded-2xl bg-sand p-3">
                <CompanyLogo company={s.company} size={40} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-primary">{s.title}</p>
                  <p className="truncate text-xs text-muted">{s.meta}</p>
                </div>
                <span
                  className={
                    i < 2
                      ? "inline-flex h-6 w-6 items-center justify-center rounded-full border border-primary bg-lime"
                      : "h-6 w-6 rounded-full border border-primary/40"
                  }
                >
                  {i < 2 && <Check className="h-3.5 w-3.5 text-primary" />}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 px-1 text-sm text-primary">Applied to 2 of 3</p>
          <div className="mx-1 mt-2 h-1.5 rounded-full bg-stone">
            <div className="h-full w-2/3 rounded-full bg-brandGreen" />
          </div>
        </div>
      </div>
    </section>
  );
}
