import { useContext } from "react";
import logo from "../../assets/react.svg";
import styles from "./header.module.css";
import { NavLink, Link } from "react-router";
import { FiShoppingBag } from "react-icons/fi";
import { CartContext } from "../../contexts/CartContext";

const Header = ({ title }) => {
  const { cartLength } = useContext(CartContext); //step3
  return (
    <header className={styles.app_header}>
      <div className={`${styles.app_logo} ${styles.text}`}>
        <Link to="/">
          <img src={logo} />
        </Link>
        <h2>{title || "My App"}</h2>
      </div>
      <nav className={styles.app_navbar}>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to="/contact"
        >
          Contact
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to="/cart"
        >
          <span className={styles.cartLink}>
            <FiShoppingBag className={styles.cartIcon} aria-hidden="true" />
            Cart
            <span
              key={cartLength}
              className={`${styles.cartBadge} ${cartLength > 0 ? "" : styles.cartBadgeEmpty}`}
              aria-label={`${cartLength} items in cart`}
            >
              {cartLength}
            </span>
          </span>
        </NavLink>
      </nav>
    </header>
  );
};
export default Header;
