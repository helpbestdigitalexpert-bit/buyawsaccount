"use client";

import { useMemo, useState } from "react";
import { getAllVariantEntries, getProviderList } from "@/lib/products";
import { VariantCard } from "@/components/home/VariantCard";

export function VariantMarketplace() {
  const allEntries = useMemo(() => getAllVariantEntries(), []);
  const providers = useMemo(() => getProviderList(), []);
  const [activeProvider, setActiveProvider] = useState<string | null>(null);

  const visibleEntries = activeProvider
    ? allEntries.filter((e) => e.product.provider === activeProvider)
    : allEntries;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter by provider"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeProvider === null}
          onClick={() => setActiveProvider(null)}
          className={`flex-shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
            activeProvider === null
              ? "border-accent bg-accent-soft text-accent"
              : "border-border text-text-muted hover:border-border-strong hover:text-text"
          }`}
        >
          All Providers
          <span className="ml-1.5 text-xs text-text-faint">{allEntries.length}</span>
        </button>
        {providers.map((provider) => {
          const count = allEntries.filter((e) => e.product.provider === provider).length;
          const isActive = activeProvider === provider;
          return (
            <button
              key={provider}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveProvider(provider)}
              className={`flex-shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                isActive
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border text-text-muted hover:border-border-strong hover:text-text"
              }`}
            >
              {provider}
              <span className="ml-1.5 text-xs text-text-faint">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleEntries.map((entry) => (
          <VariantCard key={`${entry.product.slug}__${entry.variant.id}`} entry={entry} />
        ))}
      </div>
    </div>
  );
}
