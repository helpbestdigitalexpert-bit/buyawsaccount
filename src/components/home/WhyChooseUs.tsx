import type { SubSection } from "@/lib/content-sections";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Container } from "@/components/ui/Container";

export function WhyChooseUs({ heading, items }: { heading: string; items: SubSection[] }) {
  if (items.length === 0) return null;

  return (
    <Container className="py-16 sm:py-20">
      <RevealOnScroll>
        <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">{heading}</h2>
      </RevealOnScroll>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <RevealOnScroll key={item.title} delay={index * 60}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft font-display text-sm font-bold text-accent">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-text">
                {item.title}
              </h3>
              <div className="mt-2">
                <MarkdownContent markdown={item.body} compact />
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Container>
  );
}
