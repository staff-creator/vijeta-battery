import Image from "next/image";
import Link from "next/link";

type Props = {
  light?: boolean;
  compact?: boolean;
  className?: string;
};

/** The VIJETA brand mark (winged horse over the slanted VIJETA wordmark). `light` = white version for dark backgrounds. */
export function Logo({ light = false, compact = false, className = "" }: Props) {
  return (
    <Link href="/" aria-label="VIJETA Batteries, home" className={`inline-flex items-center ${className}`}>
      <Image
        src={light ? "/brand/vijeta-logo-2026-white.png" : "/brand/vijeta-logo-2026.png"}
        alt="VIJETA"
        width={960}
        height={473}
        priority
        className={`w-auto ${compact ? "h-[3.25rem] xl:h-[4.5rem]" : "h-16"}`}
      />
    </Link>
  );
}
