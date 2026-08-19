import type { ContentSection } from "@/types/content";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { EditorialSection } from "@/components/product/EditorialSection";

export function DetailedInfoSection({
  heading,
  intro,
  sections,
}: {
  heading: string;
  intro?: string;
  sections: ContentSection[];
}) {
  if (sections.length === 0) return null;

  return (
    <div className="border-y border-border bg-bg-secondary/30">
      <Container className="py-16 sm:py-20">
        <RevealOnScroll>
          <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">{heading}</h2>
          {intro && <p className="mt-3 max-w-2xl text-text-muted">{intro}</p>}
        </RevealOnScroll>
        <div className="mt-8 grid grid-cols-1 gap-5">
          {sections.map((section) => (
            <EditorialSection key={section.title} section={section} />
          ))}
        </div>
      </Container>
    </div>
  );
}
