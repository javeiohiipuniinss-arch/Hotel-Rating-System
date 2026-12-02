import { useState } from 'react';
import { Star } from 'lucide-react';

/**
 * Reusable RatingStars component.
 * Supports read-only fractional display OR interactive hover/click star selection.
 */
export default function RatingStars({
  rating = 0,
  maxStars = 5,
  size = 'md',
  interactive = false,
  onChange,
  showValue = false,
  className = '',
}) {
  const [hovered, setHovered] = useState(0);

  const sizeMap = {
    xs: 'h-3.5 w-3.5',
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };
  const iconClass = sizeMap[size] || sizeMap.md;
  const activeRating = interactive && hovered > 0 ? hovered : rating;

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      <div
        className="flex items-center gap-0.5"
        onMouseLeave={() => interactive && setHovered(0)}
      >
        {Array.from({ length: maxStars }).map((_, idx) => {
          const starNum = idx + 1;
          const isFilled = starNum <= Math.floor(activeRating);
          const isHalf = !isFilled && starNum - 0.5 <= activeRating;

          if (interactive) {
            return (
              <button
                key={starNum}
                type="button"
                onMouseEnter={() => setHovered(starNum)}
                onClick={() => onChange?.(starNum)}
                className="rounded p-0.5 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                aria-label={`Rate ${starNum} out of ${maxStars} stars`}
              >
                <Star
                  className={`${iconClass} transition-colors ${
                    starNum <= activeRating
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-transparent text-[#CBD5E1]'
                  }`}
                />
              </button>
            );
          }

          return (
            <span key={starNum} className="relative inline-flex">
              <Star className={`${iconClass} fill-[#E2E8F0] text-[#E2E8F0]`} />
              {(isFilled || isHalf) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: isFilled ? '100%' : '50%' }}
                >
                  <Star className={`${iconClass} fill-amber-400 text-amber-400`} />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="ml-1 text-sm font-semibold text-[#0B1D39]">
          {Number(rating).toFixed(1)}
        </span>
      )}
    </div>
  );
}
