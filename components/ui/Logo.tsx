import { cx } from "@/lib/cx";

/**
 * The Echofive wordmark: "Echofive" set in Source Serif 4, with "Solutions"
 * as a small tracked sans word after a hairline. `compact` drops the second
 * word (narrow screens, tight spots). Colours follow the surrounding tone.
 */
export default function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cx("inline-flex items-center", className)}>
      <span className="serif text-[1.5rem] leading-none tracking-[-0.012em] text-fg">Echofive</span>
      {!compact && " "}
      {!compact && (
        <span className="ml-3 border-l border-rule-strong pl-3 text-[0.6875rem] font-medium uppercase leading-none tracking-[0.2em] text-fg-2">
          Solutions
        </span>
      )}
    </span>
  );
}
