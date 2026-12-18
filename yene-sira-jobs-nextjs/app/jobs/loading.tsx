import { JobsListingSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div className="container-page pb-24 pt-14 lg:pt-20">
      <div className="h-3 w-20 rounded bg-stone" />
      <div className="mt-5 h-16 w-1/2 rounded bg-stone animate-pulse" />
      <div className="mt-12">
        <JobsListingSkeleton />
      </div>
    </div>
  );
}
