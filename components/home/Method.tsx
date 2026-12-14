import { adkar } from "@/lib/content/approach";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";

/** The method: the five Prosci ADKAR stages as a typographic sequence on ink. */
export default function Method() {
  return (
    <section aria-labelledby="method-heading" className="tone-ink band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-5">
            <Kicker>{adkar.index}</Kicker>
            <Lines as="h2" id="method-heading" className="serif mt-8 text-h2" lines={[adkar.heading]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-6 min-[1100px]:col-start-7 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {adkar.intro}
            </p>
            <div className="mt-8" data-reveal="" style={{ "--d": 100 } as React.CSSProperties}>
              <Button href="/approach" variant="secondary">
                {adkar.cta}
              </Button>
            </div>
          </div>
        </div>

        <ol
          aria-label={adkar.stagesLabel}
          className="mt-16 grid border-t border-rule-strong min-[640px]:grid-cols-2 min-[1000px]:mt-24 min-[1000px]:grid-cols-5"
        >
          {adkar.stages.map((s, i) => (
            <li
              key={s.name}
              className="border-b border-rule py-8 min-[640px]:pr-8 min-[1000px]:border-b-0 min-[1000px]:border-r min-[1000px]:px-7 min-[1000px]:first:pl-0 min-[1000px]:last:border-r-0 min-[1000px]:last:pr-0"
              data-reveal=""
              style={{ "--d": i * 90 } as React.CSSProperties}
            >
              <p aria-hidden="true" className="serif text-[clamp(3rem,2.4rem+2vw,4.5rem)] leading-none text-accent">
                {s.key}
              </p>
              <h3 className="serif mt-6 text-h4 text-fg">
                <span className="sr-only">Stage {i + 1}: </span>
                {s.name}
              </h3>
              <p className="mt-3 text-small text-fg-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-small text-fg-3" data-reveal="">
          {adkar.note}
        </p>
      </div>
    </section>
  );
}
