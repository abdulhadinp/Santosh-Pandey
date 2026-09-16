# Design Direction — Santosh Pandey Website

Goal: a site that reads like it was designed by a real studio for a Forbes 30
Under 30 entrepreneur/executive — editorial, confident, warm, credible. Not a
"pure dark theme with a gradient blob and Inter font" AI-generated template.

## What went wrong last time (avoid repeating this)

- All-dark, low-contrast theme with no real content density
- Generic hero: big centered heading, vague subtext, one CTA button, gradient
  background — no photo, no proof, no specificity
- No real biography, timeline, or achievements — just placeholder-sounding text
- Looks like every other "Claude Code portfolio" output: same font stack,
  same spacing rhythm, same card shadows

## Direction to take instead

1. **Editorial / magazine feel, not "SaaS landing page" feel.** Think profile
   feature in a business magazine — generous whitespace, a strong pull-quote
   treatment, a real timeline, a press/recognition strip, not a stack of
   identical rounded cards with icons.
2. **Light-first, not dark-first.** A confident off-white/cream base
   (`#FAF8F4`–`#F5F2EC` range) with near-black text reads more premium and
   "executive" than dark mode for this kind of personal-brand site. Offer a
   dark mode toggle, but the default should be light.
3. **One deliberate accent color used sparingly**, not a rainbow gradient.
   Good options tied to the person: a deep crimson/vermillion (nods to the
   Nepali flag without being literal/kitsch), or a warm amber/gold (nods to
   "Forbes," achievement, gravitas). Use it for links, the timeline spine,
   small tags/badges — never as a full-bleed background.
4. **Typography does the heavy lifting.** Pair a serif or high-contrast
   display face for headlines (e.g. a Georgia/Tiempos/Fraunces-style serif,
   or a bold grotesque like a condensed Neue Haas/General Sans) with a clean
   humanist sans for body text (Inter is fine for body copy, just don't also
   use it for every headline — that's the tell). Big, confident headline
   sizes (clamp 2.5rem–5rem), tight line-height, generous body line-height
   (1.6–1.7).
5. **Real photography placeholders, not icon soup.** Reserve clearly marked
   image slots for: hero portrait, 3–5 "in action" photos (events, Yango
   partner-driver events, WEF/Davos, teaching), and a proper OG image. Until
   real photos are supplied, use solid-color placeholder blocks with a label
   (`[Portrait — Santosh, WEF Kathmandu Hub event, 2023]`) rather than stock
   photography or AI-generated headshots — the client will swap these in.
6. **The timeline is the centerpiece**, not an afterthought. Build a real
   vertical (or horizontal-scroll on desktop) timeline component using the
   13 milestones in `02-CONTENT.md` §3 — with year markers, a connecting
   spine line in the accent color, and alternating left/right content blocks
   on desktop, single column on mobile.
7. **Motion should be subtle and purposeful**, not decorative for its own
   sake: fade/slide-up on scroll for section entries (Framer Motion
   `whileInView`), a subtle parallax on the hero portrait, an animated
   counter for the stat strip. Avoid: spinning gradients, particle
   backgrounds, cursor-follow blobs — these are the biggest "AI slop" tells.
8. **Density and specificity over minimalism.** This person has 13 years of
   real, specific achievements — the site should feel information-rich (like
   a well-designed résumé site or a Forbes profile page), not a single-page
   app with three sentences and a lot of empty space.

## Reference points (describe to Claude Code as *style references*, not to be copied pixel-for-pixel or scraped)

Ask Claude Code to look at the general genre of:
- High-end personal/executive portfolio sites for founders and public
  figures (the kind built by boutique branding studios) — editorial layout,
  strong typography, real timelines and press strips.
- Long-form magazine profile pages (e.g. how a major business publication
  lays out a founder profile: big pull quotes, pull-out stat callouts,
  photo essays between text blocks).
- Award/fellowship program alumni pages (e.g. how WEF or Forbes present a
  30-under-30 style honoree) for the "recognition strip" treatment.

Do **not** literally copy any specific real site's code, layout file, or
proprietary design system — use these only as a genre/mood reference for
layout conventions (grid rhythm, type pairing, section order).

## Color palette (starting point, adjust to taste)

- Background: `#FAF8F4` (light) / `#12100D` (dark mode)
- Text (primary): `#1A1714`
- Text (muted): `#5C5750`
- Accent (primary): `#B5231D` (deep crimson) — used for links, timeline spine, small badges
- Accent (secondary, optional): `#C9A24B` (muted gold) — used for the "Forbes 30 Under 30" badge only
- Borders/dividers: `#E7E1D6`

## Type pairing (starting point)

- Display/headings: a serif or high-contrast display font — e.g. **Fraunces**,
  **Newsreader**, or **Playfair Display** (Google Fonts, all free) — weight
  600–700 for headings.
- Body: **Inter** or **General Sans** at 400/500, 16–18px base.
- Small caps / eyebrow labels: same sans, letter-spaced, uppercase, small size,
  muted color.

## Layout / sections (in order)

1. Hero (portrait + headline + stat strip)
2. About (bio + pull quote)
3. Journey (timeline)
4. Work / Ventures (card grid — 4 cards)
5. Recognition (press/award strip)
6. Teaching & Speaking (simple list)
7. Writing (Medium post list)
8. Contact / Footer

## Non-negotiables

- Fully responsive, mobile-first build (this will be viewed heavily on phones
  in Nepal).
- Real semantic HTML and accessible markup (proper heading hierarchy, alt
  text placeholders, sufficient contrast ratios even with the crimson accent).
- Fast: optimize images (`next/image`), avoid heavy unused JS libraries,
  keep Lighthouse performance in mind.
- No lorem ipsum, no "Lorem" placeholder headings, no stock "Jane Doe /
  Company Inc." style filler anywhere — every visible string should come from
  `02-CONTENT.md` or be an explicit `[TODO: ...]` placeholder visible in code
  comments, not rendered as fake content.
