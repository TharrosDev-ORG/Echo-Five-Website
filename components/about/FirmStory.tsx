import { firm } from "@/lib/content/about";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

/**
 * The firm as an editorial spread: the statement on the left, the story on
 * the right, and a fact sheet that restates it for scanning.
 */
export default function FirmStory() {
  const [first, ...rest] = firm.body;

  return (
    <section id="firm" aria-labelledby="firm-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{firm.index}</Kicker>
            <Lines as="h2" id="firm-heading" className="serif mt-8 text-h2" lines={firm.heading} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p
              className="measure text-lead text-fg"
              data-reveal=""
            >
              {first}
            </p>
            {rest.map((p, i) => (
              <p
                key={p}
                className="measure mt-6 text-fg-2"
                data-reveal=""
                style={{ "--d": 100 + i * 80 } as React.CSSProperties}
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <dl
          aria-label={firm.factsLabel}
          className="mt-16 grid border-t border-rule-strong min-[640px]:grid-cols-2 min-[900px]:mt-24 min-[1200px]:grid-cols-3"
        >
          {firm.facts.map((f, i) => (
            <div
              key={f.term}
              className="border-b border-rule py-7 min-[640px]:pr-10"
              data-reveal=""
              style={{ "--d": i * 70 } as React.CSSProperties}
            >
              <dt className="label text-fg-3">{f.term}</dt>
              <dd className="serif mt-3 text-h3 text-fg">
                {f.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
