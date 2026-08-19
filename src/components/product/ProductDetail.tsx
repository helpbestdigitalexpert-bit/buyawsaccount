import Image from "next/image";
import type { Product } from "@/types/product";
import { productImageSrc } from "@/lib/format";
import { getEditorialSections, getProductFaqs } from "@/lib/content-sections";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TelegramAssistCard } from "@/components/product/TelegramAssistCard";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { SectionNav } from "@/components/product/SectionNav";
import { EditorialSection } from "@/components/product/EditorialSection";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { RelatedSearches } from "@/components/product/RelatedSearches";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";
import { ClockIcon, QuestionIcon, ShieldIcon } from "@/components/ui/icons";

/**
 * Single reusable template driving every product route. Product-specific
 * data comes entirely from `product` (src/lib/products.ts) plus its parsed
 * markdown sections/FAQs (src/lib/content-sections.ts) — nothing here is
 * hardcoded per provider.
 */
export function ProductDetail({ product }: { product: Product }) {
  const editorialSections = getEditorialSections(product.contentSlug);
  const faqs = getProductFaqs(product.contentSlug);

  return (
    <>
      <Container className="py-8 sm:py-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Cloud Accounts", href: "/cloud-accounts" },
            { label: product.title },
          ]}
        />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-10">
          {/* LEFT: image + Telegram assistance (normal flow) */}
          <div className="flex flex-col gap-5">
            <div className="glow-accent overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={productImageSrc(product.imageFile)}
                  alt={product.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-contain p-4 transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>
            <TelegramAssistCard />
          </div>

          {/* RIGHT: sticky purchase panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{product.provider}</Badge>
              <Badge>{product.category}</Badge>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-text-muted">
              {product.shortDescription}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-text-faint">
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="h-4 w-4 text-accent" />
                Delivery: {product.deliveryTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldIcon className="h-4 w-4 text-accent" />
                30-Day Refund Policy
              </span>
            </div>

            <div className="mt-6">
              <PurchasePanel product={product} />
            </div>

            {product.features.length > 0 && (
              <div className="mt-8 border-t border-border pt-6">
                <h2 className="text-sm font-semibold tracking-wide text-text uppercase">
                  What&apos;s Included
                </h2>
                <div className="mt-3">
                  <FeatureGrid features={product.features} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Editorial guide content — chunked into distinct visual sections rather than one wall of text. */}
        {editorialSections.length > 0 && (
          <div className="mt-16 border-t border-border pt-10">
            <RevealOnScroll>
              <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
                {product.headline}
              </h2>
            </RevealOnScroll>

            <div className="mt-6">
              <SectionNav titles={editorialSections.map((s) => s.title)} />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5">
              {editorialSections.map((section) => (
                <EditorialSection key={section.title} section={section} />
              ))}
            </div>

            {faqs.length > 0 && (
              <RevealOnScroll className="mt-5">
                <section
                  id="faq"
                  aria-labelledby="product-faq-heading"
                  className="scroll-mt-24 rounded-2xl border border-border bg-surface/60 p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <QuestionIcon className="h-5 w-5" />
                    </span>
                    <h2 id="product-faq-heading" className="font-display text-xl font-bold text-text sm:text-2xl">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <div className="mt-5">
                    <FAQAccordion items={faqs} />
                  </div>
                </section>
              </RevealOnScroll>
            )}

            <RelatedSearches terms={product.relatedSearches} />
          </div>
        )}
      </Container>

      <TelegramCtaBand />

      <Container className="py-16">
        <RelatedProducts slug={product.slug} />
      </Container>
    </>
  );
}
