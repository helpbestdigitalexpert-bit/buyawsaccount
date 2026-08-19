"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { VariantEntry } from "@/types/product";
import { useCart } from "@/lib/cart-context";
import { formatPrice, productImageSrc } from "@/lib/format";
import { CheckIcon, LayersIcon } from "@/components/ui/icons";

export function VariantCard({ entry }: { entry: VariantEntry }) {
  const { product, variant, isLowestPrice } = entry;
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleBuyNow() {
    addItem({
      productSlug: product.slug,
      productTitle: product.title,
      variantId: variant.id,
      variantName: variant.name,
      unitPrice: variant.price,
      image: product.imageFile,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_0_0_1px_var(--color-border-strong),0_20px_40px_-20px_rgba(45,212,191,0.25)]">
      <Link href={`/${product.slug}`} className="block">
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg-secondary p-3">
          <Image
            src={productImageSrc(product.imageFile)}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {isLowestPrice && (
            <span className="absolute top-2 left-2 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#04120e] uppercase">
              Lowest Price
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-[11px] font-semibold tracking-wide text-accent uppercase">
          {product.provider}
        </span>

        <Link href={`/${product.slug}`} className="block">
          <h3 className="font-display text-sm leading-snug font-semibold text-text hover:text-accent">
            {product.title}
          </h3>
        </Link>
        <p className="mt-0.5 text-base leading-snug font-semibold text-gold">{variant.name}</p>

        {product.features.length > 0 && (
          <ul className="mt-1 flex flex-col gap-1">
            {product.features.slice(0, 2).map((feature) => (
              <li key={feature} className="flex items-start gap-1.5 text-[11px] text-text-faint">
                <CheckIcon className="mt-0.5 h-3 w-3 flex-shrink-0 text-accent" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div>
            <span className="font-display text-xl font-bold text-text">
              {formatPrice(variant.price)}
            </span>
            <span className="ml-1 text-[10px] text-text-faint">/account</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] text-text-faint">
            <LayersIcon className="h-3 w-3" />
            {product.variants.length}
          </span>
        </div>

        <button
          type="button"
          onClick={handleBuyNow}
          className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-full bg-accent py-2.5 text-xs font-semibold text-[#04120e] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-10px_rgba(45,212,191,0.6)]"
        >
          {justAdded ? (
            <>
              <CheckIcon className="h-3.5 w-3.5" /> Added
            </>
          ) : (
            "Buy Now"
          )}
        </button>
      </div>
    </div>
  );
}
