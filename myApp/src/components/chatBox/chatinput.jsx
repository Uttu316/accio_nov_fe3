import { MdSend as SendIcon } from "react-icons/md";
import styles from "./chatInput.module.css";
import { useContext } from "react";
import { ChatContext } from "../../contexts/ChatContext";

const ChatInput = () => {
  const { input, setInput, onSend } = useContext(ChatContext);
  return (
    <div className={styles.inputBar}>
      <input
        className={styles.input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
        aria-label="Message"
        value={input}
      />
      <button
        onClick={onSend}
        className={styles.send}
        aria-label="Send message"
      >
        <SendIcon />
      </button>
    </div>
  );
};
export default ChatInput;
