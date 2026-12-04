import { FiHeadphones } from "react-icons/fi";
import ChatInput from "./chatinput";
import ChatMessages from "./chatMessages";
import styles from "./chatBox.module.css";
import ChatProvider from "../../contexts/ChatContext";

const ChatBox = () => {
  return (
    <div className={styles.chatBox}>
      <div className={styles.header}>
        <span className={styles.avatar} aria-hidden="true">
          <FiHeadphones />
          <span className={styles.online} />
        </span>
        <div className={styles.headerText}>
          <p className={styles.name}>ShopEase Support</p>
          <p className={styles.status}>
            Online · Typically replies in a minute
          </p>
        </div>
        <span className={styles.headerBadge}>24/7</span>
      </div>
      <ChatProvider>
        <ChatMessages />
        <ChatInput />
      </ChatProvider>
    </div>
  );
};
export default ChatBox;
