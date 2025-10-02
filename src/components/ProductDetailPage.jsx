// components/ProductDetailPage.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductDetail from "./ProductDetail";

const ProductDetailPage = ({
  products,
  favorites,
  addToCart,
  toggleFavorite,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <ProductDetail
      product={product}
      onClose={() => navigate(-1)}
      onAddToCart={addToCart}
      onToggleFavorite={toggleFavorite}
      isFavorite={favorites.includes(product.id)}
    />
  );
};

export default ProductDetailPage;
