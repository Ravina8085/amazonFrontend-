"use client";

import { useProducts } from "../../hooks/useProducts";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const { data, isLoading } = useProducts();

  if (isLoading) return <p>Loading products...</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {data?.map((product: any) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
