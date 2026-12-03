import { MdSend as SendIcon } from "react-icons/md";
import styles from "./chatInput.module.css";

const ChatInput = () => {
  return (
    <div className={styles.inputBar}>
      <input
        className={styles.input}
        placeholder="Type your message..."
        aria-label="Message"
      />
      <button className={styles.send} aria-label="Send message">
        <SendIcon />
      </button>
    </div>
  );
};
export default ChatInput;
