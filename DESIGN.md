---
name: Neeraj Kumhar Portfolio
description: A minimal white glass portfolio — the Glass Ledger system.
direction: Glass Ledger
colors:
  bg: "#F5F5F7"
  surface: "#FFFFFF"
  glass: "rgba(255, 255, 255, 0.72)"
  glass-border: "rgba(255, 255, 255, 0.75)"
  text: "#1D1D1F"
  text-soft: "#6E6E73"
  text-faint: "#86868B"
  rule: "rgba(29, 29, 31, 0.10)"
  accent: "#0071E3"
  accent-hover: "#0077ED"
  on-accent: "#FFFFFF"
  shadow-glass: "0 10px 40px rgba(0, 0, 0, 0.06)"
  diff-easy: "#2E7D5B"
  diff-medium: "#A36A00"
  diff-hard: "#C0392B"
typography:
  family: "Inter"
  display-tracking: "-0.04em"
  body-size: "1.0625rem"
  body-line-height: 1.6
  mono: "system monospace, code blocks only"
rounded:
  panel: "28px"
  pill: "9999px"
  field: "16px"
---

# Design System: Neeraj Kumhar Portfolio

## Overview

**Creative North Star: "Glass Ledger"**

The portfolio is a clean white record of a developer who ships. White space does the organizing; soft glass surfaces hold the information; near-black Inter type carries the voice. Every route uses the same shell and the same quiet motion, so a visitor can skim the hero, scan the work, and reach the resume without the interface changing character.

There is one theme: light. The ground is `#F5F5F7`, panels float at `rgba(255, 255, 255, 0.72)` over `backdrop-filter: blur(20px) saturate(180%)`, and one blue accent (`#0071E3`) marks actions, active navigation, focus, selection, and links. There is no alternate theme, no toggle, and no stored preference.

**Key characteristics:**
- One near-white canvas; glass panels and pills are the only elevation.
- Inter for every display, body, label, and UI string. System monospace appears only inside code blocks.
- One blue accent, used only where something is interactive or active.
- 24–32px panel radii and pill-shaped controls; generous space instead of hairline grids.
- Twelve-column layouts, asymmetry where it helps, and consistent route-to-route rhythm.

## Colors

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#F5F5F7` | Page ground |
| `--surface` | `#FFFFFF` | Opaque surface reference |
| `--glass` | `rgba(255, 255, 255, 0.72)` | Panels, pills, popovers |
| `--glass-border` | `rgba(255, 255, 255, 0.75)` | Glass edge highlight |
| `--text` | `#1D1D1F` | Headings, primary copy |
| `--text-soft` | `#6E6E73` | Supporting copy |
| `--text-faint` | `#86868B` | Dates, metadata, quiet labels |
| `--rule` | `rgba(29, 29, 31, 0.10)` | Hairline dividers, field borders |
| `--accent` | `#0071E3` | Actions, active state, links, focus |
| `--accent-hover` | `#0077ED` | Hover state for the primary button |
| `--on-accent` | `#FFFFFF` | Text on the accent fill |
| `--shadow-glass` | `0 10px 40px rgba(0, 0, 0, 0.06)` | Soft ambient lift |
| `--diff-easy` | `#2E7D5B` | LeetCode easy difficulty |
| `--diff-medium` | `#A36A00` | LeetCode medium difficulty |
| `--diff-hard` | `#C0392B` | LeetCode hard difficulty |

The LeetCode difficulty colors are semantic data, not decoration; they are softened from their usual saturated counterparts so they stay calm on white. The body carries a near-invisible ambient wash (white at the top right, blue at 4% opacity at the left edge); it is atmosphere, never a colorful blob.

Contrast on the white ground: text ≈ 16:1, soft ≈ 5.4:1, faint ≈ 3.5:1 for non-essential metadata, accent ≈ 4.6:1, and white on accent ≈ 4.5:1. Essential text clears WCAG AA; faint is reserved for secondary metadata.

## Typography

One family, four loaded weights (400, 500, 600, 700), one display tracking value. Inter is used for display, body, and UI. System monospace is confined to `<code>` and `<pre>` inside article prose, never to labels, numbers, or navigation.

- **Display XL** (`clamp(2.75rem, 6.5vw, 5.25rem)`, 0.98 line-height, -0.04em, 700): hero name only.
- **Display LG** (`clamp(2rem, 4.2vw, 3.5rem)`, 1.04, -0.04em, 600): page titles and section headings.
- **Display MD** (`clamp(1.5rem, 2.6vw, 2.25rem)`, 1.14, -0.03em, 600): secondary headings.
- **Display SM** (`clamp(1.125rem, 1.8vw, 1.375rem)`, 1.25, -0.02em, 600): project, article, and role titles.
- **Statement** (`clamp(1.25rem, 2vw, 1.75rem)`, 1.35, -0.02em, 500): one sentence between headings and body.
- **Body** (1.0625rem / 1.6): reading copy, capped at 68ch; article prose runs to about 46rem.
- **Label** (0.75–0.9375rem): sentence case, medium weight, soft or faint; no uppercase tracking.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Numbers use `tabular-nums` where they align. No faux weights, no second face, no italic display.

## Layout

An 8px spacing grid: 8, 16, 24, 32, 48, 64, 80. Content lives in a `72rem` container with 1.25rem gutters on mobile, 2rem on tablet, and 2.5rem on desktop. A twelve-column grid drives asymmetric sections; cards collapse to one column below their breakpoint. Nothing has a fixed pixel width wider than a 360px viewport.

The floating navigation is a `glass-pill` fixed near the top with the wordmark, five route links, the LeetCode popover trigger, and the resume action. On small screens it becomes an icon button that opens a `glass-panel` sheet with the same focus, Escape, and scroll-lock behavior. `<main id="main">` carries top clearance for the floating header. The footer repeats the primary links under a hairline rule.

Route structure:

| Route | Composition |
| --- | --- |
| `/` | Hero with role line, statement, resume/projects CTAs, socials, framed portrait, stat strip, capability cards, selected projects, writing preview, contact close |
| `/about` | Intro with desk photo, details list, four skill cards, experience rows, one education section, second photo, contact close |
| `/projects` | Case studies, live GitHub repository rows, language filters, and loading/error/empty states |
| `/blog` | Featured article panel, earlier article panels, empty state |
| `/blog/:id` | Glass article panel with metadata, markdown prose, contact link, related articles, not-found state |
| `/contact` | Direct-channel glass panel and mailto composer glass panel |
| `*` | Centered glass 404 panel with routes back into the site |

Sections use 4rem vertical padding on mobile and 7rem on desktop. The shell and footer are identical across routes.

## Elevation, Depth, and Shapes

Depth comes from `backdrop-filter: blur(20px) saturate(180%)` plus the soft `--shadow-glass`; there are no hard offset shadows. Panels are 28px radius, pills are fully rounded, fields are 16px, and article imagery is rounded to 20px. Dividers are 1px `--rule`; outer glass edges are the lighter `--glass-border`.

The only overlap is the LeetCode popover, anchored to its control in the navigation pill. It keeps dialog semantics, closes on Escape and outside click, and uses the softened difficulty tokens for its bars.

## Icons

Lucide icons render through one `Icon` component so every glyph shares a 1.75 stroke and one of two sizes: `inline` (14px) beside supporting text and `control` (16px) in buttons and controls. Icons appear with external profiles, the resume download, mail links, menu controls, and repository star/fork counts. They are `aria-hidden` by default; icon-only controls carry an accessible name.

## Components

- **Primary button**: accent fill, white label, pill radius, 44px minimum height, icon after the label; hover uses `--accent-hover` with a 1px lift.
- **Ghost button**: translucent white fill, `--rule` border, pill radius; hover moves border and text to accent.
- **Text link**: Inter at 0.875rem, 44px minimum standalone target, accent on hover; underline only in prose and inline contexts.
- **Glass panel**: translucent surface, 28px radius, 1px glass border, soft shadow; holds related content without becoming a decorative card.
- **Field**: translucent white fill, 16px radius, 1px rule border, 44px minimum height; focus shows an accent border and a 3px accent halo.
- **LeetCode popover**: glass panel with `tabular-nums` counts, softened difficulty bars, Escape and outside-click dismissal.
- **Reveal**: content fades and lifts 18px once on intersection; no repeated animation on scroll.

## Motion and Accessibility

`Reveal` wraps sections with a 600ms opacity/transform transition at `threshold: 0.12` and an optional stagger delay. When `prefers-reduced-motion: reduce` is set, reveals render visible immediately and the global reduced-motion block collapses all animation and transition durations to `0.01ms`. Scroll behavior also becomes instant.

Focus is a 2px accent outline with 3px offset. Standalone controls are at least 44px tall, the mobile menu returns focus to its trigger on Escape, and the dialog popover is dismissable by keyboard. The single white theme is fixed before paint, so no stored preference can flash a dark frame. No horizontal overflow at 360px.

## Do's and Don'ts

- Do keep the palette to the white glass tokens plus the single blue accent and the three semantic difficulty colors.
- Do use space and glass panels to group content; let typography establish hierarchy.
- Do keep Inter everywhere in the UI, with monospace reserved for code blocks.
- Do verify AA contrast when changing a text or accent token.
- Do preserve 44px targets, the visible focus ring, reduced-motion behavior, and all live-data states.
- Don't add a theme toggle, a dark ground, or any stored theme state.
- Don't add colorful blobs, heavy gradients, or decorative glass that does not organize content.
- Don't add project screenshots, client logos, testimonials, or metrics that are not already in `PRODUCT.md` or the resume.
- Don't use monospace for labels, prose, or numbers; it belongs only in code blocks.
- Don't add a second accent, hard offset shadows, or square hairline ledger rows; they belong to an earlier direction.
