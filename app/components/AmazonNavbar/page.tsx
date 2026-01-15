"use client";
import { useState, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

export default function AmazonNavbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  const { data } = useCart();
  const { logout } = useAuth();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const user =
    typeof window !== "undefined" ? localStorage.getItem("user") : null;
  const isLoggedIn = !!user;

  return (
    <>
      <nav style={{ position: "sticky", top: 0, zIndex: 50 }}>
        <div
          style={{
            backgroundColor: "#131921",
            color: "white",
            padding: "8px 0px",
          }}
        >
          <div
            style={{
              maxWidth: "1400px",
              margin: "0 7px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <Link href="/" style={{ flexShrink: 0, cursor: "pointer" }}>
              <svg width="95" height="40" viewBox="0 0 100 40">
                <text x="0" y="28" fontSize="24" fill="white" fontWeight="bold">
                  amazon
                </text>
              </svg>
            </Link>

            <div className="flex items-center gap-2 hover:opacity-80 cursor-pointer">
              <MapPin size={20} />
              <div>
                <p className="text-xs text-gray-300">Deliver to</p>
                <p className="text-sm font-semibold">United States</p>
              </div>
            </div>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                border: "2px solid transparent",
                transition: "border-color 0.3s ease",
              }}
            >
              <select
                style={{
                  backgroundColor: "#e5e7eb",
                  color: "black",
                  padding: "7.8px",
                  borderTopLeftRadius: "4px",
                  borderBottomLeftRadius: "4px",
                  fontSize: "14px",
                  border: "none",
                }}
              >
                <option>All</option>
                <option>Books</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home</option>
              </select>

              <input
                type="text"
                placeholder="Search Amazon"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  padding: "6.5px 12px",
                  fontSize: "14px",
                  border: "none",
                  color: "black",
                  outline: "none",
                  backgroundColor: "white",
                }}
              />

              <button
                style={{
                  backgroundColor: "#cf9038",
                  padding: "7.8px 16px",
                  borderTopRightRadius: "4px",
                  borderBottomRightRadius: "4px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <Search size={20} />
              </button>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <div className="relative group">
                <button className="bg-none border-none">
                  <p className="text-xs text-gray-300">
                    Hello, {isLoggedIn ? JSON.parse(user!).name : "Sign in"}
                  </p>
                  <p className="text-sm font-semibold flex items-center gap-1">
                    Account <ChevronDown size={16} />
                  </p>
                </button>

                <div className="absolute right-0 top-full mt-1 w-44 bg-white text-black rounded-md shadow-lg hidden group-hover:block z-50">
                  {!isLoggedIn ? (
                    <>
                      <Link
                        href="/login"
                        className="block px-3 py-2 hover:bg-gray-100"
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/register"
                        className="block px-3 py-2 hover:bg-gray-100"
                      >
                        Register
                      </Link>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={logout}
                        className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                      <span className="block px-3 py-2 hover:bg-gray-100 cursor-pointer">
                        Your Account
                      </span>
                      <span className="block px-3 py-2 hover:bg-gray-100 cursor-pointer">
                        Your Orders
                      </span>
                    </>
                  )}
                </div>
              </div>

              <Link
                href="/cart"
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "white",
                }}
              >
                <ShoppingCart size={24} />
                <span>Cart</span>
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-10px",
                    backgroundColor: "#FF9900",
                    color: "black",
                    fontSize: "12px",
                    fontWeight: "bold",
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {data?.products?.length || 0}
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#232F3E",
            color: "white",
            padding: "6px 12px",
          }}
        >
          <div
            style={{
              maxWidth: "1400px",
              margin: "0",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "14px",
            }}
          >
            <button
              style={{
                background: "none",
                border: "none",
                color: "white",
                display: "flex",
                gap: 3,
              }}
            >
              <Menu size={18} /> All
            </button>
            <span>Today's Deals</span>
            <span>Customer Service</span>
            <span>Gift Cards</span>
            <span>Best Sellers</span>
          </div>
        </div>
      </nav>
    </>
  );
}

const menuItem: React.CSSProperties = {
  display: "block",
  padding: "8px 12px",
  fontSize: "14px",
  textAlign: "left",
  width: "100%",
  background: "none",
  border: "none",
  cursor: "pointer",
};
