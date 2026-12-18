import Image from "next/image";
import { isSvg } from "@/lib/images";
import { cn } from "@/lib/utils";

const palette = [
  "#0E6B4A", // green
  "#2B4CFF", // blue
  "#14140F", // ink
  "#E2552E", // orange-red
  "#7C4DDB", // purple
  "#B5651D", // amber
  "#C2185B", // raspberry
  "#127C8A", // teal
];

function initials(name: string): string {
  const words = name.replace(/[^\p{L}\p{N}\s&]/gu, "").split(/\s+/).filter((w) => w && w !== "&");
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function colorFor(name: string): string {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return palette[hash % palette.length];
}

/**
 * The company's uploaded logo, or a coloured square with its initials.
 */
export default function CompanyLogo({
  company,
  logoUrl,
  size = 44,
  className = "",
}: {
  company: string;
  logoUrl?: string | null;
  size?: number;
  className?: string;
}) {
  if (logoUrl) {
    return (
      <Image
        src={logoUrl}
        alt={`${company} logo`}
        width={size}
        height={size}
        unoptimized={isSvg(logoUrl)}
        className={cn("shrink-0 rounded-xl object-cover", className)}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={`${company} logo`}
      style={{ width: size, height: size, backgroundColor: colorFor(company), fontSize: size * 0.32 }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl font-display font-bold text-white",
        className,
      )}
    >
      {initials(company)}
    </span>
  );
}
