import React from "react";
import { Star } from "lucide-react";

export const StarRating = ({
  rating = 0,
  max = 5,
  interactive = false,
  onChange,
  size = "md",
}) => {
  const starSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-7 h-7",
  };

  return (
    <div className="flex items-center gap-1">
      {[...Array(max)].map((_, i) => {
        const starNumber = i + 1;
        const isFilled = starNumber <= Math.round(rating);

        return (
          <button
            type="button"
            key={i}
            disabled={!interactive}
            onClick={() => interactive && onChange && onChange(starNumber)}
            className={`${
              interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"
            } focus:outline-none`}
          >
            <Star
              className={`${starSizes[size]} ${
                isFilled
                  ? "fill-amber-400 text-amber-400"
                  : "fill-slate-100 text-slate-300"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
