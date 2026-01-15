"use client";

import { useCreateOrder } from "../../hooks/useOrders";
import { formatPrice } from "../../lib/utils";

interface Props {
  cart: {
    totalAmount: number;
  };
}

const CartSummary = ({ cart }: Props) => {
  const createOrder = useCreateOrder();

  const handleCheckout = () => {
    createOrder.mutate(cart.totalAmount);
  };

  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm h-fit lg:sticky lg:top-24">
  <h2 className="text-lg font-semibold mb-4 text-gray-900">
    Order Summary
  </h2>

  <div className="flex justify-between text-base mb-3">
    <span className="text-gray-900">totalPrice</span>
    <span className="font-semibold text-gray-900 ">
      {formatPrice(cart.totalAmount)}
    </span>
  </div>

  <hr className="my-3" />

  <button
    onClick={handleCheckout}
    disabled={createOrder.isPending}
    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md transition disabled:opacity-60"
  >
    {createOrder.isPending ? "Placing Order..." : "Proceed to Checkout"}
  </button>
</div>

  );
};

export default CartSummary;
