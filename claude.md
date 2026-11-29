# Portfolio website

Personal portfolio of Natasha Dian Mahardita, a Computer Science student at BINUS University and ERP Specialist intern. Target roles: Data Engineer, ERP Specialist, Backend Developer. The look is dark, calm and minimal.

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS, using arbitrary hex values such as `text-[#C97B84]`
- `lucide-react` for generic icons
- `@iconify-icons/simple-icons` and `@iconify-icons/devicon-plain` for brand logos (one import per icon)
- `next/image` for images. The profile photo is still a placeholder: `public/images/dummy.svg`

Check `package.json` for exact versions.

## Commands

- `npm run dev`: dev server
- `npm run build`: production build. Run it after changing imports, types or routes
- `npm run lint`

## Page structure

- `#profileSection`: the section wrapper. It is itself a 2-column grid (`grid grid-cols-1 lg:grid-cols-2`), so there is no inner container. inside this file, there is `#skill`: the skills strip, spans both columnsAbout Me text (left) and photo (right) sit side by side on large screens and stack on mobile
- `#projectsSection`: the projects section on the home page. Project detail pages link back to it
- `#heroSection` : the first section contain introducing and eye catching line to make reader interest
- `#experience` : the section contain my experience with unique front end, make the experience like time line but vertical.
- `#page` : wrapper for all the section

## Design system

Use only these colors. Ask before adding a new one.

| Use | Hex |
| --- | --- |
| Page background | `#15111A` |
| Raised surface (if one is needed) | `#1F1825` |
| Primary text | `#EDE6F0` |
| Muted text | `#8C8295` |
| Accent (labels, links) | `#C97B84` |
| Secondary accent (photo frame) | `#7C81A6` |

Skill group tints: Database `#C97B84`, Data engineering `#7C81A6`, Programming `#D9A66B`, Tools `#7FA99B`.

Repeated patterns:

- Section label: `text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]`
- Section heading: `text-3xl font-semibold leading-tight text-[#EDE6F0] sm:text-4xl`
- Body text: `text-sm leading-8 text-[#8C8295]`
- Section padding: `px-6 py-12 sm:px-10 lg:px-24`. Content blocks use `p-8 lg:p-12`
- No decorative lines beside labels. No extra wrapper containers or cards unless asked

## Skills strip (`ProfileSection`)

- Data lives in the `skillGroups` array. Each skill is `{ name, logo }`, or `{ name, icon }` with a Lucide icon when no brand logo exists (only Documentation today)
- To add a skill: import the icon (`@iconify-icons/simple-icons/<slug>`, or `devicon-plain` if Simple Icons lacks it), then add it to a group. Check the slug exists first, because a wrong slug breaks the build
- Chips show the logo only. Keep `title` and `aria-label` set to the skill name
- `Logo` renders Iconify data as inline SVG with `currentColor`. Each chip sets `--g` to its group color, and the CSS tints the icon, background and border from it
- Marquee rules that must stay true:
  - Render 4 identical copies of the list and animate `translateX(0)` to `translateX(-25%)`. Fewer copies leave a blank gap on wide screens
  - Copies after the first are `aria-hidden` and have the class `skill-clone`
  - On phones (under 640px) and with `prefers-reduced-motion`, the animation stops, the extra copies are hidden, and the strip becomes a swipeable row
  - The section keeps `grid-cols-1`, so the long track can't stretch the page sideways
- If the skill count shrinks a lot, check that 3 copies are still wider than the widest screen

## Navigation and motion

- Next.js turns off smooth scrolling on route changes, so `scroll-behavior: smooth` alone won't work for "Back to projects"
- The back link must use `<Link href="/#projects" scroll={false}>`, and the home page must render `<ScrollToHash />`, a small client component that calls `scrollIntoView({ behavior: "smooth" })`
- An optional fade-in lives in `app/template.tsx` with the `.page-in` class in `globals.css`
- Always respect `prefers-reduced-motion`

## Code conventions

- Components are server components by default. Add `"use client"` only when needed (for example `ScrollToHash`)
- React `key` must be a string or number, never an icon object
- Keep section-specific CSS next to the component, or in `globals.css`. Don't add new global styles for one section

## Known issues

- `className="allign-justify"` in About Me is a typo and does nothing. The real class is `text-justify`
- The first About Me paragraph is missing its final period
- The profile photo is a placeholder

## How to work with me

- For visual changes, describe or mock up the design first and wait for approval before editing code
- Keep explanations short and simple. When something breaks, say why in two or three sentences
- Don't rewrite my copy (About Me text, headings) unless I ask
- Don't add new containers, libraries or colors without asking
- Before saying a change is done, run `npm run build` and fix any type errors

## Git and file safety
- Never run git push. Ask me first
- Only edit source files (pages, components, styles, public/). Ask before touching config files such as - package.json, next.config.*, tsconfig.json or .env*
- Run npm run build and npm run lint before every commit
