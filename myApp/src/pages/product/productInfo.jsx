import { useContext, useState } from "react";
import { Link } from "react-router";
import {
  FiShoppingCart,
  FiZap,
  FiMinus,
  FiPlus,
  FiTruck,
  FiShield,
  FiRotateCcw,
  FiPackage,
  FiTag,
} from "react-icons/fi";
import RatingStars from "./ratingStars";
import styles from "./productInfo.module.css";
import { CartContext } from "../../contexts/CartContext";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
        new Date(value),
      )
    : "—";

// Maps the API's availabilityStatus to a badge colour
const STOCK_VARIANT = {
  "In Stock": "inStock",
  "Low Stock": "lowStock",
  "Out of Stock": "outOfStock",
};

const ProductInfo = ({ product }) => {
  const {
    id,
    title,
    description,
    category,
    brand,
    price,
    discountPercentage = 0,
    rating = 0,
    stock = 0,
    tags = [],
    sku,
    weight,
    dimensions,
    warrantyInformation,
    shippingInformation,
    availabilityStatus,
    reviews = [],
    returnPolicy,
    minimumOrderQuantity = 1,
    meta = {},
  } = product;

  const minQty = Math.max(1, minimumOrderQuantity);
  const isOutOfStock = stock <= 0 || availabilityStatus === "Out of Stock";
  const [quantity, setQuantity] = useState(minQty);

  const { addToCart, removeFromCart, findInCart } = useContext(CartContext);

  const hasDiscount = discountPercentage > 0;
  const originalPrice = hasDiscount
    ? price / (1 - discountPercentage / 100)
    : price;
  const savings = originalPrice - price;

  const status =
    availabilityStatus || (isOutOfStock ? "Out of Stock" : "In Stock");
  const stockClass = styles[STOCK_VARIANT[status] || "inStock"];

  const decrease = () => setQuantity((q) => Math.max(minQty, q - 1));
  const increase = () => setQuantity((q) => Math.min(stock, q + 1));

  const highlights = [
    { Icon: FiTruck, label: "Shipping", value: shippingInformation },
    { Icon: FiShield, label: "Warranty", value: warrantyInformation },
    { Icon: FiRotateCcw, label: "Returns", value: returnPolicy },
  ].filter((item) => item.value);

  const specs = [
    { label: "Brand", value: brand },
    { label: "Category", value: category },
    { label: "SKU", value: sku },
    { label: "Weight", value: weight },
    {
      label: "Dimensions (W × H × D)",
      value: dimensions
        ? `${dimensions.width} × ${dimensions.height} × ${dimensions.depth}`
        : null,
    },
    { label: "Stock", value: `${stock} units` },
    { label: "Minimum order", value: `${minQty} units` },
    { label: "Barcode", value: meta.barcode },
    { label: "Listed on", value: meta.createdAt && formatDate(meta.createdAt) },
    {
      label: "Last updated",
      value: meta.updatedAt && formatDate(meta.updatedAt),
    },
  ].filter(
    (item) =>
      item.value !== undefined && item.value !== null && item.value !== "",
  );

  const isInCart = findInCart(id);
  return (
    <div className={styles.info}>
      {/* Category + brand */}
      <div className={styles.meta}>
        {category && (
          <Link to="/products" className={styles.category}>
            {category}
          </Link>
        )}
        {brand && <span className={styles.brand}>{brand}</span>}
      </div>

      <h1 className={styles.title}>{title}</h1>

      {/* Rating */}
      <a href="#reviews" className={styles.rating}>
        <RatingStars rating={rating} className={styles.stars} />
        <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
        <span className={styles.ratingCount}>
          ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
        </span>
      </a>

      {/* Price */}
      <div className={styles.priceBox}>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(price)}</span>
          {hasDiscount && (
            <>
              <span className={styles.originalPrice}>
                {formatPrice(originalPrice)}
              </span>
              <span className={styles.discount}>
                {Math.round(discountPercentage)}% off
              </span>
            </>
          )}
        </div>
        {hasDiscount && (
          <p className={styles.savings}>
            You save {formatPrice(savings)} · Inclusive of all taxes
          </p>
        )}
      </div>

      {/* Stock */}
      <div className={styles.stockRow}>
        <span className={`${styles.stockBadge} ${stockClass}`}>{status}</span>
        {!isOutOfStock && (
          <span className={styles.stockText}>{stock} left in stock</span>
        )}
      </div>

      <p className={styles.description}>{description}</p>

      {/* Quantity + actions */}
      <div className={styles.purchase}>
        <div className={styles.quantityBlock}>
          <span className={styles.quantityLabel}>Quantity</span>
          <div className={styles.quantity}>
            <button
              type="button"
              onClick={decrease}
              disabled={isOutOfStock || quantity <= minQty}
              aria-label="Decrease quantity"
            >
              <FiMinus />
            </button>
            <span aria-live="polite">{isOutOfStock ? 0 : quantity}</span>
            <button
              type="button"
              onClick={increase}
              disabled={isOutOfStock || quantity >= stock}
              aria-label="Increase quantity"
            >
              <FiPlus />
            </button>
          </div>
          {minQty > 1 && (
            <span className={styles.minNote}>Min. order {minQty} units</span>
          )}
        </div>

        <div className={styles.actions}>
          {!isInCart && (
            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className={`${styles.button} ${styles.cart}`}
              disabled={isOutOfStock}
            >
              <FiShoppingCart /> Add to Cart
            </button>
          )}
          {isInCart && (
            <button
              type="button"
              onClick={() => removeFromCart(id)}
              className={`${styles.button} ${styles.cart}`}
              disabled={isOutOfStock}
            >
              <FiShoppingCart /> Remove from Cart
            </button>
          )}
          <button
            type="button"
            className={`${styles.button} ${styles.buy}`}
            disabled={isOutOfStock}
          >
            <FiZap /> Buy Now
          </button>
        </div>
      </div>

      {/* Shipping / warranty / returns */}
      {highlights.length > 0 && (
        <ul className={styles.highlights}>
          {highlights.map(({ Icon, label, value }) => (
            <li key={label} className={styles.highlight}>
              <span className={styles.highlightIcon}>
                <Icon />
              </span>
              <div>
                <p className={styles.highlightLabel}>{label}</p>
                <p className={styles.highlightValue}>{value}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className={styles.tags}>
          <FiTag className={styles.tagIcon} aria-hidden="true" />
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Specifications */}
      <section className={styles.specs}>
        <h2 className={styles.specsTitle}>
          <FiPackage /> Product details
        </h2>
        <dl className={styles.specList}>
          {specs.map(({ label, value }) => (
            <div key={label} className={styles.specRow}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {meta.qrCode && (
          <div className={styles.qr}>
            <img
              src={meta.qrCode}
              alt={`QR code for ${title}`}
              loading="lazy"
            />
            <p>Scan to view this product on your phone</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductInfo;
