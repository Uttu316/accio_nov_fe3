import styles from "./productLoader.module.css";

const SKELETON_COUNT = 8;

// Placeholder cards shaped like ProductItem while products load
const ProductLoader = () => {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <p className={styles.text}>
        <span className={styles.spinner} aria-hidden="true" />
        Loading products for you...
      </p>
      <div className={styles.grid} aria-hidden="true">
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <div key={i} className={styles.card}>
            <div className={`${styles.block} ${styles.image}`} />
            <div className={styles.body}>
              <div className={`${styles.block} ${styles.lineShort}`} />
              <div className={`${styles.block} ${styles.lineTitle}`} />
              <div className={`${styles.block} ${styles.line}`} />
              <div className={`${styles.block} ${styles.line}`} />
              <div className={styles.footer}>
                <div className={`${styles.block} ${styles.price}`} />
                <div className={`${styles.block} ${styles.button}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProductLoader;
