import { advanta } from "@/lib/content/advanta";
import { cx } from "@/lib/cx";

type Sample = (typeof advanta.freeSamples)[number];

/**
 * One Advanta365 document as its title page: the product line, the format,
 * the phase it belongs to, and the title, set like a real cover sheet.
 * Decorative: every title is also listed in text wherever covers appear.
 */
export function DocCover({ doc, className, style }: { doc: Sample; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={cx(
        "@container flex aspect-[17/22] w-full flex-col overflow-hidden bg-white p-[9%] text-ink shadow-[0_1px_2px_rgb(23_24_28/0.08),0_20px_40px_-24px_rgb(23_24_28/0.4)] ring-1 ring-ink/10",
        className,
      )}
      style={style}
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-ink/15 pb-[5%]">
        <span className="text-[clamp(0.4375rem,5cqw,0.625rem)] font-semibold uppercase tracking-[0.18em]">
          {advanta.name}
        </span>
        <span className="text-[clamp(0.4375rem,5cqw,0.625rem)] tracking-[0.08em] text-[#64656c] @max-[6rem]:hidden">{doc.format}</span>
      </div>
      <div className="mt-auto">
        <p className="text-[clamp(0.4375rem,5.2cqw,0.6875rem)] font-medium text-claret">{doc.phase}</p>
        <p className="serif mt-[5%] hyphens-auto text-[clamp(0.6875rem,11cqw,1.5rem)] leading-[1.12] tracking-[-0.01em]">{doc.title}</p>
      </div>
      <div className="mt-[14%] flex items-center justify-between gap-2 border-t border-ink/15 pt-[5%] text-[clamp(0.375rem,4.4cqw,0.5625rem)] text-[#64656c]">
        <span>{advanta.byline}</span>
        <span aria-hidden="true" className="h-px w-[18%] bg-claret" />
      </div>
    </div>
  );
}

/**
 * Three Advanta365 title pages, set side by side with a gentle stagger
 * (two below 480px, so each cover stays legible on a phone).
 * Purely decorative: the samples are listed in text wherever this appears.
 */
export default function DocStack({ className, picks = [0, 1, 2] }: { className?: string; picks?: number[] }) {
  const docs = picks.map((i) => advanta.freeSamples[i]);
  const offset = ["0%", "9%", "18%"];
  return (
    <div aria-hidden="true" className={cx("grid w-full select-none grid-cols-2 items-start gap-[5%] min-[480px]:grid-cols-3 min-[480px]:gap-[4%]", className)}>
      {docs.map((doc, i) => (
        <div key={doc.title} className={cx(i > 1 && "max-[479px]:hidden")} style={{ marginTop: offset[i % 3] }}>
          <div data-reveal="" style={{ "--d": 120 + i * 100 } as React.CSSProperties}>
            <DocCover doc={doc} />
          </div>
        </div>
      ))}
    </div>
  );
}
