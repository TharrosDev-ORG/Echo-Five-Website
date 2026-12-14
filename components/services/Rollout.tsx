import { services } from "@/lib/content/services";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import RolloutMap from "@/components/services/RolloutMap";

const copy = services.rollout;

/** Stone band: where the six services sit across one rollout. */
export default function Rollout() {
  return (
    <section aria-labelledby="rollout-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{copy.index}</Kicker>
            <Lines
              as="h2"
              id="rollout-heading"
              className="serif mt-8 text-h2"
              lines={[copy.heading.first, `${copy.heading.before} ${copy.heading.mark} ${copy.heading.after}`]}
            />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {copy.intro}
            </p>
          </div>
        </div>

        <figure className="mt-16 min-[900px]:mt-24" data-observe="">
          <figcaption className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <span className="serif text-h4 text-fg">{copy.mapTitle}</span>
            <span className="text-small text-fg-3">{copy.note}</span>
          </figcaption>
          <RolloutMap />
        </figure>
      </div>
    </section>
  );
}
