import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ArrowRightIcon, TelegramIcon } from "@/components/ui/icons";

/**
 * Highlights specific commercial keywords in the hero headline with the
 * site's teal accent or a controlled amber/gold accent, instead of one flat
 * white string. Matching is by known phrase (word-boundary safe) so any part
 * of the headline that doesn't match a known phrase silently falls back to
 * the warm off-white base — this can never throw or drop text if the
 * sourced headline copy changes.
 */
const HERO_HIGHLIGHTS: { phrase: string; tone: "cyan" | "gold" | "emphasis" }[] = [
  { phrase: "Verified Cloud Accounts", tone: "cyan" },
  { phrase: "Credits", tone: "gold" },
  { phrase: "AI", tone: "cyan" },
  { phrase: "Bedrock", tone: "gold" },
  { phrase: "High vCPUs", tone: "emphasis" },
];

function renderHeadline(headline: string) {
  const pattern = new RegExp(
    `\\b(${HERO_HIGHLIGHTS.map((h) => h.phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
    "g",
  );
  const toneByPhrase = new Map(HERO_HIGHLIGHTS.map((h) => [h.phrase, h.tone]));

  return headline.split(pattern).map((part, index) => {
    const tone = toneByPhrase.get(part);
    if (!tone) {
      return <Fragment key={index}>{part}</Fragment>;
    }
    const toneClass =
      tone === "cyan"
        ? "text-accent-cyan"
        : tone === "gold"
          ? "text-gold"
          : "text-warm-white [text-shadow:0_0_20px_rgba(34,211,238,0.25)]";
    return (
      <span key={index} className={toneClass}>
        {part}
      </span>
    );
  });
}

export function Hero({
  headline,
  intro,
  guideHref,
}: {
  headline: string;
  intro: string;
  guideHref?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Subtle atmosphere: technical grid + slow-drifting glow orbs. Disabled under prefers-reduced-motion via .orb-drift rules. */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        className="orb-drift pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="orb-drift-slow pointer-events-none absolute -top-10 right-1/4 h-80 w-80 rounded-full bg-accent-cyan/15 blur-[110px]"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="text-center lg:text-left">
            <Badge tone="accent">Verified Cloud Account Marketplace</Badge>
            <h1 className="animate-hero-headline mt-5 font-display text-4xl font-bold text-balance text-warm-white sm:text-5xl">
              {renderHeadline(headline)}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-text-muted lg:mx-0">
              {intro}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/cloud-accounts"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-[#04120e] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(45,212,191,0.6)]"
              >
                Browse Cloud Accounts
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-3.5 text-base font-semibold text-text transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface"
              >
                <TelegramIcon className="h-4 w-4" />
                Chat on Telegram
              </a>
            </div>
            {guideHref && (
              <Link
                href={guideHref}
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-text-faint transition-colors hover:text-accent"
              >
                Read the full AWS spotlight guide
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="glow-accent relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface">
              <Image
                src="/hero-aws-cloud.png"
                alt="Verified AWS cloud infrastructure — high performance, scalable, secure, and cost-effective account delivery"
                fill
                priority
                sizes="(min-width: 1024px) 500px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
