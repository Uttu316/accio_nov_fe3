import { useParams } from "react-router";
import Footer from "../../components/footer";
import Header from "../../components/header";

const ProductPage = () => {
  const { productId } = useParams();
  return (
    <div>
      <Header title="ShopEase" />
      <h1>Product -{productId} </h1>
      <Footer />
    </div>
  );
};
export default ProductPage;
