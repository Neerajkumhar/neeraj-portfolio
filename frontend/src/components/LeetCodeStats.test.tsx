import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LeetCodeStats from '../components/LeetCodeStats';

const getTrigger = () => screen.getByRole('button', { name: /leetcode/i });
const queryDialog = () => screen.queryByRole('dialog', { name: /leetcode statistics/i });
const getDialog = () => screen.getByRole('dialog', { name: /leetcode statistics/i });

describe('LeetCodeStats window', () => {
  it('is closed initially', () => {
    render(<LeetCodeStats />);
    expect(queryDialog()).not.toBeInTheDocument();
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens when the control is activated', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());
    expect(getDialog()).toBeInTheDocument();
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes when the control is activated again', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());
    await user.click(getTrigger());
    expect(queryDialog()).not.toBeInTheDocument();
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when clicking outside the window', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <button type="button">Outside</button>
        <LeetCodeStats />
      </div>,
    );
    await user.click(getTrigger());
    expect(getDialog()).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(queryDialog()).not.toBeInTheDocument();
  });

  it('closes when clicking outside on a non-interactive element', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <p data-testid="outside-text">Outside target</p>
        <LeetCodeStats />
      </div>,
    );
    await user.click(getTrigger());
    await user.click(screen.getByTestId('outside-text'));
    expect(queryDialog()).not.toBeInTheDocument();
  });

  it('stays open when clicking inside the window', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());

    const dialog = getDialog();
    await user.click(dialog);
    expect(getDialog()).toBeInTheDocument();
  });

  it('stays open when clicking the total-solved text inside the window', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());

    await user.click(screen.getByText('Total solved'));
    expect(getDialog()).toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());
    await user.keyboard('{Escape}');
    expect(queryDialog()).not.toBeInTheDocument();
  });

  it('returns focus to the trigger after Escape', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());
    await user.keyboard('{Escape}');
    await waitFor(() => expect(getTrigger()).toHaveFocus());
  });

  it('closes via the close button and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(queryDialog()).not.toBeInTheDocument();
    await waitFor(() => expect(getTrigger()).toHaveFocus());
  });

  it('handles repeated open and close without drifting', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    for (let i = 0; i < 4; i += 1) {
      await user.click(getTrigger());
      expect(getDialog()).toBeInTheDocument();
      await user.click(getTrigger());
      expect(queryDialog()).not.toBeInTheDocument();
    }
  });

  it('does not break the internal profile link', async () => {
    const user = userEvent.setup();
    render(<LeetCodeStats />);
    await user.click(getTrigger());

    const link = screen.getByRole('link', { name: /leetcode profile/i });
    expect(link).toHaveAttribute('href', expect.stringContaining('leetcode.com/u/'));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));

    await user.click(link);
    expect(queryDialog()).not.toBeInTheDocument();
  });

  it('removes its document listeners when unmounted while open', async () => {
    const user = userEvent.setup();
    const addSpy = vi.spyOn(document, 'addEventListener');
    const removeSpy = vi.spyOn(document, 'removeEventListener');

    const { unmount } = render(<LeetCodeStats />);
    await user.click(getTrigger());

    const added = addSpy.mock.calls.filter(([type]) => type === 'pointerdown');
    expect(added.length).toBeGreaterThan(0);

    unmount();

    const removed = removeSpy.mock.calls.filter(([type]) => type === 'pointerdown');
    expect(removed.length).toBeGreaterThan(0);

    addSpy.mockRestore();
    removeSpy.mockRestore();
  });

  it('does not throw when a document pointer event fires after unmount', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<LeetCodeStats />);
    await user.click(getTrigger());
    unmount();

    expect(queryDialog()).not.toBeInTheDocument();
    expect(() =>
      document.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true })),
    ).not.toThrow();
  });
});
