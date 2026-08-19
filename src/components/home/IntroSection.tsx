import { getAllProducts, getTotalVariantCount } from "@/lib/products";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { LayersIcon, RefreshIcon, TelegramIcon } from "@/components/ui/icons";

/**
 * Editorial introduction directly under the hero, using the homepage
 * content's own second paragraph (not shortened) alongside a handful of
 * mechanically-computed facts — provider/variant counts come straight from
 * the product catalog, never hardcoded numbers.
 */
export function IntroSection({ paragraph }: { paragraph: string }) {
  const providerCount = getAllProducts().length;
  const variantCount = getTotalVariantCount();

  const stats = [
    { icon: LayersIcon, label: `${providerCount} Cloud Providers` },
    { icon: LayersIcon, label: `${variantCount} Account Variants` },
    { icon: RefreshIcon, label: "30-Day Refund Policy" },
    { icon: TelegramIcon, label: "24/7 Telegram Support" },
  ];

  return (
    <Container className="py-16 sm:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
        <RevealOnScroll>
          <div className="max-w-[70ch]">
            <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
              One Marketplace, Every Major Cloud Provider
            </h2>
            <div className="mt-5">
              <MarkdownContent markdown={paragraph} />
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-text">{label}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </Container>
  );
}
