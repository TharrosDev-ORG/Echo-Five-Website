import Link from "next/link";
import { footer, nav, navCta } from "@/lib/content/shared";
import { advanta } from "@/lib/content/advanta";
import { site } from "@/lib/site";
import Logo from "@/components/ui/Logo";

/** Site footer: an ink band with the firm, the page index, the product, and the legal lines. */
export default function Footer() {
  const year = new Date().getFullYear();
  const linkClass = "link-quiet inline-block py-1 text-fg-2 hover:text-fg";
  return (
    <footer className="tone-ink pb-28 pt-20 min-[900px]:pb-12 min-[900px]:pt-24">
      <div className="wrap">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 min-[900px]:col-span-5">
            <Logo />
            <p className="serif mt-10 text-h3 text-fg">
              {footer.statement.split(/(?<=\.) /).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-5 max-w-[40ch] text-small text-fg-2">{footer.blurb}</p>
          </div>

          <nav aria-label="Footer" className="col-span-6 min-[900px]:col-span-2 min-[900px]:col-start-7">
            <h2 className="label mb-5 text-fg-3">{footer.columns.firm}</h2>
            <ul className="space-y-1.5 text-[0.9375rem]">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={navCta.href} className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="col-span-6 min-[900px]:col-span-3 min-[900px]:col-start-10">
            <h2 className="label mb-5 text-fg-3">{footer.columns.contact}</h2>
            <p className="text-[0.9375rem]">
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
            </p>
            <p className="mt-2 text-[0.9375rem] text-fg-2">{site.region}</p>

            <h2 className="label mb-4 mt-10 text-fg-3">{footer.columns.product}</h2>
            <p className="text-[0.9375rem] text-fg-2">
              <span className="text-fg">{advanta.name}</span>. {footer.productBlurb}
            </p>
            <p className="mt-3 text-[0.9375rem]">
              <a href={advanta.urls.home} rel="noopener" className="link">
                {footer.productLink}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-6 border-t border-rule pt-8 text-[0.8125rem] leading-relaxed text-fg-3 min-[900px]:mt-24 min-[900px]:grid-cols-[1fr_auto] min-[900px]:items-start">
          <div className="space-y-2">
            <p>
              © {year} {site.legalName}
            </p>
            <p className="max-w-[90ch]">{footer.trademarks}</p>
            <p className="max-w-[90ch]">{footer.disclaimer}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {footer.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#top" className={linkClass}>
                {footer.backToTop}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
