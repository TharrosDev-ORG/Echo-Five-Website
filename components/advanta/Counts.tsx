import { advanta } from "@/lib/content/advanta";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

/** The toolkit's counts on ink, each over its label and a note on what it covers. */
export default function Counts() {
  return (
    <section aria-labelledby="advanta-counts-heading" className="tone-ink band">
      <div className="wrap">
        <Kicker>{advanta.page.countsIndex}</Kicker>
        <Lines
          as="h2"
          id="advanta-counts-heading"
          className="serif mt-8 max-w-[20ch] text-h2"
          lines={[advanta.page.countsHeading]}
        />

        <dl className="mt-16 grid grid-cols-2 border-t border-rule-strong min-[1100px]:mt-24 min-[1100px]:grid-cols-4">
          {advanta.counts.map((c, i) => (
            <div
              key={c.label}
              className="flex flex-col-reverse justify-end gap-6 border-b border-rule py-8 odd:border-r odd:pr-4 even:pl-4 min-[640px]:py-10 min-[640px]:odd:pr-8 min-[640px]:even:pl-8 min-[1100px]:border-b-0 min-[1100px]:border-r min-[1100px]:px-8 min-[1100px]:first:pl-0 min-[1100px]:last:border-r-0"
              data-reveal=""
              style={{ "--d": i * 90 } as React.CSSProperties}
            >
              <dt>
                <span className="block font-medium leading-snug text-fg">{c.label}</span>
                <span className="mt-1.5 block max-w-[24ch] text-[0.875rem] leading-normal text-fg-3 min-[640px]:text-[0.9375rem]">
                  {advanta.page.countNotes[i]}
                </span>
              </dt>
              <dd className="serif tabular text-[clamp(3rem,2.2rem+3vw,5rem)] leading-none text-fg">{c.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
