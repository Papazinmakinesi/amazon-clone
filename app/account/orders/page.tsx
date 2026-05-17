"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth, useAdmin } from "@/components/Providers";
import { useRouter } from "next/navigation";
import { Order } from "@/lib/types";

const STATUS_STYLES: Record<Order["status"], string> = {
  Processing: "bg-orange-100 text-orange-700 border-orange-200",
  Shipped: "bg-blue-100 text-blue-700 border-blue-200",
  Delivered: "bg-green-100 text-green-700 border-green-200",
  Cancelled: "bg-red-100 text-red-600 border-red-200",
};

const STATUS_ICONS: Record<Order["status"], string> = {
  Processing: "⏳",
  Shipped: "🚚",
  Delivered: "✅",
  Cancelled: "❌",
};

export default function UserOrdersPage() {
  const { user } = useAuth();
  const { orders } = useAdmin();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.push("/login");
    }
  }, [user, isMounted, router]);

  if (!isMounted || !user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-500 font-medium text-sm">Loading your orders...</p>
      </div>
    );
  }

  const myOrders = orders.filter((o) => o.userEmail === user.email);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/account" className="hover:text-orange-500 transition-colors">
          Your Account
        </Link>
        <span>›</span>
        <span className="text-gray-800 font-medium">Your Orders</span>
      </nav>

      <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Your Orders</h1>
      <p className="text-gray-500 mb-8">
        {myOrders.length === 0
          ? "No orders yet."
          : `${myOrders.length} order${myOrders.length > 1 ? "s" : ""} placed`}
      </p>

      {myOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
          <span className="text-6xl block mb-4">🛍️</span>
          <h2 className="text-xl font-bold text-gray-700 mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-6 text-sm">
            Looks like you haven&apos;t placed any orders. Start shopping!
          </p>
          <Link
            href="/products"
            className="inline-block bg-orange-400 hover:bg-orange-500 transition-colors text-gray-900 font-bold px-8 py-3 rounded-full shadow"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {myOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {/* Order Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-wrap gap-6 justify-between items-center text-sm">
                <div>
                  <p className="text-gray-500 font-medium uppercase tracking-wider text-xs mb-1">
                    Order Placed
                  </p>
                  <p className="font-semibold text-gray-800">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 font-medium uppercase tracking-wider text-xs mb-1">
                    Total
                  </p>
                  <p className="font-semibold text-gray-800">${order.total.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-medium uppercase tracking-wider text-xs mb-1">
                    Ship To
                  </p>
                  <p className="font-semibold text-gray-800">
                    {order.shippingAddress.fullName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500 font-medium uppercase tracking-wider text-xs mb-1">
                    Order #
                  </p>
                  <p className="font-mono font-semibold text-gray-700">{order.id}</p>
                </div>
              </div>

              {/* Order Body */}
              <div className="px-6 py-5 flex flex-col md:flex-row gap-8 items-start">
                {/* Status badge */}
                <div className="shrink-0">
                  <span
                    className={`inline-flex items-center gap-1.5 border text-sm font-semibold px-3 py-1.5 rounded-full ${STATUS_STYLES[order.status]}`}
                  >
                    {STATUS_ICONS[order.status]} {order.status}
                  </span>
                  <p className="text-xs text-gray-400 mt-2">
                    via {order.paymentMethod.toUpperCase()}
                  </p>
                </div>

                {/* Items */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {order.items.map((item, idx) => (
                    <Link
                      key={idx}
                      href={`/products/${item.product.id}`}
                      className="flex gap-3 items-center group"
                    >
                      <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                        {item.product.emoji}
                      </div>
                      <div className="text-sm min-w-0">
                        <p className="font-semibold text-gray-800 group-hover:text-orange-500 transition-colors line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-gray-500">
                          Qty: {item.quantity} ·{" "}
                          <span className="font-semibold text-gray-700">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Actions */}
                <div className="shrink-0 flex flex-col gap-2 md:items-end">
                  <Link
                    href="/products"
                    className="text-sm font-semibold text-orange-600 hover:text-orange-700 border border-orange-200 hover:border-orange-400 px-4 py-2 rounded-lg transition-colors"
                  >
                    Buy Again
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
