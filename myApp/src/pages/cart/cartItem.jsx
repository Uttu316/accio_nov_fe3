import { useContext } from "react";
import { Link } from "react-router";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { CartContext } from "../../contexts/CartContext";
import { getQuantityLimits } from "../../contexts/cartLimits";
import { formatPrice, getOriginalPrice } from "./cartUtils";
import styles from "./cartItem.module.css";

// Horizontal card for one product in the cart
const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useContext(CartContext);
  const {
    id,
    title,
    description,
    brand,
    category,
    thumbnail,
    price,
    discountPercentage = 0,
    quantity,
  } = item;

  const { min, max } = getQuantityLimits(item);
  const atMin = quantity <= min;
  const atMax = quantity >= max;
  const hasDiscount = discountPercentage > 0;
  const original = getOriginalPrice(item);

  return (
    <li className={styles.card}>
      <Link to={`/product/${id}`} className={styles.media}>
        <img src={thumbnail} alt={title} loading="lazy" />
      </Link>

      <div className={styles.body}>
        <div className={styles.top}>
          <div className={styles.heading}>
            <p className={styles.meta}>
              {brand && <span>{brand}</span>}
              {category && <span className={styles.category}>{category}</span>}
            </p>
            <Link to={`/product/${id}`} className={styles.title}>
              {title}
            </Link>
          </div>
          <div className={styles.lineTotal}>
            <span className={styles.lineTotalValue}>
              {formatPrice(price * quantity)}
            </span>
            {hasDiscount && (
              <span className={styles.lineTotalOld}>
                {formatPrice(original * quantity)}
              </span>
            )}
          </div>
        </div>

        <p className={styles.description}>{description}</p>

        <div className={styles.bottom}>
          <div className={styles.prices}>
            <span className={styles.price}>{formatPrice(price)}</span>
            {hasDiscount && (
              <>
                <span className={styles.oldPrice}>{formatPrice(original)}</span>
                <span className={styles.discount}>
                  {Math.round(discountPercentage)}% off
                </span>
              </>
            )}
            <span className={styles.each}>each</span>
          </div>

          <div className={styles.quantityBlock}>
            <div className={styles.quantity}>
              {/* At the minimum order quantity, minus becomes remove */}
              {atMin ? (
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => removeFromCart(id)}
                  aria-label={`Remove ${title} from cart`}
                >
                  <FiTrash2 />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => updateQuantity(id, quantity - 1)}
                  aria-label="Decrease quantity"
                >
                  <FiMinus />
                </button>
              )}
              <span className={styles.qtyValue} aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(id, quantity + 1)}
                disabled={atMax}
                aria-label="Increase quantity"
              >
                <FiPlus />
              </button>
            </div>
            <p className={styles.limits}>
              {atMax ? "Max stock reached" : `Min ${min} · Max ${max}`}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
