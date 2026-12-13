import Link from "next/link";
import { clients } from "@/lib/content/shared";
import Kicker from "@/components/ui/Kicker";
import Arrow from "@/components/ui/Arrow";

/** The client roster, once, by sector and in full names. */
export default function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="tone-paper pb-[clamp(4.5rem,2.75rem+6vw,9rem)] pt-20 min-[900px]:pt-28">
      <div className="wrap">
        <div className="grid-12 gap-y-12 border-t border-rule pt-14 min-[900px]:pt-20">
          <div className="col-span-12 min-[1100px]:col-span-4">
            <Kicker>{clients.homeIndex}</Kicker>
            <h2 id="clients-heading" className="serif mt-8 max-w-[22ch] text-h3" data-reveal="">
              {clients.homeHeading}
            </h2>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-fg"
              data-reveal=""
            >
              <span className="link">{clients.homeLink}</span>
              <Arrow />
            </Link>
          </div>

          <div className="col-span-12 grid gap-x-10 gap-y-12 min-[700px]:grid-cols-3 min-[1100px]:col-span-8 min-[1100px]:col-start-5">
            {clients.groups.map((g, i) => (
              <div key={g.label} data-reveal="" style={{ "--d": i * 100 } as React.CSSProperties}>
                <h3 className="label border-b border-rule pb-3 text-fg-3">{g.label}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.orgs.map((o) => (
                    <li key={o.name} className="serif text-[1.0625rem] leading-snug text-fg">
                      {o.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
