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
  '--rule': 'rgba(29, 29, 31, 0.10)',
  '--accent': '#0071e3',
  '--accent-hover': '#0077ed',
  '--on-accent': '#ffffff',
  '--shadow-glass': '0 10px 40px rgba(0, 0, 0, 0.06)',
  '--diff-easy': '#2e7d5b',
  '--diff-medium': '#a36a00',
  '--diff-hard': '#c0392b',
};

describe('white glass design contract', () => {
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
    expect(css).toContain('backdrop-filter: blur(20px) saturate(180%)');
    expect(css).toContain('var(--glass)');
  });

  it('disables motion for reduced-motion visitors', () => {
    const css = read('src/index.css');
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*transition-duration: 0\.01ms !important/,
    );
  });

  it('removes all dark-theme and retired-font rules', () => {
    const css = read('src/index.css');
    expect(css).not.toContain('.dark {');
    expect(css).not.toContain("@import '@fontsource/instrument-serif");
    expect(css).not.toContain("@import '@fontsource/dm-sans");
    expect(css).not.toContain("@import '@fontsource/ibm-plex-mono");
  });

  it('uses Inter as the sans family in the Tailwind config', () => {
    const config = read('tailwind.config.js');
    expect(config).toMatch(/sans:\s*\['Inter'/);
    expect(config).not.toContain("'Instrument Serif'");
    expect(config).not.toContain("'DM Sans'");
  });

  it('has no pre-paint dark script or theme lookup', () => {
    const html = read('index.html');
    expect(html).not.toContain("classList.add('dark')");
    expect(html).not.toContain("localStorage.getItem('theme')");
  });

  it('no longer wraps the app in a theme provider', () => {
    expect(read('src/App.tsx')).not.toContain('ThemeProvider');
  });
});
