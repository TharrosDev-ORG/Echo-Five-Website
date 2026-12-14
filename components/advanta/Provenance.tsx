import { advanta } from "@/lib/content/advanta";
import Kicker from "@/components/ui/Kicker";

/** Where the toolkit comes from, in three ruled lines. */
export default function Provenance() {
  return (
    <section aria-labelledby="advanta-provenance-heading" className="tone-paper band">
      <div className="wrap grid-12 gap-y-10">
        <div className="col-span-12 min-[1100px]:col-span-4">
          <Kicker as="h2" id="advanta-provenance-heading">
            {advanta.page.provenanceHeading}
          </Kicker>
        </div>
        <ol className="col-span-12 border-t border-rule-strong min-[1100px]:col-span-8 min-[1100px]:col-start-5">
          {advanta.provenance.map((line, i) => (
            <li
              key={line}
              className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-rule py-7 min-[900px]:grid-cols-[4rem_minmax(0,1fr)] min-[900px]:py-9"
              data-reveal=""
              style={{ "--d": i * 100 } as React.CSSProperties}
            >
              <span className="serif text-[1.125rem] text-accent tabular" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="serif text-h2 text-fg">{line.replace(/-/g, "-\u2060")}.</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
