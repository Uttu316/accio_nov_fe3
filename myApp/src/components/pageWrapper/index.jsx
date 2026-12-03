import ChatButton from "../chatbutton";
import Footer from "../footer";
import Header from "../header";

const PageWrapper = ({ children, hideChat, title, className }) => {
  return (
    <div className={className}>
      <Header />
      {children}

      {!hideChat && <ChatButton />}
      <Footer />
    </div>
  );
};
export default PageWrapper;
