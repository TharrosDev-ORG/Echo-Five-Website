import { closing } from "@/lib/content/shared";
import { site } from "@/lib/site";
import Lines from "@/components/ui/Lines";
import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";

/**
 * The ask that ends every page except Contact: a stone band with the
 * statement on the left and the action and direct email on the right.
 */
export default function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="tone-stone band">
      <div className="wrap">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 min-[1000px]:col-span-7">
            <Kicker>{closing.index}</Kicker>
            <Lines
              id="closing-heading"
              as="h2"
              lines={closing.heading}
              className="serif mt-8 text-display max-w-[16ch]"
            />
          </div>
          <div
            className="col-span-12 min-[1000px]:col-span-4 min-[1000px]:col-start-9 min-[1000px]:self-end"
            data-reveal=""
          >
            <p className="text-lead text-fg-2">{closing.body}</p>
            <div className="mt-8 flex flex-col items-start gap-5">
              <Button href="/contact" size="lg">
                {closing.primary}
              </Button>
              <p className="text-small text-fg-3">
                {closing.emailLabel}{" "}
                <a href={`mailto:${site.email}`} className="link">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
