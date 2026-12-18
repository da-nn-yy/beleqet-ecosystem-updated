const block = "rounded bg-stone animate-pulse";

export function JobRowSkeleton() {
  return (
    <div className="flex gap-5 rounded-2xl border border-border bg-white p-5">
      <div className={`h-[52px] w-[52px] rounded-xl ${block}`} />
      <div className="flex-1 space-y-2.5">
        <div className={`h-4 w-1/3 ${block}`} />
        <div className={`h-3 w-1/4 ${block}`} />
        <div className="flex gap-1.5">
          <div className={`h-5 w-16 rounded-full ${block}`} />
          <div className={`h-5 w-14 rounded-full ${block}`} />
          <div className={`h-5 w-12 rounded-full ${block}`} />
        </div>
      </div>
      <div className={`h-3 w-10 ${block}`} />
    </div>
  );
}

export function JobCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-white p-5">
      <div className="flex justify-between">
        <div className={`h-12 w-12 rounded-xl ${block}`} />
        <div className={`h-8 w-8 rounded-full ${block}`} />
      </div>
      <div className={`mt-5 h-4 w-3/4 ${block}`} />
      <div className={`mt-2.5 h-3 w-1/2 ${block}`} />
      <div className={`mt-2 h-3 w-1/3 ${block}`} />
      <div className="mt-4 flex gap-1.5">
        <div className={`h-5 w-16 rounded-full ${block}`} />
        <div className={`h-5 w-14 rounded-full ${block}`} />
      </div>
      <div className="mt-5 flex justify-between border-t border-border pt-4">
        <div className={`h-3 w-20 ${block}`} />
        <div className={`h-3 w-14 ${block}`} />
      </div>
    </div>
  );
}

/** Search bar, pills and a grid of job cards; place inside a container. */
export function JobsListingSkeleton() {
  return (
    <div>
      <div className="h-[58px] rounded-2xl border border-border bg-white" />
      <div className="mt-4 flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={`h-9 w-24 rounded-full ${block}`} />
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <JobCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function JobDetailSkeleton() {
  return (
    <div className="container-page pb-24 pt-14">
      <div className={`h-4 w-20 ${block}`} />
      <div className={`mt-6 h-14 w-2/3 ${block}`} />
      <div className="mt-6">
        <JobRowSkeleton />
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"} ${block}`} />
          ))}
        </div>
        <div className="h-64 rounded-2xl border border-border bg-white" />
      </div>
    </div>
  );
}
