import { useEffect, useRef, type RefObject } from 'react';

/**
 * Dismiss an open overlay (popover, floating panel) on outside press or Escape.
 *
 * Returns a `rootRef` to attach to the element that must be treated as "inside".
 * Any press outside it, and the Escape key, call `onDismiss`.
 *
 * The listener is only bound while `isOpen` is true and is always removed on
 * close and unmount, so nothing leaks between renders.
 */
export function useDismissable<T extends HTMLElement>({
  isOpen,
  onDismiss,
  restoreFocusTo,
}: {
  isOpen: boolean;
  onDismiss: () => void;
  restoreFocusTo?: RefObject<HTMLElement>;
}): RefObject<T> {
  const rootRef = useRef<T>(null);
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onDismissRef.current();
        // Defer until the overlay has unmounted; focusing synchronously lands
        // on a node that is about to be removed, so the browser drops focus.
        if (restoreFocusTo) {
          requestAnimationFrame(() => restoreFocusTo.current?.focus());
        }
      }
    };

    const handlePointer = (event: MouseEvent | PointerEvent) => {
      const root = rootRef.current;
      if (root && !root.contains(event.target as Node)) {
        onDismissRef.current();
      }
    };

    window.addEventListener('keydown', handleKey);
    // pointerdown fires for mouse, pen, and touch via Pointer Events, so one
    // listener covers every input type. Capture the press outside the overlay
    // before it can trigger an unrelated click on the page beneath.
    document.addEventListener('pointerdown', handlePointer);

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handlePointer);
    };
  }, [isOpen, restoreFocusTo]);

  return rootRef;
}
