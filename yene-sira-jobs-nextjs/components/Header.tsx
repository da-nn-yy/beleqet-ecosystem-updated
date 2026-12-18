"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, Menu, X } from "lucide-react";
import HeaderAuth from "@/components/HeaderAuth";
import NotificationBell from "@/components/NotificationBell";
import { useAuth } from "@/components/AuthProvider";
import { cn } from "@/lib/utils";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-2.5" aria-label="Yene Sira home">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border-[1.5px] border-primary bg-lime text-primary">
        <BriefcaseBusiness className="h-4 w-4" />
      </span>
      <span
        className={cn(
          "font-display text-[22px] font-semibold tracking-[-0.03em]",
          dark ? "text-white" : "text-primary",
        )}
      >
        Yene Sira
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  const isEmployer = !!user && ["EMPLOYER", "ADMIN"].includes(user.role);
  const postHref = isEmployer ? "/employer" : "/post-job";

  const navItems = [
    { label: "Jobs", href: "/jobs" },
    { label: "Job alerts", href: "/#alerts" },
    { label: "CV maker", href: "/cv-maker" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ];

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-sand/85 backdrop-blur-xl transition-colors",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-[15px] transition-colors",
                  isActive(item.href) ? "text-brandGreen" : "text-primary hover:text-brandGreen",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <NotificationBell />
            <HeaderAuth />
            <Link href={postHref} className="btn-dark">
              {isEmployer ? "Dashboard" : "Post a job"} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
          <NotificationBell />
          <HeaderAuth />
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-primary"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-sand px-6 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "border-b border-border py-4 text-[15px]",
                  isActive(item.href) ? "text-brandGreen" : "text-primary",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href={postHref} className="btn-dark mt-5 w-full">
            {isEmployer ? "Dashboard" : "Post a job"} <ArrowRight className="h-4 w-4" />
          </Link>
          {!user && (
            <p className="mt-4 text-center text-sm text-muted">
              New here?{" "}
              <Link href="/register" className="font-semibold text-primary underline underline-offset-4">
                Create an account
              </Link>
            </p>
          )}
        </div>
      )}
    </header>
  );
}
