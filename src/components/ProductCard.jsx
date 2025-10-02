import React, { useState } from "react";
import { ShoppingCart, Heart, Star, Eye, BadgeCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div
      className="relative bg-gray-900 rounded-[1.5rem] shadow-lg overflow-hidden group border border-gray-700 hover:border-red-500 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image section */}
      <div className="relative p-4 bg-white flex items-center justify-center rounded-t-[1.5rem]">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-52 object-contain transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1560472355-536de3962603?w=400&h=400&fit=crop";
          }}
        />

        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            onClick={() => navigate(`/product/${product.id}`)}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center gap-2 shadow-lg"
          >
            <Eye className="w-4 h-4" /> View Details
          </button>
        </div>

        {/* Favorite button */}
        <button
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute top-4 right-4 p-2 rounded-full shadow-md transition-all duration-200 ${
            isFavorite
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-gray-200 text-gray-600 hover:text-red-500 hover:scale-110"
          }`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
        </button>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.brand && (
            <span className="px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full shadow-sm">
              {product.brand}
            </span>
          )}
          {discount > 0 && (
            <span className="px-3 py-1 text-xs font-semibold text-white bg-red-600 rounded-full shadow-md">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="px-3 py-1 text-xs font-semibold text-white bg-green-500 rounded-full shadow-md">
              NEW
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-2">
        <span className="inline-block text-xs text-red-600 font-medium mb-1 bg-red-100 px-2 py-1 rounded-full text-center">
          {product.category}
        </span>

        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-red-500 transition-colors line-clamp-1">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? "text-yellow-400 fill-current"
                  : "text-gray-500"
              }`}
            />
          ))}
          <span className="ml-2 text-sm text-gray-400">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock */}
        <div className="mb-4">
          {product.inStock ? (
            <span className="text-sm text-green-500 font-medium flex items-center gap-1">
              <BadgeCheck className="w-4 h-4" /> In Stock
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
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-gray-600 text-gray-400 cursor-not-allowed"
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
