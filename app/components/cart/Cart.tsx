"use client";

import { useCart } from "../../hooks/useCart";
import { useState, useEffect } from "react";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

const Cart = () => {
  const [mounted, setMounted] = useState(false);
  const { data, isLoading, isError } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (isLoading) {
    return <div className="p-6 text-center text-gray-600">Loading cart...</div>;
  }

  if (isError) {
    return (
      <div className="p-6 text-center text-red-600">Failed to load cart</div>
    );
  }

  if (!data || !data.products || data.products.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600">Your cart is empty</div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {data.products.map((item: any) => (
            <CartItem key={item.productId._id} item={item} />
          ))}
        </div>

        <CartSummary cart={{ totalAmount: data.totalAmount }} />
      </div>
    </div>
  );
};

export default Cart;
