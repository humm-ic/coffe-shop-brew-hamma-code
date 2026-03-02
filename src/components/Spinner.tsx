import React from 'react';
import clsx from 'clsx';

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white';
}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size = 'md', color = 'primary', ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        'animate-spin rounded-full border-4 border-current border-t-transparent',
        {
          'h-4 w-4': size === 'sm',
          'h-8 w-8': size === 'md',
          'h-12 w-12': size === 'lg',
          'text-primary-600': color === 'primary',
          'text-white': color === 'white',
        },
        className
      )}
      {...props}
    />
  )
);

Spinner.displayName = 'Spinner';
export default Spinner;
