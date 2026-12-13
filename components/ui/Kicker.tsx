import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Section kicker: a short accent rule and a small sans label, set above a
 * section heading. Sentence case. Styles: the `kicker` utility in globals.css.
 */
export default function Kicker({
  children,
  className,
  as: Tag = "p",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "h2" | "span";
  id?: string;
}) {
  return (
    <Tag id={id} className={cx("kicker", className)}>
      {children}
    </Tag>
  );
}
