import { services } from "@/lib/content/services";
import Kicker from "@/components/ui/Kicker";

/** The Microsoft platforms the work happens in, as one ruled row. */
export default function Platforms() {
  return (
    <section aria-labelledby="platforms-heading" className="tone-stone band-tight">
      <div className="wrap">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 min-[1100px]:col-span-4">
            <Kicker>{services.platformsIndex}</Kicker>
            <h2 id="platforms-heading" className="serif mt-6 text-h3">
              {services.platformsLabel}
            </h2>
          </div>
          <ul className="col-span-12 grid border-t border-rule-strong min-[640px]:grid-cols-2 min-[1100px]:col-span-8 min-[1100px]:col-start-5 min-[1100px]:grid-cols-3">
            {services.platforms.map((p, i) => (
              <li
                key={p}
                className="serif border-b border-rule py-4 text-h4 text-fg min-[640px]:pr-6"
                data-reveal=""
                style={{ "--d": i * 60 } as React.CSSProperties}
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
