"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { notFound, useRouter } from "next/navigation";
import { useCart, useToast } from "@/components/Providers";
import { use, useState } from "react";

type Props = {
  params: Promise<{ id: string }>;
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-lg" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < Math.floor(rating) ? "text-orange-400" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductDetailPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (!product.inStock) return;
    setIsAdding(true);
    addToCart(product, quantity);
    addToast(`Added ${quantity} ${quantity > 1 ? "items" : "item"} to cart!`, "success");
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addToCart(product, quantity);
    router.push("/checkout");
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-orange-500 transition-colors">
          Home
        </Link>
        <span>›</span>
        <Link href="/products" className="hover:text-orange-500 transition-colors">
          Products
        </Link>
        <span>›</span>
        <Link href={`/products?q=${product.category}`} className="hover:text-orange-500 transition-colors">
          {product.category}
        </Link>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl border border-gray-100 shadow p-8">
        {/* Image placeholder */}
        <div className="bg-gray-50 rounded-xl h-96 flex items-center justify-center text-9xl relative border border-gray-100">
          {product.emoji}
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center rounded-xl backdrop-blur-[2px]">
              <span className="bg-red-600 text-white font-extrabold px-6 py-2 rounded-full text-lg shadow-lg rotate-12">
                OUT OF STOCK
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="text-xs text-orange-500 font-semibold uppercase tracking-widest mb-1">
            {product.category}
          </span>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">
            {product.name}
          </h1>

          {/* Stars */}
          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating} />
            <span className="text-sm text-blue-500 hover:underline cursor-pointer">
              {product.rating} ({product.reviewCount} ratings)
            </span>
          </div>

          <div className="h-[1px] w-full bg-gray-200 mb-4" />

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-extrabold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-sm line-through text-gray-400">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-sm text-red-600 font-semibold">
                  -{discountPercentage}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Quantity</h3>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              disabled={!product.inStock}
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white disabled:bg-gray-100"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-3 mt-auto">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || isAdding}
              className={`w-full transition-all text-gray-900 font-bold py-3 rounded-full shadow ${
                !product.inStock
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : isAdding
                  ? "bg-orange-500 scale-[0.98]"
                  : "bg-orange-400 hover:bg-orange-500"
              }`}
            >
              {isAdding ? "Adding..." : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className={`w-full transition-colors text-gray-900 font-bold py-3 rounded-full shadow ${
                !product.inStock
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-yellow-300 hover:bg-yellow-400"
              }`}
            >
              Buy Now
            </button>
          </div>

          <div className="flex gap-4 text-xs text-gray-500 mt-6 items-center">
            <div className="flex items-center gap-1">
              <span className="text-lg">🔒</span> Secure transaction
            </div>
            <div className="flex items-center gap-1">
              <span className="text-lg">🚚</span> Fast Delivery
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
