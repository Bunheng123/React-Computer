// src/App.jsx
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Swal from "sweetalert2";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Favorites from "./components/Favorites";
import CartPage from "./components/CartPage";
import ProductDetailPage from "./components/ProductDetailPage";
import { products } from "./data/products";

// Example logos
const brandLogos = {
  ASUS: "https://press.asus.com/assets/w_640,h_640/4a83deef-f73a-44e9-a9d6-1ae062de6fb9/ROG%20logo_red.png",
  MSI: "https://logos-world.net/wp-content/uploads/2020/11/MSI-Logo-2019-present.png",
  Razer: "https://logos-world.net/wp-content/uploads/2020/11/Razer-Logo.png",
  Alienware:
    "https://logolook.net/wp-content/uploads/2023/10/Alienware-Logo.png",
  Lenovo: "https://logos-world.net/wp-content/uploads/2022/07/Lenovo-Logo.png",
};

const AppWrapper = () => {
  const navigate = useNavigate();
  return <App navigate={navigate} />;
};

const App = ({ navigate }) => {
  // Load from localStorage
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart")) || []
  );
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem("favorites")) || []
  );

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Brands & Categories
  const brands = [
    { name: "all", logo: null },
    ...[...new Set(products.map((p) => p.brand))].map((brand) => ({
      name: brand,
      logo: brandLogos[brand] || null,
    })),
  ];
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Filtered products
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchBrand =
      selectedBrand === "all" || product.brand === selectedBrand;
    const matchSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchBrand && matchSearch;
  });

  // --- Cart Functions ---
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      let updatedCart;

      if (existing) {
        updatedCart = prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `${product.title} quantity updated`,
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        updatedCart = [...prev, { ...product, quantity: 1 }];
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `${product.title} added to cart`,
          showConfirmButton: false,
          timer: 1500,
        });
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  const updateCartQuantity = (id, change) => {
    setCart((prev) => {
      const updatedCart = prev
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + change;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }
          return item;
        })
        .filter(Boolean);

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Cart updated",
        showConfirmButton: false,
        timer: 1500,
      });

      return updatedCart;
    });
  };

  const removeFromCart = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setCart((prev) => {
          const updatedCart = prev.filter((i) => i.id !== id);
          localStorage.setItem("cart", JSON.stringify(updatedCart));

          Swal.fire("Deleted!", "Product removed from cart.", "success");
          return updatedCart;
        });
      }
    });
  };

  // --- Favorites Functions ---
  const toggleFavorite = (id) => {
    const isFav = favorites.includes(id);

    if (isFav) {
      Swal.fire({
        title: "Are you sure?",
        text: "This will remove the product from favorites!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!",
      }).then((result) => {
        if (result.isConfirmed) {
          const updatedFav = favorites.filter((f) => f !== id);
          setFavorites(updatedFav);
          localStorage.setItem("favorites", JSON.stringify(updatedFav));

          Swal.fire("Removed!", "Product removed from favorites.", "success");
        }
      });
    } else {
      const updatedFav = [...favorites, id];
      setFavorites(updatedFav);
      localStorage.setItem("favorites", JSON.stringify(updatedFav));

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Added to Favorites",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  const clearAllFavorites = () => {
    if (favorites.length === 0) return;
    Swal.fire({
      title: "Clear all favorites?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Yes, clear all",
    }).then((result) => {
      if (result.isConfirmed) {
        setFavorites([]);
        localStorage.setItem("favorites", JSON.stringify([]));
        Swal.fire("Cleared!", "All favorites have been removed.", "success");
      }
    });
  };

  // --- Totals ---
  const getTotalItems = () => cart.reduce((t, i) => t + i.quantity, 0);
  const getTotalPrice = () =>
    cart.reduce((t, i) => t + i.quantity * i.price, 0);

  // --- Category navigation ---
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    navigate(category === "all" ? "/" : `/category/${category}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        brands={brands}
        categories={categories}
        selectedBrand={selectedBrand}
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
        totalItems={getTotalItems()}
        favoriteCount={favorites.length}
        onBrandChange={setSelectedBrand}
        onCategoryChange={handleCategoryChange}
        onSearchChange={setSearchTerm}
        onCartClick={() => navigate("/cart")}
        onFavoriteClick={() => navigate("/favorites")}
        onLogoClick={() => navigate("/")}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={filteredProducts}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          }
        />
        <Route
          path="/category/:category"
          element={
            <Home
              products={filteredProducts}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              products={products.filter((p) => favorites.includes(p.id))}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
              onClearAll={clearAllFavorites}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              onUpdateQuantity={updateCartQuantity}
              onRemove={removeFromCart}
              totalPrice={getTotalPrice()}
              totalItems={getTotalItems()}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetailPage
              products={products}
              favorites={favorites}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
            />
          }
        />
      </Routes>
    </div>
  );
};

export default function RootApp() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
