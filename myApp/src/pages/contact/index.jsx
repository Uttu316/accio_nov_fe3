import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiChevronDown,
} from "react-icons/fi";
import Header from "../../components/header";
import Footer from "../../components/footer";
import ui from "../shared.module.css";
import styles from "./contact.module.css";
import PageWrapper from "../../components/pageWrapper";

const CONTACT_INFO = [
  {
    Icon: FiMail,
    title: "Email us",
    text: "support@shopease.com",
    note: "We reply within 24 hours",
  },
  {
    Icon: FiPhone,
    title: "Call us",
    text: "+91 98765 43210",
    note: "Mon – Sat, 9am – 8pm",
  },
  {
    Icon: FiMapPin,
    title: "Visit us",
    text: "4th Floor, Orchid Tower, Baner",
    note: "Pune, Maharashtra 411045",
  },
  {
    Icon: FiClock,
    title: "Support hours",
    text: "24/7 live chat",
    note: "Phone support Mon – Sat",
  },
];

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Most orders arrive within 2–4 business days. Metro cities usually get next-day delivery.",
  },
  {
    q: "What is your return policy?",
    a: "You can return most items within 30 days of delivery. Pickup is free and refunds are processed in 2–3 days.",
  },
  {
    q: "How can I track my order?",
    a: "Once your order ships, we email you a tracking link. You can also see live status under My Orders.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "We accept UPI, all major credit and debit cards, net banking and cash on delivery.",
  },
];

const ContactPage = () => {
  return (
    <PageWrapper title="ShopEase" className={ui.page}>
      <main className={ui.main}>
        {/* Intro */}
        <section className={styles.intro}>
          <div className={ui.container}>
            <span className={ui.eyebrow}>Contact</span>
            <h1 className={styles.introTitle}>We're here to help</h1>
            <p className={styles.introText}>
              Questions about an order, a return or a product? Reach out and our
              support team will get back to you quickly.
            </p>
          </div>
        </section>

        {/* Info + form */}
        <section className={styles.contactSection}>
          <div className={`${ui.container} ${styles.contactGrid}`}>
            <div className={styles.infoList}>
              {CONTACT_INFO.map(({ Icon, title, text, note }) => (
                <div key={title} className={styles.infoCard}>
                  <span className={styles.infoIcon}>
                    <Icon />
                  </span>
                  <div>
                    <p className={styles.infoTitle}>{title}</p>
                    <p className={styles.infoText}>{text}</p>
                    <p className={styles.infoNote}>{note}</p>
                  </div>
                </div>
              ))}
            </div>

            <form className={styles.form}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <p className={styles.formText}>
                Fill in the form and we'll respond within one business day.
              </p>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={ui.label}>
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className={ui.input}
                    placeholder="Jane Doe"
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-email" className={ui.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className={ui.input}
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="contact-topic" className={ui.label}>
                    Topic
                  </label>
                  <div className={styles.selectWrap}>
                    <select
                      id="contact-topic"
                      className={`${ui.input} ${styles.select}`}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a topic
                      </option>
                      <option value="order">Order status</option>
                      <option value="return">Returns & refunds</option>
                      <option value="payment">Payments</option>
                      <option value="product">Product question</option>
                      <option value="other">Something else</option>
                    </select>
                    <FiChevronDown className={styles.selectIcon} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-order" className={ui.label}>
                    Order number{" "}
                    <span className={styles.optional}>(optional)</span>
                  </label>
                  <input
                    id="contact-order"
                    type="text"
                    className={ui.input}
                    placeholder="#SE-102938"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={ui.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className={`${ui.input} ${styles.textarea}`}
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button
                type="button"
                className={`${ui.btn} ${ui.btnPrimary} ${styles.submit}`}
              >
                Send message <FiSend />
              </button>
            </form>
          </div>
        </section>

        {/* FAQ */}
        <section className={ui.sectionMuted}>
          <div className={`${ui.container} ${styles.faqWrap}`}>
            <div className={styles.faqHead}>
              <span className={ui.eyebrow}>FAQ</span>
              <h2 className={ui.sectionTitle}>Frequently asked questions</h2>
            </div>
            <div className={styles.faqList}>
              {FAQS.map(({ q, a }) => (
                <details key={q} className={styles.faq}>
                  <summary className={styles.faqQuestion}>
                    {q}
                    <FiChevronDown className={styles.faqIcon} />
                  </summary>
                  <p className={styles.faqAnswer}>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageWrapper>
  );
};

export default ContactPage;
