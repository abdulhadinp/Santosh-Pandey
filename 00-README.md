# Santosh Pandey Website — Build Kit

Four files, meant to be dropped into one empty folder and used with Claude
Code:

1. **01-RESEARCH.md** — verified facts about Santosh Pandey (bio, timeline,
   ventures, press, sources). The source of truth.
2. **02-CONTENT.md** — actual section-by-section website copy, ready to use.
3. **03-DESIGN-DIRECTION.md** — the visual direction: why the last attempt
   felt generic/AI-made, and specifically what to do instead (palette, type,
   layout, motion, non-negotiables).
4. **04-CLAUDE-CODE-PROMPT.md** — the exact message to paste into Claude Code,
   plus setup and deploy steps.

## How to use this

1. Create an empty folder for the project.
2. Put files 01–04 (this README is optional but fine to include too) in it.
3. Open the folder in Claude Code.
4. Copy the fenced prompt block from `04-CLAUDE-CODE-PROMPT.md` and send it as
   your first message.
5. Work through sections with Claude Code, supplying real photos/links/email
   as it asks for the `[TODO: ...]` items.
6. Deploy to Vercel, then attach the custom domain.

## What's still needed from Santosh before the site can go fully live

- A real contact email address
- Real photography (portrait + a handful of "in action" shots — events, WEF,
  Yango driver events, teaching)
- Confirmation of which social links to include (Instagram/Facebook/YouTube?)
- Live URLs (if any) for Offering Happiness, Oho Cake, and Nepal Center for
  Political Leadership, so the venture cards can link out
- Sign-off on which headline/positioning option from 02-CONTENT.md §1 to use
