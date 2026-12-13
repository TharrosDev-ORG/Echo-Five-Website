import Link from "next/link";
import { principal } from "@/lib/content/shared";
import { founder } from "@/lib/content/about";
import Kicker from "@/components/ui/Kicker";
import Arrow from "@/components/ui/Arrow";

/** The founder: name and role on the left; bio, credentials, and the route to the firm on the right. */
export default function Founder() {
  return (
    <section id="founder" aria-labelledby="founder-heading" className="tone-paper band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-5">
            <Kicker>{founder.index}</Kicker>
            <h2 id="founder-heading" className="serif mt-8 text-h2" data-reveal="">
              {principal.name}
            </h2>
            <p className="mt-3 text-fg-3" data-reveal="" style={{ "--d": 80 } as React.CSSProperties}>
              {principal.role}
            </p>
          </div>

          <div className="col-span-12 min-[1100px]:col-span-6 min-[1100px]:col-start-7 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="" style={{ "--d": 120 } as React.CSSProperties}>
              {principal.bio}
            </p>

            <h3 className="label mt-12 text-fg-3">{founder.credentialsLabel}</h3>
            <ul className="mt-4 border-t border-rule-strong">
              {principal.credentials.map((c, i) => (
                <li
                  key={c}
                  className="flex items-baseline gap-4 border-b border-rule py-4"
                  data-reveal=""
                  style={{ "--d": 180 + i * 60 } as React.CSSProperties}
                >
                  <span aria-hidden="true" className="h-px w-4 shrink-0 translate-y-[-0.3em] bg-accent" />
                  <span className="serif text-h4 text-fg">{c}</span>
                </li>
              ))}
            </ul>

            <Link href="/contact" className="group mt-10 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg">
              <span className="link">{founder.contactLink}</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
