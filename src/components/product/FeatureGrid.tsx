import { CheckIcon } from "@/components/ui/icons";

export function FeatureGrid({ features }: { features: string[] }) {
  if (features.length === 0) return null;

  return (
    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {features.map((feature) => (
        <li
          key={feature}
          className="flex items-start gap-2.5 rounded-lg border border-border bg-surface px-3.5 py-3 text-sm text-text-muted transition-colors hover:border-border-strong"
        >
          <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}
