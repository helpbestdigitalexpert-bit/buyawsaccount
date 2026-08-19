"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/types/product";
import { buildTelegramProductUrl, formatPrice } from "@/lib/format";
import { CheckIcon, MinusIcon, PlusIcon, TelegramIcon } from "@/components/ui/icons";

export function PurchasePanel({ product }: { product: Product }) {
  const [selectedId, setSelectedId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const selectedVariant =
    product.variants.find((v) => v.id === selectedId) ?? product.variants[0];

  const telegramUrl = buildTelegramProductUrl(
    product.title,
    selectedVariant.name,
    selectedVariant.price,
    quantity,
  );

  function handleAddToCart() {
    addItem(
      {
        productSlug: product.slug,
        productTitle: product.title,
        variantId: selectedVariant.id,
        variantName: selectedVariant.name,
        unitPrice: selectedVariant.price,
        image: product.imageFile,
      },
      quantity,
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div>
      <fieldset>
        <legend className="text-sm font-semibold tracking-wide text-text uppercase">
          Select Variant
        </legend>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {product.variants.map((variant) => {
            const selected = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedId(variant.id)}
                aria-pressed={selected}
                className={`group relative flex items-center justify-between gap-2 overflow-hidden rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                  selected
                    ? "border-accent bg-accent-soft shadow-[0_0_0_1px_var(--color-accent)]"
                    : "border-border bg-surface hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-hover"
                }`}
              >
                <span className="flex items-center gap-2 text-sm text-text">
                  <span
                    className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      selected ? "border-accent bg-accent text-[#04120e]" : "border-border-strong"
                    }`}
                  >
                    {selected && <CheckIcon className="h-2.5 w-2.5" />}
                  </span>
                  {variant.name}
                </span>
                <span className="flex-shrink-0 text-sm font-semibold text-text">
                  {formatPrice(variant.price)}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
        <div>
          <p className="text-xs tracking-wide text-text-faint uppercase">Selected Price</p>
          <p
            key={selectedVariant.id}
            className="animate-fade-in font-display text-4xl font-bold text-text"
          >
            {formatPrice(selectedVariant.price)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs tracking-wide text-text-faint uppercase">Qty</span>
          <div className="flex items-center rounded-full border border-border-strong">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-10 w-10 items-center justify-center text-text-muted transition-colors hover:text-text disabled:opacity-30"
            >
              <MinusIcon className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-medium text-text" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              aria-label="Increase quantity"
              className="flex h-10 w-10 items-center justify-center text-text-muted transition-colors hover:text-text"
            >
              <PlusIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-base font-semibold text-[#04120e] shadow-[0_0_0_1px_rgba(45,212,191,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(45,212,191,0.6)]"
        >
          Order Now
          <TelegramIcon className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border-strong py-3.5 text-base font-semibold text-text transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-hover"
        >
          {justAdded ? (
            <>
              <CheckIcon className="h-4 w-4 text-accent" /> Added to Cart
            </>
          ) : (
            "Add to Cart"
          )}
        </button>
      </div>

      <p className="mt-4 text-xs text-text-faint">
        {product.deliveryTime} delivery · 30-day refund policy · 24/7 Telegram support
      </p>
    </div>
  );
}
