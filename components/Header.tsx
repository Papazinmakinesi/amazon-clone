"use client";

import Link from "next/link";
import { useCart, useAuth } from "./Providers";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function Header() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-orange-400 hover:text-orange-300 transition-colors shrink-0"
        >
          amazon<span className="text-white">clone</span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 hidden sm:flex">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products…"
            className="w-full px-4 py-2 rounded-l-md text-gray-900 placeholder-gray-500 text-sm outline-none"
          />
          <button type="submit" className="bg-orange-400 hover:bg-orange-500 transition-colors px-4 rounded-r-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </button>
        </form>

        {/* Nav Links */}
        <nav className="flex items-center gap-4 text-sm font-medium shrink-0">
          <Link href="/products" className="hover:text-orange-300 transition-colors hidden md:block">
            Products
          </Link>

          {/* Auth Dropdown */}
          <div className="relative group cursor-pointer py-2">
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-300 font-normal leading-none">
                {isClient && user ? `Hello, ${user.name.split(" ")[0]}` : "Hello, sign in"}
              </span>
              <span className="font-bold leading-none mt-1 hover:text-orange-300 transition-colors">
                Account & Lists ▾
              </span>
            </div>
            
            <div className="absolute right-0 top-full w-48 bg-white text-gray-900 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 border border-gray-100">
              <div className="p-4 flex flex-col gap-2">
                {isClient && user ? (
                  <>
                    <div className="border-b pb-2 mb-2 font-bold">{user.name}</div>
                    <Link href="/account" className="hover:text-orange-500 text-sm">Your Account</Link>
                    {user.isAdmin ? (
                      <Link href="/admin" className="hover:text-orange-500 text-sm font-semibold text-blue-600">Admin Panel</Link>
                    ) : (
                      <Link href="/account" className="hover:text-orange-500 text-sm">Your Orders</Link>
                    )}
                    <button onClick={logout} className="text-left text-sm text-red-600 hover:text-red-700 mt-2">Sign Out</button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="bg-orange-400 text-center py-2 rounded text-gray-900 font-bold hover:bg-orange-500">Sign in</Link>
                    <div className="text-xs mt-2 text-center">
                      New customer? <Link href="/register" className="text-blue-600 hover:underline">Start here.</Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <Link href="/cart" className="relative hover:text-orange-300 transition-colors flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 7h12.8M7 13H5.4M10 21a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" />
            </svg>
            <span className="hidden sm:inline font-bold mt-2">Cart</span>
            <span className="absolute top-0 right-7 sm:right-10 text-orange-400 font-extrabold text-sm w-5 text-center">
              {isClient ? cartCount : 0}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
