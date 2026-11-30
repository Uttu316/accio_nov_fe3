import { useEffect, useState, memo } from "react";
import ProductLoader from "./productLoader";
import ProductFilters from "./productFilter";
import ProductsList from "./productsList";
import StatusMessage from "./statusMessage";
import styles from "./productsContainer.module.css";

const ProductsContainer = () => {
  const [products, setProducts] = useState(null);
  const [filter, setFilter] = useState("all");

  const [status, setStatus] = useState("loading");

  const getProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      if (res.status === 200) {
        const data = await res.json();

        setProducts(data.products);
        setStatus("done");
        return;
      }
      throw res;
    } catch (e) {
      console.log(e);
      setStatus("error");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const isLoading = status === "loading";
  const isError = status === "error";
  const isDone = status === "done";

  const hasProducts = isDone && products !== null;
  const noProducts = isDone && products === null;

  return (
    <div>
      <h2 className={styles.heading}>Latest Products</h2>
      {isLoading && <ProductLoader />}
      {isError && (
        <StatusMessage
          variant="error"
          title="Something went wrong"
          message="We couldn't load the products. Please check your connection and refresh the page."
        />
      )}
      {noProducts && (
        <StatusMessage
          variant="empty"
          title="Products not available"
          message="There are no products to show right now. Please check back later."
        />
      )}
      {hasProducts && (
        <div>
          <ProductFilters filter={filter} setFilter={setFilter} />
          <ProductsList filter={filter} products={products} />
        </div>
      )}
    </div>
  );
};

export default ProductsContainer;
