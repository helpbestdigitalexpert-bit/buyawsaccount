import Link from "next/link";
import type { FaqItem } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { ArrowRightIcon } from "@/components/ui/icons";

export function FAQPreview({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <Container className="py-16 sm:py-20">
      <RevealOnScroll>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-cyan"
          >
            View all FAQs
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </RevealOnScroll>
      <div className="mx-auto mt-8 max-w-3xl">
        <FAQAccordion items={items} defaultOpenIndex={0} />
      </div>
    </Container>
  );
}
