import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Projects from './Projects';
import type { Project } from '../utils/github';

const { feed } = vi.hoisted(() => ({
  feed: {
    repos: [] as Project[],
    loading: false,
    error: null as string | null,
    retry: vi.fn(),
  },
}));

vi.mock('../hooks/useGithubRepos', () => ({
  useGithubRepos: () => feed,
}));

// The component derives filter chips from getLanguages(). Pinning the two
// real languages keeps the defensive "no repositories use X" state reachable
// in a test without changing production behavior.
vi.mock('../utils/github', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../utils/github')>();
  return { ...actual, getLanguages: () => ['JavaScript', 'TypeScript'] };
});

const makeRepo = (id: string, title: string, language: string): Project => ({
  id,
  title,
  description: `Description of ${title}`,
  language,
  githubUrl: `https://github.com/Neerajkumhar/${title}`,
  stars: 2,
  forks: 1,
  issues: 0,
  updatedAt: '2026-01-01T00:00:00Z',
});

const tsRepo = makeRepo('1', 'ts-project', 'TypeScript');
const jsRepo = makeRepo('2', 'js-project', 'JavaScript');

const renderProjects = () =>
  render(
    <MemoryRouter>
      <Projects />
    </MemoryRouter>,
  );

describe('Projects', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    feed.repos = [];
    feed.loading = false;
    feed.error = null;
    feed.retry = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows a loading status while the feed is pending', () => {
    feed.loading = true;
    renderProjects();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('shows an error state with a working retry', async () => {
    const user = userEvent.setup();
    feed.error = 'network failed';
    renderProjects();

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/repository feed is unavailable/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(feed.retry).toHaveBeenCalledOnce();
  });

  it('renders glass case studies and safe external repository links', () => {
    feed.repos = [tsRepo, jsRepo];
    const { container } = renderProjects();

    expect(container.querySelector('article.glass-panel')).not.toBeNull();

    const links = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href') === jsRepo.githubUrl);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
    }
  });

  it('renders filters and hides repos of other languages when filtered', async () => {
    const user = userEvent.setup();
    feed.repos = [tsRepo, jsRepo];
    renderProjects();

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'TypeScript' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'JavaScript' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'TypeScript' }));

    expect(screen.queryByRole('link', { name: /js-project/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ts-project/i })).toBeInTheDocument();
  });

  it('explains an empty language filter', async () => {
    const user = userEvent.setup();
    feed.repos = [tsRepo];
    renderProjects();

    await user.selectOptions(
      screen.getByRole('combobox', { name: /filter repositories by language/i }),
      'JavaScript',
    );

    expect(screen.getByText(/no repositories use javascript/i)).toBeInTheDocument();
  });
});
