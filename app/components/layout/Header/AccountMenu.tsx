"use client";

import Link from "next/link";

const AccountMenu = () => {
  return (
    <Link href="/login" className="text-sm">
      Hello, Sign in
    </Link>
  );
};

export default AccountMenu;
