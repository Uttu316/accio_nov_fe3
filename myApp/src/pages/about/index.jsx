import { Link } from "react-router";
import {
  FiArrowRight,
  FiAward,
  FiTag,
  FiHeart,
  FiGlobe,
} from "react-icons/fi";
import Header from "../../components/header";
import Footer from "../../components/footer";
import ui from "../shared.module.css";
import styles from "./about.module.css";

const STATS = [
  { value: "2019", label: "Founded" },
  { value: "50k+", label: "Happy customers" },
  { value: "10k+", label: "Products listed" },
  { value: "120+", label: "Cities served" },
];

const VALUES = [
  {
    Icon: FiAward,
    title: "Quality first",
    text: "Every product is sourced from verified brands and checked before it ships.",
  },
  {
    Icon: FiTag,
    title: "Fair prices",
    text: "We work directly with suppliers so you get honest prices without the markup.",
  },
  {
    Icon: FiHeart,
    title: "Customer obsessed",
    text: "Real people answer your questions, and returns take just a few clicks.",
  },
  {
    Icon: FiGlobe,
    title: "Greener delivery",
    text: "Recyclable packaging and optimized routes to cut waste on every order.",
  },
];

const TEAM = [
  {
    name: "Vikram Rathore",
    role: "Founder & CEO",
    avatar: "https://randomuser.me/api/portraits/men/61.jpg",
  },
  {
    name: "Neha Kulkarni",
    role: "Head of Product",
    avatar: "https://randomuser.me/api/portraits/women/28.jpg",
  },
  {
    name: "Aditya Verma",
    role: "Head of Operations",
    avatar: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    name: "Meera Iyer",
    role: "Customer Experience",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
  },
];

const AboutPage = () => {
  return (
    <div className={ui.page}>
      <Header title="ShopEase" />

      <main className={ui.main}>
        {/* Intro */}
        <section className={styles.intro}>
          <div className={ui.container}>
            <span className={ui.eyebrow}>About us</span>
            <h1 className={styles.introTitle}>
              We make online shopping simple, honest and fast.
            </h1>
            <p className={styles.introText}>
              ShopEase started with one idea: buying everyday essentials should
              take minutes, not hours. Today we deliver beauty, fragrances,
              furniture and groceries to thousands of homes every day.
            </p>
            <img
              className={styles.introImage}
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80&auto=format&fit=crop"
              alt="Bright retail store with neatly arranged products"
            />
          </div>
        </section>

        {/* Stats */}
        <section className={styles.stats}>
          <div className={`${ui.container} ${styles.statsGrid}`}>
            {STATS.map(({ value, label }) => (
              <div key={label} className={styles.stat}>
                <p className={styles.statValue}>{value}</p>
                <p className={styles.statLabel}>{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className={ui.section}>
          <div className={`${ui.container} ${styles.story}`}>
            <img
              className={styles.storyImage}
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&q=80&auto=format&fit=crop"
              alt="Warehouse shelves stocked with packed orders"
              loading="lazy"
            />
            <div>
              <span className={ui.eyebrow}>Our story</span>
              <h2 className={ui.sectionTitle}>
                From a small warehouse to 120+ cities
              </h2>
              <p className={styles.storyText}>
                We began in 2019 with a single warehouse and a handful of
                products. Customers stayed because orders arrived on time and
                exactly as described.
              </p>
              <p className={styles.storyText}>
                Today our team works with hundreds of trusted brands, runs
                fulfilment centres across the country and keeps the same promise
                we started with: great products, fair prices and delivery you
                can count on.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className={ui.sectionMuted}>
          <div className={ui.container}>
            <div className={ui.sectionHead}>
              <div>
                <span className={ui.eyebrow}>What we stand for</span>
                <h2 className={ui.sectionTitle}>Our values</h2>
              </div>
            </div>
            <div className={styles.valuesGrid}>
              {VALUES.map(({ Icon, title, text }) => (
                <div key={title} className={styles.value}>
                  <span className={styles.valueIcon}>
                    <Icon />
                  </span>
                  <h3 className={styles.valueTitle}>{title}</h3>
                  <p className={styles.valueText}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className={ui.section}>
          <div className={ui.container}>
            <div className={ui.sectionHead}>
              <div>
                <span className={ui.eyebrow}>The people</span>
                <h2 className={ui.sectionTitle}>Meet the team</h2>
                <p className={ui.sectionText}>
                  A small team that cares about every order.
                </p>
              </div>
            </div>
            <div className={styles.teamGrid}>
              {TEAM.map(({ name, role, avatar }) => (
                <div key={name} className={styles.member}>
                  <img src={avatar} alt={name} loading="lazy" />
                  <p className={styles.memberName}>{name}</p>
                  <p className={styles.memberRole}>{role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.ctaSection}>
          <div className={ui.container}>
            <div className={styles.cta}>
              <h2 className={styles.ctaTitle}>Ready to start shopping?</h2>
              <p className={styles.ctaText}>
                Explore thousands of products with free delivery on orders over
                $50.
              </p>
              <div className={styles.ctaActions}>
                <Link to="/products" className={`${ui.btn} ${ui.btnPrimary}`}>
                  Shop now <FiArrowRight />
                </Link>
                <Link to="/contact" className={`${ui.btn} ${ui.btnSecondary}`}>
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
