import { adkar } from "@/lib/content/approach";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

/** The method on ink: the five Prosci ADKAR stages as ruled rows, read in order. */
export default function Method() {
  const total = String(adkar.stages.length).padStart(2, "0");
  return (
    <section id="method" aria-labelledby="method-heading" className="tone-ink band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{adkar.index}</Kicker>
            <Lines as="h2" id="method-heading" className="serif mt-8 text-h2" lines={[adkar.heading]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {adkar.intro}
            </p>
          </div>
        </div>

        <ol aria-label={adkar.stagesLabel} className="mt-16 border-t border-rule-strong min-[900px]:mt-24">
          {adkar.stages.map((s, i) => (
            <li
              key={s.name}
              className="grid items-baseline gap-x-10 gap-y-3 border-b border-rule py-8 min-[900px]:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] min-[900px]:py-10"
              data-reveal=""
              style={{ "--d": i * 80 } as React.CSSProperties}
            >
              <p aria-hidden="true" className="text-small text-fg-3 tabular">
                {String(i + 1).padStart(2, "0")} / {total}
              </p>
              <h3 className="serif text-[clamp(2.25rem,1.7rem+2vw,3.75rem)] leading-none text-fg">
                <span className="text-accent">{s.name.charAt(0)}</span>
                {s.name.slice(1)}
              </h3>
              <p className="serif max-w-[30ch] text-h4 text-fg-2">{s.body}</p>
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
