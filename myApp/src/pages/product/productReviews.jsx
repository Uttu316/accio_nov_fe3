import { FiMessageSquare } from "react-icons/fi";
import RatingStars from "./ratingStars";
import styles from "./productReviews.module.css";

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
    new Date(value),
  );

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const ProductReviews = ({ reviews = [] }) => {
  const total = reviews.length;
  // Average of the reviews shown, so the summary matches the list below
  const rating = total
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / total
    : 0;

  // How many reviews gave each star value, 5 down to 1
  const breakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => Math.round(r.rating) === star).length;
    return { star, count, percent: total ? (count / total) * 100 : 0 };
  });

  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.head}>
        <span className={styles.eyebrow}>Reviews</span>
        <h2 className={styles.title}>What customers are saying</h2>
      </div>

      {total === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>
            <FiMessageSquare />
          </span>
          <p className={styles.emptyTitle}>No reviews yet</p>
          <p className={styles.emptyText}>
            Be the first to share your thoughts on this product.
          </p>
        </div>
      ) : (
        <div className={styles.layout}>
          {/* Summary */}
          <aside className={styles.summary}>
            <p className={styles.average}>{rating.toFixed(1)}</p>
            <RatingStars rating={rating} className={styles.summaryStars} />
            <p className={styles.basedOn}>
              Based on {total} {total === 1 ? "review" : "reviews"}
            </p>
            <ul className={styles.bars}>
              {breakdown.map(({ star, count, percent }) => (
                <li key={star} className={styles.barRow}>
                  <span className={styles.barLabel}>{star}★</span>
                  <span className={styles.barTrack}>
                    <span
                      className={styles.barFill}
                      style={{ width: `${percent}%` }}
                    />
                  </span>
                  <span className={styles.barCount}>{count}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Review list */}
          <ul className={styles.list}>
            {reviews.map((review, index) => (
              <li
                key={`${review.reviewerEmail}-${index}`}
                className={styles.card}
              >
                <div className={styles.cardHead}>
                  <span className={styles.avatar} aria-hidden="true">
                    {initials(review.reviewerName)}
                  </span>
                  <div className={styles.reviewer}>
                    <p className={styles.name}>{review.reviewerName}</p>
                    <p className={styles.email}>{review.reviewerEmail}</p>
                  </div>
                  {review.date && (
                    <time className={styles.date} dateTime={review.date}>
                      {formatDate(review.date)}
                    </time>
                  )}
                </div>
                <div
                  className={styles.cardRating}
                  aria-label={`Rated ${review.rating} out of 5`}
                >
                  <RatingStars
                    rating={review.rating}
                    className={styles.cardStars}
                  />
                </div>
                <p className={styles.comment}>{review.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default ProductReviews;
