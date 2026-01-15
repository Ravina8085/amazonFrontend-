"use client";

import Link from "next/link";

const CartIcon = () => {
  return (
    <Link href="/cart" className="relative">
      🛒
      <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs px-1 rounded">
        0
      </span>
    </Link>
  );
};

export default CartIcon;
