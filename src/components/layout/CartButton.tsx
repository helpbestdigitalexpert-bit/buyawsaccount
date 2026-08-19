"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { CartIcon } from "@/components/ui/icons";

export function CartButton() {
  const { itemCount, openCart } = useCart();
  const [pulsing, setPulsing] = useState(false);

  // Brief scale-pulse whenever the cart count changes, so adding/removing an
  // item gives visible feedback without a distracting animation.
  useEffect(() => {
    if (itemCount === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot timed feedback (a timer), cannot be derived during render
    setPulsing(true);
    const timer = window.setTimeout(() => setPulsing(false), 320);
    return () => window.clearTimeout(timer);
  }, [itemCount]);

  return (
    <button
      type="button"
      onClick={openCart}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-muted transition-all duration-200 hover:border-border-strong hover:bg-surface hover:text-text active:scale-95"
      aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} item${itemCount === 1 ? "" : "s"}` : ""}`}
    >
      <CartIcon className="h-5 w-5" />
      {itemCount > 0 && (
        <span
          className={`absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-[#04120e] transition-transform duration-200 motion-reduce:transition-none ${
            pulsing ? "scale-125" : "scale-100"
          }`}
          aria-hidden="true"
        >
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </button>
  );
}
