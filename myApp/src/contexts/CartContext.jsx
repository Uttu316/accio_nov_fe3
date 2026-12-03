import { createContext, useState } from "react";
import { getQuantityLimits } from "./cartLimits";

//step 1
export const CartContext = createContext();
//step2
const CartProvider = (props) => {
  const [cart, setCart] = useState([]);
  // quantity is optional; defaults to the product's minimum order quantity
  const addToCart = (product, quantity) => {
    const { min, max } = getQuantityLimits(product);
    const qty = Math.min(max, Math.max(min, quantity ?? min));
    setCart([...cart, { ...product, quantity: qty }]); //passing a new array with copy of current cart and adding new product in the last position
  };
  const updateQuantity = (productId, quantity) => {
    setCart(
      cart.map((item) => {
        if (item.id !== productId) return item;
        const { min, max } = getQuantityLimits(item);
        return { ...item, quantity: Math.min(max, Math.max(min, quantity)) };
      }),
    );
  };
  const removeFromCart = (productId) => {
    const remainingCart = cart.filter((i) => i.id !== productId);
    setCart(remainingCart);
  };
  const findInCart = (productId) => {
    return cart.find((i) => i.id === productId);
  };
  const clearCart = () => {
    setCart([]);
  };
  const cartLength = cart.length;
  return (
    <CartContext
      value={{
        cartLength,
        addToCart,
        updateQuantity,
        removeFromCart,
        findInCart,
        clearCart,
        cart,
      }}
    >
      {props.children}
    </CartContext>
  );
};
export default CartProvider;
