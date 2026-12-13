# Echofive overhaul: "Counsel" (quiet boutique advisory)

Status: approved 2026-12-13. Supersedes the visual sections of the "Briefing" identity. Content rules, Advanta365 facts and verification rules in PRODUCT.md and docs/CONTENT.md still apply.

## Context

The owner says the site looks cheap: a low-brow option for buyers who want a deeply high-quality firm. The live site (reviewed at 1440px) is well built but reads as a software startup, not a senior advisory practice:

- Startup styling: Geist and Geist Mono (Next.js defaults), pill buttons with arrows, mono "(03) Services" labels, a giant footer wordmark, a phone-signal-bars logo.
- A playful highlighter blue behind headline words; a saturated blue ADKAR bar block.
- Thin, padded proof: four giant numerals, one of which ("365") is Microsoft 365 Fundamentals, an entry-level certification.
- Client names set as acronyms (DND, SSC, TBS), repeated three times on the home page.
- Grey-bar "document covers" for Advanta365 that read as wireframes; "Illustrative" exhibit charts used as decoration.
- The talk poster (`public/talk-poster.jpg`) is a Zoom capture with another company's orange slide branding.

The git history shows 8 prior identity swaps (palette, font, motif). This overhaul changes the information hierarchy and the proof presentation as well as the visuals, or it will land where the others did.

**User decisions:** no new assets (use only existing content); keep the current positioning (firm voice, never centers one person, no headcount); direction "quiet boutique advisory"; replace the logo with a refined wordmark.

## Approach

There's one sensible way: keep the stack (Next.js 16, Tailwind v4), the content layer (`lib/content/*`, `lib/site.ts`), the contact API and validation, and the check scripts. Replace the design system and recompose every page.
- Rebuilding the stack gains nothing; the problem is presentation, not code.
- A palette/font-only pass repeats the previous 8 attempts.

## Design system ("Counsel")

**Palette** (semantic tokens kept: `bg`, `surface`, `fg`, `fg-2`, `fg-3`, `rule`, `accent`; tone classes renamed `tone-paper`, `tone-stone`, `tone-ink`):

| Token | Paper `#F8F6F1` | Stone `#EFEBE3` | Ink `#17181C` |
| --- | --- | --- | --- |
| `fg` | `#17181C` (16.4:1) | same (14.9:1) | `#F3F0EA` (15.6:1) |
| `fg-2` | `#44464D` (8.7:1) | same (7.9:1) | `#C9C6BF` (10.4:1) |
| `fg-3` | `#64656C` (5.4:1) | same (4.9:1) | `#9C9A94` (6.3:1) |
| `accent` | claret `#7A2331` (9.2:1) | same (8.4:1) | sand `#D8B79A` (9.4:1) |
| `rule` / `field-rule` | `#DDD6CA` / `#7C7A75` (4.0:1) | `#D3CBBE` | `#2C2D33` / `#6E6C67` |

Used sparingly: claret only for links, focus, small rules and active states. No gradients, no highlighter, no saturated fills. Ink bands: at most one per page plus the footer.

**Type** (self-hosted OFL woff2 via `next/font/local`, sourced from `@fontsource-variable/source-serif-4` and `@fontsource-variable/libre-franklin`; copy the files into `app/fonts`, no runtime dependency):
- Source Serif 4 (variable, optical sizes): headings, statements, pull quotes, numerals. Moderate display sizes; hero max about 6rem, not 10.5rem. Normal tracking.
- Libre Franklin: body, navigation, labels, buttons.
- No monospace anywhere. Section labels are small sans in `fg-3`, sentence case, with a short claret rule. Remove the "(03)" and "Exhibit 01" numbering.
- Replace the OG fonts in `app/fonts/og` with static TTFs of the same two families.

**Components:**
- `ui/Button`: square corners (2px radius), solid ink primary, ruled secondary, plain colour transition on hover. No rising fill and no arrow on primary actions; the external-link arrow is kept.
- `ui/Logo`: a typeset wordmark, "Echofive" in Source Serif 4 with "Solutions" as small sans tracked beneath (lockup) or beside it (compact). An "E" monogram for the favicons. Regenerate `app/icon.svg`, `app/apple-icon.png` and `app/favicon.ico` (ImageMagick is available).
- Delete `ui/Mark` (highlighter), `ui/Index`, `ui/Exhibit`, `home/ClientMarquee`, `exhibits/AdoptionGap` and `exhibits/AdkarBars`, plus the CSS for them. Keep `ui/Lines` only if it is retuned to a plain fade.
- Motion: one subtle fade-rise via the existing `MotionRoot`. Keep reduced-motion and the no-JS guarantees.
- Header: wordmark, four nav links, a square "Start a conversation" button; a solid paper ground on scroll (no frosted glass).
- Footer: ink band with the address, nav columns, legal lines and disclaimer. No giant wordmark.

## Page compositions (existing content only)

**Home** (`app/page.tsx`):
1. Hero: "Change that lands. Tools that get used." with the lead, one primary button and one text link. A ruled credentials line beneath: 30+ years in practice · Secret Level II clearance · Prosci ADKAR certified (2009, 2016).
2. Clients, once: a three-column directory by sector (Government of Canada; Crown corporations and agencies; Enterprise and non-profit), set in full names ("Department of National Defence", not "DND"). This is the strongest real proof, so it sits second.
3. Why rollouts stall: an editorial essay on stone, the three causes as numbered prose, ending on the "technology was never the hard part" line as a pull quote.
4. Practice areas: the six services as a refined ruled list (title, one-line outcome, link).
5. Method: Prosci ADKAR as a typographic five-step sequence (letter, stage, one line). No bars.
6. On the record: the SSC talk as a typeset feature (title, venue, summary). The video loads on click; the poster is replaced by a typeset ink card because the current image carries third-party branding.
7. Advanta365: "Our toolkit". Counts as a quiet ruled row, and covers redrawn as typeset title pages (product name, document title, phase, format) rather than grey bars.
8. Closing: "Planning a rollout, or rescuing one?"

**Inner pages** get the same system, the same `site/PageHero` (rebuilt), and the same `site/Closing`:
- **Services:** six long-form sections. Keep the rollout span diagram only as a quiet ruled table (it carries information); drop the "Exhibit" framing.
- **Approach:** problem, ADKAR (typographic), engagement model.
- **Advanta365:** typeset covers, contents, phases as a ruled list, samples, purchase.
- **About:** firm story, a founder section in the current firm-first voice (remove the business-card mockup), a credentials ledger (title, issuer, year; Microsoft 365 Fundamentals listed last at normal size), and the client directory.
- **Contact:** refined form with the same `ContactForm` logic, restyled.
- **Privacy, Accessibility, 404, error:** restyle only.

**Credentials ledger order:** Prosci ADKAR (2009, 2016), Secret Level II, Langevin Certified Instructor/Facilitator, Langevin Certified Training Manager/Director, Microsoft 365 Certified: Fundamentals.

## Content changes (no new facts)

- `lib/content/shared.ts`: drop `proof` giant-numeral short forms (or reduce them to the three-item credentials line). Reorder `credentials.items` as above. Clients already carry full names; components switch to `name`.
- `lib/content/home.ts`, `pages.ts` and the others: adjust labels and headings only where the new structure needs them, and remove exhibit captions that no longer render. Keep the two taglines.
- `npm run check:copy` rules must still pass (no em dashes, 30+ years, no Advanta365 price or analytics claims).

## Critical files

- `app/globals.css` (tokens, tones, type scale, components): rewritten.
- `app/layout.tsx` (fonts, themeColor), `app/fonts/*`, `lib/og.tsx` (share cards), app icons.
- `components/ui/{Button,Logo}.tsx`, `components/site/{Header,Footer,PageHero,Closing,Talk,MobileCta}.tsx`.
- `components/home/*`, then `components/{services,approach,advanta,about,contact,legal}/*`.
- `DESIGN.md` and `PRODUCT.md` (aesthetic direction; add "Briefing" to the anti-references), `README.md` identity line.

## Execution order and checkpoint

0. Save this design as `docs/superpowers/specs/2026-12-13-counsel-identity-design.md`.
1. Design system: fonts, tokens, buttons, logo, header, footer, closing.
2. Home page.
3. **Checkpoint:** screenshots of the home page at 1440 and 390 go to the user for sign-off before any inner page is touched. Adjust palette and type here if needed.
4. Inner pages, OG cards, icons, docs.
5. Verification, then commit to `claude/affectionate-pasteur-npf01h`, push, and open a draft PR.

## Verification

- `npm run lint`, `npm run typecheck`, `npm run check:copy` and `npm run build` all pass.
- `npx next start -p 3100` then `npm run check:ui`: axe WCAG 2.1 AA, one h1, no horizontal overflow from 360px, images with alt, internal links resolve, content visible without JS.
- `npm run shoot -- --seg / /services /approach /advanta365 /about /contact` at 360, 390, 768, 1024 and 1440. Review each screenshot for hierarchy, leftover old-system artefacts (mono, pills, highlighter, signal bars) and spacing.
- Check `/opengraph-image` and the icons render.
- Grep for removed symbols (`Mark`, `Exhibit`, `Index`, `font-mono`, `label` utility, `#86c1ff`, `#2348f5`) to confirm nothing is orphaned.
