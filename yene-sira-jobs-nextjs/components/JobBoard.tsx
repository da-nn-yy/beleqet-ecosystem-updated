"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SearchX, X } from "lucide-react";
import type { Category, Job } from "@/lib/api";
import JobCard from "@/components/JobCard";
import { cn } from "@/lib/utils";

const jobTypes = ["Full Time", "Part Time", "Remote", "Hybrid", "Contract"];
type Sort = "newest" | "oldest" | "title";

/**
 * Searchable, filterable list of jobs: a search bar, category pills,
 * type / location / sort selects and the job rows.
 */
export default function JobBoard({
  jobs,
  categories,
}: {
  jobs: Job[];
  categories: Category[];
}) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [type, setType] = useState("");
  const [location, setLocation] = useState(params.get("loc") ?? "");
  const [sort, setSort] = useState<Sort>("newest");

  const locations = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.location).filter(Boolean))).sort(),
    [jobs],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = location.toLowerCase();
    const list = jobs.filter((job) => {
      const haystack = [job.title, job.company, ...(job.tags ?? [])].join(" ").toLowerCase();
      return (
        (!q || haystack.includes(q)) &&
        (!category || job.category === category) &&
        (!type || job.type === type) &&
        (!loc || job.location.toLowerCase().includes(loc))
      );
    });
    const time = (j: Job) => (j.createdAt ? new Date(j.createdAt).getTime() : 0);
    return [...list].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "oldest") return time(a) - time(b);
      // Newest first, featured jobs on top
      return Number(!!b.featured) - Number(!!a.featured) || time(b) - time(a);
    });
  }, [jobs, query, category, type, location, sort]);

  const hasFilters = Boolean(query || category || type || location);

  function clearAll() {
    setQuery("");
    setCategory("");
    setType("");
    setLocation("");
  }

  return (
    <div>
      <label className="flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-4 transition focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/5">
        <Search className="h-4 w-4 shrink-0 text-muted" />
        <span className="sr-only">Search jobs</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search jobs, companies or skills"
          className="w-full bg-transparent text-[15px] text-primary outline-none placeholder:text-muted/80 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search" className="text-muted hover:text-primary">
            <X className="h-4 w-4" />
          </button>
        )}
      </label>

      {categories.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Pill active={!category} onClick={() => setCategory("")}>
            All
          </Pill>
          {categories.map((c) => (
            <Pill key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
              {c.label}
            </Pill>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Select label="Type" value={type} onChange={setType} options={jobTypes} />
        <Select label="Location" value={location} onChange={setLocation} options={locations} />
        <Select
          label="Sort"
          value={sort}
          onChange={(v) => setSort((v || "newest") as Sort)}
          options={[
            { value: "newest", label: "Newest" },
            { value: "oldest", label: "Oldest" },
            { value: "title", label: "Title A–Z" },
          ]}
          withAny={false}
        />
        <div className="ml-auto flex items-center gap-3 text-sm text-muted" aria-live="polite">
          {hasFilters && (
            <button onClick={clearAll} className="font-medium text-brandGreen hover:underline">
              Clear filters
            </button>
          )}
          <span>
            {filtered.length} job{filtered.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed sm:col-span-2 lg:col-span-3 border-border bg-white px-6 py-16 text-center">
            <SearchX className="h-6 w-6 text-muted" />
            <p className="mt-3 font-display text-lg font-semibold text-primary">
              {jobs.length === 0 ? "No jobs posted yet" : "No jobs match your search"}
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted">
              {jobs.length === 0
                ? "New roles appear here as soon as employers post them."
                : "Try a broader keyword or clear your filters."}
            </p>
            {hasFilters && (
              <button onClick={clearAll} className="btn-dark mt-6">
                Clear filters
              </button>
            )}
          </div>
        ) : (
          filtered.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </div>
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition",
        active
          ? "border-primary bg-primary text-white"
          : "border-border bg-white text-primary hover:border-primary/40",
      )}
    >
      {children}
    </button>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  withAny = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: (string | { value: string; label: string })[];
  withAny?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-border bg-white py-2 pl-3 pr-8 text-sm text-primary outline-none transition hover:border-primary/30"
      >
        {withAny && <option value="">Any</option>}
        {options.map((o) =>
          typeof o === "string" ? (
            <option key={o} value={o}>
              {o}
            </option>
          ) : (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ),
        )}
      </select>
    </label>
  );
}
