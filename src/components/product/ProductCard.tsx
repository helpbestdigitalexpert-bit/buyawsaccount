import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice, productImageSrc } from "@/lib/format";
import { getLowestPrice, getHighestPrice } from "@/lib/products";
import { ArrowRightIcon, ClockIcon, LayersIcon } from "@/components/ui/icons";

export function ProductCard({ product }: { product: Product }) {
  const low = getLowestPrice(product);
  const high = getHighestPrice(product);
  const priceLabel =
    product.variants.length > 1 && low !== high
      ? `From ${formatPrice(low)}`
      : formatPrice(low);

  return (
    <Link
      href={`/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_0_0_1px_var(--color-border-strong),0_20px_40px_-20px_rgba(45,212,191,0.25)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary">
        <Image
          src={productImageSrc(product.imageFile)}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="text-xs font-semibold tracking-wide text-accent uppercase">
          {product.provider}
        </span>
        <h3 className="font-display text-base font-semibold text-text">{product.title}</h3>
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-text-faint">
          {product.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-faint">
          <span className="inline-flex items-center gap-1">
            <LayersIcon className="h-3.5 w-3.5" />
            {product.variants.length} variant{product.variants.length === 1 ? "" : "s"}
          </span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" />
            {product.deliveryTime}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between border-t border-border pt-3">
          <span className="font-display text-lg font-bold text-text">{priceLabel}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-accent transition-colors duration-200 group-hover:border-accent group-hover:bg-accent-soft">
            View Product
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
