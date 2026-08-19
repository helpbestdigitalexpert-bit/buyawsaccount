import type { SubSection } from "@/lib/content-sections";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Container } from "@/components/ui/Container";

export function HowItWorks({ heading, steps }: { heading: string; steps: SubSection[] }) {
  if (steps.length === 0) return null;

  return (
    <div className="border-y border-border bg-bg-secondary/40">
      <Container className="py-16 sm:py-20">
        <RevealOnScroll>
          <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">{heading}</h2>
        </RevealOnScroll>

        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <RevealOnScroll key={step.title} delay={index * 80}>
              <li className="relative h-full rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-3xl font-black text-accent/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-text">
                  {step.title}
                </h3>
                <div className="mt-2">
                  <MarkdownContent markdown={step.body} compact />
                </div>
                {index < steps.length - 1 && (
                  <span
                    className="absolute top-1/2 -right-3 hidden h-px w-6 bg-border-strong lg:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            </RevealOnScroll>
          ))}
        </ol>
      </Container>
    </div>
  );
}
