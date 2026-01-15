export interface IOrder {
  _id: string;
  totalAmount: number;
  status: string;
  products: {
    productId: string;
    quantity: number;
  }[];
  createdAt: string;
}
