// components/Home.jsx
import React from "react";
import { Sparkles } from "lucide-react";
import ProductCard from "./ProductCard";
import Carousel from "./Carousel";

const Home = ({
  products,
  onAddToCart,
  onToggleFavorite,
  onViewDetails,
  favorites,
}) => {
  if (products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <Sparkles className="w-16 h-16 text-red-600 mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-white mb-2">
          No products found
        </h3>
        <p className="text-gray-400">Try adjusting your filters or search.</p>
      </div>
    );
  }

  const slides = [
    "https://dlcdnwebimgs.asus.com/gain/9FD430E3-6B35-4631-8D28-DE07B07AC6CE/fwebp/fwebp",
    "https://dlcdnwebimgs.asus.com/gain/45CCAB27-82F8-4CA0-B803-6069DC85B54D/fwebp/fwebp",
    "https://dlcdnwebimgs.asus.com/gain/86AA1B82-C273-4E11-90A0-5459D97B919D/fwebp/fwebp",
    "https://storage-asset.msi.com/global/picture/banner/banner_1754457054f68e58a53fc13838ac44d0d53a887006.jpeg",
    "https://www.asus.com/WebsitesBanner/global/banners/8nmbhffz28sh3rcs/8nmbhffz28sh3rcs-0_0_desktop_0_2X.jpg?webp",
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <div className="w-full">
        <Carousel slides={slides} />
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-red-600 text-center flex justify-center">
            All Products
          </h2>
          <span className="text-gray-400">
            {products.length} item{products.length > 1 ? "s" : ""}
          </span>
        </div>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              onViewDetails={onViewDetails}
              isFavorite={favorites.includes(product.id)}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-black via-red-900/40 to-black text-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand & Description */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-red-600">Super Lucky</h2>
            <p className="text-gray-400 text-sm">
              Your one-stop shop for premium gaming gear, laptops, and
              accessories. Trusted by thousands of gamers worldwide.
            </p>
            <div className="flex space-x-4 mt-2">
              <a
                href="#"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22,12A10,10 0 1,0 12,22A10,10 0 0,0 22,12Z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22,12A10,10 0 1,0 12,22A10,10 0 0,0 22,12Z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22,12A10,10 0 1,0 12,22A10,10 0 0,0 22,12Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Laptops
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Headsets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Controllers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Warranty
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-400 text-sm">
              Subscribe to our newsletter for the latest deals and new arrivals.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full sm:flex-1 px-4 py-2 rounded-lg border border-red-700 bg-black text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <button className="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-red-900/40 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} GamerHub. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
