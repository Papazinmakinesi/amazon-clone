"use client";

import Link from "next/link";
import { useCart } from "@/components/Providers";
import Image from "next/image";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  const isCartEmpty = items.length === 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items area */}
        <div className="lg:col-span-2 space-y-4">
          {isCartEmpty ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow p-8 flex flex-col items-center justify-center min-h-[280px] gap-4">
              <span className="text-6xl">🛒</span>
              <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
              <p className="text-gray-400 text-sm text-center max-w-xs">
                Items added to your cart will appear here. Start shopping to fill it up!
              </p>
              <Link
                href="/products"
                className="mt-2 inline-block bg-orange-400 hover:bg-orange-500 transition-colors text-gray-900 font-bold px-6 py-2.5 rounded-full shadow"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 shadow divide-y divide-gray-100">
              <div className="p-4 bg-gray-50 rounded-t-2xl flex justify-between text-sm font-semibold text-gray-600">
                <span>Items</span>
                <span>Price</span>
              </div>
              {items.map((item) => (
                <div key={item.product.id} className="p-6 flex gap-6">
                  {/* Image */}
                  <Link href={`/products/${item.product.id}`} className="bg-gray-50 rounded-xl w-32 h-32 flex items-center justify-center text-5xl shrink-0 hover:scale-105 transition-transform border border-gray-100">
                    {item.product.emoji}
                  </Link>

                  {/* Details */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start gap-4">
                      <Link href={`/products/${item.product.id}`} className="font-bold text-gray-800 text-lg hover:text-orange-500 transition-colors line-clamp-2">
                        {item.product.name}
                      </Link>
                      <span className="font-extrabold text-gray-900 text-lg whitespace-nowrap">
                        ${item.product.price.toFixed(2)}
                      </span>
                    </div>

                    <span className="text-sm text-green-600 font-medium mt-1">In Stock</span>

                    <div className="mt-auto flex items-center gap-4 pt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-300 rounded-full bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded-l-full font-bold"
                        >
                          -
                        </button>
                        <span className="px-4 py-1 text-sm font-bold bg-white border-x border-gray-300">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= 10}
                          className="px-3 py-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded-r-full font-bold disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>

                      <div className="w-px h-4 bg-gray-300" />

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-sm text-red-500 hover:text-red-700 font-medium hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow p-6 h-fit sticky top-24">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Order Summary
          </h2>
          <div className="space-y-3 text-sm text-gray-600 border-b border-gray-100 pb-4 mb-4">
            <div className="flex justify-between">
              <span>Subtotal ({cartCount} items)</span>
              <span className="font-semibold text-gray-800">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className={isCartEmpty ? "text-gray-800" : "text-green-600 font-semibold"}>
                {isCartEmpty ? "$0.00" : "FREE"}
              </span>
            </div>
          </div>
          <div className="flex justify-between text-base font-bold text-gray-900 mb-5">
            <span>Order Total</span>
            <span className="text-xl text-orange-600">${cartTotal.toFixed(2)}</span>
          </div>

          {isCartEmpty ? (
            <button
              disabled
              className="w-full bg-yellow-300 opacity-50 cursor-not-allowed text-gray-900 font-bold py-3 rounded-full"
            >
              Proceed to Checkout
            </button>
          ) : (
            <Link
              href="/checkout"
              className="block text-center w-full bg-yellow-300 hover:bg-yellow-400 transition-colors text-gray-900 font-bold py-3 rounded-full shadow"
            >
              Proceed to Checkout
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
