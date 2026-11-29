import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BlogPost from './BlogPost';
import { getPostById } from '../data/blog';

const renderPost = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/blog/:id" element={<BlogPost />} />
      </Routes>
    </MemoryRouter>,
  );

describe('BlogPost', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders one article title in a glass panel with a contact route', () => {
    renderPost('/blog/1');
    const post = getPostById('1');

    expect(post).toBeDefined();
    expect(screen.getByRole('heading', { level: 1, name: post!.title })).toBeInTheDocument();
    expect(document.querySelector('.glass-panel')).not.toBeNull();
    expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute('href', '/contact');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('shows a clear state for an unknown article', () => {
    renderPost('/blog/does-not-exist');
    expect(screen.getByText(/article not found/i)).toBeInTheDocument();
  });
});
