import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { aboutPageMetadata } from "@/lib/seo/generate-metadata";
import { OrganizationSchema } from "@/lib/seo/schemas";
import { isSvg, siteImages } from "@/lib/images";
import { fetchCategories, fetchJobs } from "@/lib/api";

export const revalidate = 300;
export const metadata = aboutPageMetadata();

const values = [
  {
    title: "Trust before traffic",
    text: "A useful marketplace starts with credible employers, clear listings and accountable processes.",
  },
  {
    title: "Built for local reality",
    text: "Yene Sira is designed around Ethiopia’s talent, employers, mobile habits and growing digital economy.",
  },
  {
    title: "Opportunity with dignity",
    text: "Candidates deserve clarity and respect. Employers deserve useful tools and serious applicants.",
  },
];

const offer = [
  { title: "Job board", text: "Search, filter and save roles from employers across Ethiopia." },
  { title: "Profiles & CV maker", text: "Build your profile and CV once and reuse them for every application." },
  { title: "Application tracking", text: "See where each application stands from one dashboard." },
  { title: "Telegram alerts", text: "New roles land on your phone the day they’re posted." },
];

export default async function AboutPage() {
  const [jobs, categories] = await Promise.all([fetchJobs(), fetchCategories()]);
  const companies = new Set(jobs.map((j) => j.company)).size;
  const stats = [
    { value: jobs.length, label: "Open roles right now" },
    { value: companies, label: companies === 1 ? "Company hiring" : "Companies hiring" },
    { value: categories.length, label: "Job categories" },
  ].filter((s) => s.value > 0);

  return (
    <>
      <OrganizationSchema />

      {/* Intro */}
      <section className="container-page pb-16 pt-16 lg:pb-20 lg:pt-24">
        <p className="eyebrow">About Yene Sira</p>
        <h1 className="display-xl mt-5 max-w-4xl text-[clamp(2.7rem,6vw,5.2rem)] text-primary">
          Ethiopian talent deserves better access.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
          Yene Sira connects ambitious people with credible employers through one
          focused career marketplace, making discovery, applying and hiring
          simpler for everyone.
        </p>
      </section>

      {/* Images */}
      <section className="container-page grid gap-4 pb-20 md:grid-cols-3 lg:pb-28">
        <AboutImage
          image={siteImages.aboutTeam}
          sizes="(min-width: 768px) 66vw, 100vw"
          className="aspect-[16/9] md:col-span-2 md:row-span-2 md:aspect-auto"
        />
        <AboutImage
          image={siteImages.aboutOffice}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="aspect-square"
        />
        <AboutImage
          image={siteImages.aboutCommunity}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="aspect-square"
        />
      </section>

      {/* Why we exist */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Why we exist</p>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)] text-primary">
              The distance between talent and opportunity should be shorter.
            </h2>
          </div>
          <div className="space-y-5 text-[17px] leading-8 text-muted lg:pt-10">
            <p>
              Too many qualified people lose time on scattered listings, unclear
              requirements and unreliable hiring channels. Employers face the
              other side of the same problem: reaching candidates who fit the role.
            </p>
            <p>
              Yene Sira brings job discovery, candidate profiles, CV tools,
              applications, job posting and alerts into one place. The goal is
              practical: less friction, and the right people finding each other.
            </p>
          </div>
        </div>

        {stats.length > 0 && (
          <div className="container-page mt-20">
            <dl className="grid gap-6 border-t border-border pt-10 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="display-xl text-[clamp(2.6rem,5vw,4rem)] text-primary">{s.value}</dd>
                  <dt className="mt-2 text-sm text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {/* What we offer */}
      <section className="container-page py-24 lg:py-32">
        <p className="eyebrow">What you get</p>
        <h2 className="display-xl mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.6rem)] text-primary">
          Everything for your job search, in one place.
        </h2>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offer.map((o) => (
            <div key={o.title} className="card p-6">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-brandGreen" />
              <h3 className="mt-6 text-lg font-semibold text-primary">{o.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-stone py-24 lg:py-32">
        <div className="container-page">
          <p className="eyebrow">What guides us</p>
          <h2 className="display-xl mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)] text-primary">
            A marketplace people can rely on.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="border-t border-primary/15 pt-6">
                <p className="font-mono text-xs text-muted">0{i + 1}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em] text-primary">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-lime py-24 lg:py-28">
        <div className="container-page flex flex-col items-center text-center">
          <h2 className="display-xl max-w-3xl text-[clamp(2.4rem,5.4vw,4.2rem)] text-primary">
            Make your next move.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-primary/75">
            Browse open roles, or create a free account to build your profile and CV.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/jobs" className="btn-dark px-6 py-3.5">
              Browse jobs <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/register" className="btn-outline px-6 py-3.5">
              Create an account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutImage({
  image,
  sizes,
  className,
}: {
  image: { src: string; alt: string };
  sizes: string;
  className: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border bg-stone ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        unoptimized={isSvg(image.src)}
        className="object-cover"
      />
    </div>
  );
}
