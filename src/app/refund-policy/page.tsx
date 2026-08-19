import type { Metadata } from "next";
import { getRefundPolicyMarkdown } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";
import generatedMeta from "@/content/generated-meta.json";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "BuyAwcAccount.com's refund policy: 100% login guarantee, 30-day money-back guarantee, and free replacement within 72 hours.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  const markdown = getRefundPolicyMarkdown();
  const headline = generatedMeta["refund-policy"].headline;

  return (
    <>
      <Container className="py-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Refund Policy" }]} />

        <article className="mx-auto mt-6 max-w-3xl">
          <h1 className="font-display text-3xl font-bold text-text sm:text-4xl">{headline}</h1>
          <div className="mt-8">
            <MarkdownContent markdown={markdown} />
          </div>
        </article>
      </Container>

      <TelegramCtaBand />
    </>
  );
}
