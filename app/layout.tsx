import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AmazonClone – Shop Everything",
    template: "%s | AmazonClone",
  },
  description:
    "Your one-stop shop for everything you need. Fast delivery, great prices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 antialiased">
        <Providers>
          <Header />
          {/* Main content */}
          <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-[#131921] text-gray-400 text-sm mt-10">
          <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <h3 className="text-white font-semibold mb-3">Get to Know Us</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Let Us Help You</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/account" className="hover:text-white transition-colors">
                    Your Account
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Returns
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/products"
                    className="hover:text-white transition-colors"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Best Sellers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Admin</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/admin"
                    className="hover:text-white transition-colors"
                  >
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 text-center py-4 text-xs text-gray-500">
            © 2026 AmazonClone. All rights reserved.
          </div>
        </footer>
        </Providers>
      </body>
    </html>
  );
}
