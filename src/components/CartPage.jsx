import React from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  X,
  Truck,
  Shield,
  CreditCard,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const CartPage = ({ cart, onUpdateQuantity, onRemove }) => {
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-black">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-800 bg-gray-900 text-white rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-4xl font-bold text-white">Shopping Cart</h1>
          <p className="text-xl text-gray-400">
            {totalItems} items in your cart
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-gray-800 rounded-2xl shadow-xl p-12 max-w-md mx-auto">
            <ShoppingCart className="w-20 h-20 text-gray-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Your cart is empty
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Looks like you haven't added any gaming gear yet
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Go Shopping
            </button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 max-h-[80vh] overflow-y-auto space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-gray-900 rounded-3xl shadow-lg border border-gray-700 p-6 flex items-center space-x-6 hover:border-red-500 transition-all duration-300"
              >
                <div className="bg-white p-2 rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-contain"
                    onError={(e) =>
                      (e.target.src = "https://via.placeholder.com/150")
                    }
                  />
                </div>

                <div className="flex-1 text-white">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-gray-400">{item.category}</p>
                  <span className="text-2xl font-bold text-red-500">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                {/* Quantity */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 cursor-pointer"
                  >
                    <Minus className="w-4 h-4 text-green-500" />
                  </button>
                  <span className="font-bold text-lg text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-green-500" />
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => onRemove(item.id)}
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1 bg-gray-900 rounded-3xl shadow-lg border border-gray-700 p-6 sticky top-8 space-y-4 text-white">
            <h3 className="text-2xl font-bold text-white">Order Summary</h3>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-red-500">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-500">
                {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-red-500 text-xl border-t border-gray-700 pt-2">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold transition-all duration-200">
              Proceed to Checkout
            </button>
            <button
              onClick={() => navigate("/")}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-colors"
            >
              Continue Shopping
            </button>

            {/* Info Section */}
            <div className="mt-6 border-t border-gray-700 pt-4 space-y-3 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>1-year warranty included on all items</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-blue-500" />
                <span>Fast & secure delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-purple-500" />
                <span>Secure payment processing</span>
              </div>
              {shipping > 0 && (
                <p className="text-yellow-800 bg-yellow-50 border border-yellow-200 rounded-lg p-2 mt-2 text-center">
                  💡 Add ${(100 - totalPrice).toFixed(2)} more to get free
                  shipping!
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
