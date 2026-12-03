export const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );

// Price before discount, worked out from price and discountPercentage
export const getOriginalPrice = ({ price, discountPercentage = 0 }) =>
  discountPercentage > 0 ? price / (1 - discountPercentage / 100) : price;

// Demo coupons (no backend). type "percent" | "flat" | "shipping"
export const COUPONS = {
  SAVE10: { type: "percent", value: 10, label: "10% off your order" },
  SHOPEASE20: {
    type: "percent",
    value: 20,
    minSubtotal: 100,
    label: "20% off orders over $100",
  },
  FLAT5: { type: "flat", value: 5, label: "$5 off your order" },
  FREESHIP: { type: "shipping", label: "Free delivery" },
};

export const FREE_SHIPPING_THRESHOLD = 50;
export const SHIPPING_FEE = 4.99;
export const TAX_RATE = 0.05;

// Everything the summary needs, in one place
export const getCartTotals = (cart, coupon) => {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const mrp = cart.reduce(
    (sum, item) => sum + getOriginalPrice(item) * item.quantity,
    0,
  );
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const productDiscount = mrp - subtotal;

  let couponDiscount = 0;
  if (coupon?.type === "percent") couponDiscount = (subtotal * coupon.value) / 100;
  if (coupon?.type === "flat") couponDiscount = Math.min(coupon.value, subtotal);

  const afterCoupon = subtotal - couponDiscount;
  const freeShipping =
    coupon?.type === "shipping" || subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = cart.length === 0 || freeShipping ? 0 : SHIPPING_FEE;
  const tax = afterCoupon * TAX_RATE;
  const total = afterCoupon + shipping + tax;

  return {
    itemCount,
    mrp,
    subtotal,
    productDiscount,
    couponDiscount,
    shipping,
    tax,
    total,
    totalSavings: productDiscount + couponDiscount,
    amountToFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
  };
};
