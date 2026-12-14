import Link from "next/link";
import { services } from "@/lib/content/services";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";

/** The six practice areas as a ruled index; each row links to its section on /services. */
export default function ServicesIndex() {
  return (
    <section aria-labelledby="services-heading" className="tone-paper band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-5">
            <Kicker>{services.index}</Kicker>
            <Lines as="h2" id="services-heading" className="serif mt-8 text-h2" lines={[services.heading]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-6 min-[1100px]:col-start-7 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {services.intro}
            </p>
          </div>
        </div>

        <ul className="mt-16 border-t border-rule-strong min-[900px]:mt-24">
          {services.items.map((s, i) => (
            <li key={s.slug} className="border-b border-rule" data-reveal="" style={{ "--d": i * 50 } as React.CSSProperties}>
              <Link
                href={`/services#${s.slug}`}
                className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 py-7 min-[900px]:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_2rem] min-[900px]:gap-x-8 min-[900px]:py-9"
              >
                <span className="text-small text-fg-3 tabular" aria-hidden="true">
                  {s.n}
                </span>
                <span className="serif text-h3 transition-colors duration-200 group-hover:text-accent">{s.title}</span>
                <span className="col-start-2 mt-2 text-fg-2 min-[900px]:col-start-3 min-[900px]:mt-0">{s.short}</span>
                <span className="col-start-3 row-start-1 flex justify-end text-fg-3 transition-colors group-hover:text-accent min-[900px]:col-start-4">
                  <Arrow className="h-5 w-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-small text-fg-3">
            <span className="sr-only">{services.platformsLabel}: </span>
            {services.platforms.join(" · ")}
          </p>
          <Button href="/services" variant="secondary">
            {services.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
