# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, and freelance clients evaluating Neeraj Kumhar for full-stack work. They usually skim on a laptop or phone, looking for evidence of production experience, a clear stack, and a fast way to make contact.

## Product Purpose

A personal portfolio that presents Neeraj's real projects, background, and writing, and converts interest into a resume download, a project visit, or a direct enquiry. Success means a visitor understands the scope of his work within seconds and can take the next step without friction.

## Positioning

The portfolio is grounded in shipped production systems rather than tutorial work: real-time collaboration, multi-vendor commerce, performance budgets, and measurable outcomes. Every claim is backed by an existing project, repository, resume, or public profile.

## Operating Context

Visitors arrive from a resume, GitHub, LinkedIn, or a shared link. They scan the hero, selected work, and statistics; some open the resume or continue to About, Projects, Blog, or Contact. The site is a static Vite SPA with client-side routing, a single light glass theme, a live GitHub repository feed, and a mailto-based contact composer with no backend.

## Capabilities and Constraints

- React + TypeScript single-page app built with Vite and Tailwind CSS.
- Routes: Home, About, Projects, Blog, Blog post, Contact, and a not-found page; all must keep working.
- Projects page fetches public GitHub repositories live, with caching, loading, error, and filter states.
- LeetCode figures are hardcoded because the public API sends no CORS headers.
- Contact form composes a mailto message; there is no server.
- Existing assets: square portrait (`profile.webp`), one 3:2 photo (`heroimg.webp`), resume PDF/DOCX.
- No project screenshots or case-study imagery exist and none may be fabricated.
- One light glass theme only: no theme toggle, no stored preference, no alternate art direction.
- Do not invent experience, metrics, testimonials, or clients.

## Brand Commitments

- Name: Neeraj Kumhar. Role: Full-Stack Developer. Location: Jodhpur, Rajasthan. Availability: remote ready.
- Binding visual direction: **Compact Glass** — a near-white canvas (`#F5F5F7`), frosted panels built with `backdrop-filter` and translucent borders, near-black Inter type (`#1D1D1F`), and one blue accent (`#0071E3`) reserved for actions and active states.
- Typefaces: Inter for display, body, and interface; system monospace only inside code blocks.
- Preserve the existing portfolio content, routes, links, resume downloads, and interactions.
- Copy may be rewritten only within existing facts.

## Evidence on Hand

- `frontend/src/data/profile.ts`: verified summary, 3+ years experience, 30 public repositories, 109 LeetCode problems, 2 CS/robotics degrees, roles, education, skills, and six featured projects.
- `frontend/src/data/blog.ts`: existing published articles.
- `frontend/public/img/resume.pdf` and `.docx`.
- Live GitHub account: github.com/Neerajkumhar.
- Public LinkedIn profile: linkedin.com/in/neeraj-kumhar.
- Public LeetCode profile: leetcode.com/u/neerajkumhar2005.
- Direct email: neerajarod@gmail.com.
- Absent: project screenshots, client logos, testimonials, press. These must not be invented.

## Product Principles

1. Lead with the work and the person, not decoration.
2. Every number and link must be real and verifiable.
3. One typographic system carries every route, section, and state.
4. The interface gets out of the way of reading and skimming.
5. Interactions stay quiet, fast, and keyboard-accessible.

## Accessibility & Inclusion

WCAG AA contrast for text and controls, visible keyboard focus, semantic landmarks and headings, meaningful image alt text, minimum 36px touch targets, reduced-motion support, and no horizontal overflow at any supported width.
