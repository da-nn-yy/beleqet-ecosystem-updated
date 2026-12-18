import { Suspense } from "react";
import Hero from "@/components/Hero";
import JobBoard from "@/components/JobBoard";
import { AlertsBand, EmployersBand, WhySection } from "@/components/HomeSections";
import { JobsListingSkeleton } from "@/components/Skeletons";
import { fetchCategories, fetchJobs } from "@/lib/api";
import { homePageMetadata } from "@/lib/seo/generate-metadata";

export const revalidate = 60;
export const metadata = homePageMetadata();

export default async function HomePage() {
  const [jobs, categories] = await Promise.all([fetchJobs(), fetchCategories()]);

  return (
    <>
      <Hero jobs={jobs} categoryCount={categories.length} />

      <section id="jobs" className="container-page scroll-mt-24 pb-24">
        <Suspense fallback={<JobsListingSkeleton />}>
          <JobBoard jobs={jobs} categories={categories.slice(0, 8)} />
        </Suspense>
      </section>

      <WhySection />
      <AlertsBand />
      <EmployersBand />
    </>
  );
}
