import ProductItem from "./productItem";
import StatusMessage from "./statusMessage";
import styles from "./productsList.module.css";

const ProductsList = ({ products, filter }) => {
  const visibleProduct =
    filter === "all"
      ? products
      : products.filter((item) => item.category === filter);

  if (visibleProduct.length === 0) {
    return (
      <StatusMessage
        variant="empty"
        title="No products found"
        message="Try a different category."
      />
    );
  }

  return (
    <div className={styles.grid}>
      {visibleProduct.map((item) => (
        <ProductItem key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ProductsList;
