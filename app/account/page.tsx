"use client";

import Link from "next/link";
import { useAuth, useAdmin } from "@/components/Providers";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AccountPage() {
  const { user, logout } = useAuth();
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
        <p className="text-gray-500 font-medium text-sm">Loading your account...</p>
      </div>
    );
  }

  // Filter orders for this user
  const myOrders = orders.filter((o) => o.userEmail === user.email);

  const accountCards = [
    {
      href: "/account/orders",
      emoji: "📦",
      title: "Your Orders",
      description: `Track, return, or buy things again${myOrders.length > 0 ? ` · ${myOrders.length} order${myOrders.length > 1 ? "s" : ""}` : ""}`,
      highlight: myOrders.length > 0,
    },
    {
      href: "#",
      emoji: "🔒",
      title: "Login & Security",
      description: "Edit login, name, and mobile number",
      highlight: false,
    },
    {
      href: "#",
      emoji: "⭐",
      title: "Prime",
      description: "View benefits and payment settings",
      highlight: false,
    },
    {
      href: "#",
      emoji: "📍",
      title: "Your Addresses",
      description: "Edit addresses for orders and gifts",
      highlight: false,
    },
    {
      href: "#",
      emoji: "💳",
      title: "Your Payments",
      description: "Manage payment methods and settings",
      highlight: false,
    },
    ...(user.isAdmin
      ? [
          {
            href: "/admin",
            emoji: "🛠️",
            title: "Admin Panel",
            description: "Manage orders, products, and store settings",
            highlight: true,
          },
        ]
      : []),
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header with avatar */}
      <div className="flex items-center gap-5 mb-10">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-extrabold shadow-md select-none">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800">
            Hello, {user.name.split(" ")[0]}
          </h1>
          <p className="text-gray-500 text-sm mt-0.5">{user.email}</p>
        </div>
        <button
          onClick={() => {
            logout();
            router.push("/");
          }}
          className="ml-auto text-sm text-red-500 hover:text-red-700 font-semibold border border-red-200 hover:border-red-400 px-4 py-2 rounded-lg transition-colors"
        >
          Sign Out
        </button>
      </div>

      <h2 className="text-xl font-bold text-gray-700 mb-5">Your Account</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {accountCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className={`bg-white rounded-xl border p-6 flex gap-4 items-start shadow-sm hover:shadow-md transition-all group ${
              card.highlight
                ? "border-orange-200 hover:border-orange-400"
                : "border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="text-4xl group-hover:scale-110 transition-transform shrink-0">
              {card.emoji}
            </div>
            <div>
              <h3
                className={`text-lg font-bold transition-colors ${
                  card.highlight
                    ? "text-orange-600 group-hover:text-orange-700"
                    : "text-gray-900 group-hover:text-orange-500"
                }`}
              >
                {card.title}
              </h3>
              <p className="text-gray-500 text-sm mt-1">{card.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
