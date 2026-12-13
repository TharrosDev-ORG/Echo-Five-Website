import { services, type Service } from "@/lib/content/services";
import Kicker from "@/components/ui/Kicker";
import SpanTrack from "@/components/services/SpanTrack";

/**
 * One service: the number, title, and where it sits on the left (held in
 * place from 1200px), the description and what you get on the right.
 */
function ServiceSection({ s }: { s: Service }) {
  const titleId = `${s.slug}-title`;
  return (
    <section id={s.slug} aria-labelledby={titleId} className="border-t border-rule-strong">
      <div className="grid-12 gap-y-8 py-14 min-[900px]:py-20">
        <div className="col-span-12 min-[1200px]:col-span-5">
          <div className="min-[1200px]:sticky min-[1200px]:top-28">
            <p className="flex items-baseline gap-4 text-small text-fg-3">
              <span aria-hidden="true" className="serif text-[1.125rem] text-accent tabular">
                {s.n}
              </span>
              <span>{s.tag}</span>
            </p>
            <h2 id={titleId} className="serif mt-5 max-w-[16ch] text-h2" data-reveal="">
              {s.title}
            </h2>
            <SpanTrack slug={s.slug} className="mt-10 hidden max-w-[24rem] min-[1200px]:block" />
          </div>
        </div>

        <div className="col-span-12 min-[1200px]:col-span-6 min-[1200px]:col-start-7 min-[1200px]:pt-11">
          <p className="max-w-[38rem] text-lead text-fg-2" data-reveal="" style={{ "--d": 100 } as React.CSSProperties}>
            {s.body}
          </p>

          <SpanTrack slug={s.slug} className="mt-10 max-w-[24rem] min-[1200px]:hidden" />

          <h3 className="label mt-12 text-fg-3">{services.deliverablesLabel}</h3>
          <ul className="mt-4 border-t border-rule">
            {s.deliverables.map((d, i) => (
              <li
                key={d}
                className="flex items-baseline gap-4 border-b border-rule py-4"
                data-reveal=""
                style={{ "--d": 140 + i * 70 } as React.CSSProperties}
              >
                <span aria-hidden="true" className="h-px w-4 shrink-0 translate-y-[-0.3em] bg-accent" />
                <span className="serif text-h4 text-fg">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The six services in full, each its own section with an anchor id (its slug). */
export default function ServiceSequence() {
  return (
    <div className="tone-paper pb-[clamp(2rem,1rem+3vw,4rem)] pt-[clamp(4.5rem,2.75rem+6vw,9rem)]">
      <div className="wrap">
        <Kicker className="mb-10 min-[900px]:mb-14">{services.sequenceIndex}</Kicker>
        {services.items.map((s) => (
          <ServiceSection key={s.slug} s={s} />
        ))}
      </div>
    </div>
  );
}
