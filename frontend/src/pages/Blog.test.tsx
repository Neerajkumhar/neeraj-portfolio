import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Blog from './Blog';
import { getPostsByDate } from '../data/blog';

describe('Blog', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('lists the real articles inside glass surfaces', () => {
    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );

    const latest = getPostsByDate()[0];
    expect(screen.getByRole('link', { name: latest.title })).toBeInTheDocument();
    expect(screen.getByText(/article.*so far/i)).toBeInTheDocument();
    expect(document.querySelector('.glass-panel')).not.toBeNull();
  });
});
