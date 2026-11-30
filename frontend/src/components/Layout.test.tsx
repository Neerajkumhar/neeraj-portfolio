import { describe, it, expect } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Layout from './Layout';

const renderLayout = () =>
  render(
    <MemoryRouter>
      <Layout>
        <p>page</p>
      </Layout>
    </MemoryRouter>,
  );

describe('compact glass app shell', () => {
  it('renders the five primary links, no theme toggle, and a glass header bar', () => {
    renderLayout();

    const primary = screen.getByRole('navigation', { name: /primary/i });
    expect(within(primary).getAllByRole('link')).toHaveLength(5);
    expect(
      screen.queryByRole('button', { name: /switch to (light|dark) theme/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('banner').querySelector('.glass-pill')).not.toBeNull();
    expect(screen.getByText('page')).toBeInTheDocument();
  });

  it('opens the mobile sheet and restores focus after Escape', async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('navigation', { name: /mobile/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: /mobile/i })).not.toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /open menu/i })).toHaveFocus();
    });
  });
});
