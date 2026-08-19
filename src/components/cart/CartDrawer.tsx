"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { buildTelegramOrderUrl, formatPrice, productImageSrc } from "@/lib/format";
import { CloseIcon, MinusIcon, PlusIcon, TelegramIcon, TrashIcon } from "@/components/ui/icons";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart, total } = useCart();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    if (isOpen) document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const telegramUrl = buildTelegramOrderUrl(
    items.map((i) => ({
      productTitle: i.productTitle,
      variantName: i.variantName,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
    })),
    total,
  );

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={closeCart}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <aside
        aria-label="Shopping cart"
        className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col border-l border-border bg-bg-secondary shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-bold text-text">
            Your Cart {items.length > 0 && `(${items.length})`}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-text-faint transition-colors hover:bg-surface hover:text-text"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-text-muted">Your cart is empty.</p>
            <Link
              href="/cloud-accounts"
              onClick={closeCart}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#04120e] transition-transform hover:scale-105"
            >
              Browse Cloud Accounts
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3 border-b border-border py-4 last:border-none">
                  <div className="relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-bg">
                    <Image
                      src={productImageSrc(item.image)}
                      alt={item.productTitle}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text">{item.productTitle}</p>
                    <p className="truncate text-xs text-text-faint">{item.variantName}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-border">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center text-text-muted hover:text-text"
                          aria-label={`Decrease quantity of ${item.productTitle}`}
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm text-text" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center text-text-muted hover:text-text"
                          aria-label={`Increase quantity of ${item.productTitle}`}
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-accent">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Remove ${item.productTitle} from cart`}
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-text-faint transition-colors hover:text-danger"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-5 py-5">
              <div className="flex items-center justify-between text-base">
                <span className="text-text-muted">Cart Total</span>
                <span className="font-display text-xl font-bold text-text">{formatPrice(total)}</span>
              </div>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-semibold text-[#04120e] transition-transform hover:scale-[1.02]"
              >
                <TelegramIcon className="h-4 w-4" />
                Order via Telegram
              </a>
              <button
                type="button"
                onClick={clearCart}
                className="mt-2 w-full rounded-full border border-border py-2.5 text-xs font-medium text-text-faint transition-colors hover:border-danger/50 hover:text-danger"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
