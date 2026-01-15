"use client";

import { useParams, useRouter } from "next/navigation";
import Loader from "../../../components/ui/Loader";
import Button from "../../../components/ui/Button";
import { useCart } from "../../../hooks/useCart";
import { useProduct } from "../../../hooks/useProducts";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { add } = useCart();

  const { data, isLoading } = useProduct(id as string);

  if (isLoading) return <Loader />;
  if (!data) return null;

  const handleAddToCart = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push(`/login?redirect=/products/${id}`);
      return;
    }

    add.mutate({
      productId: id as string,
      quantity: 1,
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10 bg-white rounded-lg shadow-sm p-6">
        
        <div className="flex items-center justify-center bg-gray-50 rounded-lg p-4">
          <img
            src={`http://localhost:5000/${data.image}`}
            alt={data.title}
            className="w-full h-96 object-contain transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
            {data.title}
          </h1>

          <p className="text-2xl font-bold mt-4 text-gray-900">
            ₹{data.price}
          </p>

          <div className="h-px bg-gray-200 my-4" />

          <p className="text-gray-700 leading-relaxed">
            {data.description}
          </p>

          <Button
            className="mt-6 w-full md:w-fit px-8 py-3 text-base"
            onClick={handleAddToCart}
            disabled={add.isPending}
          >
            {add.isPending ? "Adding..." : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}


