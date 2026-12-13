import { advanta } from "@/lib/content/advanta";
import Kicker from "@/components/ui/Kicker";
import Lines from "@/components/ui/Lines";

/** Which of the free samples come in each format, derived from the samples list. */
const samplesIn = (format: string) => advanta.freeSamples.filter((s) => s.format === format);

/** The four file formats as ruled columns, each listing the free samples that come in it. */
export default function Formats() {
  return (
    <section aria-labelledby="advanta-formats-heading" className="tone-paper band-tight">
      <div className="wrap grid-12 gap-y-12">
        <div className="col-span-12 min-[1200px]:col-span-4">
          <Kicker>{advanta.page.formatsIndex}</Kicker>
          <Lines as="h2" id="advanta-formats-heading" className="serif mt-8 max-w-[12ch] text-h2" lines={[advanta.formatsHeading]} />
          <p className="mt-8 max-w-[26rem] text-fg-2" data-reveal="">
            {advanta.page.formatsLead}
          </p>
        </div>

        <ul className="col-span-12 grid border-t border-rule-strong min-[640px]:grid-cols-2 min-[900px]:grid-cols-4 min-[1200px]:col-span-8 min-[1200px]:self-end">
          {advanta.formats.map((f, i) => {
            const samples = samplesIn(f);
            return (
              <li
                key={f}
                className="border-b border-rule py-6 min-[640px]:pr-6 min-[900px]:border-b-0 min-[900px]:border-r min-[900px]:px-6 min-[900px]:first:pl-0 min-[900px]:last:border-r-0"
                data-reveal=""
                style={{ "--d": i * 80 } as React.CSSProperties}
              >
                <p className="serif text-h3 text-fg">{f}</p>
                <p className="mt-1 text-small text-fg-3">{advanta.page.formatKinds[f]}</p>
                {samples.length > 0 && (
                  <div className="mt-6">
                    <p className="label text-fg-3">{advanta.page.formatSamplesLabel}</p>
                    <ul className="mt-2 grid gap-1.5 text-[0.875rem] leading-snug text-fg-2">
                      {samples.map((s) => (
                        <li key={s.title}>{s.title}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
