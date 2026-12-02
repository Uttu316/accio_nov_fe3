import Footer from "../footer";
import Header from "../header";

const PageWrapper = ({ children, title, className }) => {
  return (
    <div className={className}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};
export default PageWrapper;
