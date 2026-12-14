import { clients, clientCount } from "@/lib/content/shared";
import { clientsSection as copy } from "@/lib/content/about";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";
import { cx } from "@/lib/cx";

/**
 * The full client roster: each sector a ruled group, each client by its full
 * name. The count is computed from the list, so it cannot drift. `#clients`
 * is a jump target on this page.
 */
export default function ClientIndex() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="tone-paper band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-6">
            <Kicker>{copy.index}</Kicker>
            <Lines as="h2" id="clients-heading" className="serif mt-8 text-h2" lines={[copy.heading]} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-5 min-[1100px]:col-start-8 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {clients.intro}
            </p>
            <p className="mt-6 text-small text-fg-3" data-reveal="">
              {clientCount} {copy.countLabel}. {copy.countNote}
            </p>
          </div>
        </div>

        <div className="mt-16 min-[900px]:mt-24">
          {clients.groups.map((group, gi) => (
            <div
              key={group.label}
              className={cx("grid-12 gap-y-6 border-t border-rule-strong pt-6", gi > 0 && "mt-14 min-[900px]:mt-16")}
            >
              <div className="col-span-12 min-[900px]:col-span-3">
                <h3 className="serif text-h4 text-fg">{group.label}</h3>
                <p className="mt-1 text-small text-fg-3">
                  {group.orgs.length} {copy.groupSuffix}
                </p>
              </div>
              <ul className="col-span-12 grid gap-x-8 min-[640px]:grid-cols-2 min-[900px]:col-span-9 min-[1200px]:grid-cols-3">
                {group.orgs.map((o, i) => (
                  <li
                    key={o.name}
                    className="serif border-b border-rule py-4 text-[1.125rem] leading-snug text-fg"
                    data-reveal=""
                    style={{ "--d": i * 30 } as React.CSSProperties}
                  >
                    {o.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
