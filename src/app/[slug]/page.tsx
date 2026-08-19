import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug, getLowestPrice } from "@/lib/products";
import { SITE_CONFIG } from "@/lib/site-config";
import { productImageSrc } from "@/lib/format";
import { ProductDetail } from "@/components/product/ProductDetail";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const url = `${SITE_CONFIG.url}/${product.slug}`;
  const image = productImageSrc(product.imageFile);

  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `/${product.slug}` },
    openGraph: {
      type: "website",
      url,
      title: product.seo.title,
      description: product.seo.description,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description: product.seo.description,
      images: [image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.shortDescription,
    image: `${SITE_CONFIG.url}${productImageSrc(product.imageFile)}`,
    brand: { "@type": "Brand", name: product.provider },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: SITE_CONFIG.currency,
      lowPrice: getLowestPrice(product),
      highPrice: Math.max(...product.variants.map((v) => v.price)),
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
      url: `${SITE_CONFIG.url}/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetail product={product} />
    </>
  );
}
