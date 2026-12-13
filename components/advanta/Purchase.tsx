import { advanta } from "@/lib/content/advanta";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";

const [first, ...rest] = advanta.purchase.heading.split(". ");

/**
 * The buy box: one purchase, everything it includes, and the route to the
 * storefront. The price lives on advanta365.com, never here.
 */
export default function Purchase() {
  return (
    <section aria-labelledby="advanta-purchase-heading" className="tone-stone band">
      <div className="wrap grid-12 gap-y-16">
        <div className="col-span-12 min-[1200px]:col-span-7">
          <Kicker>{advanta.page.purchaseIndex}</Kicker>
          <Lines
            as="h2"
            id="advanta-purchase-heading"
            className="serif mt-8 text-h1"
            lines={[
              <span key="1" className="block">{`${first}.`}</span>,
              <span key="2" className="block">
                {rest.join(". ")}
              </span>,
            ]}
          />
          <p className="mt-10 max-w-[30rem] text-lead text-fg-2" data-reveal="">
            {advanta.purchase.note}
          </p>
          <div className="mt-10 flex flex-col items-start gap-6" data-reveal="" style={{ "--d": 120 } as React.CSSProperties}>
            <Button href={advanta.urls.purchase} size="lg">
              {advanta.cta.purchase}
            </Button>
            <a
              href={`mailto:${advanta.urls.email}`}
              className="inline-flex min-h-11 items-center text-small"
            >
              <span className="link">{advanta.cta.contact}</span>
            </a>
          </div>
        </div>

        <div className="col-span-12 min-[1200px]:col-span-5 min-[1200px]:col-start-8 min-[1200px]:self-end min-[1200px]:pb-2">
          <p className="label flex justify-between gap-6 border-b border-rule-strong pb-3 text-fg-3">
            <span>{advanta.name}</span>
            <span>{advanta.page.purchaseAside}</span>
          </p>
          <ul>
            {advanta.purchase.includes.map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-rule py-4 text-fg"
                data-reveal=""
                style={{ "--d": 150 + i * 60 } as React.CSSProperties}
              >
                <span aria-hidden="true" className="mt-[0.8em] h-px w-4 flex-none bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
