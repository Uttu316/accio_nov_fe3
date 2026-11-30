import logo from "../../assets/react.svg";
import styles from "./header.module.css";
import { NavLink, Link } from "react-router";

const Header = ({ title }) => {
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
      </nav>
    </header>
  );
};
export default Header;
