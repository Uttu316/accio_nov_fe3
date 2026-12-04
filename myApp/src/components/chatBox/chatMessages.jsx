import { FiAlertCircle, FiHeadphones, FiMessageCircle } from "react-icons/fi";
import ChatItem from "./chatItem";
import styles from "./chatMessages.module.css";
import { useContext } from "react";
import { ChatContext } from "../../contexts/ChatContext";

// Example questions shown when there are no messages yet
const SUGGESTIONS = [
  "Where is my order?",
  "How do I return an item?",
  "Payment failed",
  "Change delivery address",
];

const ChatMessages = () => {
  const { messages, ref, status } = useContext(ChatContext);
  const isEmpty = messages.length === 0;
  const isLoading = status === "loading";
  const isError = status === "error";

  return (
    <div
      ref={ref}
      className={`${styles.messages} ${isEmpty ? styles.isEmpty : ""}`}
    >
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

          {/* Waiting for the support reply */}
          {isLoading && (
            <div className={styles.typing} role="status">
              <span className={styles.typingAvatar} aria-hidden="true">
                <FiHeadphones />
              </span>
              <span className={styles.typingBubble}>
                <span className={styles.srOnly}>Support is typing…</span>
                <span className={styles.typingDot} aria-hidden="true" />
                <span className={styles.typingDot} aria-hidden="true" />
                <span className={styles.typingDot} aria-hidden="true" />
              </span>
            </div>
          )}

          {/* Reply failed */}
          {isError && (
            <div className={styles.error} role="alert">
              <span className={styles.errorIcon} aria-hidden="true">
                <FiAlertCircle />
              </span>
              <div>
                <p className={styles.errorTitle}>Message not answered</p>
                <p className={styles.errorText}>
                  We couldn't reach support right now. Please check your
                  connection and send your message again.
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ChatMessages;
