import type { Availability } from "@/data/types";

const config: Record<Availability, { label: string; dot: string; text: string }> = {
  available: { label: "In stock", dot: "bg-emerald-500", text: "text-emerald-700" },
  unconfirmed: { label: "Check availability", dot: "bg-amber-500", text: "text-amber-700" },
  "out-of-stock": { label: "Out of stock", dot: "bg-accent", text: "text-accent-dark" },
};

export function AvailabilityBadge({ status }: { status: Availability }) {
  const c = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${c.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} aria-hidden />
      {c.label}
    </span>
  );
}
