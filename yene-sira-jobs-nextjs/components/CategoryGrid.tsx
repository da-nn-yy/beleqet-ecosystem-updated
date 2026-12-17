import Link from "next/link";
import Image from "next/image";
import {
  Laptop,
  Megaphone,
  Landmark,
  HeartPulse,
  GraduationCap,
  Cog,
  Briefcase,
  MoreHorizontal,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/lib/api";
import { categoryImage, isSvg } from "@/lib/images";

const iconMap: Record<string, LucideIcon> = {
  laptop: Laptop,
  megaphone: Megaphone,
  landmark: Landmark,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  cog: Cog,
  briefcase: Briefcase,
  "more-horizontal": MoreHorizontal,
};

export default function CategoryGrid({
  categories,
}: {
  categories: Category[];
}) {
  if (!categories.length) return null;

  return (
    <section className="container-page py-20">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[.2em] text-brandGreen">
            Explore your field
          </p>
          <h2 className="text-sectionH2 tracking-tight text-primary">
            There’s a place for your talent.
          </h2>
          <p className="mt-2 text-sm text-muted">
            Start with an industry and discover where your experience can take
            you.
          </p>
        </div>
        <Link
          href="/jobs"
          className="hidden sm:inline-block text-sm font-semibold text-brandGreen hover:underline shrink-0"
        >
          View all categories →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon] ?? Briefcase;
          const img = categoryImage(cat.icon);
          return (
            <Link
              key={cat.id}
              href={`/jobs?category=${cat.id}`}
              className="group flex min-h-40 flex-col justify-between gap-4 rounded-[22px] border border-primary/10 bg-white p-3 text-left transition-all hover:-translate-y-1 hover:border-primary hover:bg-primary"
            >
              <div className="relative h-24 overflow-hidden rounded-2xl">
                <Image
                  src={img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 160px, 45vw"
                  unoptimized={isSvg(img)}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary shadow">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="px-1 pb-1">
                <span className="block text-sm font-extrabold text-primary group-hover:text-white">
                  {cat.label}
                </span>
                {cat.count ? (
                  <span className="mt-1 block text-[11px] text-muted group-hover:text-white/55">
                    {cat.count} jobs
                  </span>
                ) : (
                  <span className="mt-1 block text-[11px] text-muted group-hover:text-white/55">
                    View openings →
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
