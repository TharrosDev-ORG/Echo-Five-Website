import Link from "next/link";
import { engagement, approachPage } from "@/lib/content/approach";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import Arrow from "@/components/ui/Arrow";

const copy = approachPage.engagement;

/** How an engagement runs: four steps in order, then the toolkit used inside the work. */
export default function Engagement() {
  return (
    <section id="engagement" aria-labelledby="engagement-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{engagement.index}</Kicker>
            <Lines as="h2" id="engagement-heading" className="serif mt-8 text-h2" lines={[engagement.heading]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {engagement.intro}
            </p>
          </div>
        </div>

        <ol className="mt-16 grid border-t border-rule-strong min-[640px]:grid-cols-2 min-[900px]:mt-24 min-[1100px]:grid-cols-4">
          {engagement.steps.map((s, i) => (
            <li
              key={s.n}
              className="border-b border-rule py-9 min-[640px]:pr-8 min-[1100px]:border-b-0 min-[1100px]:border-r min-[1100px]:px-8 min-[1100px]:first:pl-0 min-[1100px]:last:border-r-0 min-[1100px]:last:pr-0"
              data-reveal=""
              style={{ "--d": i * 90 } as React.CSSProperties}
            >
              <p aria-hidden="true" className="serif text-[2.5rem] leading-none text-accent tabular">
                {s.n}
              </p>
              <h3 className="serif mt-8 text-h3 text-fg">{s.title}</h3>
              <p className="mt-4 text-fg-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-small text-fg-3" data-reveal="">
          {copy.note}
        </p>

        <div
          className="mt-16 grid gap-6 border-t border-rule-strong pt-8 min-[900px]:mt-20 min-[900px]:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)_auto] min-[900px]:items-baseline min-[900px]:gap-10"
          data-reveal=""
        >
          <p className="label text-fg-3">{copy.toolkit.label}</p>
          <p className="max-w-[44rem] text-lead text-fg-2">{copy.toolkit.body}</p>
          <Link href={copy.toolkit.href} className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg">
            <span className="link">{copy.toolkit.cta}</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
