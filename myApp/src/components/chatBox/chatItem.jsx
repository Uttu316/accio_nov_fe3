import { FiHeadphones, FiUser } from "react-icons/fi";
import styles from "./chatItem.module.css";
import Markdown from "react-markdown";

const timeFormat = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});
const dateTimeFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
const dateTimeYearFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
const fullFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeStyle: "short",
});

// Today: "10:42 AM", this year: "Dec 2, 10:42 AM", older: "Dec 2, 2025, 10:42 AM"
const formatTimestamp = (date) => {
  const now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return timeFormat.format(date);
  }
  if (date.getFullYear() === now.getFullYear()) {
    return dateTimeFormat.format(date);
  }
  return dateTimeYearFormat.format(date);
};

const ChatItem = ({ message }) => {
  const { text, user, isBot, timestamp } = message;
  const date = new Date(timestamp);
  const isValidDate = !Number.isNaN(date.getTime());

  return (
    <div className={`${styles.item} ${isBot ? styles.bot : styles.user}`}>
      <span className={styles.avatar} aria-hidden="true">
        {isBot ? <FiHeadphones /> : <FiUser />}
      </span>
      <div className={styles.bubble}>
        <div className={styles.meta}>
          <p className={styles.name}>{user}</p>
          {isValidDate && (
            <time
              className={styles.time}
              dateTime={date.toISOString()}
              title={fullFormat.format(date)}
            >
              {formatTimestamp(date)}
            </time>
          )}
        </div>
        <div className={styles.text}>
          <Markdown>{text}</Markdown>
        </div>
      </div>
    </div>
  );
};
export default ChatItem;
