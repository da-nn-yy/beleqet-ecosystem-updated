"use client";

import { usePathname } from "next/navigation";

/** Routes that render full-screen without the site header, footer and chat. */
const BARE_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/auth/reset-password",
  "/auth/verify-email",
];

export function isBareRoute(pathname: string | null): boolean {
  return BARE_ROUTES.some((r) => pathname === r || pathname?.startsWith(`${r}/`));
}

/** Renders its children (header, footer, chat) everywhere except auth pages. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isBareRoute(pathname)) return null;
  return <>{children}</>;
}
