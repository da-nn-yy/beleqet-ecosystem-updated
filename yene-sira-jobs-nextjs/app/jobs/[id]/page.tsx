import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,

  Briefcase,
  Clock,
  MapPin,
} from "lucide-react";
import { fetchJob, fetchJobs } from "@/lib/api";
import JobActions from "@/components/JobActions";
import CompanyLogo from "@/components/CompanyLogo";
import { jobDetailPageMetadata } from "@/lib/seo/generate-metadata";
import { JobPostingSchema, BreadcrumbSchema } from "@/lib/seo/schemas";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const job = await fetchJob(params.id);
  if (!job) {
    return jobDetailPageMetadata({
      id: params.id,
      title: "Job Not Found",
      company: "",
      location: "",
    });
  }
  return jobDetailPageMetadata(job);
}

export default async function JobDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const job = await fetchJob(params.id);
  if (!job) notFound();

  const all = await fetchJobs();
  const related = all
    .filter((j) => j.category === job.category && j.id !== job.id)
    .slice(0, 3);

  const facts = [
    job.location && { icon: MapPin, label: job.location },
    job.type && { icon: Briefcase, label: job.type },
    { icon: Clock, label: `Posted ${job.postedAgo.toLowerCase()}` },
  ].filter(Boolean) as { icon: typeof MapPin; label: string }[];

  return (
    <div className="pb-20">
      <JobPostingSchema
        job={{
          id: job.id,
          title: job.title,
          description: job.description ?? "",
          datePosted: job.createdAt ?? new Date().toISOString(),
          company: job.company,
          location: job.location,
          employmentType: job.type,
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Jobs", href: "/jobs" },
          { name: job.title, href: `/jobs/${job.id}` },
        ]}
      />

      {/* Header band */}
      <section className="hero-grid relative overflow-hidden border-b border-primary/10 bg-cream">
        <div className="container-page relative py-10 lg:py-14">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> All jobs
          </Link>

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            <CompanyLogo
              company={job.company}
              logoUrl={job.companyLogo}
              size={72}
              className="rounded-[20px] shadow-sm"
            />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-bold text-brandGreen">
                {job.company}
              </p>
              <h1 className="mt-1 text-[clamp(1.8rem,4vw,3rem)] font-black leading-[1.02] tracking-[-.04em] text-primary">
                {job.title}
              </h1>
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {facts.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary"
              >
                <Icon className="h-3.5 w-3.5 text-brandGreen" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-page mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
        <article className="card p-7 sm:p-9">
          <h2 className="text-lg font-black text-primary">About the role</h2>
          <div className="mt-4 whitespace-pre-line text-[15px] leading-7 text-ink/80">
            {job.description || "The employer hasn’t added a description yet."}
          </div>

          {job.tags && job.tags.length > 0 && (
            <div className="mt-8 border-t border-primary/10 pt-6">
              <h3 className="text-sm font-extrabold text-primary">Skills</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sand px-3.5 py-1.5 text-xs font-semibold text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <JobActions jobId={job.id} />

          <div className="card p-6">
            <div className="flex items-center gap-3">
              <CompanyLogo company={job.company} logoUrl={job.companyLogo} size={44} />
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-primary">{job.company}</p>
                <p className="text-xs text-muted">Hiring now</p>
              </div>
            </div>
            <Link
              href={`/jobs?q=${encodeURIComponent(job.company)}`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brandGreen hover:underline"
            >
              More jobs from {job.company} <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {related.length > 0 && (
            <div className="card p-6">
              <h3 className="mb-3 text-sm font-extrabold text-primary">Similar jobs</h3>
              <div className="space-y-1">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/jobs/${r.id}`}
                    className="-mx-2 flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-sand"
                  >
                    <CompanyLogo
                      company={r.company}
                      logoUrl={r.companyLogo}
                      size={36}
                      className="rounded-lg"
                    />
                    <div className="min-w-0">
                      <p className="line-clamp-1 text-sm font-semibold text-primary">{r.title}</p>
                      <p className="mt-0.5 truncate text-xs text-muted">
                        {r.company} · {r.location}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
