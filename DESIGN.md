---
name: Neeraj Kumhar Portfolio
description: An editorial working record for a full-stack developer.
colors:
  ink: "#19191B"
  ink-raised: "#202023"
  ink-sunken: "#141416"
  paper: "#F2EFE9"
  paper-raised: "#FAF8F3"
  paper-sunken: "#E8E4DB"
  text: "#F2EFE9"
  text-soft: "#AAA5A0"
  text-faint: "#8C8781"
  rule: "#2C2C30"
  rule-strong: "#3D3D42"
  signal: "#F15A24"
  signal-hover: "#FF6A33"
  signal-light: "#B23C08"
  on-signal: "#19191B"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, Cambria, serif"
    fontSize: "clamp(2.75rem, 6.4vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Instrument Serif, Georgia, Cambria, serif"
    fontSize: "clamp(1.95rem, 3.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Instrument Serif, Georgia, Cambria, serif"
    fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "DM Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.01em"
rounded:
  none: "0"
spacing:
  section-mobile: "3.75rem"
  section-desktop: "5.5rem"
  container: "78rem"
  gutter-mobile: "1.25rem"
  gutter-tablet: "2rem"
  gutter-desktop: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.25rem"
    height: "2.9rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-hover}"
    textColor: "{colors.on-signal}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.25rem"
    height: "2.9rem"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "0.85rem 0"
---

# Design System: Neeraj Kumhar Portfolio

## Overview

**Creative North Star: "The Working Record"**

The portfolio is a working document, not a brochure: the record of a developer who ships, laid out with the discipline of an editorial index. It replaces the portrait-plus-cards portfolio with a Swiss ledger: an oversized serif name, hairline rules, and rows that behave like entries rather than marketing tiles. Every route belongs to one continuous system, so a recruiter can skim the hero, scan the work, and reach the resume without the interface changing voice.

The world is dark by default — ink `#19191B` as the ground, warm paper `#F2EFE9` for type, one signal orange `#F15A24` reserved for the primary action, active navigation, link hover, focus, and selection. Instrument Serif carries the display voice; DM Sans does the reading; IBM Plex Mono is limited to genuine technical data: counts, dates, stacks, and repository metadata. Geometry is square. Borders are hairlines. Depth is tonal, not shadowed.

The restraint is the design. There is no diagram, no coordinate readout, no figure caption, no section numbering: the earlier draft carried all four and they were removed because they signalled craft instead of adding information. The hero is type plus one photograph; the work is a ledger; the interface disappears behind the content.

**Key Characteristics:**
- Dark ink ground with warm paper text; light theme is a deliberate alternate, not the default.
- Hairline rules and square edges instead of cards, radii, or shadows.
- One signal accent, used only where it means "interactive" or "active".
- Serif display / sans reading / mono data — three roles, never mixed. Mono is never decoration.
- Ledger rows and asymmetric twelve-column grids; no centered template blocks, no index numbers, no eyebrows.

## Colors

A warm neutral paper palette on an ink ground, with one high-chroma signal orange. The light theme swaps the ink and paper roles while keeping the same relationships.

### Primary
- **Signal Orange** (#F15A24 dark / #B23C08 light): the primary-button fill (ink text on top), the active navigation underline, link and control hover, the focus ring, text selection, and the LeetCode difficulty bars. Nowhere else — not on rails, availability badges, experience periods, headings, or decorative rules.
- **Signal Hover** (#FF6A33 dark / #8F2F05 light): the hover state for the primary button only.

Light theme sets signal at `#B23C08` so accent text clears 4.5:1 on the sunken ground (`#E8E4DB`), which the lighter `#C2410C` did not.

### Neutral
- **Ink** (#19191B): the dark ground and the text color in light theme.
- **Ink Raised** (#202023): popovers, hovered ledger rows, and inputs that need separation without a card.
- **Ink Sunken** (#141416): the contact close section and code blocks.
- **Paper** (#F2EFE9): the dark-theme text color and the light-theme ground.
- **Paper Raised** (#FAF8F3): light-theme popover and hover surface.
- **Paper Sunken** (#E8E4DB): light-theme code and close section.
- **Text Soft** (#AAA5A0 dark / #55514B light): body copy that is not the headline.
- **Text Faint** (#8C8781 dark / #635E57 light): repository metadata, dates, and quiet labels.
- **Rule** (#2C2C30 dark / #D8D2C6 light): every hairline divider.
- **Rule Strong** (#3D3D42 dark / #BDB5A7 light): table tops, form underlines, and frame edges.

Contrast targets are verified: text ≥15:1, soft ≥6.8:1, faint ≥4.9:1, signal ≥4.5:1 on the ground, and on-signal ≥4.9:1 on signal.

## Typography

Three roles, each with a job. Display is always Instrument Serif at 400 weight; body is DM Sans; metadata is IBM Plex Mono. No second display face, no italic except the hero surname.

- **Display XL** (`clamp(2.75rem, 6.4vw, 4.75rem)`, 0.95 line-height, -0.028em): the hero name only.
- **Display LG** (`clamp(1.95rem, 3.6vw, 3rem)`, 1.05, -0.02em): page titles and section headings.
- **Display MD** (`clamp(1.5rem, 2.4vw, 2rem)`, 1.2): secondary section headings.
- **Display SM** (`clamp(1.25rem, 1.6vw, 1.5rem)`, 1.25): project, article, and role titles.
- **Statement** (`clamp(1.35rem, 2vw, 1.75rem)`, 1.3, -0.012em): Instrument Serif carrying a sentence rather than a heading — the hero line and one closing line per route. Used sparingly, so the display face has a voice between the top-of-page headings.
- **Body** (1.0625rem / 1.65): DM Sans; long copy is capped at 68ch, article prose runs to about 46rem.
- **Label** (0.75rem / 1.5, 0.01em, sentence case): IBM Plex Mono for counts, dates, stacks, and repository metadata only. Never uppercase-tracked, never decorative.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Tabular figures come from the mono face. Avoid faux weights: only 400, 500, and 600 are loaded.

## Layout

A twelve-column grid inside a `78rem` container, with 1.25rem gutters on mobile, 2rem on tablet, and 2.5rem on desktop. The header is a fixed 68px rail with a bottom hairline; content starts below it. Navigation is DM Sans sentence case at 0.875rem, with the active item underlined in signal. The mobile drawer is a full-height sheet under the header, with serif navigation rows and 44px controls.

Home is asymmetric: eight columns for the name, a serif statement line, and the introduction, three for a modest 4:5 portrait marked by the hero circle (no caption, no badge); a statistics line set in display serif; then ledger sections for practice, selected work, writing, and contact. Projects and Blog use full-width ledger rows rather than grids of cards. About uses a two-column intro, a definition list of facts, a four-column skills index, and dated rows for experience and education. Contact pairs the direct channels with a borderless form. Every route ends with the same footer.

Sections use 3.75rem vertical padding on mobile and 5.5rem on desktop. Headings are separated from the preceding rule by at least 2.5rem and from their supporting copy by 1.25–1.5rem.

## Elevation & Depth

There are no shadows. Depth is tonal: `ink-sunken` recedes, `ink` is the page, `ink-raised` advances for popovers, hovered rows, and inputs. Hairline rules do the structural work that borders and shadows would do in a card system. The only overlap is the LeetCode popover, a bordered raised surface anchored to its trigger.

## Shapes

Square corners everywhere: buttons, inputs, popovers, images, and filter chips. Borders are always 1px and come from the rule/rule-strong pair. Images are framed by a single hairline; portrait is cropped 4:5, supporting photos 3:2.

Geometry appears in exactly three places, all drawn from the same hairline weight and always tied to the grid — never a blob, sphere, glow, or particle:

- **Hero portrait circle**: a 1px `rule-strong` circle centred on the portrait's top-right corner, cropped by the image edge. Ties the portrait to the grid without a badge or label.
- **Section transition mark**: a short rule that steps into a small outlined square, sitting above the "Selected work" and "Selected projects" headings. It marks a block boundary with geometry instead of a divider band.
- **Ledger row diagonal**: on hover, a ledger row reveals a two-hairline diagonal mark at its top-right, sliding inward and turning to signal. A geometric "this row opens", replacing an inline arrow icon.

All three are decorative (`aria-hidden`) and never carry meaning on their own.

## Icons

One system, from Lucide, rendered through a single `Icon` component so every glyph shares a stroke and one of two sizes:

- **Stroke**: 1.75 everywhere. Lucide's default 2 is too heavy at the inline size and reads unevenly across sizes; a held 1.75 keeps the same optical weight.
- **Sizes**: `inline` (14px) for marks that sit with supporting text, `control` (16px) for buttons, navigation, and standalone controls.
- **Where they appear**: external links (GitHub, LinkedIn, LeetCode, live demos), the resume download, the mail affordances, the theme toggle, the menu/close controls, and the repository star/fork counts. Never beside every heading, never as decoration, never standing in for copy.
- **Accessibility**: icons are `aria-hidden` by default. Icon-only controls carry an `aria-label`; the stroke is inherited so a colored parent recolors the icon with it.

## Components

- **Primary button**: signal fill, on-signal text, 2.9rem minimum height, square, 0.7rem × 1.25rem padding, icon after the label. Hover shifts to signal-hover; focus uses the global 2px signal outline with 3px offset.
- **Ghost button**: transparent, 1px rule-strong border, text color; hover turns the border and text signal.
- **Text link**: mono or body, 44px minimum target when standalone, signal on hover, underline only in prose.
- **Label**: mono, sentence case, faint by default; used only where the string is genuinely technical data. No rail of decorative labels, no page eyebrows.
- **Ledger row**: 1px top rule, generous vertical padding, title and metadata on the left, supporting text on the right; no index column.
- **Field**: transparent ground, no box, 1px bottom rule, 0.85rem vertical padding, signal underline and caret on focus. Labels sit above the field in mono.
- **Theme toggle**: 44px square, 1px rule-strong border, sun/moon icon at control size; hover signal. No filled state.
- **LeetCode popover**: raised panel, 1px rule-strong border, square, mono counts, 4px difficulty bars, Escape to close, closes on outside click.

## Do's and Don'ts

- Do keep the palette to ink, paper, one signal orange, and the two rule tones. Tints of the ground are allowed; new hues are not.
- Do use a hairline rule or spacing to separate content instead of a card, shadow, or radius.
- Do let the serif heading carry the section. No kicker, eyebrow, or rail label sits above it.
- Do set numbers, dates, stacks, and coordinates in mono; set reading copy in DM Sans; set headings in Instrument Serif.
- Do keep standalone links and controls at 44px minimum, with visible signal focus rings and Escape-dismissable popovers.
- Do verify contrast when changing a token; signal on ink must stay at or above 4.5:1.
- Don't add project screenshots, client logos, testimonials, or metrics that do not exist in PRODUCT.md or the resume.
- Don't introduce gradients, glass, blur, rounded cards, hard offset shadows, or a second accent.
- Don't use monospace for prose, headings, navigation, or as decoration; it is reserved for counts, dates, stacks, repository metadata, and code.
- Don't use section numbers, eyebrows, coordinates, "Fig."/"Plate" captions, availability badges, or invented diagrams. None of them carry information the reader needs.
- Don't add a second accent use near a first: one signal per region, and only where it means interactive or active.
