/**
 * Static title / description templates used by the per-page metadata factories.
 * Keeping them here (rather than inline) makes copy changes trivial.
 */

export const TITLES = {
  HOME: "Yene Sira | Find Your Next Opportunity Faster",
  JOBS: "Find Jobs | Yene Sira",
  JOB_DETAIL: (title: string, company: string): string =>
    `${title} at ${company} | Yene Sira`,
  ABOUT: "About Yene Sira | Ethiopia\u2019s Career Marketplace",
  PRICING: "Pricing | Yene Sira",
  CONTACT: "Contact Yene Sira | Get Support",
  LOGIN: "Sign In | Yene Sira",
  REGISTER: "Create Account | Yene Sira",
  FORGOT_PASSWORD: "Reset Password | Yene Sira",
  PROFILE: "My Profile | Yene Sira",
  POST_JOB: "Post a Job | Yene Sira",
  EMPLOYER: "Employer Dashboard | Yene Sira",
  CV_MAKER: "CV Maker | Yene Sira",
  APPLICATIONS: "My Applications | Yene Sira",
  ADMIN: "Admin Dashboard | Yene Sira",
  RESET_PASSWORD: "Set New Password | Yene Sira",
  VERIFY_EMAIL: "Verify Email | Yene Sira",
  NOT_FOUND: "Page Not Found | Yene Sira",
} as const;

export const DESCRIPTIONS = {
  HOME:
    "Search verified jobs from trusted employers across Ethiopia. Discover thousands of job opportunities, get instant alerts on Telegram, and apply faster with Yene Sira.",
  JOBS:
    "Browse thousands of verified job listings across Ethiopia. Filter by category, type, and location to find your next career opportunity on Yene Sira.",
  JOB_DETAIL: (title: string, company: string, location: string): string =>
    `Apply for ${title} at ${company} in ${location}. View job requirements, responsibilities, and how to apply on Yene Sira.`,
  ABOUT:
    "Yene Sira connects ambitious Ethiopian talent with credible employers through one focused career marketplace — making discovery, application, and hiring simpler for everyone.",
  PRICING:
    "Simple, transparent pricing for Ethiopian employers. Post jobs and reach thousands of qualified candidates on Yene Sira.",
  CONTACT:
    "Get in touch with the Yene Sira team. Questions about accounts, listings, hiring plans, or partnerships — we are here to help.",
  LOGIN:
    "Sign in to your Yene Sira account to manage applications, saved jobs, and your profile.",
  REGISTER:
    "Create your Yene Sira account in less than a minute. Start applying for verified jobs across Ethiopia.",
  FORGOT_PASSWORD:
    "Reset your Yene Sira account password. Enter your email and we will send a secure reset link.",
  PROFILE:
    "Manage your Yene Sira profile, skills, and career preferences. Keep your information up to date for recruiters.",
  POST_JOB:
    "Post a job listing on Yene Sira and reach thousands of qualified candidates across Ethiopia. Simple, transparent pricing.",
  EMPLOYER:
    "Employer dashboard for managing job listings, reviewing applications, and connecting with candidates on Yene Sira.",
  CV_MAKER:
    "Build a professional CV with Yene Sira's free CV maker. Choose from templates and export or share your resume.",
  APPLICATIONS:
    "Track your job applications and saved jobs on Yene Sira. Monitor application status and manage your opportunities.",
  ADMIN:
    "Yene Sira admin panel for managing users, contacts, notifications, disputes, and platform compliance.",
  RESET_PASSWORD:
    "Choose a new password for your Yene Sira account. Use at least eight characters for better security.",
  VERIFY_EMAIL:
    "Verify your email address to activate your Yene Sira account and start applying for jobs.",
  NOT_FOUND:
    "The page you are looking for does not exist or has been moved. Browse jobs or return to the Yene Sira homepage.",
} as const;
