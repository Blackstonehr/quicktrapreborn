import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ checked = false, onCheckedChange, className, onClick, onKeyDown, ...props }, ref) => {
    const toggle = () => {
      onCheckedChange?.(!checked);
    };

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) {
        return;
      }

      event.preventDefault();
      toggle();
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        toggle();
        return;
      }

      onKeyDown?.(event);
    };

    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={checked}
        data-state={checked ? 'checked' : 'unchecked'}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex h-7 w-7 items-center justify-center rounded-2xl border border-white/40 bg-white/10 text-white shadow-inner transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent data-[state=checked]:border-emerald-200 data-[state=checked]:bg-emerald-300 data-[state=checked]:text-gray-900',
          className,
        )}
        {...props}
      >
        <svg
          viewBox="0 0 24 24"
          className={cn('h-4 w-4 transition-opacity', checked ? 'opacity-100' : 'opacity-0')}
          aria-hidden="true"
        >
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </button>
    );
  },
);
Checkbox.displayName = 'Checkbox';

