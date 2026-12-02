import { useContext, useState } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { FiShoppingCart, FiCheck } from "react-icons/fi";
import styles from "./productItem.module.css";
import { Link } from "react-router";
import { CartContext } from "../../contexts/CartContext";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

// Builds 5 star icons (full, half or empty) for a 0-5 rating
const RatingStars = ({ rating }) => {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <span className={styles.stars} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => {
        if (rounded >= n) return <FaStar key={n} />;
        if (rounded >= n - 0.5) return <FaStarHalfAlt key={n} />;
        return <FaRegStar key={n} />;
      })}
    </span>
  );
};

const ProductItem = ({ product }) => {
  const {
    id,
    title,
    thumbnail,
    rating,
    price,
    discountPercentage,
    description,
    category,
    brand,
  } = product;

  const hasDiscount = discountPercentage > 0;
  const originalPrice = hasDiscount
    ? price / (1 - discountPercentage / 100)
    : price;

  const { addToCart, removeFromCart, findInCart } = useContext(CartContext);

  const onAddCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const onRemoveCart = (e) => {
    e.preventDefault();
    removeFromCart(id);
  };

  const isInCart = findInCart(id);
  return (
    <Link className={styles.link} to={`/product/${id}`}>
      <article className={styles.card}>
        <div className={styles.media}>
          <img
            className={styles.image}
            src={thumbnail}
            alt={title}
            loading="lazy"
          />
          {hasDiscount && (
            <span className={styles.discount}>
              -{Math.round(discountPercentage)}%
            </span>
          )}
        </div>

        <div className={styles.body}>
          <div className={styles.meta}>
            {category && <span className={styles.category}>{category}</span>}
            {brand && <span className={styles.brand}>{brand}</span>}
          </div>

          <h3 className={styles.title}>{title}</h3>
          <p className={styles.description}>{description}</p>

          <div
            className={styles.rating}
            aria-label={`Rated ${rating.toFixed(1)} out of 5`}
          >
            <RatingStars rating={rating} />
            <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
          </div>

          <div className={styles.footer}>
            <div className={styles.prices}>
              <span className={styles.price}>{formatPrice(price)}</span>
              {/* {hasDiscount && (
                <span className={styles.originalPrice}>
                  {formatPrice(originalPrice)}
                </span>
              )} */}
            </div>
            {isInCart && (
              <button
                onClick={onRemoveCart}
                type="button"
                className={`${styles.cartButton}  ${styles.added}`}
              >
                <FiShoppingCart />
                Remove Cart
              </button>
            )}
            {!isInCart && (
              <button
                onClick={onAddCart}
                type="button"
                className={`${styles.cartButton}`}
              >
                <FiShoppingCart />
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
};
export default ProductItem;
