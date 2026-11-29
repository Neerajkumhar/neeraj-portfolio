import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );

describe('Home', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the real identity, CTAs, stats, glass surfaces, and contact close', () => {
    renderHome();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Neeraj Kumhar' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute(
      'href',
      '/projects',
    );

    const resume = screen.getByRole('link', { name: /download resume/i });
    expect(resume).toHaveAttribute('href', '/img/resume.pdf');
    expect(resume).toHaveAttribute('download');

    for (const value of ['3+', '30', '109', '2']) {
      expect(screen.getByText(value)).toBeInTheDocument();
    }

    expect(document.querySelector('.glass-panel')).not.toBeNull();
    expect(
      screen.getByRole('heading', { name: /have something that needs shipping/i }),
    ).toBeInTheDocument();
  });
});
