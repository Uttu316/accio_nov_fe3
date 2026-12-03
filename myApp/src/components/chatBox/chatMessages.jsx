import { FiMessageCircle } from "react-icons/fi";
import ChatItem from "./chatItem";
import styles from "./chatMessages.module.css";

const messages = [];

// Example questions shown when there are no messages yet
const SUGGESTIONS = [
  "Where is my order?",
  "How do I return an item?",
  "Payment failed",
  "Change delivery address",
];

const ChatMessages = () => {
  const isEmpty = messages.length === 0;
  return (
    <div className={`${styles.messages} ${isEmpty ? styles.isEmpty : ""}`}>
      {isEmpty ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <FiMessageCircle />
          </span>
          <p className={styles.emptyTitle}>No messages yet</p>
          <p className={styles.emptyText}>
            Say hi to start a conversation. Our support team usually replies in
            under a minute.
          </p>
          <ul className={styles.suggestions} aria-label="Suggested questions">
            {SUGGESTIONS.map((text) => (
              <li key={text} className={styles.chip}>
                {text}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <span className={styles.day}>Today</span>
          {messages.map((message) => (
            <ChatItem message={message} key={message.id} />
          ))}
        </>
      )}
    </div>
  );
};

export default ChatMessages;
