# Echofive Solutions: Design System ("Counsel")

Echofive is a senior advisory practice. The site should read like the
office of people who have done this for thirty years: quiet, exact,
unhurried, with the proof set plainly where a careful buyer looks for it.
Nothing on the page should feel like a startup, a template, or a trick.

**Quality bar:** the restraint of a private bank or a senior law firm,
for a risk-averse, procurement-literate public-sector reader. Every page
must be fully readable without JavaScript and with reduced motion.

## Principles

1. **Proof before polish.** Named clients (in full), clearance,
   certifications, and the conference talk carry the argument. They sit
   high on the page and are set in type, not decoration.
2. **Type does the work.** Source Serif 4 for statements; Libre Franklin
   for reading. No monospace, no display gimmicks, no oversized numerals.
3. **One accent, used sparingly.** Claret on paper and stone, sand on ink,
   only for links, focus, short kicker rules, numbers, and active states.
4. **Rules, not boxes.** Lists are ruled rows. Cards only for things that
   are objects (documents, the form, the talk card).
5. **Nothing moves for its own sake.** One soft fade-rise on scroll.

## Color (semantic tokens; components never hard-code hex)

Every band sets a tone class: `tone-paper`, `tone-stone`, or `tone-ink`.
Inside, use only the semantic utilities:

| Token | Paper | Stone | Ink |
| --- | --- | --- | --- |
| `bg` | #F8F6F1 | #EFEBE3 | #17181C |
| `surface` / `surface-2` | #FFFFFF / #EFEBE3 | #F8F6F1 / #E6E1D7 | #1F2025 / #26272C |
| `fg` | #17181C (16.4:1) | same (14.9:1) | #F3F0EA (15.6:1) |
| `fg-2` | #44464D (8.7:1) | same (7.9:1) | #C9C6BF (10.4:1) |
| `fg-3` | #64656C (5.4:1) | same (4.9:1) | #9C9A94 (6.3:1) |
| `rule` / `rule-strong` | #DDD6CA / #B5AC9E | #D3CBBE / #B0A798 | #2E2F35 / #45464D |
| `accent` | claret #7A2331 (9.2:1) | same (8.4:1) | sand #D8B79A (9.4:1) |

Rhythm down a page alternates paper and stone, with at most one ink band
plus the footer. Pages end with `<Closing />` (stone) before the ink
footer. Do not add new colors. No gradients, no highlighter, no
saturated fills, no texture.

## Type

- `serif` utility = Source Serif 4 (variable, optical sizes), weight 400.
  Headings, statements, pull quotes, list items that are names or titles.
- Body = Libre Franklin. `label` utility = Libre Franklin 13px, weight 500,
  for captions, column heads, and metadata.
- `kicker` utility (or `<Kicker>`): a short accent rule and a small sans
  label above a section heading. Sentence case, never tracked uppercase.
- Scale: `text-hero` (home h1, max 5.75rem), `text-display` (closing),
  `text-h1` (inner page h1), `text-h2`, `text-h3`, `text-h4`, `text-lead`,
  `text-body`, `text-small`, `text-label`.
- One `h1` per page. Headings are sentence case. Body measure 34 to 40rem.
- The only uppercase is the "SOLUTIONS" word in the wordmark.

## Layout

- `wrap` (max 84rem, fluid gutter), `wrap-narrow` (60rem), `grid-12`.
- Breakpoints: 640, 900 (nav collapses), 1100, 1200. Use `min-[900px]:`
  style arbitrary variants as the existing components do.
- Vertical rhythm: `band` for full sections, `band-tight` for minor ones.
- Typical section head: kicker + h2 on the left (cols 1 to 6), lead on
  the right (cols 7 or 8 to 12, nudged down `pt-16`), content below
  separated by a `border-rule-strong` rule.

## Components

- `ui/Logo`: the typeset wordmark, "Echofive" in the serif with
  "SOLUTIONS" after a hairline (`compact` drops it). The icon is a serif
  "E" on claret (`app/icon.svg`, `apple-icon.png`, `favicon.ico`).
- `ui/Button`: square (2px radius), solid ink primary or ruled secondary,
  a plain colour change on hover. No arrow on internal actions; external
  links get the up-right arrow.
- `ui/Arrow` (a fine arrow that nudges on hover), `ui/Kicker`, `ui/Lines`.
- `site/PageHero`, `site/Closing`, `site/Talk` (click-to-load video
  behind a typeset title card), `site/Header`, `site/Footer`,
  `site/MobileCta`.
- `advanta/DocStack` and `DocCover`: Advanta365 documents drawn as typeset
  title pages (product line, format, phase, title).

## Motion (progressive enhancement)

`MotionRoot` adds `is-in` to elements as they enter the viewport:

- `data-reveal` (a short fade-rise), `data-reveal="fade"`; stagger with
  `style={{ "--d": ms }}`. `<Lines>` headings fade the same way.
- `data-observe` on a container plays its children's `data-grow-x` once
  (the services rollout map).
- Hover: buttons change colour; arrows nudge; links take the accent.
- Everything is off under `prefers-reduced-motion`, and nothing is hidden
  without the `html.js` flag. Never hide content behind interaction alone.

## Accessibility (WCAG 2.1 AA is the floor)

AA contrast on every pair (tokens above are checked), one h1, skip link,
landmarks, visible focus (2px accent outline), 44px targets, labelled
controls, `aria-hidden` on decorative numbers and covers with a text
equivalent nearby, no motion that cannot be paused, no horizontal scroll
from 360px up.

## Copy rules

See `PRODUCT.md` (brand voice and facts) and `docs/CONTENT.md`. No em dashes.
"Microsoft 365" with a non-breaking space in visible copy. Never invent
facts, results, statistics, testimonials, or headcount. Never publish the
Advanta365 price on this site.
