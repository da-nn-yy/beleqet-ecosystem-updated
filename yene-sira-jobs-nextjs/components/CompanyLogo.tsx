import Image from "next/image";
import { companyLogo, isSvg } from "@/lib/images";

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
  const src = companyLogo(company, logoUrl);
  return (
    <Image
      src={src}
      alt={`${company} logo`}
      width={size}
      height={size}
      unoptimized={isSvg(src)}
      className={`shrink-0 rounded-xl object-cover ${className}`}
    />
  );
}
