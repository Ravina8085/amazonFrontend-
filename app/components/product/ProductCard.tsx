"use client";

import Link from "next/link";
import { formatPrice } from "../../lib/utils";

interface Props {
  product: {
    _id: string;
    title: string;
    price: number;
    image?: string;
  };
}

const ProductCard = ({ product }: Props) => {
  return (
    <Link
      href={`/product/${product._id}`}
      className="group bg-white rounded-lg border border-gray-200 
                 p-4 flex flex-col transition-all duration-300
                 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="w-full h-48 flex items-center justify-center mb-4 overflow-hidden">
        <img
          src={`http://localhost:5000/${product.image}`}
          alt={product.title}
          className="h-full object-contain transition-transform duration-300
                     group-hover:scale-105"
        />
      </div>

      <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug">
        {product.title}
      </h3>

      <p className="mt-2 text-lg font-bold text-gray-900">
        {formatPrice(product.price)}
      </p>
    </Link>
  );
};

export default ProductCard;
