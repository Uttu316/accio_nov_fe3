import { FiAlertCircle, FiPackage } from "react-icons/fi";
import styles from "./statusMessage.module.css";

const VARIANTS = {
  error: { Icon: FiAlertCircle, role: "alert" },
  empty: { Icon: FiPackage, role: "status" },
};

// Centered message box for error and empty states
const StatusMessage = ({ variant = "empty", title, message }) => {
  const { Icon, role } = VARIANTS[variant];
  return (
    <div className={`${styles.box} ${styles[variant]}`} role={role}>
      <span className={styles.icon} aria-hidden="true">
        <Icon />
      </span>
      <p className={styles.title}>{title}</p>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
};
export default StatusMessage;
