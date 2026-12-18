/**
 * Every picture used on the public pages, in one place.
 *
 * The files under /public/mock are placeholders. To use the real pictures,
 * upload them (e.g. through the CDN upload pipeline) and replace the paths
 * below with the returned URLs — no component needs to change.
 *
 * Company logos come from the API (company.logoUrl / job.companyLogo); when a
 * company has none, CompanyLogo shows its initials instead.
 */
export const siteImages = {
  authSide: {
    src: "/mock/auth-side.svg",
    alt: "Professionals collaborating in a modern office",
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
} as const;

/** next/image does not optimise SVGs, so skip optimisation for them. */
export function isSvg(src: string): boolean {
  return /\.svg($|\?)/i.test(src);
}
