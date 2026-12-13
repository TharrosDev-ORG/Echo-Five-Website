"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, navCta, ui } from "@/lib/content/shared";
import { site } from "@/lib/site";
import { cx } from "@/lib/cx";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import Arrow from "@/components/ui/Arrow";

/**
 * Site header on a solid paper ground, with a hairline once the page scrolls, hidden
 * while reading down and back on the way up. Under 900px the links move into
 * a full-screen menu: focus moves in and is trapped, the page behind is inert
 * and does not scroll, and Escape closes it.
 */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Scroll state: frosted after a few pixels; hide on the way down.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 480);
        last = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  // Close the menu on navigation. Adjusting state while rendering (instead of
  // in an effect) is React's pattern for resetting state when a prop changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While open: everything behind the menu is inert and does not scroll,
  // focus is trapped between the toggle and the menu, Esc closes.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const header = toggleRef.current?.closest("header");
    // Everything outside the header and the menu (main, footer, the skip
    // link, the mobile CTA bar) leaves the tab order and the accessibility
    // tree. Next's route announcer stays live. Only elements this effect made
    // inert are released again.
    const madeInert = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement &&
        el !== menu &&
        el !== header &&
        !el.inert &&
        !el.matches("script, style, template, next-route-announcer"),
    );
    madeInert.forEach((el) => (el.inert = true));
    const html = document.documentElement;
    const prev = { body: document.body.style.overflow, html: html.style.overflow };
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          "[data-menu-toggle], #site-menu a[href], #site-menu button:not([disabled])",
        ),
      );
    menu?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const lastItem = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      // Focus outside the trap (the logo link, or nowhere after a click on
      // the menu's background) re-enters it at the matching end.
      if (!current || !items.includes(current)) {
        e.preventDefault();
        (e.shiftKey ? lastItem : first)?.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        lastItem.focus();
      } else if (!e.shiftKey && current === lastItem) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      madeInert.forEach((el) => (el.inert = false));
      document.body.style.overflow = prev.body;
      html.style.overflow = prev.html;
    };
  }, [open, close]);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className="site-header tone-paper fixed inset-x-0 top-0 z-50"
        data-scrolled={scrolled || open ? "true" : "false"}
        data-hidden={hidden && !open ? "true" : "false"}
      >
        <div className="wrap flex h-[4.75rem] items-center justify-between gap-6 min-[900px]:h-[5.25rem]">
          <Link
            href="/"
            aria-label={ui.homeLabel}
            aria-current={pathname === "/" ? "page" : undefined}
            className="-m-2 p-2"
          >
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden min-[900px]:block">
            <ul className="flex items-center gap-9 text-[0.9375rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cx(
                      "link-quiet py-2",
                      isActive(item.href) ? "text-fg" : "text-fg-2 hover:text-fg",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href={navCta.href}
              size="sm"
              className={cx("hidden min-[900px]:inline-flex", pathname === "/contact" && "invisible")}
            >
              {navCta.label}
            </Button>
            <button
              ref={toggleRef}
              type="button"
              data-menu-toggle=""
              className="btn btn-secondary btn-sm min-[900px]:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => (open ? close(false) : setOpen(true))}
            >
              <span>{open ? ui.menuClose : ui.menuOpen}</span>
              <span aria-hidden="true" className="relative block h-2 w-4">
                <span
                  className={cx(
                    "absolute left-0 h-px w-full bg-current transition-transform duration-300 motion-reduce:transition-none",
                    open ? "top-1/2 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cx(
                    "absolute left-0 h-px w-full bg-current transition-transform duration-300 motion-reduce:transition-none",
                    open ? "top-1/2 -rotate-45" : "bottom-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="site-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={ui.menuLabel}
        hidden={!open}
        className="tone-paper fixed inset-0 z-40 overflow-y-auto pt-[4.75rem] min-[900px]:hidden"
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-12 pb-10 pt-8">
          <nav aria-label="Menu">
            <ul className="border-t border-rule">
              {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: navCta.href }].map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="serif text-[2rem] leading-tight group-aria-[current=page]:text-accent">
                      {item.label}
                    </span>
                    <Arrow className="h-5 w-5 text-fg-3" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div
            className="space-y-5"
            onClickCapture={(e) => {
              if ((e.target as HTMLElement).closest("a")) setOpen(false);
            }}
          >
            <Button href={navCta.href} size="lg" className="w-full">
              {navCta.label}
            </Button>
            <p className="text-small text-fg-2">
              {ui.drawerEmailPrefix}{" "}
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
