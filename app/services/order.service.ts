import api from "../lib/api";

export const createOrder = async (totalAmount: number) => {
  const res = await api.post("/orders", { totalAmount });
  return res.data;
};

export const getMyOrders = async () => {
  const res = await api.get("/orders/my");
  return res.data;
};
