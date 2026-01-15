"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import AccountMenu from "./AccountMenu";

const Header = () => {
  return (
    <header className="bg-gray-900 text-white px-6 py-3 flex items-center gap-6">
      <Link href="/" className="text-xl font-bold">
        Amazon
      </Link>

      <SearchBar />

      <div className="flex items-center gap-6 ml-auto">
        <AccountMenu />
        <CartIcon />
      </div>
    </header>
  );
};

export default Header;
