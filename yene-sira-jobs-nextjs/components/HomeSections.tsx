import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";

const reasons = [
  {
    title: "Every listing is checked",
    text: "Our team reviews each job and employer before it goes live, and takes down roles that are already filled.",
  },
  {
    title: "Built for Ethiopia",
    text: "Roles in Addis Ababa, across the country and remote, from local companies, startups and NGOs.",
  },
  {
    title: "Apply in a few clicks",
    text: "Build your profile and CV once, then apply to any job and track every application in one place.",
  },
];

export function WhySection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-page">
        <p className="eyebrow">Why Yene Sira</p>
        <h2 className="display-xl mt-4 text-[clamp(2.4rem,5vw,4rem)] text-primary">
          Fewer dead ends. Better jobs.
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r.title} className="border-t border-border pt-6">
              <p className="font-mono text-xs text-muted">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em] text-primary">{r.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AlertsBand() {
  return (
    <section id="alerts" className="bg-lime py-24 lg:py-28">
      <div className="container-page flex flex-col items-center text-center">
        <p className="eyebrow text-primary/70">Job alerts</p>
        <h2 className="display-xl mt-4 max-w-3xl text-[clamp(2.4rem,5.4vw,4.2rem)] text-primary">
          New jobs on your phone, the day they’re posted.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-8 text-primary/75">
          Join our Telegram channel and see fresh roles as they’re posted. No spam,
          leave any time.
        </p>
        <a
          href="https://t.me/YeneSiraJobs"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-lime transition hover:bg-brandGreen"
        >
          <Send className="h-4 w-4" /> Join on Telegram
        </a>
        <p className="mt-3 text-sm text-primary/60">Free. Mute or leave in one tap.</p>
      </div>
    </section>
  );
}

export function EmployersBand() {
  return (
    <section className="bg-primary py-24 text-white lg:py-28">
      <div className="container-page grid items-end gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow text-lime">For employers</p>
          <h2 className="display-xl mt-4 max-w-4xl text-[clamp(2.4rem,5vw,4rem)]">
            Hiring? Reach people who want to work with you.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">
            Post a job in a few minutes. It goes on the board, out to our
            Telegram channel and into Google’s job search.
          </p>
        </div>
        <Link
          href="/post-job"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-white"
        >
          Post a job <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
