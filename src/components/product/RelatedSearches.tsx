export function RelatedSearches({ terms }: { terms: string[] }) {
  if (terms.length === 0) return null;

  return (
    <section aria-label="Related searches" className="mt-12 border-t border-border pt-6">
      <h2 className="text-xs font-semibold tracking-wide text-text-faint uppercase">
        Related Searches
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {terms.map((term) => (
          <li
            key={term}
            className="rounded-full border border-border px-3 py-1 text-xs text-text-faint"
          >
            {term}
          </li>
        ))}
      </ul>
    </section>
  );
}
