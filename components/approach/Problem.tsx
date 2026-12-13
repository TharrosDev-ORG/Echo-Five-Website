import { why, approachPage } from "@/lib/content/approach";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import Arrow from "@/components/ui/Arrow";

const copy = approachPage.problem;

/**
 * Why rollouts stall: the argument, the conclusion as a pull quote, and the
 * three places a rollout breaks as ruled rows. Ends by pointing down to the method.
 */
export default function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{why.index}</Kicker>
            <Lines as="h2" id="problem-heading" className="serif mt-8 text-h2" lines={[...copy.headingLines]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {copy.lead}
            </p>
          </div>
        </div>

        <figure className="grid-12 mt-16 min-[900px]:mt-24" data-reveal="">
          <blockquote className="col-span-12 border-l border-accent pl-6 min-[900px]:col-span-9 min-[900px]:col-start-2 min-[900px]:pl-10">
            <p className="serif text-[clamp(1.5rem,1.2rem+1.3vw,2.375rem)] leading-[1.25] text-fg">
              {copy.pullBefore} {copy.pullMark}
            </p>
          </blockquote>
        </figure>

        <div className="mt-16 min-[900px]:mt-24">
          <p className="label text-fg-3" data-reveal="fade">
            {copy.failuresLabel}
          </p>
          <ol className="mt-5 border-t border-rule-strong">
            {why.failures.map((f, i) => (
              <li
                key={f.n}
                className="grid gap-x-8 gap-y-3 border-b border-rule py-8 min-[900px]:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)] min-[900px]:items-baseline min-[900px]:py-10"
                data-reveal=""
                style={{ "--d": i * 100 } as React.CSSProperties}
              >
                <p className="serif text-[1.125rem] text-accent" aria-hidden="true">
                  {f.n}
                </p>
                <h3 className="serif max-w-[24ch] text-h3 text-fg">{f.title}</h3>
                <p className="max-w-[34rem] text-fg-2">{f.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <a href={copy.closeHref} className="group mt-12 inline-flex min-h-11 items-center gap-3 text-fg min-[900px]:mt-14" data-reveal="">
          <span className="link text-[0.9375rem]">{why.close}</span>
          <Arrow dir="down" className="text-accent" />
        </a>
      </div>
    </section>
  );
}
