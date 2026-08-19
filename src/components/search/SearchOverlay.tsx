"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";
import { formatPrice, productImageSrc } from "@/lib/format";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";

interface SearchOverlayProps {
  onClose: () => void;
}

/**
 * Mounted by the header only while search is open, so each open is a fresh
 * instance — no need to reset query state on close via an effect.
 */
export function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((product) => {
      const haystack = [
        product.title,
        product.provider,
        product.category,
        ...product.variants.map((v) => v.name),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    }).slice(0, 8);
  }, [query]);

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <div className="relative mx-auto mt-24 w-full max-w-2xl px-4">
        <div className="rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <SearchIcon className="h-5 w-5 flex-shrink-0 text-text-faint" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cloud accounts, providers, or variants…"
              aria-label="Search products"
              className="w-full bg-transparent text-base text-text placeholder:text-text-faint focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-text-faint transition-colors hover:bg-surface hover:text-text"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {query.trim() && (
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-text-faint">
                  No products match “{query}”. Try “AWS”, “Azure”, or a provider name.
                </p>
              ) : (
                <ul>
                  {results.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/${product.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-surface-hover"
                      >
                        <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-bg-secondary">
                          <Image
                            src={productImageSrc(product.imageFile)}
                            alt={product.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-text">{product.title}</p>
                          <p className="truncate text-xs text-text-faint">{product.provider}</p>
                        </div>
                        <span className="flex-shrink-0 text-sm font-semibold text-accent">
                          {formatPrice(Math.min(...product.variants.map((v) => v.price)))}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
