import { Link } from "react-router";
import {
  FiArrowRight,
  FiTruck,
  FiRefreshCw,
  FiShield,
  FiHeadphones,
  FiShoppingCart,
  FiStar,
} from "react-icons/fi";

import ui from "../shared.module.css";
import styles from "./home.module.css";
import PageWrapper from "../../components/pageWrapper";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80&auto=format&fit=crop";

const PERKS = [
  { Icon: FiTruck, title: "Free shipping", text: "On all orders over $50" },
  { Icon: FiRefreshCw, title: "Easy returns", text: "30-day return policy" },
  { Icon: FiShield, title: "Secure payments", text: "100% protected checkout" },
  { Icon: FiHeadphones, title: "24/7 support", text: "We're here to help" },
];

const CATEGORIES = [
  {
    name: "Beauty",
    count: "120+ items",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
  },
  {
    name: "Fragrances",
    count: "80+ items",
    image:
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
  },
  {
    name: "Furniture",
    count: "60+ items",
    image:
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
  },
  {
    name: "Groceries",
    count: "300+ items",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp",
  },
];

const FEATURED = [
  {
    title: "Chanel Coco Noir Eau De",
    category: "Fragrances",
    price: "$129.99",
    oldPrice: "$156.61",
    discount: "-17%",
    rating: "4.3",
    image:
      "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
  },
  {
    title: "Knoll Saarinen Executive Chair",
    category: "Furniture",
    price: "$499.99",
    oldPrice: "$510.19",
    discount: "-2%",
    rating: "4.9",
    image:
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp",
  },
  {
    title: "Powder Canister",
    category: "Beauty",
    price: "$14.99",
    oldPrice: "$16.66",
    discount: "-10%",
    rating: "4.6",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
  },
  {
    title: "Honey Jar",
    category: "Groceries",
    price: "$6.99",
    oldPrice: "$8.13",
    discount: "-14%",
    rating: "4.0",
    image:
      "https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp",
  },
];

const TESTIMONIALS = [
  {
    name: "Ananya Deshmukh",
    role: "Verified buyer",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Ordered on Monday, it arrived on Tuesday. Packaging was neat and the product was exactly as shown.",
  },
  {
    name: "Rohan Mehta",
    role: "Verified buyer",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    quote:
      "Returning a chair was painless. Pickup was scheduled in a click and the refund came in two days.",
  },
  {
    name: "Kavya Nair",
    role: "Verified buyer",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    quote:
      "My go-to store for groceries and gifts. Great prices and the app is really easy to use.",
  },
];

const HomePage = () => {
  return (
    <PageWrapper title="ShopEase" className={ui.page}>
      <main className={ui.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={`${ui.container} ${styles.heroGrid}`}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>New season collection</span>
              <h1 className={styles.heroTitle}>
                Everyday essentials, <span>delivered</span> to your door.
              </h1>
              <p className={styles.heroText}>
                Shop beauty, fragrances, furniture and groceries from brands you
                trust, with free delivery on orders over $50.
              </p>
              <div className={styles.heroActions}>
                <Link to="/products" className={`${ui.btn} ${ui.btnPrimary}`}>
                  Shop now <FiArrowRight />
                </Link>
                <a
                  href="#categories"
                  className={`${ui.btn} ${ui.btnSecondary}`}
                >
                  Browse categories
                </a>
              </div>
              <dl className={styles.heroStats}>
                <div>
                  <dt>Products</dt>
                  <dd>10k+</dd>
                </div>
                <div>
                  <dt>Happy customers</dt>
                  <dd>50k+</dd>
                </div>
                <div>
                  <dt>Average rating</dt>
                  <dd>4.8</dd>
                </div>
              </dl>
            </div>

            <div className={styles.heroMedia}>
              <img
                className={styles.heroImage}
                src={HERO_IMAGE}
                alt="Woman holding colorful shopping bags"
              />
              <div className={styles.heroCard}>
                <span className={styles.heroCardIcon}>
                  <FiTruck />
                </span>
                <div>
                  <p className={styles.heroCardTitle}>Free delivery</p>
                  <p className={styles.heroCardText}>On orders over $50</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Perks */}
        <section className={styles.perks}>
          <div className={`${ui.container} ${styles.perksGrid}`}>
            {PERKS.map(({ Icon, title, text }) => (
              <div key={title} className={styles.perk}>
                <span className={styles.perkIcon}>
                  <Icon />
                </span>
                <div>
                  <p className={styles.perkTitle}>{title}</p>
                  <p className={styles.perkText}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className={ui.section}>
          <div className={ui.container}>
            <div className={ui.sectionHead}>
              <div>
                <span className={ui.eyebrow}>Categories</span>
                <h2 className={ui.sectionTitle}>Shop by category</h2>
              </div>
              <Link to="/products" className={ui.textLink}>
                View all products <FiArrowRight />
              </Link>
            </div>
            <div className={styles.categoryGrid}>
              {CATEGORIES.map(({ name, count, image }) => (
                <Link key={name} to="/products" className={styles.category}>
                  <div className={styles.categoryMedia}>
                    <img src={image} alt={name} loading="lazy" />
                  </div>
                  <div className={styles.categoryInfo}>
                    <div>
                      <p className={styles.categoryName}>{name}</p>
                      <p className={styles.categoryCount}>{count}</p>
                    </div>
                    <span className={styles.categoryArrow}>
                      <FiArrowRight />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured products */}
        <section className={ui.sectionMuted}>
          <div className={ui.container}>
            <div className={ui.sectionHead}>
              <div>
                <span className={ui.eyebrow}>Trending</span>
                <h2 className={ui.sectionTitle}>Featured products</h2>
              </div>
              <Link to="/products" className={ui.textLink}>
                See more <FiArrowRight />
              </Link>
            </div>
            <div className={styles.productGrid}>
              {FEATURED.map((p) => (
                <article key={p.title} className={styles.product}>
                  <div className={styles.productMedia}>
                    <img src={p.image} alt={p.title} loading="lazy" />
                    <span className={styles.productDiscount}>{p.discount}</span>
                  </div>
                  <div className={styles.productBody}>
                    <p className={styles.productCategory}>{p.category}</p>
                    <h3 className={styles.productTitle}>{p.title}</h3>
                    <p className={styles.productRating}>
                      <FiStar /> {p.rating}
                    </p>
                    <div className={styles.productFooter}>
                      <div className={styles.productPrices}>
                        <span className={styles.productPrice}>{p.price}</span>
                        <span className={styles.productOldPrice}>
                          {p.oldPrice}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={styles.cartButton}
                        aria-label={`Add ${p.title} to cart`}
                      >
                        <FiShoppingCart />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Promo banner */}
        <section className={ui.section}>
          <div className={ui.container}>
            <div className={styles.promo}>
              <div className={styles.promoContent}>
                <span className={styles.promoBadge}>Limited time</span>
                <h2 className={styles.promoTitle}>
                  Up to 30% off on fragrances
                </h2>
                <p className={styles.promoText}>
                  Discover signature scents from Chanel, Dior, Gucci and more.
                  Offer ends this Sunday.
                </p>
                <Link to="/products" className={styles.promoButton}>
                  Shop the sale <FiArrowRight />
                </Link>
              </div>
              <img
                className={styles.promoImage}
                src="https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp"
                alt="Dior J'adore perfume bottle"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className={ui.sectionMuted}>
          <div className={ui.container}>
            <div className={ui.sectionHead}>
              <div>
                <span className={ui.eyebrow}>Reviews</span>
                <h2 className={ui.sectionTitle}>Loved by shoppers</h2>
              </div>
            </div>
            <div className={styles.testimonialGrid}>
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className={styles.testimonial}>
                  <div className={styles.stars} aria-label="5 out of 5 stars">
                    <FiStar />
                    <FiStar />
                    <FiStar />
                    <FiStar />
                    <FiStar />
                  </div>
                  <blockquote className={styles.quote}>“{t.quote}”</blockquote>
                  <figcaption className={styles.author}>
                    <img src={t.avatar} alt={t.name} loading="lazy" />
                    <div>
                      <p className={styles.authorName}>{t.name}</p>
                      <p className={styles.authorRole}>{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className={ui.section}>
          <div className={ui.container}>
            <div className={styles.newsletter}>
              <div>
                <h2 className={styles.newsletterTitle}>
                  Get 10% off your first order
                </h2>
                <p className={styles.newsletterText}>
                  Join our newsletter for new arrivals, exclusive deals and
                  early access to sales.
                </p>
              </div>
              <form className={styles.newsletterForm}>
                <label htmlFor="newsletter-email" className={styles.srOnly}>
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  className={ui.input}
                  placeholder="Enter your email"
                />
                <button type="button" className={`${ui.btn} ${ui.btnPrimary}`}>
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </PageWrapper>
  );
};

export default HomePage;
