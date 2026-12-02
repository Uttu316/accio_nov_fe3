import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiChevronRight,
  FiRefreshCw,
  FiSearch,
} from "react-icons/fi";
import Footer from "../../components/footer";
import Header from "../../components/header";
import ProductGallery from "./productGallery";
import ProductInfo from "./productInfo";
import ProductReviews from "./productReviews";
import ProductSkeleton from "./productSkeleton";
import ui from "../shared.module.css";
import styles from "./product.module.css";
import PageWrapper from "../../components/pageWrapper";

const ProductPage = () => {
  const { productId } = useParams(); // giving productId param from URL

  const [status, setStaus] = useState("loading"); // state to maintain stauts of API
  const [product, setProduct] = useState(null); // state to hold data of product

  const getProduct = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products/" + productId);
      if (res.status >= 200 && res.status < 400) {
        const data = await res.json();
        setStaus("done");
        setProduct(data);
        return;
      }
      // Unknown product id: show "not found" instead of a generic error
      if (res.status === 404) {
        setProduct(null);
        setStaus("done");
        return;
      }
      throw res;
    } catch (e) {
      setStaus("error");
      console.error(e);
    }
  };
  useEffect(() => {
    if (productId) {
      getProduct();
    }
  }, [productId]);

  const onRetry = () => {
    setStaus("loading");
    getProduct();
  };

  const isLoading = status === "loading";
  const isError = status === "error";
  const isDone = status === "done";

  const hasProduct = isDone && product !== null;
  const noProduct = isDone && product === null;
  return (
    <PageWrapper title="ShopEase" className={ui.page}>
      <main className={ui.main}>
        <div className={`${ui.container} ${styles.wrapper}`}>
          {isLoading && <ProductSkeleton />}

          {isError && (
            <div
              className={`${styles.state} ${styles.stateError}`}
              role="alert"
            >
              <span className={styles.stateIcon}>
                <FiAlertCircle />
              </span>
              <h1 className={styles.stateTitle}>Something went wrong</h1>
              <p className={styles.stateText}>
                We couldn't load this product. Please check your connection and
                try again.
              </p>
              <div className={styles.stateActions}>
                <button
                  type="button"
                  className={`${ui.btn} ${ui.btnPrimary}`}
                  onClick={onRetry}
                >
                  <FiRefreshCw /> Try again
                </button>
                <Link to="/products" className={`${ui.btn} ${ui.btnSecondary}`}>
                  <FiArrowLeft /> Back to products
                </Link>
              </div>
            </div>
          )}

          {noProduct && (
            <div className={styles.state} role="status">
              <span className={styles.stateIcon}>
                <FiSearch />
              </span>
              <h1 className={styles.stateTitle}>Product not found</h1>
              <p className={styles.stateText}>
                This product doesn't exist or is no longer available. Browse our
                latest products instead.
              </p>
              <div className={styles.stateActions}>
                <Link to="/products" className={`${ui.btn} ${ui.btnPrimary}`}>
                  See latest products
                </Link>
                <Link to="/" className={`${ui.btn} ${ui.btnSecondary}`}>
                  Go to Home
                </Link>
              </div>
            </div>
          )}

          {hasProduct && (
            <>
              <div className={styles.layout}>
                <ProductGallery
                  key={product.id}
                  images={product.images}
                  thumbnail={product.thumbnail}
                  title={product.title}
                  discount={product.discountPercentage}
                />
                <ProductInfo key={`info-${product.id}`} product={product} />
              </div>
              <ProductReviews
                reviews={product.reviews}
                rating={product.rating}
              />
            </>
          )}
        </div>
      </main>
    </PageWrapper>
  );
};
export default ProductPage;
