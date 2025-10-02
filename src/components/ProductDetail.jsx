// components/ProductDetail.jsx
import React from "react";
import { ShoppingCart, Heart, Star, BadgeCheck, X } from "lucide-react";

const ProductDetail = ({
  product,
  onClose,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden relative text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="md:w-1/2 relative p-6 flex items-center justify-center bg-white">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-72 object-contain transition-transform duration-500 hover:scale-105"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1560472355-536de3962603?w=400&h=400&fit=crop";
              }}
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.brand && (
                <span className="px-3 py-1 text-xs font-semibold text-white bg-red-600 rounded-full shadow-md">
                  {product.brand}
                </span>
              )}
              {product.isNew && (
                <span className="px-3 py-1 text-xs font-semibold text-white bg-emerald-500 rounded-full shadow-md">
                  NEW
                </span>
              )}
              {discount > 0 && (
                <span className="px-3 py-1 text-xs font-semibold text-white bg-red-500 rounded-full shadow-md">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Favorite Button */}
            <button
              onClick={() => onToggleFavorite(product.id)}
              className={`absolute top-4 right-4 p-2 rounded-full shadow-md transition-all duration-200 ${
                isFavorite
                  ? "bg-red-600 text-white hover:bg-red-700 scale-110"
                  : "bg-gray-800 text-gray-300 hover:text-red-500 hover:scale-110"
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`}
              />
            </button>
          </div>

          {/* Content Section */}
          <div className="md:w-1/2 p-6 flex flex-col gap-4">
            {/* Category */}
            <span className="inline-block text-xs text-red-400 font-medium mb-2 bg-red-600/20 px-2 py-1 rounded-full border border-red-500 w-[100px] text-center">
              {product.category}
            </span>

            {/* Title */}
            <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">
              {product.title}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-current"
                      : "text-gray-600"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-gray-400">
                {product.rating} ({product.reviews})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl font-bold text-red-500">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock */}
            <div className="mb-4">
              {product.inStock ? (
                <span className="text-sm text-green-400 font-medium flex items-center gap-1">
                  <BadgeCheck className="w-4 h-4" />
                  In Stock
                </span>
              ) : (
                <span className="text-sm text-red-500 font-medium">
                  ⚠ Out of Stock
                </span>
              )}
            </div>

            {/* Add to Cart */}
            <button
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 transform hover:scale-105 shadow-md ${
                product.inStock
                  ? "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800"
                  : "bg-gray-700 text-gray-500 cursor-not-allowed"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>

            {/* Description */}
            <p className="text-gray-300 mt-4">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
