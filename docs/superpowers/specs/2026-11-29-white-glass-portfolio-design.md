# Design: Glass Ledger — white, minimal portfolio rebuild

**Date:** 2026-11-29
**Status:** Approved by partner (approach + hero sketch approved in conversation; this document records that approval)

## Intent

Replace the visual art direction of Neeraj Kumhar's portfolio with a white, minimal, Apple-inspired interface built around glass surfaces. The existing site is a working, verified React + TypeScript + Vite + Tailwind SPA with six routes, real project/stats/blog data, a live GitHub feed, a contact mailto composer, and resume downloads. Those facts and behaviors stay. The *shell* is rebuilt: dark editorial ink and orange become white canvas, near-black type, restrained blue accent, and translucent glass panels.

Why: the partner asked for a whole-site remake with a minimal white look, glass effect, and inspiration from Apple's product pages. This is a visual direction change, not a content or feature change.

## Goals

- Make every route read as one calm, white, spacious system.
- Use glass (`backdrop-filter: blur/saturate`, translucent white fill, hairline light border, very soft shadow) on the floating nav, selected work panels, stat strip, and contact panel — not on every element.
- Preserve all routes, verified content, links, resume files, GitHub feed behavior, blog rendering, LeetCode stats, contact mailto, and current tests.
- Keep WCAG AA contrast, visible focus, 44px controls, reduced-motion support, and no horizontal overflow.
- Update `DESIGN.md` and `PRODUCT.md` so documentation no longer commits to dark/orange/no-glass.

## Non-goals

- No new routes, no backend, no CMS, no analytics, no form service.
- No invented experience, metrics, testimonials, clients, or project imagery.
- No 3D scenes, particle fields, heavy gradients, or decorative motion that delays reading.
- No dark theme: the partner approved fully replacing the dark direction with a single white theme. The theme toggle and `ThemeContext` are removed, not kept as a second theme.

## Anti-goals (what would make this fail)

- A site that looks like a generic glassmorphism template: colorful blobs, strong gradients, thick shadows, or glowing edges.
- Glass used so heavily that text contrast drops or scrolling becomes janky.
- Losing the real content, live data, or working interactions while chasing the look.

## Constraints

- Existing stack stays: React 18, TypeScript, Vite 5, Tailwind 3, react-router-dom 6, lucide-react, react-markdown, Vitest. No new runtime dependencies.
- Fonts already installed locally via `@fontsource`: Inter, Instrument Serif, IBM Plex Mono, DM Sans, Newsreader.
- Assets available: square portrait, two 3:2 photos, resume PDF/DOCX, favicon. No project screenshots exist.
- Static SPA on Vercel (`frontend/vercel.json` already handles routing).
- Content source of truth remains `src/data/profile.ts` and `src/data/blog.ts`.

## Approaches considered

1. **Glass Ledger (chosen)** — white canvas, floating translucent nav, glass work/stat/contact panels, Apple-like scale and restraint. Keep all routes and data; rewrite the design docs. Best match for the brief; one theme keeps CSS simple and fast.
2. **White glass as a second theme** — keep dark editorial default, add white glass toggle. Rejected: contradicts "minimal and white" and doubles styling and QA work.
3. **New information architecture** — rewrite sections and copy structure. Rejected: risks disturbing verified content and live data for no visual gain.

## How it will be built

### Visual system

- **Ground:** `#F5F5F7` (Apple-like neutral), with `#FFFFFF` surfaces. At most two extremely soft, near-white radial washes behind the hero; no visible color blobs.
- **Text:** primary `#1D1D1F`, secondary `#6E6E73`, faint `#86868B`. Accent `#0071E3` used only for primary CTA, active nav, link hover, and focus ring.
- **Glass:** `rgba(255, 255, 255, 0.72)` fill, `backdrop-filter: blur(20px) saturate(180%)`, `1px solid rgba(255,255,255,0.75)` border, `0 10px 40px rgba(0,0,0,0.06)` shadow. Larger 24–32px radii on panels; pill nav.
- **Type:** Inter only, loaded locally. Display `clamp(2.75rem, 6.5vw, 5.25rem)` with `-0.04em` tracking and tight line-height; body `1.0625rem / 1.6`; mono metadata is replaced by Inter with `tabular-nums` and letter-spacing where needed. Maximum two families — this uses one.
- **Spacing:** 4px/8px scale, 80–120px section rhythm on desktop, 48–64px on mobile, max container width 72rem, 20–40px gutters.
- **Motion:** 150–250ms ease-out for hover/focus; simple opacity/translate reveal on scroll with `prefers-reduced-motion` bypass. No parallax or scroll-jacking.

### Page structure

- **Global:** skip link; floating glass pill header with logo, nav, resume shortcut; mobile glass sheet menu with focus trap, Escape, inert background (existing behavior preserved); soft ground wash; shared footer.
- **Home:** the approved hero composition places the oversized headline, role/location line, statement, two CTAs (View work, Resume), and social links on the left, with the portrait in a soft glass frame on the right at desktop; the stat strip sits directly beneath the hero across the full container. Below that: capability glass cards, selected work rows, writing preview, contact close. This matches the text sketch the partner approved.
- **About:** intro with the existing 3:2 desk photo in a glass frame, fact list, skills grouped in four glass cards, experience and education rows, closing with the second existing 3:2 photo in a glass frame. Both photos are kept — dropping existing verified assets would be a content loss, not a visual gain. Builder call recorded because the partner did not specify their placement.
- **Projects:** header, live GitHub repository feed with loading/error/filter/empty states, featured project panels with real stacks and outcomes.
- **LeetCode popover:** the three difficulty colours survive as semantic data, not decoration, but are softened for the white ground: easy `#2E7D5B`, medium `#A36A00`, hard `#C0392B`. Numerals use Inter with tabular figures. Builder call: stripping them would remove a real distinction; leaving the old saturated palette would clash with the restrained ground.
- **Blog / Blog post:** article list and markdown article view, readable width, glass metadata panel.
- **Contact:** glass panel with direct channels and the existing mailto composer; validation and success/error states preserved.
- **404:** same visual system.

### Code changes

- `src/index.css`: replace all theme variables and dark rules with the white/glass token set; add `.glass` utility and reduced-motion handling.
- `src/context/ThemeContext.tsx`: delete; remove provider from `App.tsx` and toggle buttons from `Layout.tsx`.
- `src/components/Layout.tsx`: rebuild as glass pill header + mobile sheet + footer, keeping accessibility behavior.
- All page components: restyle to new tokens and glass surfaces; keep their data hooks and interactions.
- `DESIGN.md` and `PRODUCT.md`: rewrite art direction, brand commitments, and do/don't lists to match the white glass system; record that dark theme and the old orange accent are retired.
- Tests: update `LeetCodeStats.test.tsx` and `useDismissable.test.tsx` only if DOM/class assumptions changed; keep behavior intact.

### Left to the builder

- Exact copy refinements within verified facts.
- Minor spacing/radius tuning while implementing; no new visual language.

## Verification

- `npm run build`, `npm run lint`, `npm test` in `frontend/`.
- Manual route check at desktop and mobile widths: `/`, `/about`, `/projects`, `/blog`, a blog post, `/contact`, 404.
- Contrast check on white ground: `#1D1D1F`, `#6E6E73`, `#0071E3` clear AA; glass panels keep text legible over the soft ground wash.
- Confirm reduced-motion disables reveals and no horizontal overflow at 360px.
