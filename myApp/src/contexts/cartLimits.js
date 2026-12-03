// Smallest and largest quantity allowed for a product in the cart.
// min = minimumOrderQuantity (at least 1, never above stock), max = stock.
export const getQuantityLimits = (product) => {
  const stock = Math.max(0, product.stock ?? 0);
  const min = Math.min(
    Math.max(1, product.minimumOrderQuantity ?? 1),
    stock || 1,
  );
  return { min, max: Math.max(min, stock) };
};
