"use client";

import Link from "next/link";
import { useAdmin } from "@/components/Providers";

const categories = [
  { label: "Electronics", emoji: "📱", href: "/products?q=electronics" },
  { label: "Books", emoji: "📚", href: "/products?q=books" },
  { label: "Clothing", emoji: "👗", href: "/products?q=clothing" },
  { label: "Home & Garden", emoji: "🏡", href: "/products?q=home" },
  { label: "Sports", emoji: "⚽", href: "/products?q=sports" },
  { label: "Toys", emoji: "🧸", href: "/products?q=toys" },
  { label: "Automotive", emoji: "🚗", href: "/products?q=automotive" },
  { label: "Beauty", emoji: "💄", href: "/products?q=beauty" },
];

export default function HomePage() {
  const { storeSettings } = useAdmin();

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#131921] via-[#1a2535] to-[#232f3e] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            {storeSettings.homeBannerTitle.includes("AmazonClone") ? (
              <>
                {storeSettings.homeBannerTitle.split("AmazonClone")[0]}
                <span className="text-orange-400">AmazonClone</span>
                {storeSettings.homeBannerTitle.split("AmazonClone")[1]}
              </>
            ) : (
              storeSettings.homeBannerTitle
            )}
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            {storeSettings.homeBannerSubtitle}
          </p>
          <Link
            href="/products"
            className="inline-block bg-orange-400 hover:bg-orange-500 text-gray-900 font-bold px-8 py-3 rounded-full transition-colors text-lg shadow-lg"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="bg-white rounded-xl shadow hover:shadow-md transition-shadow p-6 flex flex-col items-center gap-3 group border border-gray-100"
            >
              <span className="text-4xl">{cat.emoji}</span>
              <span className="font-semibold text-gray-700 group-hover:text-orange-500 transition-colors text-sm">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured banner */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-orange-900 font-semibold uppercase tracking-widest text-sm mb-1">
              Limited Time
            </p>
            <h2 className="text-2xl font-extrabold text-white">
              Today&apos;s Deals
            </h2>
            <p className="text-orange-100 mt-1 text-sm">
              Up to 70% off on selected items
            </p>
          </div>
          <Link
            href="/products"
            className="bg-white text-orange-500 font-bold px-6 py-3 rounded-full hover:bg-orange-50 transition-colors shrink-0 shadow"
          >
            See All Deals
          </Link>
        </div>
      </section>
    </div>
  );
}
