import { approachPage } from "@/lib/content/approach";
import Arrow from "@/components/ui/Arrow";

/** The page's contents beside the hero: ruled rows of jump links. Plain anchors, so they work without JS. */
export default function Contents() {
  return (
    <nav aria-labelledby="approach-contents-label">
      <p id="approach-contents-label" className="label text-fg-3">
        {approachPage.contentsLabel}
      </p>
      <ol className="mt-4 border-t border-rule-strong">
        {approachPage.contents.map((item) => (
          <li key={item.href} className="border-b border-rule">
            <a
              href={item.href}
              className="group flex min-h-11 items-center gap-5 py-4 text-[0.9375rem] text-fg transition-colors hover:text-accent"
            >
              <span className="w-6 text-small text-fg-3 tabular" aria-hidden="true">
                {item.n}
              </span>
              <span className="flex-1">{item.label}</span>
              <Arrow dir="down" className="text-fg-3 group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
