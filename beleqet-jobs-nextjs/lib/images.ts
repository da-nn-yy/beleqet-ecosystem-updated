/**
 * Every picture used on the public pages, in one place.
 *
 * The files under /public/mock are placeholders. To use the real pictures,
 * upload them (e.g. through the CDN upload pipeline) and replace the paths
 * below with the returned URLs — no component needs to change.
 */
export const siteImages = {
  authSide: {
    src: "/mock/auth-side.svg",
    alt: "Professionals collaborating in a modern office",
  },
  heroTeam: {
    src: "/mock/hero-team.svg",
    alt: "A team of young Ethiopian professionals at work",
  },
  aboutTeam: {
    src: "/mock/about-team.svg",
    alt: "The Yene Sira team",
  },
  aboutOffice: {
    src: "/mock/about-office.svg",
    alt: "Employers reviewing candidates",
  },
  aboutCommunity: {
    src: "/mock/about-community.svg",
    alt: "Job seekers at a career event",
  },
  whyChoose: {
    src: "/mock/why-choose.svg",
    alt: "A candidate preparing for an interview",
  },
} as const;

/** Category cover images, keyed by the category's icon name. */
export const categoryImages: Record<string, string> = {
  laptop: "/mock/category-laptop.svg",
  megaphone: "/mock/category-megaphone.svg",
  landmark: "/mock/category-landmark.svg",
  "heart-pulse": "/mock/category-heart-pulse.svg",
  "graduation-cap": "/mock/category-graduation-cap.svg",
  cog: "/mock/category-cog.svg",
  briefcase: "/mock/category-briefcase.svg",
  "more-horizontal": "/mock/category-more-horizontal.svg",
};

export function categoryImage(icon: string): string {
  return categoryImages[icon] ?? categoryImages.briefcase;
}

/** Placeholder company logos, used when a company has not uploaded one. */
export const mockLogos = Array.from(
  { length: 8 },
  (_, i) => `/mock/logo-${i + 1}.svg`,
);

/** The company's own logo when it has one, otherwise a stable placeholder. */
export function companyLogo(company: string, logoUrl?: string | null): string {
  if (logoUrl) return logoUrl;
  let hash = 0;
  for (const ch of company) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return mockLogos[hash % mockLogos.length];
}

/** next/image does not optimise SVGs, so skip optimisation for them. */
export function isSvg(src: string): boolean {
  return /\.svg($|\?)/i.test(src);
}
