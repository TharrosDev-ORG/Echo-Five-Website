import type { ReactNode } from "react";
import Lines from "@/components/ui/Lines";
import Kicker from "@/components/ui/Kicker";

type Props = {
  index: string;
  /** One entry per visual line of the h1. */
  heading: readonly ReactNode[];
  lead?: string;
  /** Optional content under the lead: actions, a jump nav, facts. */
  children?: ReactNode;
  /** Optional content on the right from 1200px (below the text on smaller screens). */
  aside?: ReactNode;
};

/**
 * The opening of every inner page: a kicker, the serif h1, and the lead.
 * Leaves room under the fixed header.
 */
export default function PageHero({ index, heading, lead, children, aside }: Props) {
  return (
    <section className="tone-paper relative pt-36 min-[900px]:pt-44">
      <div className="wrap">
        <div className="pb-16 min-[900px]:pb-24">
          <Kicker className="mb-8 min-[900px]:mb-10">{index}</Kicker>
          <div
            className={
              aside
                ? "grid gap-14 min-[1200px]:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] min-[1200px]:items-end"
                : undefined
            }
          >
            <div>
              <Lines as="h1" lines={[...heading]} className="serif text-h1 max-w-[20ch]" />
              {lead && (
                <p
                  className="mt-8 max-w-[40rem] text-lead text-fg-2"
                  data-reveal=""
                  style={{ "--d": 150 } as React.CSSProperties}
                >
                  {lead}
                </p>
              )}
              {children && (
                <div data-reveal="" style={{ "--d": 250 } as React.CSSProperties} className="mt-10">
                  {children}
                </div>
              )}
            </div>
            {aside && (
              <div data-reveal="" style={{ "--d": 200 } as React.CSSProperties}>
                {aside}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
