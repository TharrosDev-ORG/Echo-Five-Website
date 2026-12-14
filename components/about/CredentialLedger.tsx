import { credentials, standing } from "@/lib/content/shared";
import { credentialsSection as copy } from "@/lib/content/about";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

/**
 * Credentials: the firm's standing in three lines, then the full register of
 * certifications with issuer and detail.
 */
export default function CredentialLedger() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="tone-ink band">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 min-[1100px]:col-span-5">
            <Kicker>{copy.index}</Kicker>
            <Lines as="h2" id="credentials-heading" className="serif mt-8 text-h2" lines={copy.heading} />
          </div>
          <div className="col-span-12 min-[1100px]:col-span-6 min-[1100px]:col-start-7 min-[1100px]:pt-16">
            <p className="text-lead text-fg-2" data-reveal="">
              {credentials.intro}
            </p>
          </div>
        </div>

        <dl className="mt-16 grid border-t border-rule-strong min-[900px]:mt-24 min-[900px]:grid-cols-3">
          {standing.map((s, i) => (
            <div
              key={s.value}
              className="border-b border-rule py-8 min-[900px]:border-b-0 min-[900px]:border-r min-[900px]:px-10 min-[900px]:first:pl-0 min-[900px]:last:border-r-0"
              data-reveal=""
              style={{ "--d": i * 90 } as React.CSSProperties}
            >
              <dt className="serif text-h2 text-fg">{s.value}</dt>
              <dd className="mt-3 text-fg-2">{s.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-20 min-[900px]:mt-28">
          <div
            aria-hidden="true"
            className="label hidden grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-8 border-b border-rule-strong pb-3 text-fg-3 min-[900px]:grid"
          >
            <span>{copy.columns.title}</span>
            <span>{copy.columns.issuer}</span>
            <span>{copy.columns.detail}</span>
          </div>
          <ul className="border-t border-rule-strong min-[900px]:border-t-0">
            {credentials.items.map((c, i) => (
              <li
                key={c.title}
                className="grid gap-x-8 border-b border-rule py-6 min-[900px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)] min-[900px]:items-baseline min-[900px]:py-7"
                data-reveal=""
                style={{ "--d": i * 60 } as React.CSSProperties}
              >
                <h3 className="serif text-h4 text-fg">{c.title}</h3>
                <p className="mt-2 text-fg-2 min-[900px]:mt-0">
                  <span className="sr-only">{copy.columns.issuer}: </span>
                  {c.issuer}
                </p>
                <p className="mt-1 text-fg-3 min-[900px]:mt-0">
                  <span className="sr-only">{copy.columns.detail}: </span>
                  {c.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
