import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse all products in our store.",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < Math.floor(rating) ? "text-orange-400" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
}

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.toLowerCase() : "";

  let displayedProducts = PRODUCTS;
  if (query) {
    displayedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">
          {query ? `Search Results for "${params.q}"` : "All Products"}
        </h1>
        <p className="text-gray-500 mt-1">
          {displayedProducts.length} items found
        </p>
      </div>

      {displayedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
          <span className="text-6xl mb-4 block">🔍</span>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No products found</h2>
          <p className="text-gray-500 mb-6">We couldn&apos;t find any matches for your search.</p>
          <Link href="/products" className="bg-orange-400 text-gray-900 font-bold px-6 py-2 rounded-full hover:bg-orange-500 transition-colors">
            View All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white rounded-xl border border-gray-100 shadow hover:shadow-md transition-all group flex flex-col overflow-hidden"
            >
              {/* Image placeholder */}
              <div className="bg-gray-50 h-44 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300 relative">
                {product.emoji}
                {!product.inStock && (
                  <span className="absolute top-2 left-2 bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">Out of Stock</span>
                )}
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                <span className="text-xs text-gray-400 mb-1">{product.category}</span>
                <h2 className="font-semibold text-gray-800 text-sm leading-snug mb-1 group-hover:text-orange-500 transition-colors line-clamp-2">
                  {product.name}
                </h2>
                <div className="flex items-center gap-1">
                  <StarRating rating={product.rating} />
                  <span className="text-xs text-blue-500 hover:underline">{product.reviewCount}</span>
                </div>
                <div className="mt-auto pt-3 flex items-end justify-between">
                  <div className="flex flex-col">
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="text-lg font-extrabold text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  {product.inStock ? (
                    <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-medium">
                      In Stock
                    </span>
                  ) : null}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
