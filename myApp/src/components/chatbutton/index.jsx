import { MdOutlineSupportAgent as ChatIcon } from "react-icons/md";
import { useNavigate } from "react-router";
import styles from "./chatButton.module.css";

const ChatButton = () => {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className={styles.chatButton}
      onClick={() => navigate("/support")}
      aria-label="Chat with customer support"
    >
      {/* Decorative pulse rings */}
      <span className={styles.ring} aria-hidden="true" />
      <span
        className={`${styles.ring} ${styles.ringDelay}`}
        aria-hidden="true"
      />

      {/* Clay pill that expands on hover */}
      <span className={styles.pill}>
        <span className={styles.icon} aria-hidden="true">
          <ChatIcon />
        </span>
        <span className={styles.label}>Need help? Chat with us</span>
      </span>
      <span className={styles.dot} aria-hidden="true" />
    </button>
  );
};
export default ChatButton;
