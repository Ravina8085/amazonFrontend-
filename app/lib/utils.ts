export const formatPrice = (price?: number) => {
  if (typeof price !== "number") return "₹0";
  return `₹${price.toLocaleString("en-IN")}`;
};
``