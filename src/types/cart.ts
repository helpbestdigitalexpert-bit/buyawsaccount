export interface CartItem {
  /** `${productSlug}__${variantId}` — stable composite key, prevents duplicate rows. */
  key: string;
  productSlug: string;
  productTitle: string;
  variantId: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
  image: string;
}
