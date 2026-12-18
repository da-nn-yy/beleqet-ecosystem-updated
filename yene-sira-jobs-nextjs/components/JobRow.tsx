import Link from "next/link";
import type { Job } from "@/lib/api";
import CompanyLogo from "@/components/CompanyLogo";
import SaveJobButton from "@/components/SaveJobButton";
import { cn } from "@/lib/utils";

/** "Oct 5" from an ISO date, or the relative label when there's no date. */
export function shortDate(job: Job): string {
  if (!job.createdAt) return job.postedAgo;
  const d = new Date(job.createdAt);
  if (Number.isNaN(d.getTime())) return job.postedAgo;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/**
 * One job as a full-width row: logo, title, company · location, chips and date.
 * Featured jobs get a lime tint and a badge.
 */
export default function JobRow({ job }: { job: Job }) {
  const meta = [job.company, job.location].filter(Boolean).join(" · ");
  const chips = [job.type, ...(job.tags ?? [])].filter(Boolean).slice(0, 5);

  return (
    <article
      className={cn(
        "group relative flex gap-4 rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(20,20,15,.06)] sm:gap-5",
        job.featured
          ? "border-brandGreen/70 bg-limeTint"
          : "border-border bg-white hover:border-primary/25",
      )}
    >
      <CompanyLogo company={job.company} logoUrl={job.companyLogo} size={52} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-primary">
            <Link href={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
              {job.title}
            </Link>
          </h3>
          {job.featured && (
            <span className="rounded-md bg-brandGreen px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-lime">
              Featured
            </span>
          )}
        </div>
        <p className="mt-1 truncate text-sm text-muted">{meta}</p>
        {chips.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {chips.map((chip, i) => (
              <span
                key={`${chip}-${i}`}
                className={cn(
                  "chip",
                  i === 0 && "border-brandGreen/60 text-brandGreen",
                )}
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 flex shrink-0 flex-col items-end justify-between gap-2">
        <span className="text-xs text-muted">{shortDate(job)}</span>
        <SaveJobButton jobId={job.id} />
      </div>
    </article>
  );
}
