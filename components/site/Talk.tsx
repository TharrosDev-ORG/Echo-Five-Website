"use client";

import { useEffect, useRef, useState } from "react";
import { talk } from "@/lib/content/shared";
import { cx } from "@/lib/cx";
import Kicker from "@/components/ui/Kicker";

/**
 * The conference talk. A click-to-load facade: a typeset title card stands in
 * for the player, nothing from YouTube loads until the visitor asks for it,
 * and the player uses youtube-nocookie.
 */
export default function Talk({ tone = "stone" }: { tone?: "paper" | "stone" }) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // The play button unmounts when the player loads; move focus to the player.
  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);
  const { id, url } = talk.video;

  return (
    <section aria-labelledby="talk-heading" className={cx(tone === "stone" ? "tone-stone" : "tone-paper", "band")}>
      <div className="wrap">
        <div className="grid gap-12 min-[1100px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] min-[1100px]:items-center min-[1100px]:gap-20">
          <div>
            <Kicker>{talk.index}</Kicker>
            <h2 id="talk-heading" className="serif mt-8 text-h2" data-reveal="">
              {talk.heading}
            </h2>
            <p className="mt-6 max-w-[32rem] text-lead text-fg-2" data-reveal="">
              {talk.sub}
            </p>
            <p className="mt-8 text-small">
              <a href={url} rel="noopener" className="link">
                {talk.openLabel}
              </a>
            </p>
          </div>

          <div className="tone-ink relative aspect-[4/3] overflow-hidden min-[640px]:aspect-video" data-reveal="">
            {playing ? (
              <iframe
                ref={frameRef}
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={talk.heading}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex h-full w-full flex-col justify-between p-6 text-left focus-visible:-outline-offset-8 min-[640px]:p-10"
              >
                <span className="flex items-start justify-between gap-6">
                  <span className="label text-fg-3">{talk.venue}</span>
                  <span aria-hidden="true" className="h-px w-10 flex-none translate-y-2 bg-accent" />
                </span>
                <span className="serif block max-w-[18ch] text-[clamp(1.625rem,1.2rem+1.6vw,2.625rem)] leading-[1.12] text-fg">
                  {talk.heading}
                </span>
                <span className="flex items-center gap-4">
                  <span aria-hidden="true" className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-accent text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink motion-reduce:transition-none">
                    <svg viewBox="0 0 20 20" className="ml-0.5 h-4 w-4">
                      <path d="M6 4v12l10-6z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="text-small font-medium text-fg">{talk.cta}</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
