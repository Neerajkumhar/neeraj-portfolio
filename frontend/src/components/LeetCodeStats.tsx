import React, { useEffect, useRef, useState } from 'react';
import { X, BarChart3, ArrowRight } from 'lucide-react';
import Icon from './Icon';
import { useDismissable } from '../hooks/useDismissable';

// LeetCode's API sends no CORS headers, so these are static. Update them
// periodically (leetcode.com/u/neerajkumhar2005) to keep the numbers current.
const LEETCODE_USERNAME = 'neerajkumhar2005';
const PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}`;

const STATS = {
  totalSolved: 109,
  easySolved: 50,
  mediumSolved: 47,
  hardSolved: 12,
};

const LeetCodeStats: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const rootRef = useDismissable<HTMLDivElement>({
    isOpen,
    onDismiss: () => setIsOpen(false),
    restoreFocusTo: triggerRef,
  });

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="inline-flex min-h-[36px] items-center gap-1.5 py-1.5 text-[0.8125rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
      >
        <Icon icon={BarChart3} />
        LeetCode
        <span className="hidden text-[var(--text-faint)] lg:inline">
          {STATS.totalSolved} solved
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="LeetCode statistics"
          className="glass-panel absolute right-0 top-full z-50 mt-2 w-56 p-3.5"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => {
              setIsOpen(false);
              requestAnimationFrame(() => triggerRef.current?.focus());
            }}
            className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-faint)] transition-colors duration-150 hover:text-[var(--text)]"
            aria-label="Close"
          >
            <Icon icon={X} size="control" />
          </button>

          <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-[var(--rule)] pb-2 pr-4">
            <span className="text-[0.75rem] text-[var(--text-faint)]">Total solved</span>
            <span className="tabular-nums text-[0.9375rem] text-[var(--text)]">
              {STATS.totalSolved}
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              { label: 'Easy', value: STATS.easySolved, color: 'var(--diff-easy)' },
              { label: 'Medium', value: STATS.mediumSolved, color: 'var(--diff-medium)' },
              { label: 'Hard', value: STATS.hardSolved, color: 'var(--diff-hard)' },
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[0.75rem] text-[var(--text-faint)]">{row.label}</span>
                  <span className="tabular-nums text-[0.75rem] text-[var(--text-soft)]">
                    {row.value}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--rule)]">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: `${(row.value / STATS.totalSolved) * 100}%`,
                      backgroundColor: row.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-3 flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-[var(--text-soft)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            LeetCode profile
            <Icon icon={ArrowRight} />
          </a>
        </div>
      )}
    </div>
  );
};

export default LeetCodeStats;
