"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import  Loader  from "../../components/ui/Loader";

const fetchOrders = async () => {
  const token = localStorage.getItem("token");

  const { data } = await axios.get(
    "http://localhost:5000/api/orders/my",
    {
      headers: { Authorization: token },
    }
  );

  return data;
};

export default function OrdersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
  });

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 text-black">
  <h1 className="text-2xl md:text-3xl font-semibold mb-6">
    My Orders
  </h1>

  <div className="space-y-4">
    {data.map((order: any) => (
      <div
        key={order._id}
        className="bg-white border rounded-lg p-4 md:p-5 shadow-sm hover:shadow-md transition"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="font-medium break-all">
              {order._id}
            </p>
          </div>

          <div className="text-right sm:text-left">
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-lg font-semibold">
              ₹{order.totalAmount}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

  );
}
