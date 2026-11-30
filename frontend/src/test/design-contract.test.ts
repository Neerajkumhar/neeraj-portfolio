import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8');

const tokens: Record<string, string> = {
  '--bg': '#f5f5f7',
  '--surface': '#ffffff',
  '--glass': 'rgba(255, 255, 255, 0.72)',
  '--glass-border': 'rgba(255, 255, 255, 0.75)',
  '--text': '#1d1d1f',
  '--text-soft': '#6e6e73',
  '--text-faint': '#86868b',
  '--rule': 'rgba(29, 29, 31, 0.1)',
  '--rule-strong': 'rgba(29, 29, 31, 0.16)',
  '--accent': '#0071e3',
  '--accent-hover': '#0077ed',
  '--on-accent': '#ffffff',
  '--shadow-glass': '0 8px 28px rgba(0, 0, 0, 0.05)',
  '--diff-easy': '#2e7d5b',
  '--diff-medium': '#a36a00',
  '--diff-hard': '#c0392b',
};

describe('compact glass design contract', () => {
  it('defines every exact token in the stylesheet', () => {
    const css = read('src/index.css');
    for (const [name, value] of Object.entries(tokens)) {
      expect(css, `missing ${name}`).toContain(`${name}: ${value}`);
    }
  });

  it('defines reusable glass utilities with blur and translucency', () => {
    const css = read('src/index.css');
    expect(css).toContain('.glass-panel');
    expect(css).toContain('.glass-pill');
    expect(css).toContain('backdrop-filter: blur(18px) saturate(160%)');
    expect(css).toContain('var(--glass)');
    expect(css).toContain('border-radius: 14px');
    expect(css).toContain('border-radius: 9999px');
  });

  it('keeps the scale compact', () => {
    const css = read('src/index.css');
    expect(css).toMatch(/\.display-xl \{[\s\S]*?font-size: clamp\(2rem, 4vw, 3rem\)/);
    expect(css).toContain('font-size: 0.9375rem;');
    expect(css).toMatch(/\.section \{[\s\S]*?padding-block: 2\.5rem/);
    expect(css).toContain('min-height: 2.25rem;');
    expect(css).toContain('max-width: 60rem;');
  });

  it('disables motion for reduced-motion visitors', () => {
    const css = read('src/index.css');
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*transition-duration: 0\.01ms !important/,
    );
  });

  it('uses Inter for display, UI, and prose in the Tailwind config', () => {
    const config = read('tailwind.config.js');
    expect(config).toMatch(/display:\s*\['Inter'/);
    expect(config).toMatch(/sans:\s*\['Inter'/);
    expect(config).not.toContain("'Newsreader'");
    expect(config).not.toContain("'DM Sans'");
    expect(config).not.toContain("'IBM Plex Mono'");
  });

  it('has no pre-paint dark script or theme lookup', () => {
    const html = read('index.html');
    expect(html).not.toContain("classList.add('dark')");
    expect(html).not.toContain("localStorage.getItem('theme')");
  });

  it('does not wrap the app in a theme provider', () => {
    expect(read('src/App.tsx')).not.toContain('ThemeProvider');
  });
});
