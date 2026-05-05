import { Star } from "lucide-react";

export default function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-1 text-blue-700">
      {Array.from({ length: 5 }).map((_, index) => {
        const isFull = index < fullStars;
        const isHalf = index === fullStars && hasHalf;
        return (
          <Star
            key={index}
            className={
              "h-4 w-4 " +
              (isFull || isHalf
                ? "fill-blue-700"
                : "fill-transparent text-slate-300")
            }
            strokeWidth={1.5}
          />
        );
      })}
    </div>
  );
}
