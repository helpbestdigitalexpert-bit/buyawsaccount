"use client";

import { useState } from "react";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import type { FaqItem } from "@/types/content";

export interface FaqCategory {
  key: string;
  label: string;
  items: FaqItem[];
}

export function FAQCategoryBrowser({ categories }: { categories: FaqCategory[] }) {
  const [activeKey, setActiveKey] = useState(categories[0]?.key ?? "");
  const active = categories.find((c) => c.key === activeKey) ?? categories[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {categories.map((cat) => {
          const isActive = cat.key === active?.key;
          return (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(cat.key)}
              className={`flex-shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                isActive
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border text-text-muted hover:border-border-strong hover:text-text"
              }`}
            >
              {cat.label}
              <span className="ml-1.5 text-xs text-text-faint">{cat.items.length}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-6">
        {active && <FAQAccordion key={active.key} items={active.items} defaultOpenIndex={0} />}
      </div>
    </div>
  );
}
