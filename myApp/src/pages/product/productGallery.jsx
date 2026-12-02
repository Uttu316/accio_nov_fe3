import { useState } from "react";
import styles from "./productGallery.module.css";

// Big preview image + clickable thumbnails
const ProductGallery = ({ images, thumbnail, title, discount }) => {
  const list = images && images.length > 0 ? images : [thumbnail];
  const [active, setActive] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.preview}>
        <img
          key={list[active]}
          className={styles.previewImage}
          src={list[active]}
          alt={`${title} – image ${active + 1} of ${list.length}`}
        />
        {discount > 0 && (
          <span className={styles.badge}>-{Math.round(discount)}%</span>
        )}
        {list.length > 1 && (
          <span className={styles.counter}>
            {active + 1} / {list.length}
          </span>
        )}
      </div>

      {list.length > 1 && (
        <ul className={styles.thumbs} aria-label="Product images">
          {list.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                className={`${styles.thumb} ${index === active ? styles.thumbActive : ""}`}
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === active}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductGallery;
