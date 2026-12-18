import { Suspense } from "react";
import JobBoard from "@/components/JobBoard";
import { JobsListingSkeleton } from "@/components/Skeletons";
import { fetchCategories, fetchJobs } from "@/lib/api";
import { jobsPageMetadata } from "@/lib/seo/generate-metadata";

export const revalidate = 60;
export const metadata = jobsPageMetadata();

export default async function JobsPage() {
  const [jobs, categories] = await Promise.all([fetchJobs(), fetchCategories()]);

  return (
    <div className="container-page pb-24 pt-14 lg:pt-20">
      <p className="eyebrow">All jobs</p>
      <h1 className="display-xl mt-4 text-[clamp(2.6rem,6vw,4.6rem)] text-primary">
        Find your next role.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
        Search verified openings from employers across Ethiopia, or filter by
        category, type and location.
      </p>
      <div className="mt-10">
        <Suspense fallback={<JobsListingSkeleton />}>
          <JobBoard jobs={jobs} categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
