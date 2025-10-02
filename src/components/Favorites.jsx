import React, { useMemo } from "react";
import { Heart, ShoppingBag, Star, Trash2, ChevronLeft } from "lucide-react";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";

const Favorites = ({
  products,
  onAddToCart,
  onToggleFavorite,
  onViewDetails,
  favorites,
  onClearAll,
}) => {
  const navigate = useNavigate();

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.includes(p.id)),
    [products, favorites]
  );

  const totalValue = useMemo(
    () => favoriteProducts.reduce((sum, p) => sum + p.price, 0).toFixed(2),
    [favoriteProducts]
  );

  const avgRating = useMemo(
    () =>
      (
        favoriteProducts.reduce((sum, p) => sum + p.rating, 0) /
        (favoriteProducts.length || 1)
      ).toFixed(1),
    [favoriteProducts]
  );

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-black">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="p-3 bg-red-700 rounded-full">
            <Heart className="w-8 h-8 text-white fill-current" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">My Favorites</h1>
            <p className="text-lg text-gray-300">
              Your handpicked gaming gear collection
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-4 md:mt-0 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 font-semibold flex items-center gap-2 transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Home
        </button>
      </div>

      {/* Quick stats */}
      <div className="flex items-center space-x-6 text-lg mb-8 text-white">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-red-500">
            {favoriteProducts.length}
          </span>
          <span>favorite item{favoriteProducts.length !== 1 ? "s" : ""}</span>
        </div>
        {favoriteProducts.length > 0 && (
          <>
            <div className="w-1 h-1 bg-gray-400 rounded-full" />
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span>Avg. {avgRating} rating</span>
            </div>
            <div className="w-1 h-1 bg-gray-400 rounded-full" />
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-green-400">
                ${totalValue}
              </span>
              <span>total value</span>
            </div>
          </>
        )}
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-24 h-24 text-gray-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            No favorites yet
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-md mx-auto">
            Start building your wishlist by adding products you love to
            favorites.
          </p>
        </div>
      ) : (
        <>
          {/* Actions */}
          <div className="bg-gray-900 rounded-3xl p-6 mb-8 flex justify-between items-center shadow-lg">
            <button
              onClick={() =>
                favoriteProducts.forEach((product) => onAddToCart(product))
              }
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 transition-all duration-200 transform hover:scale-105"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Add All to Cart</span>
            </button>
            <button
              onClick={onClearAll}
              className="bg-red-400 hover:bg-red-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200"
            >
              Clear All
            </button>
          </div>

          {/* Favorites Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {favoriteProducts.map((product) => (
              <div key={product.id} className="relative group">
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleFavorite={onToggleFavorite}
                  onViewDetails={onViewDetails}
                  isFavorite={true}
                />
                <button
                  onClick={() => onToggleFavorite(product.id)}
                  className="absolute top-2 right-2 bg-gray-800 shadow-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                  aria-label="Remove from favorites"
                >
                  <Trash2 className="w-5 h-5 text-white" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {/* Footer */}
      <footer className="bg-gradient-to-r from-black via-red-900/40 to-black text-gray-200 py-16 mt-10">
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

export default Favorites;
