import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact';

describe('Contact', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the fields, a glass surface, and the direct email link', () => {
    const { container } = render(<Contact />);

    expect(screen.getByLabelText(/^name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^message/i)).toBeInTheDocument();
    expect(container.querySelector('.glass-panel')).not.toBeNull();

    const emailLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href') === 'mailto:neerajarod@gmail.com');
    expect(emailLinks.length).toBeGreaterThan(0);
  });

  it('rejects an empty submission and focuses the name field', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole('button', { name: /open in mail client/i }));

    expect(screen.getByText(/add your name and a message/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText(/^name/i)).toHaveFocus());
  });

  it('rejects a name-only submission and focuses the message field', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText(/^name/i), 'Ada');
    await user.click(screen.getByRole('button', { name: /open in mail client/i }));

    expect(screen.getByText(/add a message/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText(/^message/i)).toHaveFocus());
  });
});
