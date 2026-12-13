import { advanta } from "@/lib/content/advanta";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";
import DocStack from "@/components/advanta/DocStack";

/** Introduces Advanta365, the firm's toolkit: what it is, three of its documents, and its counts. */
export default function AdvantaBand() {
  return (
    <section aria-labelledby="advanta-heading" className="tone-paper band overflow-hidden">
      <div className="wrap">
        <div className="grid gap-16 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[1100px]:items-center min-[1100px]:gap-20">
          <div>
            <Kicker>{advanta.band.index}</Kicker>
            <p className="mt-8 text-small text-fg-3" data-reveal="fade">
              <span className="font-medium text-fg">{advanta.name}</span> · {advanta.byline}
            </p>
            <Lines as="h2" id="advanta-heading" className="serif mt-4 text-h2" lines={advanta.band.heading} />
            <p className="mt-8 max-w-[34rem] text-lead text-fg-2" data-reveal="">
              {advanta.band.body}
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal="" style={{ "--d": 100 } as React.CSSProperties}>
              <Button href="/advanta365">{advanta.cta.explore}</Button>
              <Button href={advanta.urls.samples} variant="secondary">
                {advanta.cta.samples}
              </Button>
            </div>
          </div>
          <div className="tone-stone px-[7%] pb-[14%] pt-[7%]">
            <DocStack className="mx-auto max-w-[36rem]" />
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-rule-strong min-[900px]:mt-24 min-[900px]:grid-cols-4">
          {advanta.counts.map((c, i) => (
            <div
              key={c.label}
              className="flex flex-col-reverse justify-end gap-2 border-b border-rule py-8 pr-4 min-[900px]:border-b-0 min-[900px]:border-r min-[900px]:px-8 min-[900px]:first:pl-0 min-[900px]:last:border-r-0"
              data-reveal=""
              style={{ "--d": i * 80 } as React.CSSProperties}
            >
              <dt className="text-small text-fg-2">{c.label}</dt>
              <dd className="serif tabular text-[clamp(2.5rem,2rem+1.8vw,3.75rem)] leading-none">{c.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
