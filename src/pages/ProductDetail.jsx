import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// منتجات RoseTouch ثابتة مؤقتاً
const allProducts = [
  { id: 1, name: "Rouge à lèvres RoseTouch", price: 120, category: "شفاه", stock: 10, description: "لون غني وناعم للشفاه", image: "/images/lipstick.jpg" },
  { id: 2, name: "Fond de teint naturel", price: 180, category: "وجه", stock: 5, description: "تغطية مثالية وملمس ناعم", image: "/images/foundation.jpg" },
  { id: 3, name: "Palette Eyeshadow", price: 220, category: "عيون", stock: 0, description: "ألوان متناسقة للعيون", image: "/images/eyeshadow.jpg" },
];

export default function ProductDetail() {
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id"));

    if (!productId) {
      navigate("/products");
      return;
    }

    setIsLoading(true);
    const p = allProducts.find((item) => item.id === productId);
    if (p) setProduct(p);
    else navigate("/products");
    setIsLoading(false);
  }, [navigate]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    navigate("/cart");
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-200 h-96 rounded-xl animate-pulse"></div>
          <div className="space-y-4">
            <div className="bg-gray-200 h-8 w-3/4 animate-pulse"></div>
            <div className="bg-gray-200 h-6 w-1/4 animate-pulse"></div>
            <div className="bg-gray-200 h-24 w-full animate-pulse"></div>
            <div className="bg-gray-200 h-12 w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <button
        onClick={() => navigate("/products")}
        className="mb-6 text-pink-500 hover:text-pink-700 flex items-center gap-2"
      >
        ← العودة للمنتجات
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-white rounded-xl p-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        <div className="space-y-6">
          <div>
            <span className="inline-block bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm mb-3">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-pink-500">{product.price} DH</span>
              {product.stock > 0 ? (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  متوفر ({product.stock} قطعة)
                </span>
              ) : (
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">غير متوفر</span>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">الوصف</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description || "لا يوجد وصف متاح لهذا المنتج."}
            </p>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-semibold">الكمية:</span>
              <div className="flex items-center gap-2">
                <button
                  className="border border-gray-300 px-3 py-1 rounded hover:bg-gray-100"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  className="border border-gray-300 px-3 py-1 rounded hover:bg-gray-100"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={addToCart}
              disabled={product.stock === 0}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white text-lg py-3 rounded-lg disabled:opacity-50"
            >
              أضف إلى السلة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
