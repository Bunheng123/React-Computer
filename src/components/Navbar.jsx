// components/Navbar.jsx
import React, { useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Heart,
  ChevronDown,
} from "lucide-react";

const Navbar = ({
  brands,
  categories,
  selectedBrand,
  selectedCategory,
  searchTerm,
  totalItems,
  favoriteCount,
  onBrandChange,
  onCategoryChange,
  onSearchChange,
  onCartClick,
  onFavoriteClick,
  onLogoClick,
}) => {
  const [isBrandDropdownOpen, setIsBrandDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const currentBrand = brands.find((b) => b.name === selectedBrand) || {
    name: "all",
    logo: null,
  };

  return (
    <nav className="bg-black/95 backdrop-blur-xl shadow-lg sticky top-0 z-40 border-b-2 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left - Logo & Brand Dropdown */}
          <div className="flex items-center space-x-6">
            <h1
              className="text-3xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform duration-200"
              onClick={onLogoClick}
            >
              Super Lucky
            </h1>

            {/* Brand Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsBrandDropdownOpen(!isBrandDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 rounded-xl transition-all duration-200 border border-red-600 shadow-sm"
              >
                {currentBrand.logo && (
                  <img
                    src={currentBrand.logo}
                    alt={currentBrand.name}
                    className="w-10 h-10 object-contain"
                  />
                )}
                <span className="font-semibold text-gray-200">
                  {currentBrand.name === "all"
                    ? "All Brands"
                    : currentBrand.name}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                    isBrandDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isBrandDropdownOpen && (
                <>
                  <div className="absolute top-full left-0 mt-2 w-52 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-red-600 rounded-xl shadow-xl z-50">
                    {brands.map((brand) => (
                      <button
                        key={brand.name}
                        onClick={() => {
                          onBrandChange(brand.name);
                          setIsBrandDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 first:rounded-t-xl last:rounded-b-xl transition-all duration-150 ${
                          selectedBrand === brand.name
                            ? "bg-red-600 text-white font-medium"
                            : "text-gray-300 hover:bg-gray-800 hover:text-red-400"
                        }`}
                      >
                        {brand.logo && (
                          <img
                            src={brand.logo}
                            alt={brand.name}
                            className="w-5 h-5 object-contain"
                          />
                        )}
                        <span>
                          {brand.name === "all" ? "All Brands" : brand.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsBrandDropdownOpen(false)}
                  />
                </>
              )}
            </div>
          </div>

          {/* Center - Categories */}
          <div className="hidden md:flex items-center space-x-8 flex-1 max-w-3xl mx-8">
            <div className="flex items-center space-x-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-red-600 text-white shadow-lg scale-105"
                      : "bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-red-400"
                  }`}
                >
                  {category === "all" ? "All" : category}
                </button>
              ))}
            </div>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center space-x-4">
            {/* Favorites */}
            <button
              onClick={onFavoriteClick}
              className="relative p-3 text-gray-300 hover:text-red-500 transition-colors hover:bg-gray-800 rounded-xl"
            >
              <Heart className="w-6 h-6" />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {favoriteCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative p-3 text-gray-300 hover:text-red-500 transition-colors hover:bg-gray-800 rounded-xl"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-red-600">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search gaming gear..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-red-600 rounded-lg bg-black text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => onCategoryChange(category)}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedCategory === category
                        ? "bg-red-600 text-white"
                        : "bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-red-400"
                    }`}
                  >
                    {category === "all" ? "All" : category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
