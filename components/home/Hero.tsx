import Link from "next/link";
import { hero } from "@/lib/content/home";
import { standing } from "@/lib/content/shared";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import Arrow from "@/components/ui/Arrow";

/**
 * Home hero: the firm's line, what it does, the ask, and its standing as a
 * short ledger, all in the first fold.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="tone-paper pt-36 min-[900px]:pt-48">
      <div className="wrap">
        <Kicker className="mb-10 min-[900px]:mb-12">{hero.context}</Kicker>
        <Lines as="h1" id="hero-heading" className="serif text-hero" lines={[...hero.headline]} />

        <div className="grid-12 mt-12 gap-y-14 min-[900px]:mt-16">
          <div
            className="col-span-12 min-[1000px]:col-span-6"
            data-reveal=""
            style={{ "--d": 150 } as React.CSSProperties}
          >
            <p className="max-w-[34rem] text-lead text-fg-2">{hero.sub}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="/contact" size="lg">
                {hero.cta.primary}
              </Button>
              <Link href="/approach" className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-fg">
                <span className="link">{hero.cta.secondary}</span>
                <Arrow />
              </Link>
            </div>
          </div>

          <dl
            className="col-span-12 border-b border-rule min-[1000px]:col-span-5 min-[1000px]:col-start-8 min-[1000px]:self-end"
            data-reveal=""
            style={{ "--d": 250 } as React.CSSProperties}
          >
            {standing.map((s) => (
              <div
                key={s.value}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-rule py-4"
              >
                <dt className="serif text-h4 text-fg">{s.value}</dt>
                <dd className="text-small text-fg-3">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
