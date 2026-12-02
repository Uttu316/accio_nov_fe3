import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// 5 star icons (full, half or empty) for a 0-5 rating
const RatingStars = ({ rating, className }) => {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <span className={className} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => {
        if (rounded >= n) return <FaStar key={n} />;
        if (rounded >= n - 0.5) return <FaStarHalfAlt key={n} />;
        return <FaRegStar key={n} />;
      })}
    </span>
  );
};

export default RatingStars;
