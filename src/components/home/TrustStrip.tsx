import { Container } from "@/components/ui/Container";
import { CheckIcon, ClockIcon, RefreshIcon, ShieldIcon, TruckIcon } from "@/components/ui/icons";

/**
 * Sourced verbatim from the "Our Guarantee" table in refund-policy.md —
 * these are the site's actual stated guarantees, not invented trust badges.
 */
const GUARANTEES = [
  { icon: ShieldIcon, label: "100% Login Guarantee" },
  { icon: RefreshIcon, label: "30-Day Refund Policy" },
  { icon: ClockIcon, label: "24/7 Real Support" },
  { icon: CheckIcon, label: "Free Replacement (72h)" },
  { icon: TruckIcon, label: "Secure Delivery" },
];

export function TrustStrip() {
  return (
    <div className="border-y border-border bg-bg-secondary/60">
      <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 py-6 sm:justify-between">
        {GUARANTEES.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-sm text-text-muted">
            <Icon className="h-4 w-4 flex-shrink-0 text-accent" />
            <span>{label}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}
