import { FiChevronDown, FiHelpCircle } from "react-icons/fi";
import ChatBox from "../../components/chatBox";
import PageWrapper from "../../components/pageWrapper";
import ui from "../shared.module.css";
import styles from "./support.module.css";

const FAQS = [
  {
    q: "Where is my order?",
    a: "Go to My Orders to see live tracking. You'll also get an email and SMS with a tracking link as soon as your order ships.",
  },
  {
    q: "How do I return or exchange an item?",
    a: "Most items can be returned within 30 days of delivery. Open the order, choose Return or Exchange, and we'll schedule a free pickup.",
  },
  {
    q: "When will I get my refund?",
    a: "Refunds are processed within 2–3 business days after we receive the item. Bank and card refunds can take a few more days to show up.",
  },
  {
    q: "Which payment methods can I use?",
    a: "We accept UPI, all major credit and debit cards, net banking, wallets and cash on delivery on eligible orders.",
  },
  {
    q: "Can I change my delivery address after ordering?",
    a: "Yes, as long as the order hasn't shipped. Message us in the chat above with your order number and new address.",
  },
  {
    q: "How do I apply a coupon code?",
    a: "Enter the code in the coupon box on the cart page and tap Apply. The discount appears in your order summary right away.",
  },
];

const SupportPage = () => {
  return (
    <PageWrapper hideChat={true} title="Shopease" className={ui.page}>
      <main className={`${ui.main} ${styles.page}`}>
        <div className={ui.container}>
          <div className={styles.intro}>
            <span className={styles.eyebrow}>Help centre</span>
            <h2 className={styles.title}>Customer Support</h2>
            <p className={styles.subtitle}>
              Chat with our team about orders, returns, payments or delivery.
              We're here 24/7.
            </p>
          </div>

          <ChatBox />

          {/* FAQ */}
          <section className={styles.faq} aria-labelledby="faq-title">
            <div className={styles.faqHead}>
              <span className={styles.faqIcon} aria-hidden="true">
                <FiHelpCircle />
              </span>
              <h2 id="faq-title" className={styles.faqTitle}>
                Frequently asked questions
              </h2>
              <p className={styles.subtitle}>
                Quick answers to the questions we get most often.
              </p>
            </div>
            <div className={styles.faqList}>
              {FAQS.map(({ q, a }) => (
                <details key={q} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    {q}
                    <span className={styles.chevron} aria-hidden="true">
                      <FiChevronDown />
                    </span>
                  </summary>
                  <p className={styles.faqAnswer}>{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
    </PageWrapper>
  );
};
export default SupportPage;
