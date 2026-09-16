# Paste this into Claude Code

Copy everything in the fenced block below as your first message to Claude
Code, inside this project folder (with `01-RESEARCH.md`, `02-CONTENT.md`, and
`03-DESIGN-DIRECTION.md` sitting next to it).

```
I'm building a personal/professional website for Santosh Pandey — a
Kathmandu-based entrepreneur, political strategist, and educator. He's
Country Manager at Yango Nepal, co-founder of Offering Happiness and Oho
Cake, and a Forbes 30 Under 30 Asia 2022 honoree.

Before writing any code, read these three files in this folder fully:
- 01-RESEARCH.md — verified facts, timeline, bio, press quotes. This is the
  single source of truth. Do not invent any fact, number, date, or quote
  that isn't in this file.
- 02-CONTENT.md — the actual website copy for every section, ready to use.
  Use this copy directly (light editing for flow is fine) instead of
  generating your own generic placeholder copy.
- 03-DESIGN-DIRECTION.md — the visual design direction, color palette, type
  pairing, layout order, and an explicit list of "AI-generated template"
  mistakes to avoid (all-dark theme, generic centered hero with gradient
  blob, icon-soup cards, lorem-ipsum-feeling copy, spinning/particle
  backgrounds).

The previous attempt at this site (built with you, Claude Code) came out
pure dark, boring, low on real content, and generic-looking. I need this
attempt to look and feel like a real studio built it for a public figure —
editorial, confident, specific, information-rich — not a generic SaaS
landing page template. Follow 03-DESIGN-DIRECTION.md closely, especially the
"what went wrong last time" and "non-negotiables" sections.

Build requirements:
- Next.js 14+ (App Router), TypeScript, Tailwind CSS.
- Framer Motion for subtle, purposeful scroll animations only (fade/slide-up
  on scroll, animated stat counters, subtle hero parallax) — nothing gimmicky.
- Use shadcn/ui components only where they genuinely help (e.g. a dialog for
  an image lightbox); don't let the whole site look like an unstyled
  shadcn/ui demo.
- Content structure: put the bio, timeline entries, ventures, recognition
  items, and writing/Medium post list into typed data files under `/data`
  (e.g. `data/timeline.ts`, `data/ventures.ts`, `data/writing.ts`) rather
  than hardcoding them inline in JSX, so they're easy to edit later without
  touching layout code.
- Sections, in this order: Hero, About, Journey (timeline), Work/Ventures
  (card grid), Recognition/press strip, Teaching & Speaking, Writing
  (Medium links), Contact/Footer. Full section content is in
  02-CONTENT.md.
- For anything marked `[TODO: ...]` in 01-RESEARCH.md or 02-CONTENT.md
  (email address, social handles, venture logos/links, real photography),
  implement it as a clearly named constant or clearly labeled placeholder
  block in code — do not render fake/invented data as if it were real.
- Image handling: use `next/image`. For photos we don't have yet, render a
  labeled placeholder block (not a stock photo, not an AI-generated face)
  so it's obvious where to drop in real photography later, and tell me
  exactly which files to replace and at what path/dimensions.
- Fully responsive, mobile-first. Accessible semantic HTML, proper heading
  hierarchy, sufficient color contrast, keyboard-navigable nav and any
  interactive components.
- Dark mode: implement a toggle, but the DEFAULT theme on load is the light
  editorial theme described in 03-DESIGN-DIRECTION.md, not dark.
- SEO: proper `metadata` in the App Router (title, description, OG tags) using
  the meta copy at the top of 02-CONTENT.md.
- Performance-conscious: no heavy unused dependencies, optimize fonts via
  `next/font`, keep Lighthouse performance/accessibility in mind.
- Set this up so it deploys cleanly to Vercel with zero extra config (I'll
  connect a custom domain myself after deploying).

Work section by section: start with the design system (colors, type,
spacing tokens in Tailwind config) and the Hero + About sections first, show
me the result, then continue through Journey, Work, Recognition, Teaching,
Writing, and Contact/Footer. After each section, briefly tell me what
placeholder content (photos, links, email) I still need to supply.
```

---

## Before you paste this into Claude Code

1. Put `01-RESEARCH.md`, `02-CONTENT.md`, and `03-DESIGN-DIRECTION.md` in the
   same empty project folder as this file.
2. Open that folder in Claude Code (`claude` in the terminal, in that
   directory, or open it as the working directory in the desktop app).
3. Paste the fenced prompt above as your first message.
4. If Claude Code asks about missing details (email address, real photos,
   Instagram/Facebook handles, live URLs for Offering Happiness / Oho Cake /
   Nepal Center for Political Leadership), those are the `[TODO: ...]` items
   flagged in `01-RESEARCH.md` §6 and `02-CONTENT.md` — get them from Santosh
   directly rather than guessing.
5. Once you're happy with the local build (`npm run dev`), push the repo to
   GitHub and import it into Vercel, or run `vercel` directly from the
   project folder — then attach the custom domain in Vercel's project
   settings once it's live.

## Optional follow-up prompts (use after the first build lands)

- "Swap in these real photos at [paths] and adjust the hero/timeline photo
  aspect ratios accordingly."
- "Add a lightweight `/press` page listing every article/mention, pulling
  from a `data/press.ts` file."
- "Add a simple contact form using [Formspree/Resend/etc.] that emails
  submissions to [address]."
- "Wire up basic analytics (Vercel Analytics or Plausible)."
