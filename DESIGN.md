---
name: Neeraj Kumhar Portfolio
description: Compact glass minimalism — frosted surfaces, Inter, one blue accent.
direction: Compact Glass
colors:
  bg: "#F5F5F7"
  surface: "#FFFFFF"
  glass: "rgba(255, 255, 255, 0.72)"
  glass-border: "rgba(255, 255, 255, 0.75)"
  text: "#1D1D1F"
  text-soft: "#6E6E73"
  text-faint: "#86868B"
  rule: "rgba(29, 29, 31, 0.10)"
  rule-strong: "rgba(29, 29, 31, 0.16)"
  accent: "#0071E3"
  accent-hover: "#0077ED"
  on-accent: "#FFFFFF"
  shadow-glass: "0 8px 28px rgba(0, 0, 0, 0.05)"
  diff-easy: "#2E7D5B"
  diff-medium: "#A36A00"
  diff-hard: "#C0392B"
typography:
  family: "Inter"
  display-tracking: "-0.03em"
  body-size: "0.9375rem"
  body-line-height: 1.55
  mono: "system monospace, code blocks only"
rounded:
  panel: "14px"
  pill: "9999px"
  field: "10px"
---

# Design System: Neeraj Kumhar Portfolio

## Overview

**Creative North Star: "Compact Glass"**

A quiet, minimal record of a developer who ships. Frosted white surfaces hold real evidence over a near-white ground; nothing competes with the person or the work. Components stay small and dense, so a visitor can skim the hero, scan the work, and reach the resume without scrolling past decoration.

There is one theme: light. The ground is `#F5F5F7`, panels float at `rgba(255, 255, 255, 0.72)` with `backdrop-filter: blur(18px) saturate(160%)`, and one blue accent (`#0071E3`) marks actions, active navigation, focus, selection, and links. There is no alternate theme, no toggle, and no stored preference.

**Key characteristics:**
- One near-white canvas; frosted glass panels and pill-shaped controls are the only elevation.
- Inter for every display, body, label, and UI string. System monospace appears only inside code blocks.
- One blue accent, used only where something is interactive or active.
- Compact type scale, 36px controls, 14px panel radii, and tight 8px-grid spacing.
- Twelve-column layouts with small gaps and consistent route-to-route rhythm.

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
| `--rule-strong` | `rgba(29, 29, 31, 0.16)` | Stronger borders, ghost controls |
| `--accent` | `#0071E3` | Actions, active state, links, focus |
| `--accent-hover` | `#0077ED` | Hover state for the primary button |
| `--on-accent` | `#FFFFFF` | Text on the accent fill |
| `--shadow-glass` | `0 8px 28px rgba(0, 0, 0, 0.05)` | Soft ambient lift |
| `--diff-easy` | `#2E7D5B` | LeetCode easy difficulty |
| `--diff-medium` | `#A36A00` | LeetCode medium difficulty |
| `--diff-hard` | `#C0392B` | LeetCode hard difficulty |

The LeetCode difficulty colors are semantic data, not decoration. The body carries a near-invisible ambient wash (white at the top right, blue at 4% opacity at the left edge); it is atmosphere, never a colorful blob.

Contrast on the white ground: text ≈ 16:1, soft ≈ 5.4:1, faint ≈ 3.5:1 for non-essential metadata, accent ≈ 4.6:1, and white on accent ≈ 4.5:1. Essential text clears WCAG AA; faint is reserved for secondary metadata.

## Typography

One family, four loaded weights (400, 500, 600, 700), compact tracking. Inter is used for display, body, and UI. System monospace is confined to `<code>` and `<pre>` inside article prose.

- **Display XL** (`clamp(2rem, 4vw, 3rem)`, 1.06 line-height, -0.03em, 700): hero name only.
- **Display LG** (`clamp(1.5rem, 2.6vw, 2rem)`, 1.15, -0.025em, 600): page titles and section headings.
- **Display MD** (`clamp(1.125rem, 1.8vw, 1.375rem)`, 1.2, -0.02em, 600): secondary headings.
- **Display SM** (`clamp(1rem, 1.3vw, 1.125rem)`, 1.25, -0.01em, 600): project, article, and role titles.
- **Statement** (`clamp(0.9375rem, 1.4vw, 1.125rem)`, 1.45, 500): one sentence between headings and body.
- **Body** (0.9375rem / 1.55): reading copy, capped at 60ch; article prose runs to about 40rem.
- **Label** (0.75–0.8125rem): sentence case, medium weight, soft or faint; no uppercase tracking except the 404 marker.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Numbers use `tabular-nums` where they align. No faux weights, no second face, no italic display.

## Layout

An 8px spacing grid at compact steps: 4, 8, 12, 16, 20, 24, 32. Content lives in a `60rem` container with 1rem gutters on mobile, 1.5rem on tablet, and 2rem on desktop. A twelve-column grid drives asymmetric sections; cards collapse to one column below their breakpoint. Nothing has a fixed pixel width wider than a 360px viewport.

The floating navigation is a `glass-pill` fixed near the top with the wordmark, five route links, the LeetCode popover trigger, and the resume action. On small screens it becomes an icon button that opens a `glass-panel` sheet with the same focus, Escape, and scroll-lock behavior. `<main id="main">` carries top clearance for the floating header. The footer repeats the primary links under a hairline rule.

Route structure:

| Route | Composition |
| --- | --- |
| `/` | Hero with role line, statement, resume/projects CTAs, socials, framed portrait, stat strip, capability cards, selected projects, writing preview, contact close |
| `/about` | Intro with desk photo, details list, four skill cards, experience rows, one education section, contact close |
| `/projects` | Case studies, live GitHub repository rows, language filters, and loading/error/empty states |
| `/blog` | Featured article panel, earlier article panels, empty state |
| `/blog/:id` | Glass article panel with metadata, markdown prose, contact link, related articles, not-found state |
| `/contact` | Direct-channel glass panel and mailto composer glass panel |
| `*` | Centered glass 404 panel with routes back into the site |

Sections use 2.5rem vertical padding on mobile and 4rem on desktop. The shell and footer are identical across routes.

## Elevation, Depth, and Shapes

Depth comes from `backdrop-filter: blur(18px) saturate(160%)` plus the soft `--shadow-glass`; there are no hard offset shadows. Panels are 14px radius, pills are fully rounded, fields are 10px, and article imagery is rounded to 8px. Dividers are 1px `--rule`; outer glass edges are the lighter `--glass-border`.

The only overlap is the LeetCode popover, anchored to its control in the navigation pill. It keeps dialog semantics, closes on Escape and outside click, and uses the softened difficulty tokens for its bars.

## Icons

Lucide icons render through one `Icon` component so every glyph shares a 1.75 stroke and two sizes: `inline` (12px) beside supporting text and `control` (14px) in buttons and controls. Icons appear with external profiles, the resume download, mail links, menu controls, and repository star/fork counts. They are `aria-hidden` by default; icon-only controls carry an accessible name.

## Components

- **Primary button**: accent fill, white label, pill radius, 36px minimum height, icon after the label; hover darkens the accent.
- **Ghost button**: translucent white fill, `--rule` border, pill radius; hover moves border and text to accent.
- **Text link**: Inter at 0.75–0.8125rem, 36px minimum standalone target, accent on hover; underline only in prose and inline contexts.
- **Glass panel**: translucent surface, 14px radius, 1px glass border, soft shadow; holds related content without becoming a decorative card.
- **Field**: translucent white fill, 10px radius, 1px rule border, 36px minimum height; focus shows an accent border and a 2px accent halo.
- **LeetCode popover**: glass panel with `tabular-nums` counts, softened difficulty bars, Escape and outside-click dismissal.
- **Reveal**: content fades and lifts 10px once on intersection; no repeated animation on scroll.

## Motion and Accessibility

`Reveal` wraps sections with a 400ms opacity/transform transition at `threshold: 0.12` and an optional stagger delay. When `prefers-reduced-motion: reduce` is set, reveals render visible immediately and the global reduced-motion block collapses all animation and transition durations to `0.01ms`. Scroll behavior also becomes instant.

Focus is a 2px accent outline with 2px offset. Standalone controls are at least 36px tall, the mobile menu returns focus to its trigger on Escape, and the dialog popover is dismissable by keyboard. The single white theme is fixed before paint, so no stored preference can flash a dark frame. No horizontal overflow at 360px.

## Do's and Don'ts

- Do keep the palette to the white glass tokens plus the single blue accent and the three semantic difficulty colors.
- Do use frosted surfaces and compact spacing to group content; let typography establish hierarchy.
- Do keep Inter everywhere in the UI, with monospace reserved for code blocks.
- Do verify AA contrast when changing a text or accent token.
- Do preserve 36px targets, the visible focus ring, reduced-motion behavior, and all live-data states.
- Don't add a theme toggle, a dark ground, or any stored theme state.
- Don't add colorful blobs, heavy gradients, or decorative glass that does not organize content.
- Don't add project screenshots, client logos, testimonials, or metrics that are not already in `PRODUCT.md` or the resume.
- Don't invent experience, metrics, testimonials, or clients.
- Don't reintroduce the warm paper palette or serif typography from the classical direction.
