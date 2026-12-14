import { advanta } from "@/lib/content/advanta";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

const samplePhases = new Set(advanta.freeSamples.map((s) => s.phase));

/** The eleven phases in rollout order, as a ruled, numbered list. */
export default function Phases() {
  return (
    <section aria-labelledby="advanta-phases-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{advanta.page.phasesIndex}</Kicker>
            <Lines
              as="h2"
              id="advanta-phases-heading"
              className="serif mt-8 max-w-[16ch] text-h2"
              lines={[advanta.phasesHeading]}
            />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {advanta.phasesIntro}
            </p>
          </div>
        </div>

        <ol
          aria-label={advanta.page.phasesListLabel}
          className="mt-16 grid border-t border-rule-strong min-[640px]:grid-cols-2 min-[640px]:gap-x-10 min-[900px]:mt-24 min-[1100px]:grid-cols-3"
        >
          {advanta.phases.map((name, i) => {
            const sample = samplePhases.has(name);
            return (
              <li
                key={name}
                className="flex items-baseline gap-5 border-b border-rule py-5"
                data-reveal=""
                style={{ "--d": i * 40 } as React.CSSProperties}
              >
                <span aria-hidden="true" className="w-6 shrink-0 text-small text-fg-3 tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="serif flex-1 text-h4 text-fg">
                  {name}
                  {sample && <span className="sr-only"> ({advanta.page.sampleTagSr})</span>}
                </span>
                {sample && (
                  <span aria-hidden="true" className="label shrink-0 text-accent">
                    {advanta.page.sampleTag}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-8 text-small text-fg-3" data-reveal="">
          {advanta.page.phasesNote}
        </p>
      </div>
    </section>
  );
}
