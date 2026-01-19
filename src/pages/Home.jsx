import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    setIsLoading(true);

    // منتجات RoseTouch ثابتة مؤقتاً
    const products = [
      { id: 1, name: "Rouge à lèvres RoseTouch", price: 120, image: "/images/lipstick.jpg", featured: true },
      { id: 2, name: "Fond de teint naturel", price: 180, image: "/images/foundation.jpg", featured: true },
      { id: 3, name: "Palette Eyeshadow", price: 220, image: "/images/eyeshadow.jpg", featured: true },
    ];

    setFeaturedProducts(products);
    setIsLoading(false);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-pink-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-pink-500 font-medium">Bienvenue chez RoseTouch</span>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-6">
              Makeup & Beauté <span className="text-pink-500">pour sublimer votre style</span>
            </h1>
            <p className="text-gray-600 mb-8">
              Découvrez notre collection de maquillage soigneusement sélectionnée
            </p>
            <div className="flex gap-4">
              <Link to="/products">
                <button className="bg-pink-500 text-white px-6 py-3 rounded-xl hover:bg-pink-600">
                  Voir les produits
                </button>
              </Link>
              <Link to="/contact">
                <button className="border border-pink-500 text-pink-500 px-6 py-3 rounded-xl">
                  Contact
                </button>
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              src="/images/makeup-hero.jpg"
              alt="RoseTouch Makeup"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Par catégories</h2>
            <p className="text-gray-600">Explorez nos produits selon vos envies</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {["Rouges à lèvres", "Fond de teint", "Palette", "Outils", "Accessoires"].map((cat) => (
              <Link key={cat} to={`/products?category=${encodeURIComponent(cat)}`}>
                <div className="bg-gray-50 rounded-xl p-6 text-center hover:bg-pink-50 hover:border-pink-200 border-2 border-transparent transition-all cursor-pointer">
                  <h3 className="font-semibold text-gray-900">{cat}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-pink-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Produits phares</h2>
            <p className="text-gray-600">Nos produits préférés sélectionnés pour vous</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(3).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-4 space-y-4 animate-pulse">
                  <div className="h-48 w-full bg-gray-200 rounded-lg"></div>
                  <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="h-10 w-full bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span>💄</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Qualité Premium</h3>
            <p className="text-gray-600">Produits sélectionnés avec soin</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span>💰</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Prix compétitifs</h3>
            <p className="text-gray-600">Meilleurs prix du marché</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span>🚚</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Livraison rapide</h3>
            <p className="text-gray-600">Expédition partout rapidement</p>
          </div>
        </div>
      </section>
    </div>
  );
}

