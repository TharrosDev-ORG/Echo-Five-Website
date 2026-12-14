import { why } from "@/lib/content/approach";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

/** Why rollouts stall: the argument, three failure points, and the conclusion. */
export default function Problem() {
  return (
    <section aria-labelledby="problem-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-5">
            <Kicker>{why.index}</Kicker>
            <Lines as="h2" id="problem-heading" className="serif mt-8 text-h2" lines={["Why Microsoft 365", "rollouts stall"]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-6 min-[1100px]:col-start-7 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {why.body}
            </p>
          </div>
        </div>

        <ol className="mt-16 grid border-t border-rule-strong min-[900px]:mt-24 min-[900px]:grid-cols-3">
          {why.failures.map((f, i) => (
            <li
              key={f.n}
              className="border-b border-rule py-10 min-[900px]:border-b-0 min-[900px]:border-r min-[900px]:px-10 min-[900px]:first:pl-0 min-[900px]:last:border-r-0 min-[900px]:last:pr-0"
              data-reveal=""
              style={{ "--d": i * 100 } as React.CSSProperties}
            >
              <p className="serif text-[1.125rem] text-accent" aria-hidden="true">
                {f.n}
              </p>
              <h3 className="serif mt-5 text-h4 text-fg">{f.title}</h3>
              <p className="mt-4 text-fg-2">{f.body}</p>
            </li>
          ))}
        </ol>

        <figure className="mt-16 grid-12 min-[900px]:mt-24" data-reveal="">
          <blockquote className="col-span-12 border-l border-accent pl-6 min-[900px]:col-span-9 min-[900px]:col-start-2 min-[900px]:pl-10">
            <p className="serif text-[clamp(1.5rem,1.2rem+1.3vw,2.375rem)] leading-[1.25] text-fg">{why.pull}</p>
            <p className="mt-6 text-fg-2">{why.close}</p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
