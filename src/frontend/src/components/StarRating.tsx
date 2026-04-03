import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  interactive?: boolean;
  onChange?: (val: number) => void;
}

export default function StarRating({
  rating,
  max = 5,
  size = 16,
  interactive = false,
  onChange,
}: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((val) => (
        <button
          key={val}
          type={interactive ? "button" : undefined}
          onClick={interactive ? () => onChange?.(val) : undefined}
          className={interactive ? "cursor-pointer" : "cursor-default"}
          tabIndex={interactive ? 0 : -1}
          aria-label={interactive ? `Rate ${val} stars` : undefined}
        >
          <Star
            style={{ width: size, height: size }}
            className={`${
              val <= rating
                ? "fill-current text-gold"
                : "text-gray-300 fill-none"
            } transition-colors`}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
}
