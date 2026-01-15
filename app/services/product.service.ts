import api from "../lib/api";
import { IProduct } from "../types/product";

export const getProducts = async (): Promise<IProduct[]> => {
  const res = await api.get("/products");
  return res.data;
};

export const getProductById = async (id: string): Promise<IProduct> => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};
