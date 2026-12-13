import { advanta } from "@/lib/content/advanta";
import { pages } from "@/lib/content/pages";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import DocStack from "@/components/advanta/DocStack";

const page = pages.advanta365;

/**
 * Opens the product page: the headline, the promise, both routes to the
 * storefront, and three of the toolkit's documents.
 */
export default function Hero() {
  return (
    <section aria-labelledby="advanta-hero-heading" className="tone-paper pb-20 pt-36 min-[900px]:pb-28 min-[900px]:pt-44">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Kicker>
            <span>
              <span className="text-fg">{advanta.name}</span>
              <span aria-hidden="true"> · </span>
              <span className="sr-only">, </span>
              {advanta.byline}
            </span>
          </Kicker>
          <p className="label text-fg-3">{advanta.page.heroAside}</p>
        </div>

        <div className="mt-10 grid gap-16 min-[900px]:mt-14 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[1100px]:items-center min-[1100px]:gap-20">
          <div>
            <Lines as="h1" id="advanta-hero-heading" className="serif text-h1" lines={[...page.heading]} />
            <p className="mt-8 max-w-[34rem] text-lead text-fg-2" data-reveal="" style={{ "--d": 150 } as React.CSSProperties}>
              {page.lead}
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal="" style={{ "--d": 250 } as React.CSSProperties}>
              <Button href={advanta.urls.purchase} size="lg">
                {advanta.cta.purchase}
              </Button>
              <Button href={advanta.urls.samples} variant="secondary" size="lg">
                {advanta.cta.samples}
              </Button>
            </div>
          </div>

          <div className="tone-stone px-[7%] pb-[14%] pt-[7%]">
            <DocStack className="mx-auto max-w-[36rem]" />
          </div>
        </div>
      </div>
    </section>
  );
}
