import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Job } from "@/lib/api";
import CompanyLogo from "@/components/CompanyLogo";
import SaveJobButton from "@/components/SaveJobButton";
import { shortDate } from "@/components/JobRow";
import { cn } from "@/lib/utils";

/**
 * One job as a card for grid layouts: logo and save button on top, then title,
 * company, location, chips, and the posted date with a "View" hint at the bottom.
 * The whole card is clickable; the save button stays above the link overlay.
 */
export default function JobCard({ job }: { job: Job }) {
  const chips = [job.type, ...(job.tags ?? [])].filter(Boolean).slice(0, 4);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(20,20,15,.08)]",
        job.featured
          ? "border-brandGreen/70 bg-limeTint"
          : "border-border bg-white hover:border-primary/25",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <CompanyLogo company={job.company} logoUrl={job.companyLogo} size={48} />
        <div className="relative z-10 flex items-center gap-2">
          {job.featured && (
            <span className="rounded-md bg-brandGreen px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-lime">
              Featured
            </span>
          )}
          <SaveJobButton jobId={job.id} />
        </div>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-primary">
        <Link href={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {job.title}
        </Link>
      </h3>
      <p className="mt-1 truncate text-sm font-medium text-ink/80">{job.company}</p>
      {job.location && (
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">{job.location}</span>
        </p>
      )}

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {chips.map((chip, i) => (
            <span
              key={`${chip}-${i}`}
              className={cn("chip", i === 0 && "border-brandGreen/60 text-brandGreen")}
            >
              {chip}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-5">
        <div
          className={cn(
            "flex items-center justify-between border-t pt-4 text-xs text-muted",
            job.featured ? "border-brandGreen/20" : "border-border",
          )}
        >
          <span>Posted {shortDate(job)}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary transition-colors group-hover:text-brandGreen">
            View job <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
