# Glass Ledger Portfolio Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the portfolio's dark editorial shell with a single white, minimal, glass-surface design while preserving every route, verified fact, link, and interaction.

**Architecture:** Keep the React 18 + TypeScript + Vite 5 + Tailwind 3 SPA and its data files unchanged in substance. Introduce a new token layer in `index.css`, rebuild the shared shell (glass pill nav, mobile sheet, footer) and each page against those tokens, delete the theme context, then update the design docs. Tests pin the design contract and the existing accessibility/data behaviors.

**Tech Stack:** React 18, TypeScript, Vite 5, Tailwind CSS 3, react-router-dom 6, lucide-react, react-markdown, Vitest + Testing Library. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-11-29-white-glass-portfolio-design.md`

## Global Constraints

- Run all commands from `frontend/`: `npm run build`, `npm run lint`, `npm test`.
- No new runtime or dev dependencies; `@fontsource/inter` is already installed.
- Routes that must keep working: `/`, `/about`, `/projects`, `/blog`, `/blog/:id`, `/contact`, `*`.
- Content source of truth stays `src/data/profile.ts` and `src/data/blog.ts`; do not invent experience, metrics, testimonials, clients, or project imagery.
- Single white theme only: no `.dark` class, no theme toggle, no `localStorage.theme`, no pre-paint dark script.
- Exact tokens: `--bg: #f5f5f7`, `--surface: #ffffff`, `--glass: rgba(255, 255, 255, 0.72)`, `--glass-border: rgba(255, 255, 255, 0.75)`, `--text: #1d1d1f`, `--text-soft: #6e6e73`, `--text-faint: #86868b`, `--rule: rgba(29, 29, 31, 0.10)`, `--accent: #0071e3`, `--accent-hover: #0077ed`, `--on-accent: #ffffff`, `--shadow-glass: 0 10px 40px rgba(0, 0, 0, 0.06)`, `--diff-easy: #2e7d5b`, `--diff-medium: #a36a00`, `--diff-hard: #c0392b`.
- Glass uses `backdrop-filter: blur(20px) saturate(180%)`; radius 24–32px on panels and pill radius on nav.
- Typeface is Inter for display, body, and UI; system monospace is allowed only inside code blocks. Keep `--display-tracking: -0.04em` and body `1.0625rem / 1.6`.
- WCAG AA on the white ground, visible 2px focus ring, 44px minimum controls, `prefers-reduced-motion` bypass, no horizontal overflow at 360px.
- Keep Tailwind 3 syntax; do not migrate to Tailwind 4.

## Review Focus

These conditions are implied by the spec but not fully exercised by the feature tests; each is pinned to a task below.

1. **No dark flash or stale theme state** — the white ground must be the only theme, including before paint and after a previously stored dark preference. Task 1 static test asserts `index.html` contains no `classList.add('dark')` and `App.tsx` has no `ThemeProvider`.
2. **Reduced-motion visitors** — scroll reveals and transitions must not animate. Task 1 static test asserts the `@media (prefers-reduced-motion: reduce)` block exists; Task 2 `Reveal` test asserts the visible class is applied without waiting for intersection when reduced motion is requested.
3. **Narrow viewport overflow** — 360px widths must not scroll horizontally. Task 1 static test asserts `.container-editorial` uses `padding-inline: 1.25rem` at mobile and no fixed pixel width larger than the viewport in body/layout rules.
4. **Glass legibility** — text over glass must clear AA. Task 1 static test asserts the exact text/accent token values; Task 2 Layout test asserts the header and LeetCode popover carry the glass utility class rather than a solid dark background.
5. **Contact form with missing or partial input** — the mailto composer must not produce an empty message. Task 7 tests assert the three validation messages and focus moves to the offending field.

---

### Task 1: White glass token layer and theme removal

**Files:**
- Create: `frontend/src/test/design-contract.test.ts`
- Modify: `frontend/src/index.css`, `frontend/tailwind.config.js`, `frontend/index.html`, `frontend/src/App.tsx`
- Delete: `frontend/src/context/ThemeContext.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: CSS custom properties `--bg`, `--surface`, `--glass`, `--glass-border`, `--text`, `--text-soft`, `--text-faint`, `--rule`, `--accent`, `--accent-hover`, `--on-accent`, `--shadow-glass`, `--diff-easy`, `--diff-medium`, `--diff-hard`; utility classes `.container-editorial`, `.glass-panel`, `.glass-pill`, `.btn-primary`, `.btn-ghost`, `.field`, `.section`, `.display-xl`, `.display-lg`, `.display-md`, `.display-sm`, `.statement`, `.prose-body`. All later tasks consume these names and values.

- [ ] **Step 1: Write the failing static design-contract test**

In `frontend/src/test/design-contract.test.ts`, use `readFileSync` from `node:fs` with paths resolved from `process.cwd()`. Assert:
  - `index.css` contains every exact token declaration from Global Constraints, `.glass-panel` and `.glass-pill` rules containing `backdrop-filter: blur(20px) saturate(180%)` and `var(--glass)`, and an `@media (prefers-reduced-motion: reduce)` block containing `transition-duration: 0.01ms !important`.
  - `index.css` does not contain `.dark {`, `@import '@fontsource/instrument-serif`, `@import '@fontsource/dm-sans`, or `@import '@fontsource/ibm-plex-mono`.
  - `tailwind.config.js` sets `fontFamily.sans` to an array beginning with `'Inter'` and contains no `'Instrument Serif'` or `'DM Sans'`.
  - `index.html` contains no `classList.add('dark')` and no `localStorage.getItem('theme')`.
  - `App.tsx` contains no `ThemeProvider`.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/test/design-contract.test.ts`
Expected: FAIL on the first missing token or stale dark reference.

- [ ] **Step 3: Implement the token layer**

Rewrite `index.css` around the exact tokens above. Import only `@fontsource/inter/latin-400.css`, `latin-500.css`, `latin-600.css`, `latin-700.css`. Set body ground and text, 2px accent focus ring, selection, Inter headings with `-0.04em` display tracking, `.container-editorial` max-width `72rem` with `1.25rem` mobile / `2rem` tablet / `2.5rem` desktop gutters, `borders` from `--rule`, rounded buttons/inputs/panels, and keep a reduced-motion block. In `tailwind.config.js`, set `sans`, `display`, and `mono` families (mono is the system stack only), remove dark-mode palette, and keep the existing `fade-in` animation. In `index.html`, replace the two theme-color meta tags with a single `content="#F5F5F7"` tag, delete the dark pre-paint script, keep the canonical/og script, and rewrite the `DIRECTION CONTRACT` comment to describe the white glass direction. In `App.tsx`, remove the `ThemeProvider` import and wrapper while keeping `Router`, `Layout`, and all routes. Delete `ThemeContext.tsx`.

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- src/test/design-contract.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/index.css frontend/tailwind.config.js frontend/index.html frontend/src/App.tsx frontend/src/test/design-contract.test.ts
git rm frontend/src/context/ThemeContext.tsx
git commit -m "feat: replace dark editorial tokens with white glass system"
```

---

### Task 2: Glass app shell, mobile sheet, and subtle reveals

**Files:**
- Create: `frontend/src/components/Reveal.tsx`, `frontend/src/components/Reveal.test.tsx`, `frontend/src/components/Layout.test.tsx`
- Modify: `frontend/src/components/Layout.tsx`, `frontend/src/components/LeetCodeStats.tsx`

**Interfaces:**
- Consumes: `.glass-pill`, `.glass-panel`, `.btn-primary`, `.container-editorial` from Task 1; `useDismissable` and `Icon` unchanged.
- Produces: `Reveal({ children, className?, delay? }: { children: React.ReactNode; className?: string; delay?: number }): JSX.Element` — wraps children in a `div`, adds `is-visible` after intersection or immediately when reduced motion is requested. `Layout({ children }: { children: React.ReactNode }): JSX.Element` renders the glass header, `<main id="main">`, and footer.

- [ ] **Step 1: Write the failing tests**

`Reveal.test.tsx`: with a stubbed `IntersectionObserver` that captures its callback, render `<Reveal>content</Reveal>`, call the captured callback with an intersecting entry, and assert the wrapper gains `is-visible`. Add a second test that stubs `window.matchMedia` to match `(prefers-reduced-motion: reduce)` and asserts `is-visible` is present without an intersection callback.

`Layout.test.tsx`: render `<MemoryRouter><Layout><p>page</p></Layout></MemoryRouter>`. Assert: five primary nav links (`Home`, `About`, `Projects`, `Blog`, `Contact`) are present; no button has an accessible name matching `/switch to (light|dark) theme/i`; header contains an element with class `glass-pill`. Then click `Open menu`, assert the mobile nav appears, press Escape, and assert it disappears and focus returns to the menu button.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/components/Reveal.test.tsx src/components/Layout.test.tsx`
Expected: FAIL because the files/components do not exist.

- [ ] **Step 3: Implement the shell**

In `Reveal.tsx`, implement the signature above with an `IntersectionObserver` at `threshold: 0.12`; when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true, set visible immediately and skip observation; disconnect on unmount; pass `delay` through `style.transitionDelay` in milliseconds. In `Layout.tsx`, replace the fixed solid header with a `fixed inset-x-0 top-4 z-50` container holding a `glass-pill` bar: wordmark left, five links centered on `md+`, LeetCode trigger and a resume `btn-primary` on the right; remove both theme buttons. Keep the existing mobile menu state, `inert` handling, body scroll lock, Escape handling, focus restoration, and `aria-current` behavior; render the mobile sheet as a `glass-panel` under the pill. Keep `<main id="main" tabIndex={-1}>` with top padding clear of the floating header and rebuild the footer with the same links and a hairline top rule. In `LeetCodeStats.tsx`, give the popover `glass-panel` classes, replace `font-mono` number spans with `tabular-nums`, use the softened `--diff-easy`, `--diff-medium`, and `--diff-hard` tokens for the difficulty bars, and keep all dialog semantics and dismissal behavior.

- [ ] **Step 4: Run all component tests**

Run: `npm test -- src/components/Reveal.test.tsx src/components/Layout.test.tsx src/components/LeetCodeStats.test.tsx src/hooks/useDismissable.test.tsx`
Expected: PASS, including all pre-existing LeetCode and dismissal tests.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/Reveal.tsx frontend/src/components/Reveal.test.tsx frontend/src/components/Layout.tsx frontend/src/components/Layout.test.tsx frontend/src/components/LeetCodeStats.tsx
git commit -m "feat: build glass navigation shell and reveal wrapper"
```

---

### Task 3: Home page

**Files:**
- Modify: `frontend/src/pages/Home.tsx`
- Create: `frontend/src/pages/Home.test.tsx`

**Interfaces:**
- Consumes: `profile`, `stats`, `capabilities`, `featuredProjects` from `src/data/profile.ts`; `getPostsByDate()` from `src/data/blog.ts`; `Reveal`, `Icon`, `Link`, and Task 1 classes.
- Produces: no new cross-module API.

- [ ] **Step 1: Write the failing test**

In `Home.test.tsx`, stub `window.scrollTo = vi.fn()`, render `<MemoryRouter><Home /></MemoryRouter>`, and assert: one `heading` named `Neeraj Kumhar`; a link to `/projects` named `/view projects/i`; a link to `/img/resume.pdf` with `download`; the four stat values `3+`, `30`, `109`, `2`; a `glass-panel` element; and the closing heading `/have something that needs shipping/i`.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/pages/Home.test.tsx`
Expected: FAIL on the `glass-panel` assertion.

- [ ] **Step 3: Rebuild the page**

Keep all existing copy, links, stats, social links, dates, and latest-post logic. Use the approved hero composition: headline, role/location line, statement, `btn-primary` View projects, `btn-ghost` Download resume, and social links on the left; portrait inside a rounded glass frame on the right at desktop; stat strip directly beneath across the container. Replace ledger rules with `Reveal`-wrapped glass sections: oversized Inter hero headline, capability glass cards, three selected-work glass panels with stacks/outcomes, writing preview panels, and a glass contact close. Keep `usePageTitle` and the scroll-to-top effect.

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- src/pages/Home.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/Home.tsx frontend/src/pages/Home.test.tsx
git commit -m "feat: rebuild home page with glass sections"
```

---

### Task 4: About and 404 pages

**Files:**
- Modify: `frontend/src/pages/About.tsx`, `frontend/src/pages/NotFound.tsx`
- Create: `frontend/src/pages/About.test.tsx`, `frontend/src/pages/NotFound.test.tsx`

**Interfaces:**
- Consumes: `profile`, `skills`, `experience`, `education` from `src/data/profile.ts`; Task 1 classes.
- Produces: no new cross-module API.

- [ ] **Step 1: Write the failing tests**

`About.test.tsx`: stub `window.scrollTo`, render `<MemoryRouter><About /></MemoryRouter>`, assert exactly one heading named `Education`, headings `Details`, `Technical focus`, `Experience`, the image alt from `profile.images.about.alt`, and a `glass-panel` element. This pins the existing bug where the first Education section renders the skills list a second time.

`NotFound.test.tsx`: stub `window.scrollTo`, render `<MemoryRouter><NotFound /></MemoryRouter>`, assert heading `Page not found`, a link to `/` named `/back home/i`, and a `glass-panel` element.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/pages/About.test.tsx src/pages/NotFound.test.tsx`
Expected: FAIL on the duplicate Education heading and missing glass panel.

- [ ] **Step 3: Rebuild the pages**

In `About.tsx`, delete the duplicated skills-as-education section (currently the block after `Technical focus`), rebuild intro with the existing desk photo in a glass frame, details, four skill cards, experience rows, one education section, and a closing glass frame around the second existing photo. Keep all factual copy, links, and both images with their existing alt text. In `NotFound.tsx`, rebuild the centered state as a glass panel with the same copy and links. Keep `usePageTitle` and scroll-to-top effects.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test -- src/pages/About.test.tsx src/pages/NotFound.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/About.tsx frontend/src/pages/About.test.tsx frontend/src/pages/NotFound.tsx frontend/src/pages/NotFound.test.tsx
git commit -m "feat: rebuild about and 404 pages, remove duplicate section"
```

---

### Task 5: Projects page and live GitHub feed states

**Files:**
- Modify: `frontend/src/pages/Projects.tsx`
- Create: `frontend/src/pages/Projects.test.tsx`

**Interfaces:**
- Consumes: `useGithubRepos()` returning `{ repos, loading, error, retry }`; `Project`, `getLanguages`, `formatRelativeDate`, `findMatchingRepo`, `GITHUB_USERNAME` from `src/utils/github.ts`; `featuredProjects` from `src/data/profile.ts`.
- Produces: no new cross-module API.

- [ ] **Step 1: Write the failing tests**

Mock `../hooks/useGithubRepos` with `vi.mock`. Use a mutable `feed` object in the test module and set it before each render. Assert:
  - `loading: true` shows an element with `role="status"`.
  - `error: 'network failed'`, empty repos shows `role="alert"`, text `/repository feed is unavailable/i`, and a `Try again` button that calls the mocked `retry`.
  - Repos with languages `TypeScript` and `JavaScript` show filter buttons `All`, `TypeScript`, `JavaScript`, a `glass-panel` case-study article, and repo links with `target="_blank"` and `rel` containing `noopener`.
  - With `TypeScript` selected, the row for the JavaScript repo is absent and text `/no repositories use javascript/i` appears after selecting `JavaScript` when only TypeScript repos exist.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/pages/Projects.test.tsx`
Expected: FAIL because the glass panel assertion and current markup do not match the new test's expectations.

- [ ] **Step 3: Rebuild the page**

Keep every case study field (`problem`, `contribution`, `decisions`, `outcomes`, stack, source/demo links), all loading/error/empty/filter states, `aria-pressed` filters, mobile `<select>`, and retry behavior. Wrap case studies and repo rows in `glass-panel` surfaces with generous spacing and Inter type; replace language-square decoration with a small rounded dot that still has an `aria-hidden` marker and visible language label. Keep `usePageTitle` and scroll-to-top.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test -- src/pages/Projects.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/Projects.tsx frontend/src/pages/Projects.test.tsx
git commit -m "feat: rebuild projects page with glass panels and preserved feed states"
```

---

### Task 6: Writing routes

**Files:**
- Modify: `frontend/src/pages/Blog.tsx`, `frontend/src/pages/BlogPost.tsx`
- Create: `frontend/src/pages/Blog.test.tsx`, `frontend/src/pages/BlogPost.test.tsx`

**Interfaces:**
- Consumes: `BlogPost`, `getPostsByDate`, `getPostById` from `src/data/blog.ts`; `react-markdown`, `remarkGfm`; `usePageTitle`; Task 1 classes.
- Produces: no new cross-module API.

- [ ] **Step 1: Write the failing tests**

`Blog.test.tsx`: stub `window.scrollTo`, render `<MemoryRouter><Blog /></MemoryRouter>`, assert the latest post title from `getPostsByDate()[0]` is a link, the count text `/articles so far/i` appears, and a `glass-panel` element exists.

`BlogPost.test.tsx`: stub `window.scrollTo`, render `<MemoryRouter initialEntries={['/blog/1']}><Routes><Route path="/blog/:id" element={<BlogPost />} /></Routes></MemoryRouter>`; assert the title of post `1`, a `glass-panel` element, and a link to `/contact`. Render with `/blog/does-not-exist` and assert `/article not found/i`.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/pages/Blog.test.tsx src/pages/BlogPost.test.tsx`
Expected: FAIL on the `glass-panel` assertions.

- [ ] **Step 3: Rebuild the pages**

In `Blog.tsx`, keep the empty state, featured post, earlier posts, dates, read times, and excerpt copy; present the featured post and earlier rows as glass panels. In `BlogPost.tsx`, keep `stripLeadingTitle`, the `pre` component with `tabIndex={0}`, markdown rendering, related posts, and the contact link; wrap the article header and metadata in a glass panel. No markdown content may be edited.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test -- src/pages/Blog.test.tsx src/pages/BlogPost.test.tsx`
Expected: PASS, with a single `h1` on a rendered article.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/Blog.tsx frontend/src/pages/Blog.test.tsx frontend/src/pages/BlogPost.tsx frontend/src/pages/BlogPost.test.tsx
git commit -m "feat: rebuild writing pages with glass article panels"
```

---

### Task 7: Contact page

**Files:**
- Modify: `frontend/src/pages/Contact.tsx`
- Create: `frontend/src/pages/Contact.test.tsx`

**Interfaces:**
- Consumes: `profile` from `src/data/profile.ts`; Task 1 `.field`, `.btn-primary`, `.glass-panel` classes.
- Produces: no new cross-module API.

- [ ] **Step 1: Write the failing tests**

Stub `window.scrollTo`. Render `<Contact />`. Assert: name, optional email, and message fields exist; a `glass-panel` element exists; submitting empty fields shows `/add your name and a message/i` and focuses `#name`; submitting with only a name shows `/add a message/i` and focuses `#message`; the direct email link has `href="mailto:neerajarod@gmail.com"`.

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/pages/Contact.test.tsx`
Expected: FAIL on the glass panel assertion.

- [ ] **Step 3: Rebuild the page**

Keep the exact validation messages, focus behavior, `noValidate` form, `mailto:` subject/body construction, channel list, and `window.location.href` composer. Replace the direct-channels list and form with two `glass-panel` surfaces; style inputs with the rounded glass `.field` class from Task 1. Do not add a backend or fake a successful submit state.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test -- src/pages/Contact.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/Contact.tsx frontend/src/pages/Contact.test.tsx
git commit -m "feat: rebuild contact page with glass panels"
```

---

### Task 8: Documentation and final verification

**Files:**
- Modify: `DESIGN.md`, `PRODUCT.md`, `frontend/index.html` (final comment sweep if needed)
- Create: `frontend/src/test/docs-contract.test.ts`

**Interfaces:**
- Consumes: approved spec at `docs/superpowers/specs/2026-11-29-white-glass-portfolio-design.md`.
- Produces: documentation consistent with the shipped implementation.

- [ ] **Step 1: Write the failing docs-contract test**

In `frontend/src/test/docs-contract.test.ts`, read `DESIGN.md` and `PRODUCT.md` from the repo root. Assert both contain `Glass Ledger`, `#F5F5F7`, `#0071E3`, and `backdrop-filter`; assert neither contains `#19191B`, `#F15A24`, `dark is the primary`, or `Don't introduce gradients, glass, blur`.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/test/docs-contract.test.ts`
Expected: FAIL against the current dark-editorial docs.

- [ ] **Step 3: Rewrite the docs**

Rewrite `DESIGN.md` with the white/glass token table, Inter-only type scale, 8px spacing grid, glass component rules, route structure, motion and reduced-motion behavior, and a do/don't list that forbids colorful blobs, heavy gradients, and decorative glass. Rewrite `PRODUCT.md` to keep its verified users, purpose, evidence, and constraints but replace the dark/orange brand commitments with the white/glass direction and remove the dark-theme requirement. Keep every route, live-data, and no-invented-content constraint intact.

- [ ] **Step 4: Run the full verification suite**

Run from `frontend/`: `npm test`, then `npm run lint`, then `npm run build`.
Expected: all tests pass, lint exits 0, build succeeds. Manually check `/`, `/about`, `/projects`, `/blog`, `/blog/1`, `/contact`, and a bogus URL at 360px and 1280px; confirm no horizontal scroll, visible focus, working mobile menu, and glass legibility.

- [ ] **Step 5: Commit**

```bash
git add DESIGN.md PRODUCT.md frontend/index.html frontend/src/test/docs-contract.test.ts
git commit -m "docs: align design and product docs with white glass build"
```
