"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import type { Job, Category } from "@/lib/api";
import JobCard from "@/components/JobCard";
import { cn } from "@/lib/utils";

const jobTypes = ["Full Time", "Part Time", "Remote", "Hybrid", "Contract"];
type Sort = "newest" | "oldest" | "title";

export default function JobsListing({
  initialJobs,
  categories,
}: {
  initialJobs: Job[];
  categories: Category[];
}) {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [location, setLocation] = useState(searchParams.get("loc") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [type, setType] = useState<string>("");
  const [sort, setSort] = useState<Sort>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const loc = location.toLowerCase();
    const list = initialJobs.filter((job) => {
      const matchesQuery =
        !q || job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q);
      const matchesLocation = !loc || job.location.toLowerCase().includes(loc);
      const matchesCategory = !category || job.category === category;
      const matchesType = !type || job.type === type;
      return matchesQuery && matchesLocation && matchesCategory && matchesType;
    });
    const time = (j: Job) => (j.createdAt ? new Date(j.createdAt).getTime() : 0);
    return [...list].sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : sort === "oldest"
          ? time(a) - time(b)
          : time(b) - time(a),
    );
  }, [initialJobs, query, location, category, type, sort]);

  const categoryLabel = categories.find((c) => c.id === category)?.label;
  const activeFilterCount = [category, type].filter(Boolean).length;
  const hasFilters = Boolean(query || location || category || type);

  function clearAll() {
    setQuery("");
    setLocation("");
    setCategory("");
    setType("");
  }

  return (
    <div className="pb-20">
      {/* Page header */}
      <section className="hero-grid relative overflow-hidden border-b border-primary/10 bg-cream">
        <div className="container-page relative py-12 lg:py-16">
          <p className="eyebrow">Find jobs</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-black leading-[.95] tracking-[-.05em] text-primary">
            Search verified jobs from trusted employers.
          </h1>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 grid max-w-4xl gap-2 rounded-[22px] border border-primary/10 bg-white p-2.5 shadow-[0_20px_70px_rgba(4,22,3,.10)] sm:grid-cols-[1fr_1fr_auto]"
          >
            <label className="flex items-center gap-3 rounded-2xl px-3 py-3">
              <Search className="h-5 w-5 shrink-0 text-brandGreen" />
              <span className="sr-only">Job title, keyword or company</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Job title, keyword or company"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border-t border-border px-3 py-3 sm:border-l sm:border-t-0">
              <MapPin className="h-5 w-5 shrink-0 text-brandGreen" />
              <span className="sr-only">Location</span>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Addis Ababa or remote"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brandGreen"
            >
              <Search className="h-4 w-4" /> Search
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            <TypeChip active={type === ""} onClick={() => setType("")}>
              All types
            </TypeChip>
            {jobTypes.map((t) => (
              <TypeChip key={t} active={type === t} onClick={() => setType(type === t ? "" : t)}>
                {t}
              </TypeChip>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside
          className={cn(
            "lg:sticky lg:top-24 lg:block lg:self-start",
            filtersOpen ? "block" : "hidden",
          )}
        >
          <div className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary">
                <SlidersHorizontal className="h-4 w-4" /> Category
              </h2>
              {category && (
                <button
                  onClick={() => setCategory("")}
                  className="text-xs font-semibold text-brandGreen hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="max-h-[420px] space-y-1 overflow-y-auto pr-1">
              <FilterButton active={category === ""} onClick={() => setCategory("")}>
                All categories
              </FilterButton>
              {categories.map((cat) => (
                <FilterButton
                  key={cat.id}
                  active={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                >
                  <span className="flex w-full items-center justify-between">
                    <span>{cat.label}</span>
                    {cat.count ? <span className="text-xs opacity-70">{cat.count}</span> : null}
                  </span>
                </FilterButton>
              ))}
            </div>
          </div>
        </aside>

        <div>
          {/* Results toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">
              <span className="font-bold text-primary">{filtered.length}</span>{" "}
              job{filtered.length === 1 ? "" : "s"} found
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
                {activeFilterCount > 0 && (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-lime text-[11px] font-black">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <label className="flex items-center gap-2 text-sm text-muted">
                <span className="hidden sm:inline">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="title">Title A–Z</option>
                </select>
              </label>
            </div>
          </div>

          {hasFilters && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {query && <FilterChip label={`“${query}”`} onClear={() => setQuery("")} />}
              {location && <FilterChip label={location} onClear={() => setLocation("")} />}
              {category && (
                <FilterChip label={categoryLabel ?? category} onClear={() => setCategory("")} />
              )}
              {type && <FilterChip label={type} onClear={() => setType("")} />}
              <button
                onClick={clearAll}
                className="ml-1 text-xs font-semibold text-brandGreen hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="card flex flex-col items-center px-6 py-16 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sand text-brandGreen">
                <SearchX className="h-6 w-6" />
              </span>
              <p className="mt-4 text-lg font-black text-primary">No jobs match your search</p>
              <p className="mt-1 max-w-sm text-sm text-muted">
                Try a broader keyword, a different location, or clear your filters.
              </p>
              {hasFilters && (
                <button
                  onClick={clearAll}
                  className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brandGreen"
                >
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} variant="light" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TypeChip({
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
        "rounded-full border px-4 py-2 text-xs font-bold transition",
        active
          ? "border-primary bg-primary text-white"
          : "border-primary/10 bg-white text-primary hover:border-primary/40",
      )}
    >
      {children}
    </button>
  );
}

function FilterButton({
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
        "block w-full rounded-xl px-3 py-2 text-left text-sm transition-colors",
        active ? "bg-primary font-semibold text-white" : "text-ink/75 hover:bg-sand",
      )}
    >
      {children}
    </button>
  );
}

function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime py-1.5 pl-3 pr-2 text-xs font-bold text-primary">
      {label}
      <button onClick={onClear} aria-label={`Remove ${label} filter`} className="rounded-full hover:bg-primary/10">
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  );
}
