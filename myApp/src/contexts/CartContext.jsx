import { createContext, useState } from "react";

//step 1
export const CartContext = createContext();

//step2
const CartProvider = (props) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]); //passing a new array with copy of current cart and adding new product in the last position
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
      value={{ cartLength, addToCart, removeFromCart, findInCart, clearCart }}
    >
      {props.children}
    </CartContext>
  );
};
export default CartProvider;
