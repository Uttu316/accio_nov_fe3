import { FiHeadphones, FiUser } from "react-icons/fi";
import styles from "./chatItem.module.css";

const ChatItem = ({ message }) => {
  const { text, user, isBot, timestamp } = message;
  return (
    <div className={`${styles.item} ${isBot ? styles.bot : styles.user}`}>
      <span className={styles.avatar} aria-hidden="true">
        {isBot ? <FiHeadphones /> : <FiUser />}
      </span>
      <div className={styles.bubble}>
        <div className={styles.meta}>
          <p className={styles.name}>{user}</p>
          <p className={styles.time}>{timestamp}</p>
        </div>
        <p className={styles.text}>{text}</p>
      </div>
    </div>
  );
};
export default ChatItem;
