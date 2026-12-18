import Link from "next/link";
import { Send } from "lucide-react";

const columns = [
  {
    title: "Find work",
    links: [
      { label: "All jobs", href: "/jobs" },
      { label: "Job alerts", href: "/#alerts" },
      { label: "CV maker", href: "/cv-maker" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Hire",
    links: [
      { label: "Post a job", href: "/post-job" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-page pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="display-xl text-[clamp(4rem,11vw,8.5rem)] text-lime">Yene Sira</p>
            <p className="mt-6 max-w-md text-lg leading-8 text-white/70">
              Verified jobs from employers across Ethiopia. New roles on the
              board and on our Telegram channel as soon as they’re posted.
            </p>
            <a
              href="https://t.me/YeneSiraJobs"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-lime px-5 py-3.5 text-sm font-semibold text-primary transition hover:bg-white"
            >
              <Send className="h-4 w-4" /> Get job alerts on Telegram
            </a>
          </div>

          <div className="flex gap-16">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-xs uppercase tracking-[.14em] text-white/45">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-[15px] font-medium text-white hover:text-lime">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Yene Sira · Made in Addis Ababa</p>
          <p>Every job is reviewed before it goes live.</p>
        </div>
      </div>
    </footer>
  );
}
