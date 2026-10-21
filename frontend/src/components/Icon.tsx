import React from 'react';
import type { LucideIcon } from 'lucide-react';

// One stroke, two sizes. Lucide ships at stroke 2, which is too heavy at 14px
// and reads unevenly across the two sizes used on the site. 1.75 held across
// both keeps the same optical weight wherever an icon appears.
export type IconSize = 'inline' | 'control';

export interface IconProps extends Omit<React.ComponentProps<LucideIcon>, 'size'> {
  icon: LucideIcon;
  size?: IconSize;
}

const SIZE_CLASS: Record<IconSize, string> = {
  // Sits with 13-15px supporting text: inline arrows, metadata marks.
  inline: 'h-3.5 w-3.5',
  // Sits with buttons, nav, and standalone controls.
  control: 'h-4 w-4',
};

const STROKE = 1.75;

const Icon: React.FC<IconProps> = ({ icon: Glyph, size = 'inline', className = '', ...rest }) => (
  <Glyph
    strokeWidth={STROKE}
    className={`${SIZE_CLASS[size]} shrink-0${className ? ` ${className}` : ''}`}
    aria-hidden="true"
    {...rest}
  />
);

export default Icon;
