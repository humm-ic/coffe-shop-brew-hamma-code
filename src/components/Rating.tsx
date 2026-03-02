import React, { useState } from 'react';
import clsx from 'clsx';

interface RatingProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  ({ className, value, onChange, readonly = false, size = 'md', ...props }, ref) => {
    const [hoverValue, setHoverValue] = useState(0);

    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    return (
      <div ref={ref} className={clsx('flex gap-1', className)} {...props}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange?.(star)}
            onMouseEnter={() => !readonly && setHoverValue(star)}
            onMouseLeave={() => !readonly && setHoverValue(0)}
            className={clsx(
              'transition-colors',
              !readonly && 'cursor-pointer hover:text-yellow-400',
              (hoverValue || value) >= star ? 'text-yellow-400' : 'text-gray-300',
              sizeClasses[size]
            )}
          >
            <svg
              className="fill-current"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          </button>
        ))}
      </div>
    );
  }
);

Rating.displayName = 'Rating';
export default Rating;
