import { useContext, useState } from "react";
import { Link } from "react-router";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";
import PageWrapper from "../../components/pageWrapper";
import { CartContext } from "../../contexts/CartContext";
import CartItem from "./cartItem";
import CartSummary from "./cartSummary";
import { formatPrice, getCartTotals } from "./cartUtils";
import ui from "../shared.module.css";
import styles from "./cart.module.css";

const CartPage = () => {
  const { cartLength, cart, clearCart } = useContext(CartContext);
  const [coupon, setCoupon] = useState(null);
  const [order, setOrder] = useState(null); // set after a successful payment

  const totals = getCartTotals(cart, coupon);
  // Drop a coupon that no longer qualifies (e.g. items removed)
  const activeCoupon =
    coupon?.minSubtotal && totals.subtotal < coupon.minSubtotal ? null : coupon;
  const activeTotals =
    activeCoupon === coupon ? totals : getCartTotals(cart, null);

  const onPay = () => {
    setOrder({
      id: `SE-${Date.now().toString().slice(-6)}`,
      total: activeTotals.total,
      itemCount: activeTotals.itemCount,
      savings: activeTotals.totalSavings,
    });
    clearCart();
    setCoupon(null);
  };

  return (
    <PageWrapper title={"Shopease"} className={ui.page}>
      <main className={ui.main}>
        <div className={`${ui.container} ${styles.wrapper}`}>
          {/* ---------- Payment success ---------- */}
          {order && (
            <section className={styles.success} role="status">
              <span className={styles.successIcon}>
                <FiCheck />
              </span>
              <h1 className={styles.stateTitle}>Payment successful!</h1>
              <p className={styles.stateText}>
                Thank you for shopping with ShopEase. Your order has been placed
                and a confirmation is on its way to your email.
              </p>
              <dl className={styles.receipt}>
                <div>
                  <dt>Order ID</dt>
                  <dd>#{order.id}</dd>
                </div>
                <div>
                  <dt>Items</dt>
                  <dd>{order.itemCount}</dd>
                </div>
                <div>
                  <dt>Amount paid</dt>
                  <dd>{formatPrice(order.total)}</dd>
                </div>
                {order.savings > 0 && (
                  <div>
                    <dt>You saved</dt>
                    <dd className={styles.saved}>
                      {formatPrice(order.savings)}
                    </dd>
                  </div>
                )}
              </dl>
              <div className={styles.stateActions}>
                <Link to="/products" className={`${ui.btn} ${ui.btnPrimary}`}>
                  Continue shopping <FiArrowRight />
                </Link>
                <Link to="/" className={`${ui.btn} ${ui.btnSecondary}`}>
                  Go to Home
                </Link>
              </div>
            </section>
          )}

          {/* ---------- Empty cart ---------- */}
          {!order && cartLength === 0 && (
            <section className={styles.empty}>
              <span className={styles.emptyIcon}>
                <FiShoppingBag />
              </span>
              <h1 className={styles.stateTitle}>Your cart is empty</h1>
              <p className={styles.stateText}>
                Looks like you haven't added anything yet. Explore our latest
                products and find something you'll love.
              </p>
              <div className={styles.stateActions}>
                <Link to="/products" className={`${ui.btn} ${ui.btnPrimary}`}>
                  Start shopping <FiArrowRight />
                </Link>
              </div>
            </section>
          )}

          {/* ---------- Cart with items ---------- */}
          {!order && cartLength > 0 && (
            <>
              <div className={styles.head}>
                <div>
                  <h1 className={styles.title}>My Cart</h1>
                  <p className={styles.subtitle}>
                    {cartLength} {cartLength === 1 ? "product" : "products"} ·{" "}
                    {activeTotals.itemCount} items
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.clear}
                  onClick={() => {
                    clearCart();
                    setCoupon(null);
                  }}
                >
                  <FiTrash2 /> Clear cart
                </button>
              </div>

              <div className={styles.layout}>
                <div>
                  <ul className={styles.list}>
                    {cart.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </ul>
                  <Link to="/products" className={styles.back}>
                    <FiArrowLeft /> Continue shopping
                  </Link>
                </div>

                <CartSummary
                  totals={activeTotals}
                  coupon={activeCoupon}
                  onApplyCoupon={setCoupon}
                  onRemoveCoupon={() => setCoupon(null)}
                  onPay={onPay}
                />
              </div>
            </>
          )}
        </div>
      </main>
    </PageWrapper>
  );
};
export default CartPage;
