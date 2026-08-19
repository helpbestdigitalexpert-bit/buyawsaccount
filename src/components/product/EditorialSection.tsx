import { createElement } from "react";
import type { ContentSection } from "@/types/content";
import { iconForSectionTitle } from "@/lib/section-icon";
import { slugify } from "@/lib/slugify";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function EditorialSection({ section }: { section: ContentSection }) {
  // Rendered via createElement (not JSX `<Icon />`) — the icon is picked
  // dynamically from a lookup, not defined inline, but a capitalized JSX
  // tag assigned from a render-time call reads as a new component to the
  // static-components lint rule.
  const icon = createElement(iconForSectionTitle(section.title), { className: "h-5 w-5" });
  const id = slugify(section.title);

  return (
    <RevealOnScroll>
      <section
        id={id}
        aria-labelledby={`${id}-heading`}
        className="scroll-mt-24 rounded-2xl border border-border bg-surface/60 p-6 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
            {icon}
          </span>
          <h2 id={`${id}-heading`} className="font-display text-xl font-bold text-text sm:text-2xl">
            {section.title}
          </h2>
        </div>
        <div className="mt-5 max-w-[75ch]">
          <MarkdownContent markdown={section.body} />
        </div>
      </section>
    </RevealOnScroll>
  );
}
