import { getRelatedProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";

export function RelatedProducts({ slug }: { slug: string }) {
  const related = getRelatedProducts(slug, 3);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-products-heading">
      <h2 id="related-products-heading" className="font-display text-2xl font-bold text-text">
        Related Cloud Accounts
      </h2>
      <div className="mt-6">
        <ProductGrid products={related} />
      </div>
    </section>
  );
}
