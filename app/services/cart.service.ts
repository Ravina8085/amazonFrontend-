import api from "../lib/api";

export const getCart = async () => {
  const res = await api.get("/cart");
  return res.data;
};

export const addToCart = async (data: {
  productId: string;
  quantity: number;
}) => {
  const res = await api.post("/cart", data);
  return res.data;
};

export const removeFromCart = async (productId: string) => {
  const res = await api.delete(`/cart/${productId}`);
  return res.data;
};
