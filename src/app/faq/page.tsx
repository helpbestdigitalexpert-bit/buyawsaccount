import type { Metadata } from "next";
import { getAllProducts } from "@/lib/products";
import { getProductFaqs } from "@/lib/content-sections";
import { REFUND_FAQS } from "@/lib/refund-faqs";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { FAQCategoryBrowser, type FaqCategory } from "@/components/faq/FAQCategoryBrowser";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about ordering, delivery, variants, and refunds for verified cloud accounts from BuyAwcAccount.com.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const products = getAllProducts();

  const categories: FaqCategory[] = [
    { key: "refunds", label: "Refunds & Orders", items: REFUND_FAQS },
    ...products.map((product) => ({
      key: product.slug,
      label: product.provider,
      items: getProductFaqs(product.contentSlug),
    })),
  ].filter((c) => c.items.length > 0);

  const totalQuestions = categories.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <>
      <Container className="py-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />

        <div className="mt-6 max-w-2xl">
          <Badge tone="accent">Support Center</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            {totalQuestions} real answers pulled straight from our order, delivery and refund
            policies — pick a provider or browse refunds &amp; orders below.
          </p>
        </div>

        <div className="mt-10">
          <FAQCategoryBrowser categories={categories} />
        </div>
      </Container>

      <TelegramCtaBand />
    </>
  );
}
