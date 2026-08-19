import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * The official BuyAwcAccount.com logo (public/logo.png). Rendered at a
 * fixed height with intrinsic width/height so Next.js can reserve layout
 * space and serve a crisp asset on high-DPI displays — do not swap this for
 * hand-drawn/CSS brand marks.
 */
export function Logo({
  className = "h-8",
  priority = false,
}: {
  className?: string;
  /** Only the above-the-fold header instance should preload; footer/mobile-menu instances should lazy-load. */
  priority?: boolean;
}) {
  return (
    <Link href="/" className="flex items-center" aria-label={`${SITE_CONFIG.name} home`}>
      <Image
        src="/logo.png"
        alt={SITE_CONFIG.name}
        width={2172}
        height={724}
        priority={priority}
        className={`w-auto ${className}`}
      />
    </Link>
  );
}
