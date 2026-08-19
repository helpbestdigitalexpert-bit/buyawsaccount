export interface ProductVariant {
  /** Stable id, unique within the product. Used as cart line-item key. */
  id: string;
  /** Display name of the variant, verbatim from the source content. */
  name: string;
  /** Price in USD. */
  price: number;
  /** Optional short metadata shown under the variant name (e.g. delivery notes). */
  note?: string;
}

export interface Product {
  id: string;
  /** Canonical short title, e.g. "Buy AWS Account". Used for nav, cards, breadcrumbs, H1. */
  title: string;
  /** URL slug, e.g. "buy-aws-account". */
  slug: string;
  /** Provider / brand label, e.g. "AWS". */
  provider: string;
  /** Marketplace category — all current products are cloud provider accounts. */
  category: string;
  /** Filename inside /public/products/ (kept verbatim, may contain spaces/punctuation). */
  imageFile: string;
  /** One or two sentence summary used on product cards and as a fallback meta description. */
  shortDescription: string;
  /** Longer marketing sub-headline sourced from the content's own H1, shown on the detail page. */
  headline: string;
  /** Filename (no extension) of the markdown body under src/content/products/. */
  contentSlug: string;
  /** Account variants, in source order. */
  variants: ProductVariant[];
  /** Real, content-sourced delivery-time estimate (never invented). */
  deliveryTime: string;
  /** Short feature bullets sourced directly from the content, shown on the detail page. */
  features: string[];
  /** SEO metadata. */
  seo: {
    title: string;
    description: string;
  };
  /** Related search phrases sourced from the content, rendered as a small tag list (not prose). */
  relatedSearches: string[];
}

/** A single product+variant pair, flattened for the all-variants marketplace grid. */
export interface VariantEntry {
  product: Product;
  variant: ProductVariant;
  /** True when this is the cheapest variant for its product — a computed fact, not a marketing claim. */
  isLowestPrice: boolean;
}
