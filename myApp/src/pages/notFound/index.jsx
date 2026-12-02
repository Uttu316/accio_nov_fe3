import { Link } from "react-router";
import { FiArrowRight, FiHome } from "react-icons/fi";
import Header from "../../components/header";
import Footer from "../../components/footer";
import notFoundImage from "../../assets/notfound.svg";
import ui from "../shared.module.css";
import styles from "./notFound.module.css";
import PageWrapper from "../../components/pageWrapper";

const NotFoundPage = () => {
  return (
    <PageWrapper title="ShopEase" className={ui.page}>
      <main className={ui.main}>
        <section className={styles.section}>
          <div className={`${ui.container} ${styles.grid}`}>
            <div className={styles.content}>
              <span className={styles.code}>Error 404</span>
              <h1 className={styles.title}>Oops! This page is out of stock.</h1>
              <p className={styles.text}>
                The page you're looking for doesn't exist or may have been
                moved. Head back home or check out our latest products instead.
              </p>
              <div className={styles.actions}>
                <Link to="/" className={`${ui.btn} ${ui.btnPrimary}`}>
                  <FiHome /> Go to Home
                </Link>
                <Link to="/products" className={`${ui.btn} ${ui.btnSecondary}`}>
                  See latest products <FiArrowRight />
                </Link>
              </div>
            </div>

            <div className={styles.media}>
              <img
                className={styles.image}
                src={notFoundImage}
                alt="Illustration of a page that could not be found"
              />
            </div>
          </div>
        </section>
      </main>
    </PageWrapper>
  );
};

export default NotFoundPage;
