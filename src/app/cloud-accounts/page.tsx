import type { Metadata } from "next";
import { getAllProducts } from "@/lib/products";
import { SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductGrid } from "@/components/product/ProductGrid";
import { TelegramCtaBand } from "@/components/home/TelegramCtaBand";

export const metadata: Metadata = {
  title: "Cloud Accounts",
  description:
    "Browse every verified cloud account available on BuyAwcAccount.com — AWS, Google Cloud, Azure, DigitalOcean, Oracle Cloud, Linode, OVHcloud, UpCloud, Kamatera, Amazon SES, and AWS Marketplace.",
  alternates: { canonical: "/cloud-accounts" },
};

export default function CloudAccountsPage() {
  const products = getAllProducts();

  return (
    <>
      <Container className="py-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cloud Accounts" }]} />

        <div className="mt-6 max-w-2xl">
          <h1 className="font-display text-3xl font-bold text-text sm:text-4xl">Cloud Accounts</h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            {SITE_CONFIG.description}
          </p>
        </div>

        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </Container>

      <TelegramCtaBand />
    </>
  );
}
