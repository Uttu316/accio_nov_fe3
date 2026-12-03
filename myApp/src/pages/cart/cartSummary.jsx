import { useState } from "react";
import {
  FiCheckCircle,
  FiLock,
  FiTag,
  FiTruck,
  FiX,
} from "react-icons/fi";
import {
  COUPONS,
  FREE_SHIPPING_THRESHOLD,
  TAX_RATE,
  formatPrice,
} from "./cartUtils";
import styles from "./cartSummary.module.css";

// Right-hand order summary with coupon input and Pay Now
const CartSummary = ({ totals, coupon, onApplyCoupon, onRemoveCoupon, onPay }) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const applyCoupon = (e) => {
    e.preventDefault();
    const key = code.trim().toUpperCase();
    if (!key) {
      setError("Enter a coupon code");
      return;
    }
    const found = COUPONS[key];
    if (!found) {
      setError("This coupon code isn't valid");
      return;
    }
    if (found.minSubtotal && totals.subtotal < found.minSubtotal) {
      setError(`Add ${formatPrice(found.minSubtotal - totals.subtotal)} more to use ${key}`);
      return;
    }
    onApplyCoupon({ code: key, ...found });
    setCode("");
    setError("");
  };

  const rows = [
    {
      label: `Price (${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"})`,
      value: formatPrice(totals.mrp),
    },
    {
      label: "Product discount",
      value: `−${formatPrice(totals.productDiscount)}`,
      positive: true,
      hide: totals.productDiscount <= 0,
    },
    {
      label: `Coupon (${coupon?.code})`,
      value: `−${formatPrice(totals.couponDiscount)}`,
      positive: true,
      hide: !coupon || totals.couponDiscount <= 0,
    },
    {
      label: "Delivery",
      value: totals.shipping === 0 ? "Free" : formatPrice(totals.shipping),
      positive: totals.shipping === 0,
    },
    {
      label: `Estimated tax (${TAX_RATE * 100}%)`,
      value: formatPrice(totals.tax),
    },
  ].filter((row) => !row.hide);

  return (
    <aside className={styles.summary} aria-label="Order summary">
      <h2 className={styles.title}>Order summary</h2>

      {/* Free delivery progress */}
      {totals.shipping > 0 ? (
        <div className={styles.shipping}>
          <p>
            <FiTruck aria-hidden="true" /> Add{" "}
            <strong>{formatPrice(totals.amountToFreeShipping)}</strong> more
            for free delivery
          </p>
          <span className={styles.progress}>
            <span
              style={{
                width: `${Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
              }}
            />
          </span>
        </div>
      ) : (
        <div className={`${styles.shipping} ${styles.shippingFree}`}>
          <p>
            <FiTruck aria-hidden="true" /> You've unlocked <strong>free delivery</strong>
          </p>
        </div>
      )}

      {/* Coupon */}
      <div className={styles.coupon}>
        {coupon ? (
          <div className={styles.couponApplied}>
            <FiCheckCircle className={styles.couponAppliedIcon} aria-hidden="true" />
            <div className={styles.couponAppliedText}>
              <p className={styles.couponCode}>{coupon.code} applied</p>
              <p className={styles.couponLabel}>{coupon.label}</p>
            </div>
            <button
              type="button"
              className={styles.couponRemove}
              onClick={onRemoveCoupon}
              aria-label="Remove coupon"
            >
              <FiX />
            </button>
          </div>
        ) : (
          <form className={styles.couponForm} onSubmit={applyCoupon} noValidate>
            <label htmlFor="coupon" className={styles.couponTitle}>
              <FiTag aria-hidden="true" /> Have a coupon?
            </label>
            <div className={styles.couponRow}>
              <input
                id="coupon"
                type="text"
                className={`${styles.input} ${error ? styles.inputError : ""}`}
                placeholder="Enter code"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError("");
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "coupon-error" : "coupon-hint"}
              />
              <button type="submit" className={styles.apply}>
                Apply
              </button>
            </div>
            {error ? (
              <p id="coupon-error" className={styles.error}>
                {error}
              </p>
            ) : (
              <p id="coupon-hint" className={styles.hint}>
                Try SAVE10, FLAT5, FREESHIP or SHOPEASE20
              </p>
            )}
          </form>
        )}
      </div>

      {/* Price breakdown */}
      <dl className={styles.rows}>
        {rows.map(({ label, value, positive }) => (
          <div key={label} className={styles.row}>
            <dt>{label}</dt>
            <dd className={positive ? styles.positive : ""}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.total}>
        <span>Total</span>
        <span className={styles.totalValue}>{formatPrice(totals.total)}</span>
      </div>

      {totals.totalSavings > 0 && (
        <p className={styles.savings}>
          You're saving {formatPrice(totals.totalSavings)} on this order
        </p>
      )}

      <button type="button" className={styles.pay} onClick={onPay}>
        <FiLock aria-hidden="true" /> Pay {formatPrice(totals.total)}
      </button>
      <p className={styles.secure}>Secure checkout · UPI, cards &amp; net banking</p>
    </aside>
  );
};

export default CartSummary;
