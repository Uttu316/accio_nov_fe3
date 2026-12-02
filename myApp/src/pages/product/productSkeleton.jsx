import styles from "./product.module.css";

// Placeholder layout shown while the product loads
const ProductSkeleton = () => {
  return (
    <div className={styles.layout} role="status" aria-live="polite">
      <span className={styles.srOnly}>Loading product for you...</span>
      <div aria-hidden="true">
        <div className={`${styles.block} ${styles.skPreview}`} />
        <div className={styles.skThumbs}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`${styles.block} ${styles.skThumb}`} />
          ))}
        </div>
      </div>
      <div className={styles.skInfo} aria-hidden="true">
        <div className={`${styles.block} ${styles.skPill}`} />
        <div className={`${styles.block} ${styles.skTitle}`} />
        <div className={`${styles.block} ${styles.skLineShort}`} />
        <div className={`${styles.block} ${styles.skPrice}`} />
        <div className={`${styles.block} ${styles.skLine}`} />
        <div className={`${styles.block} ${styles.skLine}`} />
        <div className={`${styles.block} ${styles.skLineShort}`} />
        <div className={`${styles.block} ${styles.skPanel}`} />
      </div>
    </div>
  );
};

export default ProductSkeleton;
