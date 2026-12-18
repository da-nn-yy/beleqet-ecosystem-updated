import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { fetchCategories, fetchJob, fetchJobs } from "@/lib/api";
import JobActions from "@/components/JobActions";
import JobRow from "@/components/JobRow";
import JobCard from "@/components/JobCard";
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

  const [all, categories] = await Promise.all([fetchJobs(), fetchCategories()]);
  const sameCategory = all.filter((j) => j.category === job.category && j.id !== job.id);
  const related = (sameCategory.length ? sameCategory : all.filter((j) => j.id !== job.id)).slice(0, 3);
  const categoryLabel = categories.find((c) => c.id === job.category)?.label;

  const posted = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : job.postedAgo;

  const facts = [
    ["Location", job.location],
    ["Job type", job.type],
    ["Category", categoryLabel],
    ["Posted", posted],
  ].filter(([, v]) => Boolean(v)) as [string, string][];

  return (
    <>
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

      <div className="container-page pb-24 pt-12 lg:pt-16">
        <Link
          href="/jobs"
          className="inline-flex items-center gap-1.5 text-sm text-primary/80 hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All jobs
        </Link>
        <h1 className="display-xl mt-5 text-[clamp(2.4rem,5.4vw,4.2rem)] text-primary">
          {job.title}
        </h1>
        <div className="mt-7">
          <JobRow job={job} />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_340px]">
          <article>
            <div className="whitespace-pre-line text-[16px] leading-8 text-primary/85">
              {job.description || "The employer hasn’t added a description yet."}
            </div>

            {job.tags && job.tags.length > 0 && (
              <section className="mt-10">
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-primary">Skills</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm text-primary">
                      {tag}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-10">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-primary">How to apply</h2>
              <p className="mt-3 text-[16px] leading-8 text-primary/85">
                Use the apply button to send your CV and a short note. You can
                follow your application from My Applications.
              </p>
            </section>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <JobActions jobId={job.id} />

            <div className="card p-6">
              <p className="eyebrow">About the company</p>
              <p className="mt-3 font-display text-2xl font-semibold text-primary">{job.company}</p>
              <Link
                href={`/jobs?q=${encodeURIComponent(job.company)}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4 hover:text-brandGreen"
              >
                More jobs from {job.company} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {facts.length > 0 && (
              <dl className="card divide-y divide-border px-6 py-2">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium text-primary">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-stone py-20">
          <div className="container-page">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-primary">More jobs</h2>
              <Link href="/jobs" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-brandGreen">
                See all jobs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <JobCard key={r.id} job={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
