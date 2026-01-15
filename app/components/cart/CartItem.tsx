"use client";

import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../lib/utils";

interface Props {
  item: {
    productId: {
      _id: string;
      title: string;
      price: number;
      image?: string;
    };
    quantity: number;
  };
}

const CartItem = ({ item }: Props) => {
  const { remove } = useCart();
  const { productId, quantity } = item;

  return (
    <div className="flex flex-col sm:flex-row gap-4 bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <img
        src={`http://localhost:5000/${productId.image}`}
        alt={productId.title}
        className="h-28 w-28 object-cover rounded-md mx-auto sm:mx-0"
      />

      <div className="flex-1 text-gray-900">
        <h3 className="font-semibold text-base leading-snug">
          {productId.title}
        </h3>

        <p className="text-lg font-bold mt-1">{formatPrice(productId.price)}</p>

        <p className="text-sm text-gray-600 mt-1">
          Qty: <span className="font-medium">{quantity}</span>
        </p>

        <button
          onClick={() => remove.mutate(productId._id)}
          className="mt-3 text-sm text-red-600 hover:text-red-700 hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
