"use client";

import { useEffect } from "react";
import { errorPage } from "@/lib/content/legal";
import { site } from "@/lib/site";
import StatusPage from "@/components/legal/StatusPage";
import Button from "@/components/ui/Button";

type Props = {
  error: Error & { digest?: string };
  /** Clears the error and re-renders the segment. */
  reset: () => void;
  /** Re-fetches and re-renders the segment (Next 16.2+); preferred when present. */
  retry?: () => void;
};

/** The error boundary for every page: the same treatment as the 404. */
export default function ErrorPage({ error, reset, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // The boundary replaces the page in place, often under a link that no
  // longer exists. Move focus to the heading so keyboard and screen reader
  // users land on the explanation instead of the top of the document.
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("status-heading")?.focus({ preventScroll: true });
  }, []);

  const t = errorPage;
  return (
    <StatusPage
      code={t.code}
      caption={t.caption}
      captionNote={t.captionNote}
      heading={t.heading}
      body={t.body}
      figure={<p className="serif text-[clamp(5rem,2.5rem+10vw,11rem)] leading-[0.9] tracking-[-0.03em] text-fg">{t.code}</p>}
      actions={
        <>
          <button type="button" onClick={() => (retry ?? reset)()} className="btn btn-primary btn-lg">
            <span>{t.primary}</span>
          </button>
          <Button href="/" variant="secondary" size="lg">
            {t.secondary}
          </Button>
        </>
      }
      footnote={
        <div className="space-y-2">
          <p className="text-small text-fg-3">
            {t.emailLabel}{" "}
            <a href={`mailto:${site.email}`} className="link text-fg">
              {site.email}
            </a>
          </p>
          {error.digest && (
            <p className="label text-fg-3">
              {t.refLabel} <span className="text-fg">{error.digest}</span>
            </p>
          )}
        </div>
      }
    />
  );
}
