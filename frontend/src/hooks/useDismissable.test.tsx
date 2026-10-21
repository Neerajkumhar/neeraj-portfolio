import { describe, it, expect, vi } from 'vitest';
import { useRef, useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useDismissable } from './useDismissable';

function Harness({ onDismiss }: { onDismiss: () => void }) {
  const [isOpen, setIsOpen] = useState(true);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useDismissable<HTMLDivElement>({
    isOpen,
    onDismiss: () => {
      onDismiss();
      setIsOpen(false);
    },
    restoreFocusTo: triggerRef,
  });

  return (
    <div>
      <button ref={triggerRef} type="button">
        Trigger
      </button>
      {isOpen && (
        <div ref={rootRef} data-testid="overlay">
          <button type="button">Inside</button>
        </div>
      )}
    </div>
  );
}

describe('useDismissable', () => {
  it('dismisses on outside pointerdown', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(
      <div>
        <button type="button">Outside</button>
        <Harness onDismiss={onDismiss} />
      </div>,
    );
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('does not dismiss on inside pointerdown', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<Harness onDismiss={onDismiss} />);
    await user.click(screen.getByRole('button', { name: 'Inside' }));
    expect(onDismiss).not.toHaveBeenCalled();
    expect(screen.getByTestId('overlay')).toBeInTheDocument();
  });

  it('dismisses on Escape and restores focus to the trigger', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<Harness onDismiss={onDismiss} />);
    await user.keyboard('{Escape}');
    expect(onDismiss).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus(),
    );
  });

  it('binds and unbinds the document listener across open state', async () => {
    const user = userEvent.setup();
    const addSpy = vi.spyOn(document, 'addEventListener');
    const removeSpy = vi.spyOn(document, 'removeEventListener');
    render(<Harness onDismiss={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: 'Inside' }));
    await user.keyboard('{Escape}');

    const added = addSpy.mock.calls.filter(([t]) => t === 'pointerdown').length;
    const removed = removeSpy.mock.calls.filter(([t]) => t === 'pointerdown').length;
    expect(added).toBeGreaterThan(0);
    expect(removed).toBe(added);

    addSpy.mockRestore();
    removeSpy.mockRestore();
  });

  it('does not attach listeners while closed', () => {
    const addSpy = vi.spyOn(document, 'addEventListener');

    function Closed() {
      const rootRef = useDismissable<HTMLDivElement>({
        isOpen: false,
        onDismiss: vi.fn(),
      });
      return <div ref={rootRef} />;
    }

    render(<Closed />);
    const pointerAdds = addSpy.mock.calls.filter(([t]) => t === 'pointerdown').length;
    expect(pointerAdds).toBe(0);
    addSpy.mockRestore();
  });
});
