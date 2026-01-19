import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const addToCart = (e) => {
    e.preventDefault();
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow h-full flex flex-col">
      <div className="relative">
        <img
          src={product.image || "/images/placeholder.jpg"}
          alt={product.name}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      </div>
      <h3 className="text-lg font-semibold mb-2">
        {product.name}
      </h3>
      <p className="text-pink-500 font-bold mb-4">
        {product.price} DH
      </p>
      <button
        onClick={addToCart}
        className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600"
      >
        أضف للسلة
      </button>
    </div>
  );
}

