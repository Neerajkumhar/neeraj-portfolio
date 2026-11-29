import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, render } from '@testing-library/react';
import Reveal from './Reveal';

let notify: IntersectionObserverCallback;
let observed: Element[];

const stubMatchMedia = (reduceMotion: boolean) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: reduceMotion && query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
};

describe('Reveal', () => {
  beforeEach(() => {
    observed = [];
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          notify = callback;
        }
        observe(element: Element) {
          observed.push(element);
        }
        unobserve() {}
        disconnect() {}
        takeRecords(): IntersectionObserverEntry[] {
          return [];
        }
        root = null;
        rootMargin = '';
        thresholds = [];
      },
    );
    stubMatchMedia(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('becomes visible when its wrapper intersects the viewport', () => {
    const { container } = render(<Reveal>content</Reveal>);
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).not.toHaveClass('is-visible');
    expect(observed).toContain(wrapper);

    act(() => {
      notify(
        [{ isIntersecting: true, target: wrapper } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(wrapper).toHaveClass('is-visible');
  });

  it('shows immediately for reduced-motion visitors without observing', () => {
    stubMatchMedia(true);

    const { container } = render(<Reveal>content</Reveal>);

    expect(container.firstElementChild).toHaveClass('is-visible');
    expect(observed).toHaveLength(0);
  });
});
