import { slugify } from "@/lib/slugify";

/** Non-sticky in-page jump nav for long editorial content (rule: only the purchase panel is sticky). */
export function SectionNav({ titles }: { titles: string[] }) {
  if (titles.length === 0) return null;

  return (
    <nav aria-label="Guide sections" className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {titles.map((title) => (
          <li key={title}>
            <a
              href={`#${slugify(title)}`}
              className="section-nav-link inline-block whitespace-nowrap rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-text-faint transition-colors hover:border-border-strong hover:text-text"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
