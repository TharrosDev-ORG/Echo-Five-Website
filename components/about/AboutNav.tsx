import { aboutNav, aboutNavLabel } from "@/lib/content/about";
import Arrow from "@/components/ui/Arrow";

/** The page's contents beside the About hero: ruled rows that jump to each section. */
export default function AboutNav() {
  return (
    <nav aria-labelledby="about-contents">
      <p id="about-contents" className="label mb-4 text-fg-3">
        {aboutNavLabel}
      </p>
      <ol className="border-t border-rule-strong">
        {aboutNav.map((item) => (
          <li key={item.href} className="border-b border-rule">
            <a
              href={item.href}
              className="group flex min-h-11 items-center gap-5 py-4 text-[0.9375rem] text-fg transition-colors hover:text-accent"
            >
              <span aria-hidden="true" className="w-6 text-small text-fg-3 tabular">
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
